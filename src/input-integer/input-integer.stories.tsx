import { createRef, useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import { Field } from '../field';
import { FieldText } from '../field-text';
import { InputGroup } from '../input-group';
import { Label } from '../label';
import { InputInteger } from './input-integer';

/**
 * InputInteger is a text field for a whole number that is zero or more: it
 * takes digits only, drops an edit above `maxNumber`, and `onValueChange`
 * reports the number, or `null` when the field is empty. On mobile devices it
 * shows a digits-only keypad. It is an `Input` driven by
 * `react-number-format`, so it takes its label, messages and states from a
 * surrounding `FieldText`.
 */
const meta = {
	title: 'Components/InputInteger',
	component: InputInteger,
	tags: ['autodocs'],
	argTypes: {
		size: {
			control: 'radio',
			options: ['sm', 'md', 'lg']
		},
		thousandSeparator: { control: 'boolean' },
		maxNumber: { control: 'number' },
		placeholder: { control: 'text' },
		disabled: { control: 'boolean' },
		readOnly: { control: 'boolean' },
		required: { control: 'boolean' },
		'aria-invalid': { control: 'boolean' }
	},
	args: {
		'aria-label': 'Employees',
		onValueChange: fn()
	},
	decorators: [
		Story => (
			<div style={{ maxWidth: '24rem' }}>
				<Story />
			</div>
		)
	]
} satisfies Meta<typeof InputInteger>;

export default meta;

type Story = StoryObj<typeof meta>;

// The stories with no play are the ones the controls and the Docs page drive;
// the hidden ones below them type into the field, and run as tests only.
const testOnly = ['!dev', '!autodocs', '!manifest'];

/**
 * A whole number: digits only, and `onValueChange` reports the number typed.
 *
 * @summary Whole-number field reporting a number
 */
export const Default: Story = {};

/**
 * `thousandSeparator` groups the digits as they are typed. Only the display
 * changes: `onValueChange` still reports `1234567`.
 *
 * @summary Thousands grouped with commas, the number unchanged
 */
export const ThousandSeparator: Story = {
	args: { 'aria-label': 'Annual policies', thousandSeparator: true }
};

/**
 * Inside an `InputGroup`, an addon names the unit.
 *
 * @summary Percentage with a unit inside an input group
 */
export const InsideInputGroup: Story = {
	render: args => (
		<InputGroup.Root>
			<InputInteger {...args} aria-label="Loss ratio" maxNumber={100} />
			<InputGroup.Text>%</InputGroup.Text>
		</InputGroup.Root>
	)
};

/**
 * Inside a `FieldText` the input takes its label, its messages and the
 * required, invalid and disabled states from the field.
 *
 * @summary Label, messages and states from a FieldText
 */
export const InsideFieldText: Story = {
	render: args => (
		<FieldText required>
			<Label>Years in business</Label>
			<InputInteger {...args} aria-label={undefined} />
			<Field.Description>Whole years since the agency opened.</Field.Description>
		</FieldText>
	)
};

const inputRef = createRef<HTMLInputElement>();

/**
 * A minus sign, a decimal point, an exponent and letters are ignored:
 * `-1.5e2a` leaves `152`, and `onValueChange` reports the number. The `ref`
 * reaches the `<input>` and the keypad is the digits-only one.
 */
export const IgnoresNonDigits: Story = {
	tags: testOnly,
	render: args => <InputInteger {...args} ref={inputRef} />,
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Employees' });

		await expect(inputRef.current).toBe(input);
		await expect(input).toHaveAttribute('inputmode', 'numeric');
		await expect(input).toHaveAttribute('data-slot', 'input-integer');

		await userEvent.type(input, '-1.5e2a');

		await expect(input).toHaveValue('152');
		await expect(args.onValueChange).toHaveBeenLastCalledWith(152);
	}
};

/** Emptying the field reports `null`, not `0`. */
export const EmptiesToNull: Story = {
	tags: testOnly,
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Employees' });

		await userEvent.type(input, '12');
		await userEvent.clear(input);

		await expect(args.onValueChange).toHaveBeenLastCalledWith(null);
	}
};

/** With a separator the field shows `1,234,567` and reports `1234567`. */
export const ReportsTheNumberWithSeparators: Story = {
	tags: testOnly,
	args: { thousandSeparator: true },
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Employees' });

		await userEvent.type(input, '1234567');

		await expect(input).toHaveValue('1,234,567');
		await expect(args.onValueChange).toHaveBeenLastCalledWith(1234567);
	}
};

/** An edit above `maxNumber` is dropped: typing `150` with a maximum of 100 leaves `15`. */
export const DropsAboveMaxNumber: Story = {
	tags: testOnly,
	args: { maxNumber: 100 },
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Employees' });

		await userEvent.type(input, '150');

		await expect(input).toHaveValue('15');
		await expect(args.onValueChange).toHaveBeenLastCalledWith(15);
	}
};

/** Zeros typed in front are dropped once the field loses focus. */
export const DropsLeadingZerosOnBlur: Story = {
	tags: testOnly,
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Employees' });

		await userEvent.type(input, '007');
		await expect(args.onValueChange).toHaveBeenLastCalledWith(7);

		await userEvent.tab();

		await expect(input).toHaveValue('7');
	}
};

const Controlled = (args: Story['args']) => {
	const [value, setValue] = useState<number | null>(1200);

	return (
		<div style={{ display: 'grid', gap: '1rem' }}>
			<InputInteger {...args} thousandSeparator value={value} onValueChange={setValue} />
			<button type="button" onClick={() => setValue(null)}>
				Clear
			</button>
			<output>{String(value)}</output>
		</div>
	);
};

/** A controlled field shows its `value` formatted, and `null` clears it. */
export const ControlledValue: Story = {
	tags: testOnly,
	render: args => <Controlled {...args} />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Employees' });

		await expect(input).toHaveValue('1,200');

		await userEvent.type(input, '5');
		await expect(canvas.getByRole('status')).toHaveTextContent('12005');

		await userEvent.click(canvas.getByRole('button', { name: 'Clear' }));

		await expect(input).toHaveValue('');
		await expect(canvas.getByRole('status')).toHaveTextContent('null');
	}
};

/** A `FieldText` names the input, describes it and passes its states. */
export const TakesTheFieldWiring: Story = {
	tags: testOnly,
	render: args => (
		<FieldText required invalid>
			<Label>Years in business</Label>
			<InputInteger {...args} aria-label={undefined} />
			<Field.Description>Whole years since the agency opened.</Field.Description>
		</FieldText>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Years in business' });

		await expect(input).toBeRequired();
		await expect(input).toHaveAttribute('aria-invalid', 'true');
		await expect(input).toHaveAccessibleDescription('Whole years since the agency opened.');
	}
};
