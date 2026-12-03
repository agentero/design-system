import type { Meta, StoryObj } from '@storybook/react-vite';
import { type UseFormProps, useForm } from 'react-hook-form';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { FormInteger } from '.';
import { Button } from '../button';
import { Field } from '../field';
import { Form } from '../form';

/**
 * FormInteger is a complete whole-number field bound to one react-hook-form
 * value: label, `InputInteger`, helper text and validation error in the
 * standard order, wired through `useController`. It renders inside a
 * `Form.Root` and needs only a `name`. The form stores a number, or `null`
 * when the field is empty.
 *
 * It is `FormText` with an `InputInteger` in place of the `Input`: same props,
 * same layout, same wiring. `maxNumber` and the formatting go in `inputProps`.
 */
const meta = {
	title: 'Components/FormInteger',
	component: FormInteger,
	tags: ['autodocs'],
	argTypes: {
		// The form the story renders owns the path: changing it would unbind the field.
		name: { control: false },
		orientation: {
			control: 'radio',
			options: ['vertical', 'horizontal', 'responsive']
		},
		label: { control: 'text' },
		description: { control: 'text' },
		tooltip: { control: 'text' },
		required: { control: 'boolean' },
		optional: { control: 'boolean' },
		disabled: { control: 'boolean' },
		readOnly: { control: 'boolean' }
	},
	args: {
		name: 'lossRatio',
		label: 'Loss ratio',
		description: 'Losses divided by premium, as a percentage.',
		orientation: 'vertical',
		required: true,
		optional: false,
		disabled: false,
		readOnly: false
	}
} satisfies Meta<typeof FormInteger>;

export default meta;

type Story = StoryObj<typeof meta>;

// The stories with no play are the ones the controls and the Docs page drive;
// the hidden ones below them type, submit and reset, and run as tests only.
const testOnly = ['!dev', '!autodocs', '!manifest'];

const onSubmit = fn();

type CarrierValues = {
	lossRatio: number | null;
};

const CarrierForm = ({
	lossRatio = null,
	mode,
	resettable,
	...args
}: Partial<Story['args']> & {
	lossRatio?: number | null;
	mode?: UseFormProps['mode'];
	resettable?: boolean;
}) => {
	const methods = useForm<CarrierValues>({ defaultValues: { lossRatio }, mode });

	return (
		<Form.Root
			methods={methods}
			onSubmit={onSubmit}
			aria-label="Top carrier"
			className="flex flex-col items-start gap-7">
			<FormInteger
				label="Loss ratio"
				rules={{ required: 'Enter the loss ratio.' }}
				inputProps={{ maxNumber: 100, placeholder: '0' }}
				{...args}
				name="lossRatio"
			/>
			<div className="flex gap-2">
				<Button type="submit">Save</Button>
				{resettable && (
					<Button
						type="button"
						variant="secondary"
						onClick={() => methods.reset({ lossRatio: 35 })}>
						Load last year
					</Button>
				)}
			</div>
		</Form.Root>
	);
};

/**
 * The field consumers write: a `name`, a `label`, the maximum in
 * `inputProps.maxNumber` and the validation rule. The form receives a number;
 * saving with the field empty fails `rules.required`.
 *
 * @summary Required whole number, capped while typing
 */
export const Default: Story = {
	// The controls drive the field; the form owns the path, the value and the rule.
	render: args => <CarrierForm {...args} />
};

/**
 * A form editing a stored record starts the value from the number it holds.
 * "Load last year" resets the form to another number, which the field shows.
 *
 * @summary Number written by the form, through defaultValues and reset
 */
export const WithDefaultValue: Story = {
	args: { required: false },
	render: args => <CarrierForm {...args} rules={{}} lossRatio={27} resettable />
};

type BookValues = {
	policies: number | null;
};

/**
 * `thousandSeparator` groups the digits on screen; the form still stores
 * `1234567`.
 *
 * @summary Grouped digits on screen, a number in the form
 */
export const ThousandSeparator: Story = {
	render: () => {
		const methods = useForm<BookValues>({ defaultValues: { policies: 1250 } });

		return (
			<Form.Root methods={methods} aria-label="Book">
				<FormInteger
					name="policies"
					label="Policies in force"
					inputProps={{ thousandSeparator: true }}
				/>
			</Form.Root>
		);
	}
};

/**
 * Saving empty shows the error and marks the input; typing clears both, and
 * `onSubmit` receives the number, not the text.
 */
export const ValidatesOnSubmit: Story = {
	tags: testOnly,
	render: () => <CarrierForm required />,
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Loss ratio' });
		const save = canvas.getByRole('button', { name: 'Save' });

		await expect(input).toHaveAttribute('name', 'lossRatio');
		await expect(input).toHaveAttribute('inputmode', 'numeric');
		await expect(input).toBeRequired();

		await userEvent.click(save);

		await expect(await canvas.findByRole('alert')).toHaveTextContent('Enter the loss ratio.');
		await expect(input).toHaveAttribute('aria-invalid', 'true');
		await expect(onSubmit).not.toHaveBeenCalled();

		await userEvent.type(input, '27');
		await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());

		await userEvent.click(save);

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ lossRatio: 27 }, expect.anything())
		);
	}
};

/** `0` is a value: it passes `rules.required` and reaches the form as `0`. */
export const ZeroIsAValue: Story = {
	tags: testOnly,
	render: () => <CarrierForm />,
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		await userEvent.type(canvas.getByRole('textbox', { name: 'Loss ratio' }), '0');
		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({ lossRatio: 0 }, expect.anything()));
	}
};

/** Emptying a filled field stores `null`, so `rules.required` fails again. */
export const EmptiesToNull: Story = {
	tags: testOnly,
	render: () => <CarrierForm lossRatio={27} />,
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Loss ratio' });

		await expect(input).toHaveValue('27');

		await userEvent.clear(input);
		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await expect(await canvas.findByRole('alert')).toHaveTextContent('Enter the loss ratio.');
		await expect(onSubmit).not.toHaveBeenCalled();
	}
};

/**
 * `inputProps.maxNumber` drops the keystroke that would exceed it, while
 * `rules.min` compares the number on submit.
 */
export const BoundsTheNumber: Story = {
	tags: testOnly,
	render: () => <CarrierForm rules={{ min: { value: 5, message: 'Enter at least 5.' } }} />,
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Loss ratio' });

		await userEvent.type(input, '150');
		await expect(input).toHaveValue('15');

		await userEvent.clear(input);
		await userEvent.type(input, '3');
		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await expect(await canvas.findByRole('alert')).toHaveTextContent('Enter at least 5.');
		await expect(onSubmit).not.toHaveBeenCalled();
	}
};

/** `reset` writes a number, which the field shows, and the form keeps it. */
export const ResetWritesANumber: Story = {
	tags: testOnly,
	render: () => <CarrierForm lossRatio={27} resettable />,
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Loss ratio' });

		await userEvent.click(canvas.getByRole('button', { name: 'Load last year' }));
		await expect(input).toHaveValue('35');

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ lossRatio: 35 }, expect.anything())
		);
	}
};

const onValidate = fn(() => true);

/**
 * In a form validating on blur, the rule runs when the focus leaves the field
 * and reads the number, with the zeros typed in front already dropped.
 */
export const ValidatesOnBlur: Story = {
	tags: testOnly,
	render: () => <CarrierForm mode="onBlur" rules={{ validate: onValidate }} />,
	play: async ({ canvasElement }) => {
		onValidate.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Loss ratio' });

		await userEvent.type(input, '007');
		await userEvent.tab();

		await expect(input).toHaveValue('7');
		await waitFor(() => expect(onValidate).toHaveBeenLastCalledWith(7, expect.anything()));
	}
};

/**
 * `disabled` disables the input and marks the field, and the value still
 * reaches `onSubmit`.
 */
export const DisabledStillSubmits: Story = {
	tags: testOnly,
	render: () => <CarrierForm disabled lossRatio={27} />,
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Loss ratio' });

		await expect(input).toBeDisabled();
		await expect(input.closest('[data-slot=field]')).toHaveAttribute('data-disabled');

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ lossRatio: 27 }, expect.anything())
		);
	}
};

const onOwnChange = fn();

/**
 * `inputProps` reach the input: a consumer `onChange` runs after
 * react-hook-form's, so the form already holds the number, and `size` sets
 * the input's size.
 */
export const InputPropsChaining: Story = {
	tags: testOnly,
	render: () => {
		const methods = useForm<BookValues>({ defaultValues: { policies: null } });

		return (
			<Form.Root methods={methods} aria-label="Book">
				<FormInteger
					name="policies"
					label="Policies in force"
					inputProps={{
						thousandSeparator: true,
						size: 'lg',
						onChange: event => onOwnChange(methods.getValues('policies'), event.target.value)
					}}
				/>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onOwnChange.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Policies in force' });

		await expect(input).toHaveAttribute('data-size', 'lg');

		await userEvent.type(input, '1234');

		await expect(onOwnChange).toHaveBeenLastCalledWith(1234, '1,234');
	}
};

type SplitValues = {
	agentSplit: number | null;
	agencySplit: number | null;
};

/**
 * react-hook-form's `ref` reaches the `<input>`, so the focus moves to the
 * first invalid field after submit.
 */
export const FocusOnError: Story = {
	tags: testOnly,
	render: () => {
		const methods = useForm<SplitValues>({ defaultValues: { agentSplit: 60, agencySplit: null } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Book split"
				className="flex flex-col items-start gap-7">
				<Field.Group>
					<FormInteger name="agentSplit" label="Agent split" />
					<FormInteger
						name="agencySplit"
						label="Agency split"
						required
						rules={{ required: 'Enter the agency split.' }}
					/>
				</Field.Group>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() =>
			expect(canvas.getByRole('textbox', { name: 'Agency split' })).toHaveFocus()
		);
		await expect(onSubmit).not.toHaveBeenCalled();
	}
};
