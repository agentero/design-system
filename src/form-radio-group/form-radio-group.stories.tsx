import type { Meta, StoryObj } from '@storybook/react-vite';
import { type UseFormProps, useForm } from 'react-hook-form';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { FormRadioGroup } from '.';
import { Button } from '../button';
import { Field } from '../field';
import { Form } from '../form';
import { RadioGroup } from '../radio-group';

/**
 * FormRadioGroup is a complete radio group field bound to one react-hook-form
 * value: a title, its helper text, the options and the validation error,
 * wired through `useController`. It renders inside a `Form.Root`, needs only a
 * `name`, and takes the options as children (`RadioGroup.Item`). The form
 * stores the picked option's `value`; an empty value leaves every option
 * unselected.
 */
const meta = {
	title: 'Components/FormRadioGroup',
	component: FormRadioGroup,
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
		name: 'plan',
		label: 'Payment plan',
		description: 'Charged on the policy start date.',
		required: true,
		optional: false,
		disabled: false,
		readOnly: false,
		children: null
	}
} satisfies Meta<typeof FormRadioGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

// The stories with no play are the ones the controls and the Docs page drive;
// the hidden ones below them pick, submit and reset, and run as tests only.
const testOnly = ['!dev', '!autodocs', '!manifest'];

const onSubmit = fn();

type PlanValues = {
	plan: string | null;
};

const planOptions = (
	<>
		<RadioGroup.Item value="monthly">Monthly</RadioGroup.Item>
		<RadioGroup.Item value="quarterly">Quarterly</RadioGroup.Item>
		<RadioGroup.Item value="annual">Annual</RadioGroup.Item>
	</>
);

const PlanForm = ({
	plan = null,
	mode,
	resettable,
	...args
}: Partial<Story['args']> & {
	plan?: string | null;
	mode?: UseFormProps['mode'];
	resettable?: boolean;
}) => {
	const methods = useForm<PlanValues>({ defaultValues: { plan }, mode });

	return (
		<Form.Root
			methods={methods}
			onSubmit={onSubmit}
			aria-label="Policy"
			className="flex max-w-112 flex-col items-start gap-7">
			<FormRadioGroup
				label="Payment plan"
				rules={{ required: 'Choose a payment plan.' }}
				{...args}
				name="plan">
				{planOptions}
			</FormRadioGroup>
			<div className="flex gap-2">
				<Button type="submit">Save</Button>
				{resettable && (
					<>
						<Button
							type="button"
							variant="secondary"
							onClick={() => methods.reset({ plan: 'annual' })}>
							Load saved plan
						</Button>
						<Button type="button" variant="secondary" onClick={() => methods.reset({ plan: null })}>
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
 * the validation rule. Saving with nothing picked shows the error under the
 * options; the form receives the picked option's `value`, not its label.
 *
 * @summary Required group submitting the picked value
 */
export const Default: Story = {
	// The controls drive the field; the form owns the path, the value and the rule.
	render: args => <PlanForm {...args} />
};

/**
 * A few short options side by side, through `radioGroupProps.orientation`.
 *
 * @summary Options in a row
 */
export const Horizontal: Story = {
	args: {
		required: false,
		optional: true,
		tooltip: 'You can change it at renewal.',
		radioGroupProps: { orientation: 'horizontal' }
	},
	render: args => <PlanForm {...args} rules={{}} />
};

/**
 * Saving with nothing picked shows the error under the options and marks the
 * group invalid; a pick clears both, and `onSubmit` receives its `value`.
 */
export const ValidatesOnSubmit: Story = {
	tags: testOnly,
	render: () => <PlanForm required description="Charged on the policy start date." />,
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const group = canvas.getByRole('radiogroup', { name: 'Payment plan' });
		const save = canvas.getByRole('button', { name: 'Save' });

		await expect(group).toHaveAttribute('aria-required', 'true');
		await expect(group).toHaveAccessibleDescription('Charged on the policy start date.');

		await userEvent.click(save);

		await expect(await canvas.findByRole('alert')).toHaveTextContent('Choose a payment plan.');
		await expect(group).toHaveAttribute('aria-invalid', 'true');
		await expect(group).toHaveAccessibleDescription(
			'Charged on the policy start date. Choose a payment plan.'
		);
		await expect(onSubmit).not.toHaveBeenCalled();

		await userEvent.click(canvas.getByRole('radio', { name: 'Annual' }));
		await waitFor(() => expect(canvas.queryByRole('alert')).not.toBeInTheDocument());

		await userEvent.click(save);

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ plan: 'annual' }, expect.anything())
		);
	}
};

/** `reset` moves the selection to the value it writes, and `null` clears it. */
export const ResetMovesSelection: Story = {
	tags: testOnly,
	render: () => <PlanForm plan="monthly" resettable />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('radio', { name: 'Monthly' })).toBeChecked();

		await userEvent.click(canvas.getByRole('button', { name: 'Load saved plan' }));
		await waitFor(() => expect(canvas.getByRole('radio', { name: 'Annual' })).toBeChecked());

		await userEvent.click(canvas.getByRole('button', { name: 'Clear' }));
		await waitFor(() =>
			expect(canvas.queryByRole('radio', { checked: true })).not.toBeInTheDocument()
		);
	}
};

/**
 * `disabled` disables every option and `readOnly` stops the pick from
 * changing; both values still reach `onSubmit`, unlike with react-hook-form's
 * own `disabled` option, which drops it.
 */
export const SubmitsDisabledAndReadOnly: Story = {
	tags: testOnly,
	render: () => {
		const methods = useForm<{ plan: string; term: string }>({
			defaultValues: { plan: 'annual', term: '12' }
		});

		return (
			<Form.Root methods={methods} onSubmit={onSubmit} aria-label="Policy">
				<Field.Group>
					<FormRadioGroup name="plan" label="Payment plan" disabled>
						{planOptions}
					</FormRadioGroup>
					<FormRadioGroup name="term" label="Term" readOnly>
						<RadioGroup.Item value="6">6 months</RadioGroup.Item>
						<RadioGroup.Item value="12">12 months</RadioGroup.Item>
					</FormRadioGroup>
				</Field.Group>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('radio', { name: 'Monthly' })).toBeDisabled();
		// A press on a disabled option keeps the focus where it was instead of
		// dropping it on <body>.
		await expect(
			canvas
				.getByText('Monthly')
				.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }))
		).toBe(false);
		await expect(
			canvas.getByRole('radiogroup', { name: 'Payment plan' }).closest('[data-slot=field]')
		).toHaveAttribute('data-disabled');

		await userEvent.click(canvas.getByRole('radio', { name: '6 months' }));
		await expect(canvas.getByRole('radio', { name: '12 months' })).toBeChecked();

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ plan: 'annual', term: '12' }, expect.anything())
		);
	}
};

/**
 * The title is not a `<label>`: a `<label for>` names one control and a group
 * holds several. The group points at the title with `aria-labelledby`, the
 * only labels on the page are the options' own, and the tooltip's button sits
 * outside the title and is named after it.
 */
export const TitleIsNotALabel: Story = {
	tags: testOnly,
	render: () => <PlanForm required tooltip="Charged on the policy start date." />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const group = canvas.getByRole('radiogroup', { name: 'Payment plan' });
		const title = canvasElement.querySelector(
			`#${CSS.escape(group.getAttribute('aria-labelledby') ?? '')}`
		);

		await expect(title?.tagName).toBe('SPAN');
		await expect(title).toHaveTextContent('Payment plan*');
		await expect(
			Array.from(canvasElement.querySelectorAll('label')).every(label =>
				label.closest('[data-slot=radio-group-item]')
			)
		).toBe(true);
		await expect(
			title?.contains(canvas.getByRole('button', { name: 'More information Payment plan' }))
		).toBe(false);
	}
};

const onPlanChange = fn();

/**
 * `radioGroupProps` reach the group. `onValueChange` runs after
 * react-hook-form's, so the form already holds the new value when it runs, and
 * an `aria-describedby` on the group joins the field's description instead of
 * replacing it.
 */
export const PropsChaining: Story = {
	tags: testOnly,
	render: () => {
		const methods = useForm<PlanValues>({ defaultValues: { plan: null } });

		return (
			<Form.Root methods={methods} aria-label="Policy" className="flex flex-col gap-7">
				<p id="plan-billing-note" className="text-sm">
					Billed on the policy&apos;s start date.
				</p>
				<FormRadioGroup<PlanValues>
					name="plan"
					label="Payment plan"
					description="You can change it at renewal."
					radioGroupProps={{
						className: 'gap-x-8',
						onValueChange: value => onPlanChange(value, methods.getValues('plan')),
						'aria-describedby': 'plan-billing-note'
					}}>
					{planOptions}
				</FormRadioGroup>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onPlanChange.mockClear();
		const canvas = within(canvasElement);
		const group = canvas.getByRole('radiogroup', { name: 'Payment plan' });

		await expect(group).toHaveClass('gap-x-8');
		await expect(group).toHaveAccessibleDescription(
			"You can change it at renewal. Billed on the policy's start date."
		);

		await userEvent.click(canvas.getByRole('radio', { name: 'Quarterly' }));

		await waitFor(() => expect(onPlanChange).toHaveBeenCalledWith('quarterly', 'quarterly'));
	}
};

type QuoteValues = {
	carrier: string;
	term: string | null;
};

/**
 * react-hook-form's `ref` reaches the group, so a failed submit focuses the
 * first invalid group on the radio Tab would reach.
 */
export const FocusOnError: Story = {
	tags: testOnly,
	render: () => {
		const methods = useForm<QuoteValues>({ defaultValues: { carrier: 'acme', term: null } });

		return (
			<Form.Root methods={methods} onSubmit={onSubmit} aria-label="Quote">
				<Field.Group>
					<FormRadioGroup<QuoteValues> name="carrier" label="Carrier">
						<RadioGroup.Item value="acme">Acme Mutual</RadioGroup.Item>
						<RadioGroup.Item value="harbor">Harbor Insurance</RadioGroup.Item>
					</FormRadioGroup>
					<FormRadioGroup<QuoteValues>
						name="term"
						label="Term"
						required
						rules={{ required: 'Choose a term.' }}>
						<RadioGroup.Item value="6">6 months</RadioGroup.Item>
						<RadioGroup.Item value="12">12 months</RadioGroup.Item>
					</FormRadioGroup>
				</Field.Group>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() => expect(canvas.getByRole('radio', { name: '6 months' })).toHaveFocus());
		await expect(onSubmit).not.toHaveBeenCalled();
	}
};

/**
 * In a form that validates on blur, moving between the options does not count
 * as leaving the field, whether by the arrow keys or by a click on an option's
 * text or circle. The rule runs once the focus leaves the group.
 */
export const ValidatesOnLeave: Story = {
	tags: testOnly,
	render: () => (
		<PlanForm
			mode="onBlur"
			rules={{ validate: value => value !== 'quarterly' || 'Quarterly is not offered.' }}
		/>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const error = () => canvasElement.querySelector('[data-slot=field-error]');

		// Quarterly fails the rule, so a blur while it is picked would show the error.
		await userEvent.click(canvas.getByRole('radio', { name: 'Quarterly' }));
		await userEvent.click(canvas.getByText('Annual'));
		await expect(canvas.getByRole('radio', { name: 'Annual' })).toBeChecked();
		await expect(error()).toBeNull();

		// Chromium focuses a pressed button itself; Safari does not, so the press
		// handler focuses the radio.
		const quarterly = canvas.getByRole('radio', { name: 'Quarterly' });
		await userEvent.click(quarterly);
		const monthly = canvas.getByRole('radio', { name: 'Monthly' });
		monthly.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
		await expect(monthly).toHaveFocus();
		await userEvent.click(monthly);
		await expect(error()).toBeNull();

		// A right press keeps the focus too.
		await expect(
			canvas
				.getByText('Annual')
				.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true, button: 2 }))
		).toBe(false);
		await expect(monthly).toHaveFocus();

		await userEvent.keyboard('{ArrowDown}');
		await expect(quarterly).toBeChecked();
		await expect(error()).toBeNull();

		await userEvent.tab();
		await expect(await canvas.findByRole('alert')).toHaveTextContent('Quarterly is not offered.');
	}
};
