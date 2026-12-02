import type { Meta, StoryObj } from '@storybook/react-vite';
import { useForm } from 'react-hook-form';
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
		required: true,
		optional: false,
		disabled: false,
		readOnly: false,
		children: null
	}
} satisfies Meta<typeof FormRadioGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

// The stories with no `tags` are the ones the controls and the Docs page show;
// the hidden ones below them run as tests only.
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

/**
 * A required group. Submitting with nothing picked shows the error under the
 * options, and the form receives the picked option's `value`, not its label.
 *
 * @summary Required group submitting the picked value
 */
export const Default: Story = {
	// The controls drive the field; the form owns the path, the control and the rules.
	render: args => {
		const methods = useForm<PlanValues>({ defaultValues: { plan: null } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Policy"
				className="flex max-w-112 flex-col items-start gap-7">
				<FormRadioGroup rules={{ required: 'Choose a payment plan.' }} {...args} name="plan">
					{planOptions}
				</FormRadioGroup>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const group = canvas.getByRole('radiogroup', { name: 'Payment plan' });
		const save = canvas.getByRole('button', { name: 'Save' });

		await expect(group).toHaveAttribute('aria-required', 'true');

		await userEvent.click(save);

		await expect(await canvas.findByRole('alert')).toHaveTextContent('Choose a payment plan.');
		await expect(group).toHaveAttribute('aria-invalid', 'true');
		await expect(group).toHaveAccessibleDescription('Choose a payment plan.');
		await expect(onSubmit).not.toHaveBeenCalled();

		await userEvent.click(canvas.getByRole('radio', { name: 'Annual' }));
		await waitFor(() => expect(canvas.queryByRole('alert')).not.toBeInTheDocument());

		await userEvent.click(save);

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ plan: 'annual' }, expect.anything())
		);
	}
};

type PayerValues = {
	payer?: string;
};

/**
 * A few short options side by side, through `radioGroupProps.orientation`,
 * under a title with helper text and a tooltip. The group is optional:
 * submitting without a pick sends the empty value.
 *
 * @summary Options in a row, with helper text and a tooltip
 */
export const Horizontal: Story = {
	render: () => {
		const methods = useForm<PayerValues>();

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Billing"
				className="flex max-w-112 flex-col items-start gap-7">
				<FormRadioGroup<PayerValues>
					name="payer"
					label="Who pays the premium"
					optional
					description="Leave it empty when the mortgage company pays."
					tooltip="The payer receives the renewal notices."
					radioGroupProps={{ orientation: 'horizontal' }}>
					<RadioGroup.Item value="insured">Insured</RadioGroup.Item>
					<RadioGroup.Item value="agency">Agency</RadioGroup.Item>
				</FormRadioGroup>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const group = canvas.getByRole('radiogroup', { name: 'Who pays the premium (optional)' });
		await expect(group).toHaveAttribute('aria-orientation', 'horizontal');
		await expect(group).toHaveAccessibleDescription(
			'Leave it empty when the mortgage company pays.'
		);

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ payer: undefined }, expect.anything())
		);
	}
};

/**
 * The form owns the initial value: the group selects the option
 * `defaultValues` points at, and `reset` moves or clears it, as any value the
 * form writes.
 *
 * @summary Default value and reset written by the form
 */
export const WithDefaultValue: Story = {
	render: () => {
		const methods = useForm<PlanValues>({ defaultValues: { plan: 'monthly' } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Policy"
				className="flex max-w-112 flex-col items-start gap-7">
				<FormRadioGroup<PlanValues> name="plan" label="Payment plan">
					{planOptions}
				</FormRadioGroup>
				<div className="flex gap-2">
					<Button type="button" onClick={() => methods.reset({ plan: 'annual' })}>
						Load saved plan
					</Button>
					<Button type="button" variant="secondary" onClick={() => methods.reset({ plan: null })}>
						Clear
					</Button>
				</div>
			</Form.Root>
		);
	},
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
 * `disabled` disables every option and marks the field; `readOnly` keeps the
 * options focusable but stops the pick from changing. Both values still reach
 * `onSubmit` — unlike react-hook-form's own `disabled` option, which drops it.
 *
 * @summary Disabled and read-only groups whose values are still submitted
 */
export const DisabledAndReadOnly: Story = {
	render: () => {
		const methods = useForm<{ plan: string; term: string }>({
			defaultValues: { plan: 'annual', term: '12' }
		});

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Policy"
				className="flex max-w-112 flex-col items-start gap-7">
				<Field.Group>
					<FormRadioGroup name="plan" label="Payment plan" disabled>
						{planOptions}
					</FormRadioGroup>
					<FormRadioGroup
						name="term"
						label="Term"
						readOnly
						radioGroupProps={{ orientation: 'horizontal' }}>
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
 * holds several. The group points at the title with `aria-labelledby`, and
 * the only labels on the page are the options' own.
 *
 * @summary Title named through aria-labelledby, not a label element
 */
export const TitleIsNotALabel: Story = {
	tags: testOnly,
	render: () => {
		const methods = useForm<PlanValues>({ defaultValues: { plan: null } });

		return (
			<Form.Root methods={methods} onSubmit={onSubmit} aria-label="Policy">
				<FormRadioGroup<PlanValues>
					name="plan"
					label="Payment plan"
					required
					tooltip="Charged on the policy's start date.">
					{planOptions}
				</FormRadioGroup>
			</Form.Root>
		);
	},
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
		await expect(canvas.getByRole('button', { name: 'More information' })).toBeInTheDocument();
	}
};

const onPlanChange = fn();

/**
 * `radioGroupProps` reach the group. `onValueChange` runs after
 * react-hook-form's, so the form already holds the new value when it runs, and
 * an `aria-describedby` on the group joins the field's description instead of
 * replacing it.
 *
 * @summary Group props, with a chained handler
 */
export const PropsChaining: Story = {
	tags: testOnly,
	render: () => {
		const methods = useForm<PlanValues>({ defaultValues: { plan: null } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Policy"
				className="flex max-w-112 flex-col items-start gap-7">
				<p id="plan-billing-note" className="text-sm">
					Billed on the policy&apos;s start date.
				</p>
				<FormRadioGroup<PlanValues>
					name="plan"
					label="Payment plan"
					description="You can change it at renewal."
					radioGroupProps={{
						orientation: 'horizontal',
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
 * react-hook-form's `ref` reaches the group, so `setFocus` and the focus on
 * the first invalid field after submit land on the radio Tab would reach.
 *
 * @summary Focus on the first invalid field after submit
 */
export const FocusOnError: Story = {
	tags: testOnly,
	render: () => {
		const methods = useForm<QuoteValues>({ defaultValues: { carrier: 'acme', term: null } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Quote"
				className="flex max-w-112 flex-col items-start gap-7">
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
 * In a form that validates on blur, the arrow keys moving the focus between
 * the options do not count as leaving the field. The error shows once the
 * focus leaves the group with nothing picked, and a pick clears it.
 *
 * @summary Validation on blur waits until the focus leaves the group
 */
export const ValidatesOnLeave: Story = {
	tags: testOnly,
	render: () => {
		const methods = useForm<PlanValues>({ mode: 'onTouched', defaultValues: { plan: null } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Policy"
				className="flex max-w-112 flex-col items-start gap-7">
				<FormRadioGroup<PlanValues>
					name="plan"
					label="Payment plan"
					rules={{ validate: value => value !== 'quarterly' || 'Quarterly is not offered.' }}>
					{planOptions}
				</FormRadioGroup>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const error = () => canvasElement.querySelector('[data-slot=field-error]');

		await userEvent.click(canvas.getByRole('radio', { name: 'Monthly' }));
		await userEvent.keyboard('{ArrowDown}');
		await expect(canvas.getByRole('radio', { name: 'Quarterly' })).toHaveFocus();
		await expect(error()).toBeNull();

		await userEvent.tab();
		await expect(await canvas.findByRole('alert')).toHaveTextContent('Quarterly is not offered.');

		await userEvent.click(canvas.getByRole('radio', { name: 'Annual' }));
		await waitFor(() => expect(error()).toBeNull());
	}
};
