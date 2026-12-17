import { useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Controller, useForm } from 'react-hook-form';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { CheckboxGroup } from '.';
import { Button } from '../button';
import { Field } from '../field';

/** `Root` owns the checked values; each `Item` is a `Checkbox` with its label. */
const meta = {
	title: 'Components/CheckboxGroup',
	component: CheckboxGroup.Root,
	subcomponents: {
		'CheckboxGroup.Item': CheckboxGroup.Item
	},
	tags: ['autodocs'],
	argTypes: {
		disabled: { control: 'boolean' },
		orientation: { control: 'inline-radio', options: ['vertical', 'horizontal'] },
		variant: { control: 'inline-radio', options: ['default', 'chip'] },
		'aria-invalid': { control: 'boolean' },
		onValueChange: { action: 'valueChange' }
	},
	args: {
		'aria-label': 'Lines of business',
		defaultValue: ['home']
	},
	render: args => (
		<CheckboxGroup.Root {...args}>
			{LOBS.map(({ value, label }) => (
				<CheckboxGroup.Item key={value} value={value}>
					{label}
				</CheckboxGroup.Item>
			))}
		</CheckboxGroup.Root>
	)
} satisfies Meta<typeof CheckboxGroup.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

const LOBS = [
	{ value: 'home', label: 'Home' },
	{ value: 'auto', label: 'Auto' },
	{ value: 'renters', label: 'Renters' }
];

/** @summary Uncontrolled group with one item checked */
export const Default: Story = {
	args: { onValueChange: fn() },
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('group', { name: 'Lines of business' })).toBeInTheDocument();
		await expect(canvas.getByRole('checkbox', { name: 'Home' })).toBeChecked();

		await userEvent.click(canvas.getByRole('checkbox', { name: 'Auto' }));
		await expect(canvas.getByRole('checkbox', { name: 'Auto' })).toBeChecked();
		await expect(args.onValueChange).toHaveBeenLastCalledWith(['home', 'auto']);

		await userEvent.click(canvas.getByText('Home'));
		await expect(canvas.getByRole('checkbox', { name: 'Home' })).not.toBeChecked();
		await expect(args.onValueChange).toHaveBeenLastCalledWith(['auto']);

		// The padding around the box and the gap before the text toggle too: the label wraps them.
		const renters = canvas.getByRole('checkbox', { name: 'Renters' });
		await userEvent.click(renters.closest('[data-slot=checkbox-group-item-control]')!);
		await expect(renters).toBeChecked();
	}
};

/**
 * Tab moves between items and Space toggles the focused one, as with
 * standalone checkboxes.
 *
 * @summary Keyboard navigation and toggling
 */
export const Keyboard: Story = {
	args: { defaultValue: [] },
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await userEvent.tab();
		await expect(canvas.getByRole('checkbox', { name: 'Home' })).toHaveFocus();
		await userEvent.tab();
		await userEvent.keyboard(' ');
		await expect(canvas.getByRole('checkbox', { name: 'Auto' })).toBeChecked();
		await expect(canvas.getByRole('checkbox', { name: 'Home' })).not.toBeChecked();
	}
};

/** @summary Group named by a visible heading */
export const LabelledByHeading: Story = {
	args: { 'aria-label': undefined, 'aria-labelledby': 'lobs-heading' },
	render: args => (
		<div className="flex flex-col gap-2">
			<span id="lobs-heading" className="text-sm font-semibold text-text-input-normal">
				Lines of business
			</span>
			<CheckboxGroup.Root {...args}>
				{LOBS.map(({ value, label }) => (
					<CheckboxGroup.Item key={value} value={value}>
						{label}
					</CheckboxGroup.Item>
				))}
			</CheckboxGroup.Root>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('group', { name: 'Lines of business' })).toBeInTheDocument();
	}
};

/** @summary Controlled group with a select-all parent */
export const Controlled: Story = {
	render: () => {
		const [selected, setSelected] = useState<string[]>(['home']);
		const allValues = LOBS.map(({ value }) => value);

		return (
			<div className="flex flex-col gap-3">
				<button
					type="button"
					className="w-fit text-sm underline"
					onClick={() => setSelected(selected.length === allValues.length ? [] : allValues)}>
					{selected.length === allValues.length ? 'Unselect all' : 'Select all'}
				</button>
				<CheckboxGroup.Root
					aria-label="Lines of business"
					value={selected}
					onValueChange={setSelected}>
					{LOBS.map(({ value, label }) => (
						<CheckboxGroup.Item key={value} value={value}>
							{label}
						</CheckboxGroup.Item>
					))}
				</CheckboxGroup.Root>
				<output className="text-sm">{selected.join(', ') || 'None'}</output>
			</div>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await userEvent.click(canvas.getByRole('button', { name: 'Select all' }));
		for (const { label } of LOBS) {
			await expect(canvas.getByRole('checkbox', { name: label })).toBeChecked();
		}
		await userEvent.click(canvas.getByRole('checkbox', { name: 'Auto' }));
		await expect(canvas.getByRole('status')).toHaveTextContent('home, renters');
	}
};

/** @summary Whole group disabled */
export const Disabled: Story = {
	args: { disabled: true },
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		for (const checkbox of canvas.getAllByRole('checkbox')) {
			await expect(checkbox).toBeDisabled();
		}
		await expect(canvas.getByText('Home')).toHaveStyle({ opacity: '0.5' });
	}
};

/**
 * Inside a read-only `Field.Root`, the items stay focusable but do not toggle,
 * and each checkbox announces `aria-readonly` (a `group` cannot carry it).
 *
 * @summary Read-only through a surrounding Field
 */
export const ReadOnly: Story = {
	args: { 'aria-label': undefined, onValueChange: fn() },
	render: args => (
		<Field.Root readOnly>
			<Field.Label>Lines of business</Field.Label>
			<CheckboxGroup.Root {...args}>
				{LOBS.map(({ value, label }) => (
					<CheckboxGroup.Item key={value} value={value}>
						{label}
					</CheckboxGroup.Item>
				))}
			</CheckboxGroup.Root>
		</Field.Root>
	),
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const auto = canvas.getByRole('checkbox', { name: 'Auto' });

		await expect(canvas.getByRole('group', { name: 'Lines of business' })).toHaveAttribute(
			'data-readonly'
		);
		await expect(auto).toHaveAttribute('aria-readonly', 'true');
		await expect(auto).toBeEnabled();

		await userEvent.click(auto);
		await userEvent.click(canvas.getByText('Home'));
		await expect(auto).not.toBeChecked();
		await expect(canvas.getByRole('checkbox', { name: 'Home' })).toBeChecked();
		await expect(args.onValueChange).not.toHaveBeenCalled();
	}
};

/**
 * `disabled` on one item leaves the rest interactive. A checked disabled item
 * stays in the value.
 *
 * @summary One item disabled
 */
export const DisabledItem: Story = {
	args: { defaultValue: ['auto'], onValueChange: fn() },
	render: args => (
		<CheckboxGroup.Root {...args}>
			<CheckboxGroup.Item value="home">Home</CheckboxGroup.Item>
			<CheckboxGroup.Item value="auto" disabled>
				Auto (required by your appointment)
			</CheckboxGroup.Item>
			<CheckboxGroup.Item value="renters">Renters</CheckboxGroup.Item>
		</CheckboxGroup.Root>
	),
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('checkbox', { name: /Auto/ })).toBeDisabled();
		await userEvent.click(canvas.getByRole('checkbox', { name: 'Home' }));
		await expect(args.onValueChange).toHaveBeenLastCalledWith(['auto', 'home']);
	}
};

/**
 * `aria-invalid` on the root reaches every checkbox, not the group element.
 *
 * @summary Failed validation, forwarded to the items
 */
export const Invalid: Story = {
	args: { 'aria-invalid': true, 'aria-describedby': 'lobs-error', defaultValue: [] },
	render: args => (
		<div className="flex flex-col gap-2">
			<CheckboxGroup.Root {...args}>
				{LOBS.map(({ value, label }) => (
					<CheckboxGroup.Item key={value} value={value}>
						{label}
					</CheckboxGroup.Item>
				))}
			</CheckboxGroup.Root>
			<p id="lobs-error" className="text-sm text-text-input-destructive">
				Select at least one line of business.
			</p>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const group = canvas.getByRole('group', { name: 'Lines of business' });

		await expect(group).not.toHaveAttribute('aria-invalid');
		await expect(group).toHaveAccessibleDescription('Select at least one line of business.');
		for (const checkbox of canvas.getAllByRole('checkbox')) {
			await expect(checkbox).toHaveAttribute('aria-invalid', 'true');
		}
	}
};

/**
 * With `name`, each checked item submits `name=value`, so a native form reads
 * the selection with `FormData.getAll`.
 *
 * @summary Native form submission
 */
export const InForm: Story = {
	render: () => {
		const [submitted, setSubmitted] = useState<string[] | null>(null);

		return (
			<form
				className="flex flex-col gap-3"
				onSubmit={event => {
					event.preventDefault();
					setSubmitted(new FormData(event.currentTarget).getAll('lobs') as string[]);
				}}>
				<CheckboxGroup.Root aria-label="Lines of business" name="lobs" defaultValue={['home']}>
					{LOBS.map(({ value, label }) => (
						<CheckboxGroup.Item key={value} value={value}>
							{label}
						</CheckboxGroup.Item>
					))}
				</CheckboxGroup.Root>
				<button type="submit" className="w-fit text-sm underline">
					Submit
				</button>
				{submitted && <output className="text-sm">{submitted.join(', ')}</output>}
			</form>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await userEvent.click(canvas.getByRole('checkbox', { name: 'Renters' }));
		await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
		await expect(await canvas.findByRole('status')).toHaveTextContent('home, renters');
	}
};

/**
 * A long label wraps under itself and the box stays level with its first line.
 *
 * @summary Wrapping label keeps the box on the first line
 */
export const LongLabel: Story = {
	render: args => (
		<div className="w-60">
			<CheckboxGroup.Root {...args}>
				<CheckboxGroup.Item value="home">
					Homeowners, including dwelling fire and condo unit owners policies
				</CheckboxGroup.Item>
				<CheckboxGroup.Item value="auto">Auto</CheckboxGroup.Item>
			</CheckboxGroup.Root>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const checkbox = canvas.getByRole('checkbox', { name: /Homeowners/ });
		const label = canvas.getByText(/Homeowners/);
		const slot = checkbox.parentElement!.getBoundingClientRect();
		const box = checkbox.getBoundingClientRect();

		await expect(label.getBoundingClientRect().height).toBeGreaterThan(24);
		await expect(slot.top).toBe(label.getBoundingClientRect().top);
		await expect(slot.height).toBe(24);
		await expect(box.top - slot.top).toBe(4);
	}
};

/**
 * Items laid in a row, 24px apart, wrapping when the row runs out of room.
 *
 * @summary Items in a row
 */
export const Horizontal: Story = {
	args: { orientation: 'horizontal' },
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const [home, auto] = canvas
			.getAllByRole('checkbox')
			.map(checkbox =>
				checkbox.closest('[data-slot=checkbox-group-item]')!.getBoundingClientRect()
			) as [DOMRect, DOMRect];

		await expect(canvas.getByRole('group')).toHaveAttribute('data-orientation', 'horizontal');
		await expect(auto.top).toBe(home.top);
		await expect(auto.left - home.right).toBe(24);
	}
};

/**
 * Each item drawn as a pill, 8px apart, with a small round check. A checked chip turns brand.
 *
 * @summary Items drawn as chips
 */
export const Chip: Story = {
	args: { variant: 'chip', orientation: 'horizontal', onValueChange: fn() },
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const chip = (name: string) =>
			canvas.getByRole('checkbox', { name }).closest('[data-slot=checkbox-group-item-label]')!;
		const [home, auto] = [chip('Home'), chip('Auto')].map(label =>
			label.getBoundingClientRect()
		) as [DOMRect, DOMRect];

		await expect(canvas.getByRole('group')).toHaveAttribute('data-variant', 'chip');
		await expect(auto.left - home.right).toBe(8);
		await expect(chip('Home')).toHaveStyle({
			backgroundColor: 'rgb(234, 250, 245)',
			borderColor: 'rgb(20, 82, 63)',
			color: 'rgb(20, 82, 63)'
		});
		await expect(canvas.getByRole('checkbox', { name: 'Home' })).toHaveStyle({
			width: '12px',
			borderRadius: '9999px'
		});
		await expect(chip('Auto')).toHaveStyle({ borderColor: 'rgb(205, 205, 205)' });

		await userEvent.click(canvas.getByText('Auto'));
		await expect(canvas.getByRole('checkbox', { name: 'Auto' })).toBeChecked();
		await expect(args.onValueChange).toHaveBeenLastCalledWith(['home', 'auto']);
		// The fill fades in over 150ms.
		await waitFor(() =>
			expect(chip('Auto')).toHaveStyle({ backgroundColor: 'rgb(234, 250, 245)' })
		);
	}
};

/** @summary Chips in an invalid group */
/** @summary Chip variant, disabled */
export const ChipDisabled: Story = {
	args: { variant: 'chip', orientation: 'horizontal', disabled: true },
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const chip = (name: string) =>
			canvas.getByRole('checkbox', { name }).closest('[data-slot=checkbox-group-item-label]')!;

		await expect(chip('Renters')).toHaveStyle({ backgroundColor: 'rgb(247, 248, 250)' });
		await expect(chip('Home')).toHaveStyle({ backgroundColor: 'rgb(234, 250, 245)' });
	}
};

export const ChipInvalid: Story = {
	args: { variant: 'chip', orientation: 'horizontal', 'aria-invalid': true },
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const auto = canvas
			.getByRole('checkbox', { name: 'Auto' })
			.closest('[data-slot=checkbox-group-item-label]')!;

		await expect(auto).toHaveStyle({ borderColor: 'rgb(217, 38, 38)' });

		const check = canvas.getByRole('checkbox', { name: 'Auto' });
		await expect(check).toHaveStyle({ borderColor: 'rgb(205, 205, 205)' });
		const [first] = canvas.getAllByRole('checkbox');
		await userEvent.tab();
		await expect(first).toHaveFocus();
		await expect(first).toHaveStyle({ outlineWidth: '0px' });
	}
};

/** @summary Item id reaches the checkbox */
export const ItemId: Story = {
	render: args => (
		<CheckboxGroup.Root {...args}>
			<CheckboxGroup.Item id="lob-home" value="home">
				Home
			</CheckboxGroup.Item>
			<CheckboxGroup.Item value="auto">Auto</CheckboxGroup.Item>
		</CheckboxGroup.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const home = canvas.getByRole('checkbox', { name: 'Home' });

		await expect(home).toHaveAttribute('id', 'lob-home');
		await expect(home.closest('[data-slot=checkbox-group-item]')).toHaveAttribute(
			'data-state',
			'checked'
		);
		await expect(canvas.getByRole('checkbox', { name: 'Auto' }).id).not.toBe('');
	}
};

/**
 * Inside a `Field.Root`, label, messages, `invalid` and `disabled` reach the group with nothing wired by hand.
 *
 * @summary Wired to a surrounding Field
 */
export const InsideField: Story = {
	args: { 'aria-label': undefined, defaultValue: [] },
	render: args => (
		<Field.Root invalid>
			<Field.Content>
				<Field.Label>Lines of business</Field.Label>
				<Field.Description>The lines this agency writes.</Field.Description>
			</Field.Content>
			<CheckboxGroup.Root {...args}>
				{LOBS.map(({ value, label }) => (
					<CheckboxGroup.Item key={value} value={value}>
						{label}
					</CheckboxGroup.Item>
				))}
			</CheckboxGroup.Root>
			<Field.Error errors={[{ message: 'Select at least one line of business' }]} />
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const group = canvas.getByRole('group', { name: 'Lines of business' });

		await expect(group).toHaveAccessibleDescription(
			/writes.*Select at least one|Select at least one.*writes/
		);
		await expect(group).not.toHaveAttribute('aria-invalid');
		for (const checkbox of canvas.getAllByRole('checkbox')) {
			await expect(checkbox).toHaveAttribute('aria-invalid', 'true');
		}
	}
};

/**
 * `aria-label` and `disabled={false}` on the group win over the field. Its own
 * `aria-describedby` joins the field's messages instead of replacing them.
 *
 * @summary Own props override the Field wiring
 */
export const InsideFieldOverridden: Story = {
	args: { 'aria-label': 'Lines written', 'aria-describedby': 'lobs-note', disabled: false },
	render: args => (
		<Field.Root disabled>
			<Field.Content>
				<Field.Label>Lines of business</Field.Label>
				<Field.Description>The lines this agency writes.</Field.Description>
			</Field.Content>
			<p id="lobs-note">Ask the principal before changing them.</p>
			<CheckboxGroup.Root {...args}>
				{LOBS.map(({ value, label }) => (
					<CheckboxGroup.Item key={value} value={value}>
						{label}
					</CheckboxGroup.Item>
				))}
			</CheckboxGroup.Root>
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const group = canvas.getByRole('group', { name: 'Lines written' });

		await expect(group).not.toHaveAttribute('aria-labelledby');
		await expect(group).toHaveAccessibleDescription(
			'The lines this agency writes. Ask the principal before changing them.'
		);
		for (const checkbox of canvas.getAllByRole('checkbox')) {
			await expect(checkbox).toBeEnabled();
		}
	}
};

/**
 * Wired to react-hook-form through `Controller`. Tab moves the focus from one
 * checkbox to the next, so a plain `onBlur={field.onBlur}` would validate on
 * every step: report the blur only when the focus leaves the group, as
 * `FormCheckboxGroup` does.
 *
 * @summary react-hook-form wiring that validates when the focus leaves the group
 */
export const WithReactHookForm: Story = {
	render: () => {
		const { control, handleSubmit } = useForm<{ lobs: string[] }>({
			mode: 'onBlur',
			defaultValues: { lobs: [] }
		});
		const [submitted, setSubmitted] = useState<string | null>(null);

		return (
			<form
				className="flex flex-col items-start gap-6"
				onSubmit={handleSubmit(data => setSubmitted(data.lobs.join(', ')))}>
				<Controller
					name="lobs"
					control={control}
					rules={{ validate: lobs => lobs.length > 0 || 'Select at least one line of business' }}
					render={({ field, fieldState }) => (
						<Field.Root invalid={fieldState.invalid} required>
							<Field.Label>Lines of business</Field.Label>
							<CheckboxGroup.Root
								controlRef={field.ref}
								value={field.value}
								onValueChange={field.onChange}
								onBlur={event => {
									if (event.currentTarget.contains(event.relatedTarget)) return;
									field.onBlur();
								}}>
								{LOBS.map(({ value, label }) => (
									<CheckboxGroup.Item key={value} value={value}>
										{label}
									</CheckboxGroup.Item>
								))}
							</CheckboxGroup.Root>
							<Field.Error errors={[fieldState.error]} />
						</Field.Root>
					)}
				/>
				<Button type="submit">Submit</Button>
				{submitted && <output className="text-sm">Submitted: {submitted}</output>}
			</form>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const group = canvas.getByRole('group', { name: /Lines of business/ });

		await userEvent.tab();
		await userEvent.tab();
		await expect(canvas.getByRole('checkbox', { name: 'Auto' })).toHaveFocus();
		await expect(group).not.toHaveAccessibleDescription();
		await userEvent.tab();
		await userEvent.tab();
		await expect(canvas.getByRole('button', { name: 'Submit' })).toHaveFocus();
		await expect(group).toHaveAccessibleDescription('Select at least one line of business');
		await userEvent.click(canvas.getByRole('checkbox', { name: 'Auto' }));
		await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
		await expect(await canvas.findByRole('status')).toHaveTextContent('auto');
	}
};
