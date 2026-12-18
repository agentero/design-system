'use client';

import {
	ComponentPropsWithRef,
	ReactNode,
	use,
	useCallback,
	useId,
	useLayoutEffect,
	useState
} from 'react';

import { InfoIcon } from 'lucide-react';
import { tv, VariantProps } from 'tailwind-variants';

import { cn } from '../../lib';
import { legacyIconFill } from '../icons/legacy-fill';
import { Label as BaseLabel, LabelContext, type LabelProps } from '../label';
import { Tooltip, type TooltipProps } from '../tooltip';
import {
	FieldContext,
	type FieldContextValue,
	type FieldDescriptionProps,
	type FieldErrorLike,
	type FieldErrorProps,
	type FieldMessageKind,
	useFieldContext
} from './context';

/**
 * Style recipe for Field. Slots: `group`, `dependent`, `root`, `content`,
 * `label`, `labelTooltip`, `description`, `error`. The `orientation` variant applies to
 * `root`.
 *
 * @summary tailwind-variants recipe backing the Field parts
 */
export const fieldRecipe = tv({
	slots: {
		group: 'flex w-full flex-col gap-7 [&>[data-slot=field-group]]:gap-4',
		dependent: 'flex w-full flex-col gap-4 border-l-2 border-border-default-base-primary pl-4',
		root: 'group/field flex w-full gap-2',
		content: [
			'flex flex-col gap-2 leading-snug',
			'[&>:is([data-slot=label],[data-slot=field-label])+[data-slot=field-description]]:-mt-2'
		],
		label: 'flex flex-wrap items-center gap-1',
		labelTooltip: [
			'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-sm',
			'text-icon-input-default [&_svg]:size-5',
			legacyIconFill,
			'focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring-button-primary'
		],
		description: [
			'text-sm leading-normal font-normal text-text-input-placeholder',
			// Balanced lines when the description sits beside the label: always in
			// `horizontal`, and from `md` in `responsive` (the `@md/field` query only
			// matches inside a responsive root, the only one that is a container).
			'group-data-[orientation=horizontal]/field:text-balance @md/field:text-balance',
			'[&>a]:underline [&>a]:underline-offset-4'
		],
		error: [
			'text-sm font-normal text-text-input-destructive',
			'[&>ul]:ml-4 [&>ul]:flex [&>ul]:list-disc [&>ul]:flex-col [&>ul]:gap-1'
		]
	},
	variants: {
		orientation: {
			vertical: {
				root: 'flex-col [&>*]:w-full [&>.sr-only]:w-auto'
			},
			// One row at every width. The first child (the label, or a `Field.Content`
			// holding label and description) fills the row; everything after it keeps
			// its natural width and ends up aligned to the right edge, so the controls
			// of stacked fields line up whatever their labels measure. A control sets
			// its own width (`Input` is `w-full`, so give it one here); a right-hand
			// `Field.Content` that should grow instead opts in with `flex-1`.
			horizontal: {
				root: [
					'flex-row items-center [&>:first-child]:flex-1',
					'has-[>[data-slot=field-content]]:items-start'
				]
			},
			// Stacked below `md` (28rem), one row from there, measured on the field
			// itself: the root always wraps, so the row folds on its own and the
			// direction never changes. Every queried utility has a child as its
			// subject, because an element cannot query the container it is — a
			// `@md/field:` class on the root itself would never match. Above `md`
			// nothing here touches the children's widths, so a control or a
			// `Field.Content` keeps the width it was given.
			responsive: {
				root: [
					'@container/field flex-row flex-wrap items-start',
					'@max-md/field:[&>*]:w-full @max-md/field:[&>.sr-only]:w-auto',
					'@md/field:[&>*]:self-center @md/field:[&>:first-child]:flex-1',
					'@md/field:has-[>[data-slot=field-content]]:[&>*]:self-start'
				]
			}
		}
	},
	defaultVariants: {
		orientation: 'vertical'
	}
});

const slots = fieldRecipe();

const messageRank = (kind?: FieldMessageKind) =>
	kind === 'description' ? 0 : kind === 'error' ? 1 : 2;

export type FieldVariants = VariantProps<typeof fieldRecipe>;

export type FieldGroupProps = ComponentPropsWithRef<'div'>;

/**
 * Stacks sibling fields and owns the space between them. The gap lives here
 * rather than as a margin on each field, so a field never carries spacing it
 * cannot control. Nest a `Field.Group` to tighten a sub-set of fields.
 *
 * @summary Stacks sibling fields and owns the space between them
 */
export const Group = ({ className, ...props }: FieldGroupProps) => (
	<div data-slot="field-group" className={cn(slots.group(), className)} {...props} />
);
Group.displayName = 'Field.Group';

export type FieldDependentProps = ComponentPropsWithRef<'div'>;

/**
 * Holds the fields another field reveals, such as the follow-up questions a
 * "Yes" opens. It sits right after that field, indented behind a rule, and
 * stacks its fields with the tighter gap of a nested `Field.Group`. Every
 * native attribute is forwarded.
 *
 * Name it after the field that reveals it, with `aria-labelledby` pointing at
 * that field's label: it then becomes a `role="group"`, and a screen reader
 * announces the question on entering it. Unnamed, it stays a plain `<div>`, since
 * an unnamed group only adds verbosity. In a react-hook-form form use
 * `Form.Dependent`, which finds the label by the field's `name`.
 *
 * Showing and hiding it is the app's: render it only while the answer calls for it.
 *
 * @summary Indented block for the fields another field reveals
 *
 * @example
 * {hasClaims && (
 *   <Field.Dependent aria-labelledby={claimsLabelId}>
 *     <FieldText>…</FieldText>
 *   </Field.Dependent>
 * )}
 */
export const Dependent = ({ className, ...props }: FieldDependentProps) => {
	const named = props['aria-labelledby'] !== undefined || props['aria-label'] !== undefined;

	return (
		<div
			data-slot="field-dependent"
			role={named ? 'group' : undefined}
			className={cn(slots.dependent(), className)}
			{...props}
		/>
	);
};
Dependent.displayName = 'Field.Dependent';

export type FieldRootProps = ComponentPropsWithRef<'div'> & {
	/**
	 * Layout of the field. `vertical` (default) stacks label, control and
	 * messages. `horizontal` is one row at every width: the first child fills it
	 * and the rest keep their natural width, aligned to the right, so the
	 * controls of stacked fields line up. `responsive` stacks below `28rem` and
	 * behaves like `horizontal` from there, measured on the field itself, so it
	 * needs no particular wrapper. In both, `Field.Content` groups a control with
	 * its messages, or a label with its description.
	 */
	orientation?: FieldVariants['orientation'];
	/**
	 * Marks the field as failing validation: sets `data-invalid` on the root and
	 * `aria-invalid` on the control through its context, which drives the
	 * control's destructive border. The label keeps its color by design.
	 */
	invalid?: boolean;
	/** Disables the control through its context and sets `data-disabled` on the root. */
	disabled?: boolean;
	/**
	 * Makes the control read-only through its context (focusable and copyable,
	 * not editable, still submitted) and sets `data-readonly` on the root.
	 */
	readOnly?: boolean;
	/**
	 * Single source of truth for a required field: the `Label` shows its
	 * asterisk and the control receives `required`, both through context.
	 */
	required?: boolean;
	/**
	 * `id` for the control. Generated when omitted. Set it here, not on the
	 * control, so the label and the messages keep pointing at the right element.
	 */
	controlId?: string;
	/**
	 * `id` for the label. Generated when omitted. A form adapter sets it so a
	 * `Form.Dependent` can point at the label by the field's `name`.
	 */
	labelId?: string;
};

/**
 * Wraps one label, control, description and error into a single field and
 * wires the accessibility relationships between them. It generates the ids
 * and shares them through context: `Label` reads `LabelContext`,
 * `Field.Description` and `Field.Error` read `FieldContext` and register
 * themselves so the control's `aria-describedby` lists exactly the messages on
 * screen, and a `Field<X>` such as `FieldText` provides the control's context so
 * the control associates itself too. Nobody passes an `id` by hand. The label
 * gets an id as well (`labelId` in `FieldContext`) for a control that must
 * name itself with `aria-labelledby`, as `Combobox.Input` does.
 *
 * Presentational and form-library agnostic: pass `invalid` and the error
 * messages from whatever validates the form. Deliberately not a `role="group"`:
 * one field is not a set of related controls, and an unnamed group only adds
 * screen-reader verbosity. Real groupings belong to a fieldset with a legend.
 *
 * @summary Wraps a label, control, description and error into one field
 *
 * @example
 * <Field.Root invalid={!!error} required>
 *   <Field.Label>Email</Field.Label>
 *   <Input type="email" />
 *   <Field.Description>We only use this for policy documents.</Field.Description>
 *   <Field.Error errors={[error]} />
 * </Field.Root>
 */
export const Root = ({
	className,
	orientation = 'vertical',
	invalid = false,
	disabled = false,
	readOnly = false,
	required = false,
	controlId: controlIdProp,
	labelId: labelIdProp,
	...props
}: FieldRootProps) => {
	const generatedId = useId();

	const controlId = controlIdProp ?? `${generatedId}-control`;
	const labelId = labelIdProp ?? `${generatedId}-label`;
	const descriptionId = `${generatedId}-description`;
	const errorId = `${generatedId}-error`;

	// The messages register themselves from a layout effect, so `aria-describedby`
	// lists exactly the elements in the DOM and never a dangling id. Registering
	// an id twice is a no-op: the same array comes back and React skips the render.
	const [messages, setMessages] = useState<{ id: string; kind?: FieldMessageKind }[]>([]);

	const registerMessage = useCallback((id: string, kind?: FieldMessageKind) => {
		setMessages(registered =>
			registered.some(message => message.id === id) ? registered : [...registered, { id, kind }]
		);

		return () => setMessages(registered => registered.filter(message => message.id !== id));
	}, []);

	// The description reads before the error, as it sits above it, whatever the
	// order they mounted in.
	const describedBy =
		[...messages]
			.sort((a, b) => messageRank(a.kind) - messageRank(b.kind))
			.map(message => message.id)
			.join(' ') || undefined;

	const field: FieldContextValue = {
		controlId,
		labelId,
		descriptionId,
		errorId,
		describedBy,
		registerMessage,
		invalid,
		disabled,
		readOnly,
		required
	};

	return (
		<FieldContext value={field}>
			<LabelContext value={{ id: labelId, htmlFor: controlId, required: required || undefined }}>
				<div
					data-slot="field"
					data-orientation={orientation}
					data-invalid={invalid || undefined}
					data-disabled={disabled || undefined}
					data-readonly={readOnly || undefined}
					className={cn(slots.root({ orientation }), className)}
					{...props}
				/>
			</LabelContext>
		</FieldContext>
	);
};
Root.displayName = 'Field.Root';

export type FieldContentProps = ComponentPropsWithRef<'div'>;

/**
 * Stacks parts vertically inside a `horizontal` or `responsive` field: a label
 * with its description on the left, or a control with its messages on the
 * right. Takes its natural width unless it comes first; give it a width, or
 * `flex-1` to grow.
 *
 * @summary Stacks control, description and error beside the label
 */
export const Content = ({ className, ...props }: FieldContentProps) => (
	<div data-slot="field-content" className={cn(slots.content(), className)} {...props} />
);
Content.displayName = 'Field.Content';

export type FieldLabelProps = LabelProps & {
	/**
	 * Hint revealed on hover or focus from an info icon beside the caption. The
	 * icon is a sibling of the `<label>`, never inside it, so it keeps its own
	 * accessible name ("More information" and the caption) and clicking it does
	 * not focus the control.
	 */
	tooltip?: ReactNode;
	/** Preferred side of the tooltip. Defaults to `'top'`. */
	tooltipSide?: TooltipProps['side'];
};

/**
 * The field's caption row: a `Label` and, when `tooltip` is given, an info
 * button beside it. The `Label` associates itself with the control through the
 * field's context, so no `htmlFor` is passed by hand. A bare `Label` inside a
 * field works too; use `Field.Label` when you need the tooltip.
 *
 * @summary The field's caption, with an optional tooltip beside it
 *
 * @example
 * <Field.Label required tooltip="Issued by the IRS">Tax ID</Field.Label>
 */
export const Label = ({ tooltip, tooltipSide, id: idProp, ...props }: FieldLabelProps) => {
	const generatedId = useId();
	// Inside a Field.Root the label already has an id in LabelContext, which a
	// group control points its aria-labelledby at; keep it.
	const labelId = idProp ?? use(LabelContext)?.id ?? `${generatedId}-label`;

	return (
		<div data-slot="field-label" className={slots.label()}>
			<BaseLabel id={labelId} {...props} />

			{tooltip && <LabelTooltip tooltip={tooltip} tooltipSide={tooltipSide} labelId={labelId} />}
		</div>
	);
};
Label.displayName = 'Field.Label';

/**
 * The info button beside a field's caption. Internal: `Field.Label` renders it,
 * and so does the title of a group field, which is not a `<label>`.
 */
export const LabelTooltip = ({
	tooltip,
	tooltipSide,
	labelId
}: Pick<FieldLabelProps, 'tooltip' | 'tooltipSide'> & {
	/** The caption's id: the button is named "More information" followed by it. */
	labelId?: string;
}) => {
	const tooltipId = `${useId()}-tooltip`;

	return (
		<Tooltip content={tooltip} side={tooltipSide} asChild>
			{/* Named "More information" followed by the caption, so a form with several
			    tooltips does not announce a row of identical buttons. */}
			<button
				type="button"
				id={tooltipId}
				data-slot="field-label-tooltip"
				aria-label="More information"
				aria-labelledby={labelId ? `${tooltipId} ${labelId}` : undefined}
				className={slots.labelTooltip()}>
				<InfoIcon />
			</button>
		</Tooltip>
	);
};

/**
 * Helper text explaining what the field expects, announced through the
 * control's `aria-describedby`. One per field: it takes the field's single
 * description id, so put several hints in one `Field.Description`. For
 * validation feedback use `Field.Error`.
 *
 * @summary Helper text explaining what the field expects
 */
export const Description = ({ className, id: idProp, ...props }: FieldDescriptionProps) => {
	const field = useFieldContext();
	const id = idProp ?? field?.descriptionId;
	// The callback is stable across the root's renders; depending on the whole
	// context object would re-register on every render instead.
	const registerMessage = field?.registerMessage;

	// A layout effect, so the root re-renders with the id before the first paint
	// and the control never shows a frame without its description.
	useLayoutEffect(
		() => (id ? registerMessage?.(id, 'description') : undefined),
		[registerMessage, id]
	);

	return (
		<p
			data-slot="field-description"
			id={id}
			className={cn(slots.description(), className)}
			{...props}
		/>
	);
};
Description.displayName = 'Field.Description';

/**
 * Pulls every message out of one error. `types` holds all the rules that
 * failed when the form collects them all, and `message` only the first, so
 * `types` wins whenever it is there. A rule that failed without a message of
 * its own contributes nothing.
 */
const toMessages = (error: FieldErrorLike): string[] => {
	const all = Object.values(error?.types ?? {})
		.flat()
		.filter((message): message is string => typeof message === 'string' && message.length > 0);

	if (all.length) {
		return all;
	}

	return error?.message ? [error.message] : [];
};

/**
 * Validation feedback for the field, announced as an alert when it appears.
 * Place it after `Field.Description`: the control's `aria-describedby` reads
 * the description first as well. Renders nothing without a message, so it can
 * stay mounted unconditionally;
 * set `invalid` on `Field.Root` alongside it. Takes `children` or an `errors`
 * array, and a form adapter can supply `errors` through `FieldContext` so a
 * bare `<Field.Error />` renders them. One per field: it takes the field's
 * single error id, and several errors render as one list — several, here,
 * meaning either several entries or one entry whose `types` lists every rule
 * that failed.
 *
 * @summary Validation feedback for the field, announced as an alert
 */
const FieldError = ({
	className,
	children,
	errors: errorsProp,
	id: idProp,
	...props
}: FieldErrorProps) => {
	const field = useFieldContext();
	const id = idProp ?? field?.errorId;
	const errors = errorsProp ?? field?.errors;
	const registerMessage = field?.registerMessage;

	const messages = [...new Set(errors?.flatMap(toMessages))];

	const content =
		children ??
		(messages.length > 1 ? (
			<ul>
				{messages.map(message => (
					<li key={message}>{message}</li>
				))}
			</ul>
		) : (
			messages[0]
		));

	// Only a rendered message is announced; while there is none the field's
	// `aria-describedby` does not mention this element.
	const hasContent = !!content;

	useLayoutEffect(
		() => (hasContent && id ? registerMessage?.(id, 'error') : undefined),
		[registerMessage, hasContent, id]
	);

	if (!content) {
		return null;
	}

	return (
		<div
			role="alert"
			data-slot="field-error"
			id={id}
			className={cn(slots.error(), className)}
			{...props}>
			{content}
		</div>
	);
};
FieldError.displayName = 'Field.Error';

export { FieldError as Error };
