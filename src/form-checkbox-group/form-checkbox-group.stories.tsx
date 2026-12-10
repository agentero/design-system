import type { Meta, StoryObj } from '@storybook/react-vite';
import { type UseFormProps, useForm } from 'react-hook-form';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { FormCheckboxGroup } from '.';
import { Button } from '../button';
import { CheckboxGroup } from '../checkbox-group';
import { Field } from '../field';
import { Form } from '../form';

/**
 * FormCheckboxGroup is a complete checkbox group field bound to one
 * react-hook-form value: a title, its helper text, the options and the
 * validation error, wired through `useController`. It renders inside a
 * `Form.Root`, needs only a `name`, and takes the options as children
 * (`CheckboxGroup.Item`). The form stores the checked options' `value`s.
 */
const meta = {
	title: 'Components/FormCheckboxGroup',
	component: FormCheckboxGroup,
	tags: ['autodocs'],
	argTypes: {
		// The form the story renders owns the path: changing it would unbind the field.
		name: { control: false },
		children: { control: false },
		label: { control: 'text' },
		description: { control: 'text' },
		tooltip: { control: 'text' },
		required: { control: 'boolean' },
		optional: { control: 'boolean' },
		disabled: { control: 'boolean' },
		readOnly: { control: 'boolean' }
	},
	args: {
		name: 'lines',
		label: 'Lines of business',
		description: 'The lines the agency writes.',
		required: true,
		optional: false,
		disabled: false,
		readOnly: false,
		children: null
	}
} satisfies Meta<typeof FormCheckboxGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

// The story with no play is the one the controls and the Docs page drive; the
// hidden ones below it check, submit and reset, and run as tests only.
const testOnly = ['!dev', '!autodocs', '!manifest'];

const onSubmit = fn();

type LinesValues = {
	lines: string[];
};

const lineOptions = (
	<>
		<CheckboxGroup.Item value="home">Home</CheckboxGroup.Item>
		<CheckboxGroup.Item value="auto">Auto</CheckboxGroup.Item>
		<CheckboxGroup.Item value="umbrella">Umbrella</CheckboxGroup.Item>
	</>
);

const LinesForm = ({
	lines = [],
	mode,
	resettable,
	...args
}: Partial<Story['args']> & {
	lines?: string[];
	mode?: UseFormProps['mode'];
	resettable?: boolean;
}) => {
	const methods = useForm<LinesValues>({ defaultValues: { lines }, mode });

	return (
		<Form.Root
			methods={methods}
			onSubmit={onSubmit}
			aria-label="Agency"
			className="flex max-w-112 flex-col items-start gap-7">
			<FormCheckboxGroup
				label="Lines of business"
				rules={{ required: 'Choose at least one line.' }}
				{...args}
				name="lines">
				{lineOptions}
			</FormCheckboxGroup>
			<div className="flex gap-2">
				<Button type="submit">Save</Button>
				{resettable && (
					<>
						<Button
							type="button"
							variant="secondary"
							onClick={() => methods.reset({ lines: ['home', 'umbrella'] })}>
							Load saved lines
						</Button>
						<Button type="button" variant="secondary" onClick={() => methods.reset({ lines: [] })}>
							Clear
						</Button>
					</>
				)}
			</div>
		</Form.Root>
	);
};

/**
 * The field consumers write: a `name`, a title, the options as children and
 * the validation rule. Saving with nothing checked shows the error under the
 * options; the form receives the checked options' `value`s, not their labels.
 *
 * @summary Required group submitting the checked values
 */
export const Default: Story = {
	// The controls drive the field; the form owns the path, the value and the rule.
	render: args => <LinesForm {...args} />
};

/**
 * Saving with nothing checked shows the error under the options and marks
 * every checkbox invalid; a check clears both, and `onSubmit` receives the
 * checked values.
 */
export const ValidatesOnSubmit: Story = {
	tags: testOnly,
	render: () => <LinesForm required description="The lines the agency writes." />,
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const group = canvas.getByRole('group', { name: 'Lines of business' });
		const save = canvas.getByRole('button', { name: 'Save' });

		await expect(group).toHaveAccessibleDescription('The lines the agency writes.');

		await userEvent.click(save);

		await expect(await canvas.findByRole('alert')).toHaveTextContent('Choose at least one line.');
		await expect(canvas.getByRole('checkbox', { name: 'Home' })).toHaveAttribute(
			'aria-invalid',
			'true'
		);
		await expect(group).toHaveAccessibleDescription(
			'The lines the agency writes. Choose at least one line.'
		);
		await expect(onSubmit).not.toHaveBeenCalled();

		await userEvent.click(canvas.getByRole('checkbox', { name: 'Umbrella' }));
		await userEvent.click(canvas.getByRole('checkbox', { name: 'Home' }));
		await waitFor(() => expect(canvas.queryByRole('alert')).not.toBeInTheDocument());

		await userEvent.click(save);

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ lines: ['umbrella', 'home'] }, expect.anything())
		);
	}
};

/** `reset` checks the values it writes, and `[]` clears them. */
export const ResetMovesSelection: Story = {
	tags: testOnly,
	render: () => <LinesForm lines={['auto']} resettable />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('checkbox', { name: 'Auto' })).toBeChecked();

		await userEvent.click(canvas.getByRole('button', { name: 'Load saved lines' }));
		await waitFor(() => expect(canvas.getByRole('checkbox', { name: 'Umbrella' })).toBeChecked());
		await expect(canvas.getByRole('checkbox', { name: 'Home' })).toBeChecked();
		await expect(canvas.getByRole('checkbox', { name: 'Auto' })).not.toBeChecked();

		await userEvent.click(canvas.getByRole('button', { name: 'Clear' }));
		await waitFor(() =>
			expect(canvas.queryByRole('checkbox', { checked: true })).not.toBeInTheDocument()
		);
	}
};

/**
 * `disabled` disables every option and `readOnly` stops the checks from
 * changing; both values still reach `onSubmit`, unlike with react-hook-form's
 * own `disabled` option, which drops it.
 */
export const SubmitsDisabledAndReadOnly: Story = {
	tags: testOnly,
	render: () => {
		const methods = useForm<{ lines: string[]; states: string[] }>({
			defaultValues: { lines: ['home'], states: ['ca'] }
		});

		return (
			<Form.Root methods={methods} onSubmit={onSubmit} aria-label="Agency">
				<Field.Group>
					<FormCheckboxGroup name="lines" label="Lines of business" disabled>
						{lineOptions}
					</FormCheckboxGroup>
					<FormCheckboxGroup name="states" label="States" readOnly>
						<CheckboxGroup.Item value="ca">California</CheckboxGroup.Item>
						<CheckboxGroup.Item value="tx">Texas</CheckboxGroup.Item>
					</FormCheckboxGroup>
				</Field.Group>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('checkbox', { name: 'Auto' })).toBeDisabled();
		// A press on a disabled option keeps the focus where it was instead of
		// dropping it on <body>.
		await expect(
			canvas
				.getByText('Auto')
				.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }))
		).toBe(false);
		await expect(
			canvas.getByRole('group', { name: 'Lines of business' }).closest('[data-slot=field]')
		).toHaveAttribute('data-disabled');

		await userEvent.click(canvas.getByRole('checkbox', { name: 'Texas' }));
		await expect(canvas.getByRole('checkbox', { name: 'Texas' })).not.toBeChecked();

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ lines: ['home'], states: ['ca'] }, expect.anything())
		);
	}
};

const onLinesChange = fn();

/**
 * `checkboxGroupProps` reach the group. `onValueChange` runs after
 * react-hook-form's, so the form already holds the new value when it runs, and
 * an `aria-describedby` on the group joins the field's description instead of
 * replacing it.
 */
export const PropsChaining: Story = {
	tags: testOnly,
	render: () => {
		const methods = useForm<LinesValues>({ defaultValues: { lines: [] } });

		return (
			<Form.Root methods={methods} aria-label="Agency" className="flex flex-col gap-7">
				<p id="lines-appointments-note" className="text-sm">
					Each line needs its own appointment.
				</p>
				<FormCheckboxGroup<LinesValues>
					name="lines"
					label="Lines of business"
					description="The lines the agency writes."
					checkboxGroupProps={{
						orientation: 'horizontal',
						onValueChange: value => onLinesChange(value, methods.getValues('lines')),
						'aria-describedby': 'lines-appointments-note'
					}}>
					{lineOptions}
				</FormCheckboxGroup>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onLinesChange.mockClear();
		const canvas = within(canvasElement);
		const group = canvas.getByRole('group', { name: 'Lines of business' });

		await expect(group).toHaveAttribute('data-orientation', 'horizontal');
		await expect(group).toHaveAccessibleDescription(
			'The lines the agency writes. Each line needs its own appointment.'
		);

		await userEvent.click(canvas.getByRole('checkbox', { name: 'Auto' }));

		await waitFor(() => expect(onLinesChange).toHaveBeenCalledWith(['auto'], ['auto']));
	}
};

type AppointmentValues = {
	carrier: string[];
	lines: string[];
};

/**
 * react-hook-form's `ref` reaches the group, so a failed submit focuses the
 * first enabled checkbox of the first invalid group.
 */
export const FocusOnError: Story = {
	tags: testOnly,
	render: () => {
		const methods = useForm<AppointmentValues>({
			defaultValues: { carrier: ['acme'], lines: [] }
		});

		return (
			<Form.Root methods={methods} onSubmit={onSubmit} aria-label="Appointment">
				<Field.Group>
					<FormCheckboxGroup<AppointmentValues> name="carrier" label="Carriers">
						<CheckboxGroup.Item value="acme">Acme Mutual</CheckboxGroup.Item>
						<CheckboxGroup.Item value="harbor">Harbor Insurance</CheckboxGroup.Item>
					</FormCheckboxGroup>
					<FormCheckboxGroup<AppointmentValues>
						name="lines"
						label="Lines of business"
						required
						rules={{ required: 'Choose at least one line.' }}>
						<CheckboxGroup.Item value="home" disabled>
							Home
						</CheckboxGroup.Item>
						<CheckboxGroup.Item value="auto">Auto</CheckboxGroup.Item>
					</FormCheckboxGroup>
				</Field.Group>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() => expect(canvas.getByRole('checkbox', { name: 'Auto' })).toHaveFocus());
		await expect(onSubmit).not.toHaveBeenCalled();
	}
};

/**
 * In a form that validates on blur, moving between the options does not count
 * as leaving the field, whether by Tab or by a press on an option's text or
 * box. The rule runs once the focus leaves the group.
 */
export const ValidatesOnLeave: Story = {
	tags: testOnly,
	render: () => (
		<LinesForm
			mode="onBlur"
			rules={{ validate: value => !value.includes('umbrella') || 'Umbrella is not offered.' }}
		/>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const error = () => canvasElement.querySelector('[data-slot=field-error]');

		await userEvent.click(canvas.getByRole('checkbox', { name: 'Home' }));

		// A browser blurs the checkbox on the press, before the click; user-event
		// does not, so the press is dispatched by hand: the focus must already be
		// on the option pressed, never outside the group.
		const umbrella = canvas.getByText('Umbrella');
		umbrella.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
		await expect(canvas.getByRole('checkbox', { name: 'Umbrella' })).toHaveFocus();
		await userEvent.click(umbrella);
		await expect(canvas.getByRole('checkbox', { name: 'Umbrella' })).toBeChecked();
		await expect(error()).toBeNull();

		// The same on the box, which Safari never focuses on a click.
		const auto = canvas.getByRole('checkbox', { name: 'Auto' });
		auto.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
		await expect(auto).toHaveFocus();
		await userEvent.click(auto);
		await expect(error()).toBeNull();

		await userEvent.tab();
		await expect(error()).toBeNull();

		await userEvent.tab();
		await expect(await canvas.findByRole('alert')).toHaveTextContent('Umbrella is not offered.');
	}
};
