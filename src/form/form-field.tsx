'use client';

import { ReactNode, use } from 'react';

import {
	type BrowserNativeObject,
	type Control,
	type FieldError,
	type FieldPath,
	type FieldValues,
	type IsAny,
	type OpaqueType,
	type Primitive,
	type UseControllerProps,
	useController
} from 'react-hook-form';

import { Field, type FieldLabelProps, fieldRecipe, useFieldContext } from '../field';
import { LabelTooltip } from '../field/field';
import { labelRecipe } from '../label';
import { LabelText } from '../label/label';
import { FormIdContext, formFieldLabelId } from './context';

// The shell every `Form<X>` field shares. Internal: `/form` does not export it,
// and it imports no control, so an entry built on it bundles only its own.

// The paths of `T` whose value is a `V`, built key by key. react-hook-form's
// `FieldPathByValue` filters `FieldPath<T>` instead, and that union has already
// lost every path into a nested record with string keys: `creds.${string}`
// absorbs `creds.${string}.${string}`, and the record left behind is not a
// `V`. Here a key whose value is an object yields only the paths under it, so
// nothing absorbs them. Same depth limit (10) and same leaves as
// react-hook-form; the `Extract` keeps the result inside `FieldPath<T>`, which
// also stops a recursive type where react-hook-form does.
//
// The helpers are exported so the declaration emit can name them: left
// local, it inlines their expansion into each entry's `.d.ts` and runs out of
// memory (TS7056).
export type PrevDepth = [never, 0, 1, 2, 3, 4, 5, 6, 7, 8];

export type PathsByValueStep<K extends string, TValue, V, D extends number> =
	IsAny<TValue> extends true
		? `${K}` | `${K}.${string}`
		: [TValue] extends [V]
			? // A key holding only `null` or `undefined` has no keys to check: `keyof
				// never` is every key, so the next line would take it for a record.
				[NonNullable<TValue>] extends [never]
				? `${K}`
				: string extends keyof NonNullable<TValue>
					? // A record with string keys is walked, never taken as the value: it
						// passes for any `V` whose keys are all optional (`FileDropValue`),
						// and its `${K}.${string}` would absorb the paths under it.
						PathsUnder<K, TValue, V, D>
					: `${K}` | PathsUnder<K, TValue, V, D>
			: PathsUnder<K, TValue, V, D>;

// The paths under key `K`, as react-hook-form also walks into an object that
// is itself a `V`: a `File` inside a `FileDropValue` is one too.
export type PathsUnder<K extends string, TValue, V, D extends number> = TValue extends
	| Primitive
	| BrowserNativeObject
	| OpaqueType
	? never
	: `${K}.${PathsByValue<TValue, V, PrevDepth[D]>}`;

export type PathsByValue<T, V, D extends number = 9> = [D] extends [never]
	? never
	: T extends ReadonlyArray<infer TItem>
		? number extends T['length']
			? PathsByValueStep<`${number}`, TItem, V, D>
			: {
					[K in Exclude<keyof T, keyof unknown[]>]-?: PathsByValueStep<K & string, T[K], V, D>;
				}[Exclude<keyof T, keyof unknown[]>]
		: { [K in keyof T]-?: PathsByValueStep<K & string, T[K], V, D> }[keyof T];

/**
 * The paths of a form's values that hold a `TValue`: what a `Form<X>` entry
 * binds to, given the value it stores. Unlike react-hook-form's
 * `FieldPathByValue`, a path into a nested record with string keys
 * (`'CA.user'` on `Record<string, Record<string, TValue>>`) is one of them.
 * On every other shape it gives the same paths. Untyped forms (`FieldValues`)
 * accept any path.
 */
export type FormPathByValue<TFieldValues extends FieldValues, TValue> = Extract<
	PathsByValue<TFieldValues, TValue>,
	FieldPath<TFieldValues>
>;

/**
 * The paths of a form's values that hold a string, `null` and `undefined`
 * included: what every `Form<X>` entry storing a string binds to. A path into
 * a nested record with string keys (`'CA.user'` on
 * `Record<string, Record<string, string>>`) is one of them; a path to a
 * number, a boolean or an object is not. Untyped forms (`FieldValues`) accept
 * any path.
 */
export type FormStringPath<TFieldValues extends FieldValues> = FormPathByValue<
	TFieldValues,
	string | null | undefined
>;

/**
 * A `Form<X>` entry's control props without the ones the field owns: `id`
 * (the field's `controlId`), `name`, `value` and `defaultValue`
 * (react-hook-form's), `ref`, and the state the label and the root follow as
 * well (`disabled`, `required`, `readOnly`, `aria-invalid`).
 */
export type FormControlProps<TControlProps> = Omit<
	TControlProps,
	| 'id'
	| 'name'
	| 'value'
	| 'defaultValue'
	| 'ref'
	| 'disabled'
	| 'required'
	| 'readOnly'
	| 'aria-invalid'
>;

/**
 * Props every `Form<X>` field takes besides its control's: the binding to the
 * form and the parts of the field around the control. An entry intersects it
 * with its field root's props (`FormFieldRootProps`) and its own
 * `<control>Props`, and narrows `TName` to the paths holding its value type.
 */
export type FormFieldProps<
	TFieldValues extends FieldValues = FieldValues,
	TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
	TTransformedValues = TFieldValues
> = {
	/**
	 * Path of the value in the form, nested paths included (`'agency.npn'`).
	 * Type it against the form's values by passing their type as the
	 * component's first generic, or by passing `control`: the path must then
	 * exist and hold a value of the field's type.
	 */
	name: TName;
	/**
	 * The form's `control`, from `useForm()`. Defaults to the one the
	 * surrounding `Form.Root` provides; pass it explicitly to get `name`
	 * inference without writing the generic, or when the field renders outside
	 * a `Form.Root`. A `control` whose resolver transforms the values is
	 * accepted as is.
	 */
	control?: Control<TFieldValues, any, TTransformedValues>;
	/**
	 * react-hook-form validation rules for this field (`required`, `pattern`,
	 * `validate`…), same as `register`'s. They only validate: `rules.required`
	 * does not mark the field `required` — that is a separate, visible decision.
	 * They are skipped while the field is `disabled` or `readOnly`: the user
	 * cannot change the value, so a failing rule would block the submit with
	 * nothing to fix. A resolver's schema is not skipped; it decides on its own.
	 */
	rules?: UseControllerProps<TFieldValues, TName>['rules'];
	/**
	 * Drops the value from the form when the field unmounts, react-hook-form's
	 * `shouldUnregister`. Defaults to `false`: a field revealed by another one
	 * keeps its value while hidden.
	 */
	shouldUnregister?: boolean;
	/**
	 * The caption: the field's label, or the title a group field's options are
	 * named after. Text in almost every case.
	 */
	label: ReactNode;
	/**
	 * Helper text announced through the control's `aria-describedby`: under the
	 * control and above the error in most fields, under the title in a group
	 * field. Use it for guidance the user needs before filling the field; put
	 * details worth a click in `tooltip` instead.
	 */
	description?: ReactNode;
	/**
	 * Content of an info tooltip rendered beside the label, for details that
	 * would clutter the description. The trigger is a sibling of the label, so
	 * the field's accessible name stays the label text.
	 */
	tooltip?: FieldLabelProps['tooltip'];
	/** Preferred side of the tooltip. Defaults to `'top'`. */
	tooltipSide?: FieldLabelProps['tooltipSide'];
	/**
	 * Appends a muted " (optional)" to the label. The forms mark optional fields
	 * rather than required ones; ignored when `required` is set.
	 */
	optional?: boolean;
	/**
	 * Marks the field required: an asterisk on the caption, and `required` on
	 * the control where it has a required state (`aria-required` on a radio
	 * group; a checkbox group has none), which assistive technology announces.
	 * It does not validate — pair it with `rules.required` or a
	 * resolver — and it never triggers the browser bubble, since `Form.Root`
	 * renders `noValidate`.
	 */
	required?: boolean;
	/**
	 * Disables the control and marks the field. Unlike react-hook-form's own
	 * `disabled` option, the value stays in the submitted data: disabling a
	 * field is a presentation decision, not a change to the form's values.
	 */
	disabled?: boolean;
};

/**
 * A field root's props as a `Form<X>` takes them: without `invalid`, which the
 * field's state sets, and `children`, which the entry renders. `disabled` and
 * `required` come from `FormFieldProps` instead, whose docs describe them in a
 * form, so the Docs page shows one description for each. The root's own
 * `defaultValue`, `defaultChecked` and `onChange` are out too: on the wrapper
 * they would compile and do nothing, where the form's value belongs in
 * `useForm`'s `defaultValues` and a change handler on the control's props.
 */
export type FormFieldRootProps<TRootProps> = Omit<
	TRootProps,
	'invalid' | 'children' | 'disabled' | 'required' | 'defaultValue' | 'defaultChecked' | 'onChange'
>;

/**
 * Binds a `Form<X>` field to its form. It takes the entry's props once the
 * entry has taken its own `<control>Props` out, and splits them three ways:
 *
 * - `field` and `fieldState` from `useController`; the entry maps
 *   `field.value` and `field.onChange` onto its control,
 * - `rootProps` for the field root (`FieldText`, `FieldTextArea`…): every
 *   prop the shell does not own, plus `invalid` and `disabled`,
 * - `shellProps` for `FormFieldShell`, for `FormFieldContent` in a field
 *   whose control sits beside its text, or for `FormFieldGroupShell` in a
 *   group of controls.
 */
export const useFormField = <
	TFieldValues extends FieldValues,
	TName extends FieldPath<TFieldValues>,
	TTransformedValues,
	TRest extends object
>({
	name,
	control,
	rules,
	shouldUnregister,
	disabled,
	label,
	description,
	tooltip,
	tooltipSide,
	optional,
	readOnly,
	...root
}: FormFieldProps<TFieldValues, TName, TTransformedValues> & TRest & { readOnly?: boolean }) => {
	// `disabled` stays out of `useController` on purpose: react-hook-form drops
	// a disabled field's value from the submitted data, and a disabled control
	// here keeps submitting its value. A locked field skips its rules instead,
	// re-registered without them on every render, so toggling the lock takes
	// effect on the next validation.
	// Inside a `Form.Root` the label's id follows from the form and the `name`,
	// so a `Form.Dependent` given the same `name` can point at it.
	const formId = use(FormIdContext);

	const { field, fieldState } = useController({
		name,
		control,
		rules: disabled || readOnly ? undefined : rules,
		shouldUnregister
	});

	return {
		field,
		fieldState,
		rootProps: {
			labelId: formId ? formFieldLabelId(formId, name) : undefined,
			...root,
			readOnly,
			invalid: fieldState.invalid,
			disabled: disabled || field.disabled
		},
		shellProps: { label, description, tooltip, tooltipSide, optional, error: fieldState.error }
	};
};

type FormFieldPartsProps = Pick<
	FormFieldProps,
	'label' | 'description' | 'tooltip' | 'tooltipSide' | 'optional'
> & {
	/**
	 * The field's error, from `useController`'s `fieldState`. A list renders
	 * every message, for an entry with an error of its own besides the form's.
	 */
	error?: FieldError | FieldError[];
};

// The label and the messages every `Form<X>` field renders, in one place so a
// fix reaches the shell and `FormFieldContent` alike.
const FormFieldLabel = ({ label, tooltip, tooltipSide, optional }: FormFieldPartsProps) => (
	<Field.Label tooltip={tooltip} tooltipSide={tooltipSide} optional={optional}>
		{label}
	</Field.Label>
);

const FormFieldMessages = ({ description, error }: FormFieldPartsProps) => (
	<>
		{description && <Field.Description>{description}</Field.Description>}
		<Field.Error errors={error ? [error].flat() : undefined} />
	</>
);

export type FormFieldShellProps = FormFieldPartsProps & {
	/**
	 * Groups the control with its messages in a `Field.Content`, for a field
	 * root that takes an `orientation`: the messages then stay under the control
	 * when the field lays out as a row. One DOM shape whatever the orientation.
	 */
	wrapContent?: boolean;
	/** The control. */
	children: ReactNode;
};

/**
 * The parts of a `Form<X>` field around its control, in the standard order:
 * label, control, description, error. Render it inside the field root, which
 * provides the context every part reads.
 *
 * It fits a field with a single control and its label above it. A field whose
 * control sits beside its text (a switch, a checkbox) renders
 * `FormFieldContent` next to the control instead, and a group of controls (a
 * radio group, a checkbox group) renders `FormFieldGroupShell`.
 */
export const FormFieldShell = ({ wrapContent, children, ...parts }: FormFieldShellProps) => {
	const body = (
		<>
			{children}
			<FormFieldMessages {...parts} />
		</>
	);

	return (
		<>
			<FormFieldLabel {...parts} />
			{wrapContent ? <Field.Content>{body}</Field.Content> : body}
		</>
	);
};

export type FormFieldContentProps = FormFieldPartsProps;

/**
 * The text of a `Form<X>` field whose control sits beside it: the label, the
 * description and the error stacked in a `Field.Content`. Render it inside the
 * field root, before or after the control.
 */
export const FormFieldContent = (parts: FormFieldContentProps) => (
	<Field.Content>
		<FormFieldLabel {...parts} />
		<FormFieldMessages {...parts} />
	</Field.Content>
);

// The title of a group field: what `Field.Label` shows, in a `<span>` rather
// than a `<label>`. A `<label for>` names one control and a group holds
// several, so the group points at this title with `aria-labelledby` instead
// (the controls read the field's `labelId` for it) and the browser reports no
// label without a control.
const FormFieldGroupTitle = ({ label, tooltip, tooltipSide, optional }: FormFieldPartsProps) => {
	const field = useFieldContext();

	return (
		<div data-slot="field-label" className={fieldRecipe().label()}>
			<span id={field?.labelId} data-slot="label" className={labelRecipe().root()}>
				<LabelText optional={optional} required={field?.required}>
					{label}
				</LabelText>
			</span>

			{tooltip && (
				<LabelTooltip tooltip={tooltip} tooltipSide={tooltipSide} labelId={field?.labelId} />
			)}
		</div>
	);
};

export type FormFieldGroupShellProps = FormFieldPartsProps & {
	/** The group of controls. */
	children: ReactNode;
};

/**
 * The parts of a `Form<X>` field whose control is a group of options: the
 * title with its description above the options, and the error under them, as
 * Figma lays out a radio group. Render it inside the field root, which
 * provides the ids: the title takes the field's `labelId`, and the group reads
 * it, with the messages' ids, from the field's context.
 */
export const FormFieldGroupShell = ({ children, ...parts }: FormFieldGroupShellProps) => (
	<>
		<Field.Content>
			<FormFieldGroupTitle {...parts} />
			{parts.description && <Field.Description>{parts.description}</Field.Description>}
		</Field.Content>
		{children}
		<Field.Error errors={parts.error ? [parts.error].flat() : undefined} />
	</>
);
