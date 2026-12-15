import { useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { type UseFormProps, useForm } from 'react-hook-form';
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test';

import { FormCombobox, type FormComboboxItem } from '.';
import { Button } from '../button';
import { Form } from '../form';

/**
 * FormCombobox is a complete combobox field bound to one react-hook-form
 * value: label, `Combobox`, helper text and validation error in the standard
 * order, wired through `useController`. It renders inside a `Form.Root`, needs
 * only a `name` and the `items`, and filters them as the user types. The form
 * stores the picked item's `value`; the input shows its `label`.
 */
const meta = {
	title: 'Components/FormCombobox',
	component: FormCombobox,
	tags: ['autodocs'],
	argTypes: {
		// The form the story renders owns the path: changing it would unbind the field.
		name: { control: false },
		items: { control: false },
		orientation: { control: false },
		label: { control: 'text' },
		description: { control: 'text' },
		tooltip: { control: 'text' },
		emptyMessage: { control: 'text' },
		required: { control: 'boolean' },
		optional: { control: 'boolean' },
		disabled: { control: 'boolean' },
		readOnly: { control: 'boolean' }
	},
	args: {
		name: 'carrier',
		label: 'Carrier',
		description: 'The carrier that wrote the policy.',
		required: true,
		optional: false,
		disabled: false,
		readOnly: false,
		items: []
	}
} satisfies Meta<typeof FormCombobox>;

export default meta;

type Story = StoryObj<typeof meta>;

// The story with no play is the one the controls and the Docs page drive; the
// hidden ones below it pick, submit and reset, and run as tests only.
const testOnly = ['!dev', '!autodocs', '!manifest'];

const onSubmit = fn();

type PolicyValues = {
	carrier: string;
};

const carriers: FormComboboxItem[] = [
	{ value: 'acme', label: 'Acme Insurance' },
	{ value: 'anchor', label: 'Anchor Brokers' },
	{ value: 'beacon', label: 'Beacon Risk' },
	{ value: 'cardinal', label: 'Cardinal Agency' }
];

const PolicyForm = ({
	carrier = '',
	formLabel = 'Policy',
	mode,
	resettable,
	...args
}: Partial<Story['args']> & {
	carrier?: string;
	formLabel?: string;
	mode?: UseFormProps['mode'];
	resettable?: boolean;
}) => {
	const methods = useForm<PolicyValues>({ defaultValues: { carrier }, mode });

	return (
		<Form.Root
			methods={methods}
			onSubmit={onSubmit}
			aria-label={formLabel}
			className="flex max-w-112 flex-col items-start gap-7">
			<FormCombobox
				label="Carrier"
				rules={{ required: 'Pick a carrier.' }}
				inputProps={{ placeholder: 'Search carriers' }}
				{...args}
				name="carrier"
				items={carriers}
			/>
			<div className="flex gap-2">
				<Button type="submit">Save</Button>
				{resettable && (
					<>
						<Button
							type="button"
							variant="secondary"
							onClick={() => methods.reset({ carrier: 'cardinal' })}>
							Load saved carrier
						</Button>
						<Button
							type="button"
							variant="secondary"
							onClick={() => methods.reset({ carrier: '' })}>
							Start over
						</Button>
					</>
				)}
			</div>
		</Form.Root>
	);
};

const pick = async (input: HTMLElement, option: string) => {
	await userEvent.click(input);
	await userEvent.click(await screen.findByRole('option', { name: option }));
	await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
};

/**
 * The field consumers write: a `name`, a label, the `items` and the
 * validation rule. Typing filters the list; saving with nothing picked shows
 * the error, and the form receives the picked item's `value`, not its label.
 *
 * @summary Required combobox submitting the picked value
 */
export const Default: Story = {
	// The controls drive the field; the form owns the path, the items and the rule.
	render: args => <PolicyForm {...args} />
};

/**
 * Saving with nothing picked shows the error, marks the input invalid and
 * focuses it; a pick clears both, and `onSubmit` receives the item's `value`.
 * The native form data carries the same value.
 */
export const ValidatesOnSubmit: Story = {
	tags: testOnly,
	render: () => <PolicyForm required description="The carrier that wrote the policy." />,
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByRole('combobox', { name: 'Carrier' });
		const save = canvas.getByRole('button', { name: 'Save' });

		await expect(input).toBeRequired();
		await expect(input).toHaveAccessibleDescription('The carrier that wrote the policy.');

		await userEvent.click(save);

		await expect(await canvas.findByRole('alert')).toHaveTextContent('Pick a carrier.');
		await expect(input).toHaveAttribute('aria-invalid', 'true');
		await expect(input).toHaveAccessibleDescription(
			'The carrier that wrote the policy. Pick a carrier.'
		);
		await expect(input).toHaveFocus();
		await expect(onSubmit).not.toHaveBeenCalled();

		await userEvent.type(input, 'bea');
		await expect(screen.getAllByRole('option')).toHaveLength(1);
		await userEvent.click(screen.getByRole('option', { name: 'Beacon Risk' }));

		await expect(input).toHaveValue('Beacon Risk');
		await waitFor(() => expect(canvas.queryByRole('alert')).not.toBeInTheDocument());
		const form = canvas.getByRole('form', { name: 'Policy' }) as HTMLFormElement;
		await expect(new FormData(form).get('carrier')).toBe('beacon');

		await userEvent.click(save);

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ carrier: 'beacon' }, expect.anything())
		);
	}
};

/**
 * A value the form starts with shows its label. The clear button, which
 * `inputProps.showClear` adds, stores `''`, which `rules.required` rejects on
 * the next submit.
 */
export const ClearsToEmpty: Story = {
	tags: testOnly,
	render: () => (
		<PolicyForm carrier="anchor" inputProps={{ placeholder: 'Search carriers', showClear: true }} />
	),
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByRole('combobox', { name: 'Carrier' });
		await expect(input).toHaveValue('Anchor Brokers');

		await userEvent.click(canvas.getByRole('button', { name: 'Clear' }));
		await expect(input).toHaveValue('');

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));
		await expect(await canvas.findByRole('alert')).toHaveTextContent('Pick a carrier.');
		await expect(onSubmit).not.toHaveBeenCalled();
	}
};

/**
 * A value in `useForm`'s `defaultValues` shows its label in the input.
 * `reset` (and `setValue`) moves the field: the input shows the new value's
 * label, or empties for an empty value.
 *
 * @summary Default value, reset to another value and to empty
 */
export const WithDefaultValue: Story = {
	render: () => <PolicyForm resettable carrier="acme" />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('combobox', { name: 'Carrier' });

		await expect(input).toHaveValue('Acme Insurance');
		await expect(canvas.getByRole('button', { name: 'Show options' })).toBeInTheDocument();
		await userEvent.click(canvas.getByRole('button', { name: 'Load saved carrier' }));
		await expect(input).toHaveValue('Cardinal Agency');

		await userEvent.click(canvas.getByRole('button', { name: 'Start over' }));
		await expect(input).toHaveValue('');

		await pick(input, 'Beacon Risk');
		await expect(input).toHaveValue('Beacon Risk');
	}
};

/**
 * In a form that validates on blur, opening the list, picking from it and
 * pressing the clear button do not count as leaving the field. The rule runs
 * once the focus leaves it.
 */
export const ValidatesOnLeave: Story = {
	tags: testOnly,
	render: () => (
		<PolicyForm
			mode="onBlur"
			rules={{ validate: value => value !== 'anchor' || 'Anchor Brokers is not appointed.' }}
			inputProps={{ placeholder: 'Search carriers', showClear: true }}
		/>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('combobox', { name: 'Carrier' });

		await pick(input, 'Anchor Brokers');
		await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();

		await userEvent.click(canvas.getByRole('button', { name: 'Clear' }));
		await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();

		await pick(input, 'Anchor Brokers');
		// A press on the empty message focuses the list, which is still the field.
		await userEvent.type(input, 'zzz');
		await userEvent.click(await screen.findByText('No options found'));
		await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();

		await userEvent.keyboard('{Escape}');
		await userEvent.tab();
		await expect(await canvas.findByRole('alert')).toHaveTextContent(
			'Anchor Brokers is not appointed.'
		);
	}
};

const RebuiltItemsForm = () => {
	const methods = useForm<PolicyValues>({ defaultValues: { carrier: '' } });
	const [, setQuery] = useState('');

	return (
		<Form.Root
			methods={methods}
			onSubmit={onSubmit}
			aria-label="Policy"
			className="flex max-w-112 flex-col items-start gap-7">
			<FormCombobox
				name="carrier"
				label="Carrier"
				items={carriers.map(carrier => ({ ...carrier }))}
				comboboxProps={{ onInputValueChange: setQuery }}
			/>
		</Form.Root>
	);
};

/**
 * Items rebuilt on every render, as a `map` inline builds them, keep what the
 * user types after a pick: the input shows the query, not the picked label
 * written back on each keystroke.
 */
export const KeepsTheQueryWithRebuiltItems: Story = {
	tags: testOnly,
	render: () => <RebuiltItemsForm />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('combobox', { name: 'Carrier' });

		await pick(input, 'Acme Insurance');
		await expect(input).toHaveValue('Acme Insurance');

		await userEvent.tripleClick(input);
		await userEvent.keyboard('bea');
		await expect(input).toHaveValue('bea');
		await expect(await screen.findByRole('option', { name: 'Beacon Risk' })).toBeInTheDocument();
	}
};

/**
 * A `disabled` or `readOnly` field keeps its value in the submitted data and
 * skips its rules. Read-only still opens the list but keeps the value on a
 * pick.
 *
 * @summary Disabled and read-only fields submitting their value
 */
export const DisabledAndReadOnly: Story = {
	render: () => (
		<div className="flex flex-col gap-10">
			<PolicyForm disabled carrier="beacon" formLabel="Disabled policy" />
			<PolicyForm readOnly carrier="acme" formLabel="Read-only policy" />
		</div>
	),
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);
		const disabledForm = within(canvas.getByRole('form', { name: 'Disabled policy' }));
		const readOnlyForm = within(canvas.getByRole('form', { name: 'Read-only policy' }));

		const disabledInput = disabledForm.getByRole('combobox', { name: 'Carrier' });
		await expect(disabledInput).toBeDisabled();
		await expect(disabledInput).toHaveValue('Beacon Risk');
		await userEvent.click(disabledForm.getByRole('button', { name: 'Save' }));
		await waitFor(() =>
			expect(onSubmit).toHaveBeenLastCalledWith({ carrier: 'beacon' }, expect.anything())
		);

		const readOnlyInput = readOnlyForm.getByRole('combobox', { name: 'Carrier' });
		await expect(readOnlyInput).toHaveAttribute('readonly');
		await expect(readOnlyForm.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument();
		await userEvent.click(readOnlyInput);
		await userEvent.click(await screen.findByRole('option', { name: 'Beacon Risk' }));
		await expect(readOnlyInput).toHaveValue('Acme Insurance');
		await userEvent.keyboard('{Escape}');
		await userEvent.click(readOnlyForm.getByRole('button', { name: 'Save' }));
		await waitFor(() =>
			expect(onSubmit).toHaveBeenLastCalledWith({ carrier: 'acme' }, expect.anything())
		);
	}
};

const onValueChange = fn();
const onBlur = fn();

/**
 * Handlers passed through `comboboxProps` and `inputProps` run after
 * react-hook-form's, and the input's `aria-describedby` ids join the ones the
 * field wires. The list is named after the label, text or not.
 */
export const PropsChaining: Story = {
	tags: testOnly,
	render: () => (
		<>
			<p id="carrier-note">Only appointed carriers are listed.</p>
			<PolicyForm
				label={<span>Carrier</span>}
				description="The carrier that wrote the policy."
				comboboxProps={{ onValueChange }}
				inputProps={{ onBlur, 'aria-describedby': 'carrier-note', variant: 'select' }}
			/>
		</>
	),
	play: async ({ canvasElement }) => {
		onValueChange.mockClear();
		onBlur.mockClear();
		const canvas = within(canvasElement);
		const input = canvas.getByRole('combobox', { name: 'Carrier' });

		await expect(input).toHaveAccessibleDescription(
			'The carrier that wrote the policy. Only appointed carriers are listed.'
		);

		await userEvent.click(canvas.getByRole('button', { name: 'Show options' }));
		await expect(await screen.findByRole('listbox', { name: 'Carrier' })).toBeInTheDocument();
		await userEvent.click(screen.getByRole('option', { name: 'Cardinal Agency' }));
		await expect(onValueChange).toHaveBeenCalledWith(
			{ value: 'cardinal', label: 'Cardinal Agency' },
			expect.anything()
		);

		await userEvent.tab();
		await expect(onBlur).toHaveBeenCalled();
	}
};
