import { ChangeEvent, createRef, useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Controller, useForm, type UseFormReturn } from 'react-hook-form';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { Field } from '../field';
import { FieldText } from '../field-text';
import { InputContext } from '../input';
import { InputGroup } from '../input-group';
import { Label } from '../label';
import { InputNumber } from './input-number';

/**
 * InputNumber is a text field that only takes digits and a decimal point and
 * formats them as the user types: thousands separators on request, leading
 * zeros kept unless turned off, no sign. `onChange` fires with the formatted text in
 * `event.target.value`. On mobile devices it shows a keypad with a decimal
 * key. It is an `Input` driven by
 * `react-number-format`, so it takes its label, messages and states from a surrounding `FieldText`.
 */
const meta = {
	title: 'Components/InputNumber',
	component: InputNumber,
	tags: ['autodocs'],
	argTypes: {
		size: {
			control: 'radio',
			options: ['sm', 'md', 'lg']
		},
		type: {
			control: 'radio',
			options: ['text', 'tel', 'password']
		},
		thousandSeparator: { control: 'boolean' },
		allowLeadingZeros: { control: 'boolean' },
		maxNumber: { control: 'number' },
		placeholder: { control: 'text' },
		disabled: { control: 'boolean' },
		readOnly: { control: 'boolean' },
		required: { control: 'boolean' },
		'aria-invalid': { control: 'boolean' }
	},
	args: {
		'aria-label': 'Premium',
		onChange: fn((event: ChangeEvent<HTMLInputElement>) => event.target.value)
	},
	decorators: [
		Story => (
			<div style={{ maxWidth: '24rem' }}>
				<Story />
			</div>
		)
	]
} satisfies Meta<typeof InputNumber>;

export default meta;

type Story = StoryObj<typeof meta>;

// The spy returns `event.target.value` as it was when `onChange` ran: the
// target is the live input, so reading it later would only show its current value.
const lastValue = (onChange: unknown) =>
	(onChange as ReturnType<typeof fn>).mock.results.at(-1)?.value;

const inputRef = createRef<HTMLInputElement>();

/**
 * Only digits and a decimal point make it into the field: letters and a minus
 * sign are ignored as they are typed. `onChange` reports the text as it is shown, and the `ref`
 * points at the `<input>` element.
 *
 * @summary Numeric field that ignores letters and signs
 */
export const Default: Story = {
	render: args => <InputNumber {...args} ref={inputRef} />,
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Premium' });

		await userEvent.type(input, '12abc34-');

		await expect(input).toHaveValue('1234');
		await expect(lastValue(args.onChange)).toBe('1234');
		await expect(inputRef.current).toBe(input);
	}
};

/**
 * `type="tel"` renders a `tel` input that behaves as a `text` one: the field
 * formats and filters the same way, and the keypad on mobile devices still
 * follows `inputMode`.
 *
 * @summary tel input type, same behaviour as text
 */
export const TypeTel: Story = {
	args: {
		type: 'tel',
		'aria-label': 'NPN'
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'NPN' });

		await expect(input).toHaveAttribute('type', 'tel');
		await userEvent.type(input, '2a9');
		await expect(input).toHaveValue('29');
	}
};

/**
 * With `thousandSeparator` the integer part is grouped with commas as the
 * user types, and the commas are part of what `onChange` reports.
 *
 * @summary Thousands grouped with commas as the user types
 */
export const ThousandSeparator: Story = {
	args: {
		thousandSeparator: true
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Premium' });

		await userEvent.type(input, '1234567');

		await expect(input).toHaveValue('1,234,567');
		await expect(lastValue(args.onChange)).toBe('1,234,567');
	}
};

/**
 * The field brings up a keypad with a decimal key on mobile devices, since it
 * takes a decimal point. An identifier passes `inputMode="numeric"` for a
 * digits-only keypad.
 *
 * @summary Decimal keypad by default, numeric keypad when passed
 */
export const Keypad: Story = {
	render: () => (
		<div style={{ display: 'grid', gap: '1.5rem' }}>
			<FieldText>
				<Label>Commission rate</Label>
				<InputNumber />
				<Field.Description>Decimal keypad, so the user can type 12.5.</Field.Description>
			</FieldText>
			<FieldText>
				<Label>NPN</Label>
				<InputNumber inputMode="numeric" />
				<Field.Description>Numeric keypad, digits only.</Field.Description>
			</FieldText>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('textbox', { name: 'Commission rate' })).toHaveAttribute(
			'inputmode',
			'decimal'
		);
		await expect(canvas.getByRole('textbox', { name: 'NPN' })).toHaveAttribute(
			'inputmode',
			'numeric'
		);
	}
};

/**
 * Regression check, kept out of the manifest: a wrapper that forwards an unset
 * `inputMode` still gets the decimal keypad.
 *
 * @summary Forwarded undefined inputMode keeps the decimal keypad
 */
export const UndefinedInputMode: Story = {
	tags: ['!manifest'],
	render: args => <InputNumber {...args} inputMode={undefined} />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('textbox', { name: 'Premium' })).toHaveAttribute(
			'inputmode',
			'decimal'
		);
	}
};

/**
 * `maxNumber` caps the value: a keystroke that would push the number above
 * it is dropped, so the field keeps its previous value and `onChange` is not
 * called for it.
 *
 * @summary Keystrokes that would exceed a maximum are dropped
 */
export const MaxNumber: Story = {
	args: {
		maxNumber: 100,
		'aria-label': 'Commission rate'
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Commission rate' });

		await userEvent.type(input, '1000');

		await expect(input).toHaveValue('100');
		await expect(lastValue(args.onChange)).toBe('100');
		await expect((args.onChange as ReturnType<typeof fn>).mock.calls).toHaveLength(3);
	}
};

/**
 * Leading zeros are kept by default, as an NPN or a ZIP code needs. With
 * `allowLeadingZeros` off they are dropped once the field loses focus, which
 * is what an amount wants, and `onChange` reports the trimmed value. A field
 * with `thousandSeparator` is an amount, so it turns them off unless
 * `allowLeadingZeros` is passed.
 *
 * @summary Leading zeros kept for identifiers, dropped on blur for amounts
 */
export const LeadingZeros: Story = {
	render: args => (
		<div style={{ display: 'grid', gap: '1.5rem' }}>
			<FieldText>
				<Label>ZIP code</Label>
				<InputNumber onChange={args.onChange} />
				<Field.Description>Keeps leading zeros: 007 stays 007.</Field.Description>
			</FieldText>
			<FieldText>
				<Label>Amount</Label>
				<InputNumber onChange={args.onChange} thousandSeparator />
				<Field.Description>Drops leading zeros on blur: 0001234 becomes 1,234.</Field.Description>
			</FieldText>
		</div>
	),
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const zip = canvas.getByRole('textbox', { name: 'ZIP code' });
		const amount = canvas.getByRole('textbox', { name: 'Amount' });

		await userEvent.type(zip, '007');
		await userEvent.type(amount, '0001234');
		await userEvent.tab();

		await expect(zip).toHaveValue('007');
		await expect(amount).toHaveValue('1,234');
		await expect(lastValue(args.onChange)).toBe('1,234');
	}
};

/**
 * A controlled field takes `value` as a number and shows it formatted. The
 * state keeps what `onChange` reports, so it holds the formatted text.
 *
 * @summary Controlled field showing a numeric value formatted
 */
export const Controlled: Story = {
	args: {
		thousandSeparator: true
	},
	render: function Render(args) {
		const [premium, setPremium] = useState<number | string>(1234);

		return (
			<InputNumber
				{...args}
				value={premium}
				onChange={event => {
					setPremium(event.target.value);
					args.onChange?.(event);
				}}
			/>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Premium' });

		await expect(input).toHaveValue('1,234');
		await userEvent.type(input, '5');
		await expect(input).toHaveValue('12,345');
	}
};

/**
 * Inside an `InputGroup` the field sits behind a currency affix and the
 * frame takes its focus, disabled and invalid states from the input.
 *
 * @summary Amount with a currency prefix inside an input group
 */
export const InsideInputGroup: Story = {
	args: {
		thousandSeparator: true,
		placeholder: '0'
	},
	render: args => (
		<InputGroup.Root>
			<InputGroup.Text>$</InputGroup.Text>
			<InputNumber {...args} />
		</InputGroup.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Premium' });

		await userEvent.type(input, '2500');
		await expect(input).toHaveValue('2,500');
		await expect(canvas.getByText('$')).toBeInTheDocument();
	}
};

/**
 * Inside a `FieldText` the input takes its label, description and states from
 * the field. `invalid` on the field sets `aria-invalid`, which paints the
 * destructive border, and `disabled` reaches the input the same way.
 *
 * @summary Label, messages and states reaching the input from a FieldText
 */
export const InsideFieldText: Story = {
	render: () => (
		<div style={{ display: 'grid', gap: '1.5rem' }}>
			<FieldText required>
				<Label>NPN</Label>
				<InputNumber type="tel" />
				<Field.Description>The 7 to 10 digit National Producer Number.</Field.Description>
			</FieldText>
			<FieldText invalid>
				<Label>Years in business</Label>
				<InputNumber defaultValue={150} />
				<Field.Error errors={[{ message: 'Enter at most 100 years.' }]} />
			</FieldText>
			<FieldText disabled>
				<Label>Agency code</Label>
				<InputNumber defaultValue="00412" />
			</FieldText>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const npn = canvas.getByLabelText(/^NPN/);
		const years = canvas.getByLabelText('Years in business');
		const code = canvas.getByLabelText('Agency code');

		await expect(npn).toBeRequired();
		await expect(npn).toHaveAccessibleDescription('The 7 to 10 digit National Producer Number.');
		await expect(years).toHaveAttribute('aria-invalid', 'true');
		await expect(years).toHaveAccessibleDescription('Enter at most 100 years.');
		await expect(getComputedStyle(years).borderColor).not.toBe(getComputedStyle(npn).borderColor);
		await expect(code).toBeDisabled();
		await expect(code).toHaveValue('00412');
	}
};

/**
 * A disabled field keeps its formatted value and takes no input.
 *
 * @summary Disabled field with a formatted value
 */
export const Disabled: Story = {
	args: {
		disabled: true,
		thousandSeparator: true,
		defaultValue: 12500
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Premium' });

		await expect(input).toBeDisabled();
		await expect(input).toHaveValue('12,500');
	}
};

/**
 * `aria-invalid` paints the destructive border, the same way it does on a
 * plain `Input`.
 *
 * @summary Invalid state driven by aria-invalid
 */
export const Invalid: Story = {
	args: {
		'aria-invalid': true,
		defaultValue: 0
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Premium' });

		await expect(input).toHaveAttribute('aria-invalid', 'true');
	}
};

/**
 * The three sizes match Input's: 32, 40 or 48px tall.
 *
 * @summary The three sizes side by side
 */
export const AllSizes: Story = {
	args: {
		thousandSeparator: true,
		defaultValue: 1234
	},
	render: args => (
		<div style={{ display: 'grid', gap: '1rem' }}>
			<InputNumber {...args} size="sm" aria-label="Small" />
			<InputNumber {...args} size="md" aria-label="Medium" />
			<InputNumber {...args} size="lg" aria-label="Large" />
		</div>
	),
	play: async ({ canvasElement }) => {
		const heights = within(canvasElement)
			.getAllByRole('textbox')
			.map(input => input.getBoundingClientRect().height);

		await expect(heights).toEqual([32, 40, 48]);
	}
};

type AgencyValues = { npn: string };

let form: UseFormReturn<AgencyValues>;

/**
 * Regression check, kept out of the manifest: bound through react-hook-form's
 * `Controller`, the field shows the form's default, stores the formatted text
 * that `onChange` reports and follows `reset`.
 *
 * @summary Controller showing defaults and storing the formatted text
 */
export const WithReactHookForm: Story = {
	tags: ['!manifest'],
	render: function Render(args) {
		form = useForm<AgencyValues>({ defaultValues: { npn: '1234' } });

		return (
			<Controller
				control={form.control}
				name="npn"
				render={({ field }) => (
					<InputNumber aria-label={args['aria-label']} thousandSeparator {...field} />
				)}
			/>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox');

		await expect(input).toHaveValue('1,234');

		await userEvent.type(input, '5');
		await expect(input).toHaveValue('12,345');
		await expect(form.getValues().npn).toBe('12,345');

		form.reset({ npn: '42' });
		await waitFor(() => expect(input).toHaveValue('42'));
	}
};

const contextRef = createRef<HTMLInputElement>();
const contextOnChange = fn((event: ChangeEvent<HTMLInputElement>) => event.target.value);

/**
 * Regression check, kept out of the manifest: a container's `InputContext`
 * is merged once, before the formatting, so a context `onChange` runs once
 * per keystroke with the formatted value, and the context `ref` reaches the
 * `<input>` alongside the field's own.
 *
 * @summary Context handlers merged once, before the formatting
 */
export const WithInputContext: Story = {
	tags: ['!manifest'],
	args: {
		thousandSeparator: true
	},
	render: args => (
		<InputContext value={{ onChange: contextOnChange, ref: contextRef }}>
			<InputNumber {...args} ref={inputRef} />
		</InputContext>
	),
	play: async ({ args, canvasElement }) => {
		contextOnChange.mockClear();
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Premium' });

		await userEvent.type(input, '1234');

		await expect(input).toHaveValue('1,234');
		await expect(lastValue(contextOnChange)).toBe('1,234');
		await expect(contextOnChange.mock.calls).toHaveLength(4);
		await expect(lastValue(args.onChange)).toBe('1,234');
		await expect(contextRef.current).toBe(input);
		await expect(inputRef.current).toBe(input);
	}
};

/** A controlled field set to `null` from outside shows nothing. */
export const NullClears: Story = {
	tags: ['!dev', '!autodocs', '!manifest'],
	render: function Render(args) {
		const [premium, setPremium] = useState<number | string | null>(1234);

		return (
			<div style={{ display: 'grid', gap: '1rem' }}>
				<InputNumber {...args} value={premium} onChange={event => setPremium(event.target.value)} />
				<button type="button" onClick={() => setPremium(null)}>
					Clear
				</button>
			</div>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Premium' });

		await expect(input).toHaveValue('1234');

		await userEvent.click(canvas.getByRole('button', { name: 'Clear' }));

		await expect(input).toHaveValue('');
	}
};
