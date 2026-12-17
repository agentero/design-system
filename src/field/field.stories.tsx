import { ComponentProps, ReactNode, use, useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Field, FieldContext, FieldErrorLike, useFieldContext } from '.';
import { cn } from '../../lib';
import { inputRecipe } from '../input';
import { Label } from '../label';
import { Switch, SwitchProps } from '../switch';

/**
 * Field lays out a single form field — label, control, helper text and error —
 * and wires the accessibility relationships between them. `Field.Root`
 * generates the ids and shares them through context: `Label` reads
 * `LabelContext`, `Field.Description` and `Field.Error` read `FieldContext`,
 * and a `Field<X>` such as `FieldText` provides the control's context. Nobody
 * passes an `id` by hand.
 *
 * Presentational and form-library agnostic: pass `invalid` and the error
 * messages from whatever validates the form. Spacing between fields belongs to
 * `Field.Group`, never to a margin on the field itself.
 *
 * `Field.Description` and `Field.Error` register themselves with the root, so
 * the control's `aria-describedby` lists exactly the messages on screen and is
 * absent when there is none.
 */
const meta = {
	title: 'Components/Field',
	component: Field.Root,
	subcomponents: {
		'Field.Group': Field.Group,
		'Field.Dependent': Field.Dependent,
		'Field.Content': Field.Content,
		'Field.Label': Field.Label,
		'Field.Description': Field.Description,
		'Field.Error': Field.Error
	},
	tags: ['autodocs'],
	argTypes: {
		orientation: {
			control: 'radio',
			options: ['vertical', 'horizontal', 'responsive']
		},
		invalid: { control: 'boolean' },
		disabled: { control: 'boolean' },
		readOnly: { control: 'boolean' },
		required: { control: 'boolean' }
	},
	args: {
		orientation: 'vertical',
		invalid: false,
		disabled: false,
		readOnly: false,
		required: false
	}
} satisfies Meta<typeof Field.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Stand-in for a control that has no context of its own: it reads the field's
 * raw wiring with `useFieldContext()` and applies it by hand. This is the
 * contract for any custom control; the design system's own controls read their
 * own context instead (`Input` reads `InputContext`, provided by `FieldText`).
 * It borrows `inputRecipe` so it looks exactly like the design system's Input.
 */
const DemoInput = ({ className, ...props }: ComponentProps<'input'>) => {
	const field = useFieldContext();

	return (
		<input
			id={field?.controlId}
			aria-describedby={field?.describedBy}
			aria-invalid={field?.invalid || undefined}
			required={field?.required || undefined}
			disabled={field?.disabled || undefined}
			readOnly={field?.readOnly || undefined}
			{...props}
			className={cn(inputRecipe(), className)}
		/>
	);
};

/**
 * The same hand wiring as `DemoInput`, applied to the design system's Switch.
 */
const DemoSwitch = (props: SwitchProps) => {
	const field = useFieldContext();

	return (
		<Switch
			id={field?.controlId}
			aria-describedby={field?.describedBy}
			aria-invalid={field?.invalid || undefined}
			required={field?.required || undefined}
			disabled={field?.disabled || undefined}
			{...props}
		/>
	);
};

/**
 * A vertical field with a label, a control and helper text. The label points
 * at the control and the description is referenced by it — neither needed an
 * explicit `id`.
 *
 * @summary Default vertical field with label, control and description
 */
export const Default: Story = {
	render: args => (
		<Field.Root {...args}>
			<Label>Email</Label>
			<DemoInput placeholder="you@example.com" />
			<Field.Description>We only use this to send policy documents.</Field.Description>
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Email' });
		const description = canvas.getByText(/policy documents/);

		await expect(input).toHaveAttribute(
			'aria-describedby',
			expect.stringContaining(description.id)
		);
		await expect(input).toHaveAccessibleDescription('We only use this to send policy documents.');
		await expect(input).not.toHaveAttribute('aria-invalid');
	}
};

/**
 * `required` on the root is the single source of truth: the label shows its
 * asterisk and the control receives `required`, both through context.
 *
 * @summary Required field driven from the root alone
 */
export const Required: Story = {
	args: {
		required: true
	},
	render: args => (
		<Field.Root {...args}>
			<Label>Full name</Label>
			<DemoInput placeholder="Jane Doe" />
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('textbox', { name: 'Full name' })).toBeRequired();
		await expect(canvas.getByText('*')).toHaveAttribute('aria-hidden', 'true');
	}
};

/**
 * `optional` on the label appends the muted suffix; the control stays
 * non-required.
 *
 * @summary Optional field with the muted label suffix
 */
export const Optional: Story = {
	render: args => (
		<Field.Root {...args}>
			<Label optional>Phone number</Label>
			<DemoInput type="tel" placeholder="+1 (555) 000-0000" />
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(
			canvas.getByRole('textbox', { name: 'Phone number (optional)' })
		).not.toBeRequired();
	}
};

/**
 * `Field.Label` puts an info button beside the caption. It is a sibling of the
 * `<label>`, so it keeps its own accessible name, clicking it does not focus
 * the control, and the control's name stays clean. It opens on focus too.
 *
 * @summary Label with a tooltip trigger beside it
 */
export const WithTooltip: Story = {
	args: {
		required: true
	},
	render: args => (
		<Field.Root {...args}>
			<Field.Label tooltip="Issued by the IRS to identify your business.">Tax ID</Field.Label>
			<DemoInput placeholder="XX-XXXXXXX" />
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const trigger = canvas.getByRole('button', { name: 'More information Tax ID' });

		await expect(trigger.closest('label')).toBeNull();
		await expect(canvas.getByRole('textbox', { name: 'Tax ID' })).toBeInTheDocument();

		await userEvent.tab();
		await expect(trigger).toHaveFocus();

		const hints = await within(document.body).findAllByText(/Issued by the IRS/);
		await expect(hints.length).toBeGreaterThan(0);
	}
};

/**
 * `invalid` on the root sets `data-invalid` for styling and `aria-invalid` on
 * the control, which drives its destructive border; the label keeps its color
 * by design. `Field.Error` takes the error objects as they come from a form
 * library.
 *
 * @summary Invalid field with a single error message
 */
export const Invalid: Story = {
	args: {
		invalid: true
	},
	render: args => (
		<Field.Root {...args}>
			<Label>Email</Label>
			<DemoInput type="email" defaultValue="not-an-email" />
			<Field.Error errors={[{ message: 'Enter a valid email address.' }]} />
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Email' });
		const alert = canvas.getByRole('alert');

		await expect(input).toHaveAttribute('aria-invalid', 'true');
		await expect(input).toHaveAttribute('aria-describedby', expect.stringContaining(alert.id));
		await expect(input).toHaveAccessibleDescription('Enter a valid email address.');
		await expect(
			canvasElement.querySelector('[data-slot=field][data-invalid="true"]')
		).not.toBeNull();
	}
};

/**
 * Several errors render as a list, de-duplicated by message.
 *
 * @summary Several errors rendered as a de-duplicated list
 */
export const MultipleErrors: Story = {
	args: {
		invalid: true
	},
	render: args => (
		<Field.Root {...args}>
			<Label>Password</Label>
			<DemoInput type="password" defaultValue="abc" />
			<Field.Error
				errors={[
					{ message: 'Use at least 8 characters.' },
					{ message: 'Include a number.' },
					{ message: 'Use at least 8 characters.' }
				]}
			/>
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('alert')).toBeInTheDocument();
		await expect(canvas.getAllByRole('listitem')).toHaveLength(2);
	}
};

/**
 * One error whose `types` lists every rule that failed renders as that same
 * list. A form library fills it when it collects all the failures instead of
 * stopping at the first (react-hook-form's `criteriaMode: 'all'`), leaving only
 * the first one in `message`, so the messages take precedence over it. A rule
 * that failed without a message of its own contributes nothing.
 *
 * @summary Every rule a single error collected, rendered as a list
 */
export const ErrorWithTypes: Story = {
	args: {
		invalid: true
	},
	render: args => (
		<Field.Root {...args}>
			<Label>Password</Label>
			<DemoInput type="password" defaultValue="short" />
			<Field.Error
				errors={[
					{
						message: 'At least one uppercase letter.',
						types: {
							uppercase: 'At least one uppercase letter.',
							number: 'At least one number.',
							length: ['At least 10 characters.'],
							unnamed: true
						}
					}
				]}
			/>
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const alert = canvas.getByRole('alert');
		const items = within(alert).getAllByRole('listitem');

		// The rule that failed without a message adds nothing to the list.
		await expect(items).toHaveLength(3);
		await expect(items[0]).toHaveTextContent('At least one uppercase letter.');
		await expect(items[1]).toHaveTextContent('At least one number.');
		await expect(items[2]).toHaveTextContent('At least 10 characters.');
		await expect(alert).not.toHaveTextContent('true');
	}
};

/**
 * `Field.Error` renders nothing without a message, so it can stay mounted and
 * receive `undefined` entries while the field is valid. With no description
 * either, the control carries no `aria-describedby` at all.
 *
 * @summary Error stays mounted and renders nothing while valid
 */
export const NoError: Story = {
	render: args => (
		<Field.Root {...args}>
			<Label>Email</Label>
			<DemoInput type="email" />
			<Field.Error errors={[undefined]} />
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.queryByRole('alert')).toBeNull();
		await expect(canvas.getByRole('textbox', { name: 'Email' })).not.toHaveAttribute(
			'aria-describedby'
		);
	}
};

/**
 * The description sits right under the control and is announced before the
 * error, even when it appears after the error is on screen and the error
 * carries an `id` of its own.
 *
 * @summary Description announced before the error, whenever it appears
 */
export const DescriptionBeforeError: Story = {
	render: args => {
		const [showHint, setShowHint] = useState(false);

		return (
			<div className="flex flex-col items-start gap-4">
				<Field.Root {...args} invalid>
					<Label>Tax ID</Label>
					<DemoInput inputMode="numeric" />
					{showHint && (
						<Field.Description>Nine digits, with or without the dash.</Field.Description>
					)}
					<Field.Error id="tax-id-error">Enter the tax ID.</Field.Error>
				</Field.Root>
				<button type="button" onClick={() => setShowHint(true)}>
					Show hint
				</button>
			</div>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Tax ID' });

		await expect(canvas.getByRole('alert')).toHaveAttribute('id', 'tax-id-error');
		await expect(input).toHaveAccessibleDescription('Enter the tax ID.');

		await userEvent.click(canvas.getByRole('button', { name: 'Show hint' }));

		await expect(await canvas.findByText('Nine digits, with or without the dash.')).toBeVisible();
		await expect(input).toHaveAccessibleDescription(
			'Nine digits, with or without the dash. Enter the tax ID.'
		);
	}
};

/**
 * `disabled` on the root disables the control through context and sets
 * `data-disabled` for styling.
 *
 * @summary Disabled field driven from the root
 */
export const Disabled: Story = {
	args: {
		disabled: true
	},
	render: args => (
		<Field.Root {...args}>
			<Label>Agency</Label>
			<DemoInput defaultValue="Acme Insurance" />
			<Field.Description>Managed by your administrator.</Field.Description>
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('textbox', { name: 'Agency' })).toBeDisabled();
		await expect(canvasElement.querySelector('[data-slot=field][data-disabled]')).not.toBeNull();
	}
};

/**
 * `readOnly` on the root makes the control read-only through context and sets
 * `data-readonly` for styling. Unlike `disabled`, the value stays focusable,
 * copyable and submitted.
 *
 * @summary Read-only field driven from the root
 */
export const ReadOnly: Story = {
	args: {
		readOnly: true
	},
	render: args => (
		<Field.Root {...args}>
			<Label>Policy number</Label>
			<DemoInput defaultValue="POL-2049-118" />
			<Field.Description>Assigned by the carrier; contact support to change it.</Field.Description>
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Policy number' });

		await expect(input).toHaveAttribute('readonly');
		await expect(input).not.toBeDisabled();
		await expect(canvasElement.querySelector('[data-slot=field][data-readonly]')).not.toBeNull();
	}
};

/**
 * `horizontal` is one row at every width. The first child fills the row and
 * everything after it keeps its natural width, aligned to the right edge, so
 * the controls of stacked fields line up whatever their labels measure. Wrap a
 * label with its description, or a control with its messages, in
 * `Field.Content`. A control sets its own width: `Input` is `w-full`, so it
 * gets one here.
 *
 * @summary Horizontal field, one row at every width, controls right-aligned
 */
export const Horizontal: Story = {
	render: () => (
		<Field.Group className="w-160">
			<Field.Root orientation="horizontal" data-testid="short">
				<Label>Full name</Label>
				<DemoInput defaultValue="Rafa Moro" className="w-72" />
			</Field.Root>

			<Field.Root orientation="horizontal" data-testid="long">
				<Label>Title</Label>
				<Field.Content className="w-72">
					<DemoInput placeholder="Software engineer" />
					<Field.Description>Shown on your public profile.</Field.Description>
				</Field.Content>
			</Field.Root>

			<Field.Root orientation="horizontal" data-testid="switch">
				<Field.Content>
					<Label>Auto-renew</Label>
					<Field.Description>Renews the policy automatically before it expires.</Field.Description>
				</Field.Content>
				<DemoSwitch className="self-center" />
			</Field.Root>

			<div className="w-[20rem]" data-testid="narrow">
				<Field.Root orientation="horizontal">
					<Label>Email</Label>
					<DemoInput type="email" placeholder="you@example.com" className="w-40" />
				</Field.Root>
			</div>
		</Field.Group>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const rect = (element: Element) => element.getBoundingClientRect();

		const short = canvas.getByTestId('short');
		const long = canvas.getByTestId('long');
		const shortInput = short.querySelector('input') as HTMLElement;
		const longInput = long.querySelector('input') as HTMLElement;

		// Controls line up on the right whatever the label measures.
		await expect(rect(shortInput).left).toBe(rect(longInput).left);
		await expect(Math.round(rect(shortInput).right)).toBe(Math.round(rect(short).right));

		// A right-hand Field.Content stacks the control and its message.
		const controlDescription = long.querySelector('[data-slot=field-description]') as HTMLElement;

		await expect(rect(controlDescription).left).toBe(rect(longInput).left);
		await expect(rect(controlDescription).top).toBeGreaterThanOrEqual(rect(longInput).bottom);
		await expect(longInput).toHaveAccessibleDescription('Shown on your public profile.');

		// A natural-width control sits at the right edge too.
		const toggle = canvas.getByRole('switch', { name: 'Auto-renew' });

		await expect(Math.round(rect(toggle).right)).toBe(
			Math.round(rect(canvas.getByTestId('switch')).right)
		);

		// A description right under its label touches it, as in Figma: no gap between the two.
		const switchField = canvas.getByTestId('switch');
		const switchLabel = switchField.querySelector('[data-slot=label]') as HTMLElement;
		const switchDescription = switchField.querySelector(
			'[data-slot=field-description]'
		) as HTMLElement;

		await expect(rect(switchDescription).top).toBe(rect(switchLabel).bottom);

		// Horizontal never folds: the row holds even when the field is narrow.
		const narrow = canvas.getByTestId('narrow');
		const narrowLabel = narrow.querySelector('label') as HTMLElement;
		const narrowInput = narrow.querySelector('input') as HTMLElement;

		await expect(rect(narrowLabel).right).toBeLessThanOrEqual(rect(narrowInput).left);
	}
};

/**
 * `responsive` stacks the parts below `28rem` and behaves like `horizontal`
 * from there: first child fills, the rest keep their width on the right. It
 * measures the field itself, so it needs no particular wrapper. A width that
 * should only apply once horizontal goes behind `@md/field:`.
 *
 * @summary Responsive field that stacks when narrow
 */
export const Responsive: Story = {
	render: () => (
		<div className="flex flex-col gap-8">
			<div className="w-full max-w-160" data-testid="wide">
				<Field.Root orientation="responsive">
					<Label>Email</Label>
					<Field.Content className="@md/field:w-72">
						<DemoInput type="email" placeholder="you@example.com" />
						<Field.Description>
							We only use this to send policy documents, and never to contact you about anything
							else.
						</Field.Description>
					</Field.Content>
				</Field.Root>
			</div>

			<div className="w-full max-w-[20rem]" data-testid="narrow">
				<Field.Root orientation="responsive">
					<Label>Email</Label>
					<Field.Content>
						<DemoInput type="email" placeholder="you@example.com" />
						<Field.Description>We only use this to send policy documents.</Field.Description>
					</Field.Content>
				</Field.Root>
			</div>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const rect = (element: Element) => element.getBoundingClientRect();

		const wide = canvas.getByTestId('wide');
		const wideLabel = wide.querySelector('label') as HTMLElement;
		const wideInput = wide.querySelector('input') as HTMLElement;
		const wideContent = wide.querySelector('[data-slot=field-content]') as HTMLElement;

		await expect(rect(wideLabel).right).toBeLessThanOrEqual(rect(wideInput).left);

		// The width the content was given holds: the root sets no child width from
		// `md` up, so a two-line description does not push it to its max-content
		// width and fold the row.
		await expect(rect(wideContent).width).toBe(288);

		const narrow = canvas.getByTestId('narrow');
		const narrowLabel = narrow.querySelector('label') as HTMLElement;
		const narrowInput = narrow.querySelector('input') as HTMLElement;

		await expect(rect(narrowInput).top).toBeGreaterThanOrEqual(rect(narrowLabel).bottom);
		await expect(rect(narrowInput).left).toBe(rect(narrowLabel).left);
	}
};

/**
 * `Field.Group` stacks fields and owns the space between them. Each field gets
 * its own ids, so several on one page never collide.
 *
 * @summary Several fields stacked in a group
 */
export const Group: Story = {
	render: () => (
		<Field.Group>
			<Field.Root required>
				<Label>Full name</Label>
				<DemoInput placeholder="Jane Doe" />
			</Field.Root>

			<Field.Root required invalid>
				<Label>Email</Label>
				<DemoInput type="email" defaultValue="not-an-email" />
				<Field.Error>Enter a valid email address.</Field.Error>
			</Field.Root>

			<Field.Root>
				<Label optional>Phone number</Label>
				<DemoInput type="tel" placeholder="+1 (555) 000-0000" />
			</Field.Root>
		</Field.Group>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const ids = canvas.getAllByRole('textbox').map(input => input.id);

		await expect(new Set(ids).size).toBe(3);
		await expect(canvas.getAllByRole('alert')).toHaveLength(1);
	}
};

/**
 * `Field.Dependent` holds the fields another field reveals, indented behind a
 * rule right after it. Named after that field's label through
 * `aria-labelledby` (set the label's id with `labelId` on its root), it is a
 * group a screen reader announces with the question. The app decides when it
 * shows: here, while the switch is on.
 *
 * @summary Fields revealed by another field, grouped under its label
 */
export const Dependent: Story = {
	render: () => {
		const [hasClaims, setHasClaims] = useState(true);

		return (
			<Field.Group className="w-120">
				<Field.Root orientation="horizontal" labelId="claims-question">
					<Label>Any claims in the last five years?</Label>
					<DemoSwitch checked={hasClaims} onCheckedChange={setHasClaims} />
				</Field.Root>

				{hasClaims && (
					<Field.Dependent aria-labelledby="claims-question">
						<Field.Root required>
							<Label>Number of claims</Label>
							<DemoInput inputMode="numeric" placeholder="2" />
						</Field.Root>
						<Field.Root>
							<Label optional>Largest claim amount</Label>
							<DemoInput inputMode="decimal" placeholder="$12,500" />
						</Field.Root>
					</Field.Dependent>
				)}

				<Field.Root>
					<Label optional>Notes for the underwriter</Label>
					<DemoInput />
				</Field.Root>
			</Field.Group>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const question = 'Any claims in the last five years?';

		const dependent = canvas.getByRole('group', { name: question });

		await expect(within(dependent).getAllByRole('textbox')).toHaveLength(2);
		await expect(getComputedStyle(dependent).borderLeftWidth).toBe('2px');
		await expect(getComputedStyle(dependent).paddingLeft).toBe('16px');

		await userEvent.click(canvas.getByRole('switch', { name: question }));

		await waitFor(() => expect(canvas.queryByRole('group', { name: question })).toBeNull());
	}
};

/**
 * Without `aria-labelledby` or `aria-label`, `Field.Dependent` keeps its
 * indent but is no group: an unnamed group only adds verbosity.
 *
 * @summary Unnamed Field.Dependent renders no group role
 */
export const DependentUnnamed: Story = {
	tags: ['!dev', '!autodocs', '!manifest'],
	render: () => (
		<Field.Dependent>
			<Field.Root>
				<Label>Number of claims</Label>
				<DemoInput />
			</Field.Root>
		</Field.Dependent>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.queryByRole('group')).toBeNull();
		await expect(canvas.getByRole('textbox', { name: 'Number of claims' })).toBeVisible();
	}
};

/**
 * Named with `aria-label` alone, `Field.Dependent` is a group with that name,
 * for a block whose question has no label element to point at.
 *
 * @summary Field.Dependent named by aria-label
 */
export const DependentAriaLabel: Story = {
	tags: ['!dev', '!autodocs', '!manifest'],
	render: () => (
		<Field.Dependent aria-label="Claim details">
			<Field.Root>
				<Label>Number of claims</Label>
				<DemoInput />
			</Field.Root>
		</Field.Dependent>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const dependent = canvas.getByRole('group', { name: 'Claim details' });

		await expect(
			within(dependent).getByRole('textbox', { name: 'Number of claims' })
		).toBeVisible();
	}
};

/**
 * Outside a `Field.Root` every part reads a `null` context and works on its own
 * props alone: `Label` needs its `htmlFor`, `Field.Error` its own `id`.
 *
 * @summary Label and Field.Error used without a Field.Root
 */
export const StandaloneOutsideField: Story = {
	render: () => (
		<div className="flex flex-col gap-2">
			<Label htmlFor="standalone-email">Email</Label>
			<DemoInput id="standalone-email" type="email" aria-describedby="standalone-error" />
			<Field.Error id="standalone-error">Something went wrong.</Field.Error>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('textbox', { name: 'Email' })).toHaveAttribute(
			'id',
			'standalone-email'
		);
		await expect(canvas.getByRole('alert')).toHaveAttribute('id', 'standalone-error');
	}
};

/**
 * A context is a default, never an override: an explicit `htmlFor` or `id` on a
 * part wins over what `Field.Root` provides.
 *
 * @summary Explicit props on a part win over the field's context
 */
export const OwnPropsWin: Story = {
	render: () => (
		<Field.Root>
			<Label htmlFor="own-input">Email</Label>
			<input id="own-input" type="email" className={inputRecipe()} />
			<Field.Description id="own-description">Points wherever you say.</Field.Description>
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByText('Email').closest('label')).toHaveAttribute('for', 'own-input');
		await expect(canvas.getByRole('textbox', { name: 'Email' })).toHaveAttribute('id', 'own-input');
		await expect(canvas.getByText(/Points wherever/)).toHaveAttribute('id', 'own-description');
	}
};

/**
 * Re-provides `FieldContext` under the root with errors that come from outside.
 * Must sit inside `Field.Root` so it inherits the wiring.
 */
const ErrorProvider = ({
	errors,
	children
}: {
	errors?: FieldErrorLike[];
	children: ReactNode;
}) => {
	const field = use(FieldContext);

	return <FieldContext value={field && { ...field, errors }}>{children}</FieldContext>;
};

/**
 * `FieldContext` is an extension point: re-provided under the root with the
 * errors, a bare `<Field.Error />` renders them — here with `useState` and no
 * form library. `InputContext` extends the same way with `value`, `onChange`,
 * `onBlur` and `name`; see `FieldText`.
 *
 * @summary Errors supplied to a bare Field.Error through context
 */
export const ErrorsFromContext: Story = {
	render: () => {
		const [value, setValue] = useState('');
		const [touched, setTouched] = useState(false);

		const errors = touched && !value ? [{ message: 'Required' }] : undefined;

		return (
			<Field.Root invalid={!!errors} required>
				<Label>Email</Label>
				<DemoInput
					type="email"
					value={value}
					onChange={event => setValue(event.target.value)}
					onBlur={() => setTouched(true)}
				/>
				<ErrorProvider errors={errors}>
					<Field.Error />
				</ErrorProvider>
			</Field.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Email' });

		await expect(canvas.queryByRole('alert')).toBeNull();

		await userEvent.click(input);
		await userEvent.tab();

		await expect(await canvas.findByRole('alert')).toHaveTextContent('Required');
		await expect(input).toHaveAttribute('aria-invalid', 'true');

		await userEvent.type(input, 'jane@example.com');

		await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());
		await expect(input).not.toHaveAttribute('aria-invalid');
	}
};
