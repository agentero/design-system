import type { Meta, StoryObj } from '@storybook/react-vite';
import { useForm } from 'react-hook-form';
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test';

import { FormSelect } from '.';
import { Button } from '../button';
import { Field } from '../field';
import { Form } from '../form';
import { Select } from '../select';

/**
 * FormSelect is a complete select field bound to one react-hook-form value:
 * label, `Select`, helper text and validation error in the standard order,
 * wired through `useController`. It renders inside a `Form.Root`, needs only a
 * `name`, and takes the options as children (`Select.Item`, `Select.Group`).
 * The form stores the picked option's `value`; an empty value shows the
 * placeholder.
 */
const meta = {
	title: 'Components/FormSelect',
	component: FormSelect,
	tags: ['autodocs'],
	argTypes: {
		// The form the story renders owns the path: changing it would unbind the field.
		name: { control: false },
		children: { control: false },
		orientation: { control: false },
		label: { control: 'text' },
		description: { control: 'text' },
		tooltip: { control: 'text' },
		required: { control: 'boolean' },
		optional: { control: 'boolean' },
		disabled: { control: 'boolean' }
	},
	args: {
		name: 'plan',
		label: 'Plan',
		required: true,
		optional: false,
		disabled: false,
		children: null
	}
} satisfies Meta<typeof FormSelect>;

export default meta;

type Story = StoryObj<typeof meta>;

const onSubmit = fn();

const open = async (trigger: HTMLElement) => {
	await userEvent.click(trigger);
	return screen.findByRole('listbox');
};

const pick = async (trigger: HTMLElement, option: string | RegExp) => {
	const list = await open(trigger);
	await userEvent.click(within(list).getByRole('option', { name: option }));
	await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
};

type PlanValues = {
	plan: string;
};

const planOptions = (
	<>
		<Select.Item value="monthly">Monthly</Select.Item>
		<Select.Item value="yearly">Yearly</Select.Item>
		<Select.Item value="two-years">Two years</Select.Item>
	</>
);

/**
 * A required select. Submitting with nothing picked shows the error, and the
 * form receives the picked option's `value`, not its label.
 *
 * @summary Required select submitting the picked value
 */
export const Default: Story = {
	// The controls drive the field; the form owns the path, the control and the rules.
	render: args => {
		const methods = useForm<PlanValues>({ defaultValues: { plan: '' } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Subscription"
				className="flex max-w-112 flex-col items-start gap-7">
				<FormSelect
					rules={{ required: 'Pick a plan.' }}
					triggerProps={{ placeholder: 'Select a plan' }}
					{...args}
					name="plan">
					{planOptions}
				</FormSelect>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const trigger = canvas.getByRole('combobox', { name: 'Plan' });
		const save = canvas.getByRole('button', { name: 'Save' });

		await expect(trigger).toHaveTextContent('Select a plan');
		await expect(trigger).toHaveAttribute('aria-required', 'true');

		await userEvent.click(save);

		await expect(await canvas.findByRole('alert')).toHaveTextContent('Pick a plan.');
		await expect(trigger).toHaveAttribute('aria-invalid', 'true');
		await expect(trigger).toHaveAccessibleDescription('Pick a plan.');
		await expect(onSubmit).not.toHaveBeenCalled();

		await pick(trigger, 'Yearly');
		await expect(trigger).toHaveTextContent('Yearly');
		await waitFor(() => expect(canvas.queryByRole('alert')).not.toBeInTheDocument());

		await userEvent.click(save);

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ plan: 'yearly' }, expect.anything())
		);
	}
};

type ProfileValues = {
	timezone?: string;
};

/**
 * An optional select with helper text under it. Submitting without a pick
 * sends the empty value.
 *
 * @summary Optional select with helper text
 */
export const WithDescription: Story = {
	render: () => {
		const methods = useForm<ProfileValues>({ defaultValues: { timezone: '' } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Profile"
				className="flex max-w-112 flex-col items-start gap-7">
				<FormSelect<ProfileValues>
					name="timezone"
					label="Time zone"
					optional
					description="Used for the times in your quote emails."
					triggerProps={{ placeholder: 'Select a time zone' }}>
					<Select.Item value="America/New_York">Eastern</Select.Item>
					<Select.Item value="America/Chicago">Central</Select.Item>
					<Select.Item value="America/Los_Angeles">Pacific</Select.Item>
				</FormSelect>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const trigger = canvas.getByRole('combobox', { name: 'Time zone (optional)' });
		await expect(trigger).toHaveAccessibleDescription('Used for the times in your quote emails.');

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({ timezone: '' }, expect.anything()));
	}
};

/**
 * The form owns the initial value: the select shows the option `defaultValues`
 * points at, and `reset` moves it, as any value the form writes. An empty
 * value shows the placeholder.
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
				aria-label="Subscription"
				className="flex max-w-112 flex-col items-start gap-7">
				<FormSelect<PlanValues>
					name="plan"
					label="Plan"
					triggerProps={{ placeholder: 'Select a plan' }}>
					{planOptions}
				</FormSelect>
				<div className="flex gap-2">
					<Button type="button" onClick={() => methods.reset({ plan: 'two-years' })}>
						Load saved plan
					</Button>
					<Button type="button" variant="secondary" onClick={() => methods.reset({ plan: '' })}>
						Clear
					</Button>
				</div>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const trigger = canvas.getByRole('combobox', { name: 'Plan' });

		await expect(trigger).toHaveTextContent('Monthly');

		await userEvent.click(canvas.getByRole('button', { name: 'Load saved plan' }));
		await waitFor(() => expect(trigger).toHaveTextContent('Two years'));

		await userEvent.click(canvas.getByRole('button', { name: 'Clear' }));
		await waitFor(() => expect(trigger).toHaveTextContent('Select a plan'));
	}
};

type LineValues = {
	line: string;
};

/**
 * The children are any `Select` content: groups under a heading, a separator
 * between them, and text at the end of a row.
 *
 * @summary Options in groups, with trailing text
 */
export const WithGroups: Story = {
	render: () => {
		const methods = useForm<LineValues>({ defaultValues: { line: '' } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Line of business"
				className="flex max-w-112 flex-col items-start gap-7">
				<FormSelect<LineValues>
					name="line"
					label="Line of business"
					triggerProps={{ placeholder: 'Select a line', className: 'w-64' }}>
					<Select.Group>
						<Select.GroupLabel>Personal</Select.GroupLabel>
						<Select.Item value="home" trailing="HO3">
							Homeowners
						</Select.Item>
						<Select.Item value="auto" trailing="PPA">
							Auto
						</Select.Item>
					</Select.Group>
					<Select.Separator />
					<Select.Group>
						<Select.GroupLabel>Commercial</Select.GroupLabel>
						<Select.Item value="bop" trailing="BOP">
							Business owners
						</Select.Item>
					</Select.Group>
				</FormSelect>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const trigger = canvas.getByRole('combobox', { name: 'Line of business' });

		await pick(trigger, /^Business owners/);
		await expect(trigger).toHaveTextContent('Business owners');
	}
};

/**
 * `disabled` disables the trigger and marks the field, and the value still
 * reaches `onSubmit` — unlike react-hook-form's own `disabled` option, which
 * drops it.
 *
 * @summary Disabled select whose value is still submitted
 */
export const Disabled: Story = {
	render: () => {
		const methods = useForm<PlanValues>({ defaultValues: { plan: 'yearly' } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Subscription"
				className="flex max-w-112 flex-col items-start gap-7">
				<FormSelect<PlanValues> name="plan" label="Plan" disabled>
					{planOptions}
				</FormSelect>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const trigger = canvas.getByRole('combobox', { name: 'Plan' });

		await expect(trigger).toBeDisabled();
		await expect(trigger.closest('[data-slot=field]')).toHaveAttribute('data-disabled');

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ plan: 'yearly' }, expect.anything())
		);
	}
};

const onPlanChange = fn();

/**
 * Root props such as `controlId` reach the field, and `selectProps`,
 * `triggerProps` and `contentProps` reach the three parts of the select.
 * `onValueChange` runs after react-hook-form's, so the form already holds the
 * new value when it runs, and an `aria-describedby` on the trigger joins the
 * field's description instead of replacing it.
 *
 * @summary Root, trigger and content props, with chained handlers
 */
export const PropsChaining: Story = {
	tags: ['!dev', '!autodocs', '!manifest'],
	render: () => {
		const methods = useForm<PlanValues>({ defaultValues: { plan: '' } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Subscription"
				className="flex max-w-112 flex-col items-start gap-7">
				<p id="plan-billing-note" className="text-sm">
					Billed on the first of each month.
				</p>
				<FormSelect<PlanValues>
					name="plan"
					label="Plan"
					controlId="subscription-plan"
					description="You can change it at any time."
					selectProps={{
						onValueChange: value => onPlanChange(value, methods.getValues('plan'))
					}}
					triggerProps={{
						placeholder: 'Select a plan',
						size: 'sm',
						'aria-describedby': 'plan-billing-note'
					}}
					contentProps={{ 'aria-label': 'Plans' }}>
					{planOptions}
				</FormSelect>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onPlanChange.mockClear();
		const canvas = within(canvasElement);
		const trigger = canvas.getByRole('combobox', { name: 'Plan' });

		await expect(trigger).toHaveAttribute('id', 'subscription-plan');
		await expect(trigger).toHaveAttribute('data-size', 'sm');
		await expect(trigger).toHaveAccessibleDescription(
			'You can change it at any time. Billed on the first of each month.'
		);

		const list = await open(trigger);
		await expect(list).toHaveAccessibleName('Plans');
		await userEvent.click(within(list).getByRole('option', { name: 'Monthly' }));
		// The list closes with an animation; until it is gone Radix hides the rest of the page.
		await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());

		await waitFor(() => expect(onPlanChange).toHaveBeenCalledWith('monthly', 'monthly'));
	}
};

type QuoteValues = {
	carrier: string;
	term: string;
};

/**
 * react-hook-form's `ref` reaches the trigger, so `setFocus` and the focus on
 * the first invalid field after submit both work.
 *
 * @summary Focus on the first invalid field after submit
 */
export const FocusOnError: Story = {
	tags: ['!dev', '!autodocs', '!manifest'],
	render: () => {
		const methods = useForm<QuoteValues>({ defaultValues: { carrier: 'acme', term: '' } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Quote"
				className="flex max-w-112 flex-col items-start gap-7">
				<Field.Group>
					<FormSelect<QuoteValues> name="carrier" label="Carrier">
						<Select.Item value="acme">Acme Mutual</Select.Item>
						<Select.Item value="harbor">Harbor Insurance</Select.Item>
					</FormSelect>
					<FormSelect<QuoteValues>
						name="term"
						label="Term"
						required
						rules={{ required: 'Pick a term.' }}
						triggerProps={{ placeholder: 'Select a term' }}>
						<Select.Item value="6">6 months</Select.Item>
						<Select.Item value="12">12 months</Select.Item>
					</FormSelect>
				</Field.Group>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() => expect(canvas.getByRole('combobox', { name: 'Term' })).toHaveFocus());
		await expect(onSubmit).not.toHaveBeenCalled();
	}
};

/**
 * In a form that validates on blur, opening the list does not count as
 * leaving the field: the focus only moves to its options. The error shows once
 * the focus leaves the select with nothing picked, and a pick clears it.
 *
 * @summary Validation on blur waits until the focus leaves the select
 */
export const ValidatesOnLeave: Story = {
	tags: ['!dev', '!autodocs', '!manifest'],
	render: () => {
		const methods = useForm<PlanValues>({ mode: 'onTouched', defaultValues: { plan: '' } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Subscription"
				className="flex max-w-112 flex-col items-start gap-7">
				<FormSelect<PlanValues>
					name="plan"
					label="Plan"
					rules={{ required: 'Pick a plan.' }}
					triggerProps={{ placeholder: 'Select a plan' }}>
					{planOptions}
				</FormSelect>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const trigger = canvas.getByRole('combobox', { name: 'Plan' });
		// While the list is open, Radix hides the rest of the page from the accessibility tree.
		const error = () => canvasElement.querySelector('[data-slot=field-error]');

		await open(trigger);
		await expect(error()).toBeNull();

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
		await expect(error()).toBeNull();

		await userEvent.tab();
		await expect(await canvas.findByRole('alert')).toHaveTextContent('Pick a plan.');

		await pick(trigger, 'Monthly');
		await waitFor(() => expect(error()).toBeNull());
	}
};
