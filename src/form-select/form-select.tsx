'use client';

import { type ReactNode } from 'react';

import { type FieldValues } from 'react-hook-form';

import { mergeProps } from '../../lib';
import { Field, type FieldRootProps } from '../field';
import {
	FormFieldShell,
	type FormFieldProps,
	type FormFieldRootProps,
	type FormStringPath,
	useFormField
} from '../form/form-field';
import {
	Content,
	Root,
	type SelectContentProps,
	type SelectRootProps,
	type SelectTriggerProps,
	Trigger
} from '../select/select';

/**
 * Props `FormSelect` forwards to its `Select.Root`: `onValueChange`, `open`,
 * `onOpenChange`, `dir`… `onValueChange` runs after react-hook-form's, which
 * is already wired. react-hook-form owns `name` and `value` (start it in
 * `useForm`'s `defaultValues`), and `disabled` and `required` are props of
 * `FormSelect` itself, so the label and the root follow them too.
 */
export type FormSelectRootProps = Omit<
	SelectRootProps,
	'name' | 'value' | 'defaultValue' | 'disabled' | 'required' | 'children'
>;

/**
 * Props `FormSelect` forwards to its `Select.Trigger`: `placeholder`, `size`,
 * `className`, `aria-*`… The field owns `id` (choose it with `controlId`) and
 * `aria-invalid`, and the ref reaches react-hook-form so it can focus the
 * field on a failed submit. `aria-describedby` stays open: its ids join the
 * ones the field wires. `onBlur` runs after react-hook-form's.
 */
export type FormSelectTriggerProps = Omit<
	SelectTriggerProps,
	'id' | 'ref' | 'aria-invalid' | 'children'
>;

/**
 * Props `FormSelect` forwards to its `Select.Content`: `position`, `side`,
 * `className`, data attributes for a surrounding layer… The options are the
 * children of `FormSelect`, not of this object. `data-*` keys are typed here
 * because an object literal, unlike a JSX attribute, takes only the keys its
 * type declares.
 */
export type FormSelectContentProps = Omit<SelectContentProps, 'children'> & {
	[attribute: `data-${string}`]: string | boolean | undefined;
};

/**
 * The paths of a form's values a `FormSelect` can bind to: those holding a
 * string, `null` and `undefined` included. A select stores the picked
 * option's `value`, which is always a string, and an empty value shows the
 * placeholder. A path into a nested record with string keys is one of them; a
 * path to a number or a boolean is rejected at compile time.
 * Untyped forms (`FieldValues`) accept any path.
 */
export type FormSelectPath<TFieldValues extends FieldValues> = FormStringPath<TFieldValues>;

export type FormSelectProps<
	TFieldValues extends FieldValues = FieldValues,
	TName extends FormSelectPath<TFieldValues> = FormSelectPath<TFieldValues>,
	TTransformedValues = TFieldValues
> = Omit<FormFieldRootProps<FieldRootProps>, 'readOnly'> &
	FormFieldProps<TFieldValues, TName, TTransformedValues> & {
		/** The options: `Select.Item`s, optionally in `Select.Group`s with a `Select.Separator` between them. */
		children: ReactNode;
		/** Everything else the `Select.Root` should receive. */
		selectProps?: FormSelectRootProps;
		/** Everything else the `Select.Trigger` should receive, `placeholder` included. */
		triggerProps?: FormSelectTriggerProps;
		/** Everything else the `Select.Content` should receive. */
		contentProps?: FormSelectContentProps;
	};

/**
 * A complete select field bound to one react-hook-form value: label, a
 * `Select` with the options passed as children, helper text and validation
 * error, laid out in the standard order and wired through `useController`.
 * It renders inside a `Form.Root`, which provides the form, and needs only a
 * `name`, which on a typed form must point at a string (`FormSelectPath`).
 * The `required`, `invalid` and error states reach the label, the trigger's
 * `aria-*` attributes and the message with no ids written by hand.
 *
 * The form stores the picked option's `value`. An empty value (`''`,
 * `undefined`, `null`) shows `triggerProps.placeholder`; `rules.required`
 * fails on it, so it is how a pick the user must make is validated. An
 * option's `value` cannot be `''`: Radix keeps that for "nothing picked".
 * A value the form writes (`defaultValues`, `reset`, `setValue`) that no option
 * holds leaves the trigger blank and still passes `rules.required`, so keep
 * those values among the options.
 *
 * A form that validates on blur validates it when the focus leaves the select,
 * not when the list opens. There is no `readOnly`: the Radix select has no
 * read-only state, so a value the user must not change is `disabled`.
 *
 * Use it for a pick from a short, known list in a form. For a long list or one
 * the user searches, use a combobox; for a handful of options that should all
 * stay visible, use a radio group. For another layout, compose the
 * primitives yourself: `useController` with `Field.Root`, `Field.Label`,
 * `Select`, `Field.Description` and `Field.Error`.
 *
 * Errors come from `useController`'s per-field state, never from
 * `formState.errors`, so the message stays fresh under the React Compiler.
 *
 * @summary Label, Select, description and error bound to one react-hook-form field
 *
 * @example
 * <FormSelect
 *   name="plan"
 *   label="Plan"
 *   required
 *   rules={{ required: 'Pick a plan.' }}
 *   triggerProps={{ placeholder: 'Select a plan' }}>
 *   <Select.Item value="monthly">Monthly</Select.Item>
 *   <Select.Item value="yearly">Yearly</Select.Item>
 * </FormSelect>
 */
export const FormSelect = <
	TFieldValues extends FieldValues = FieldValues,
	TName extends FormSelectPath<TFieldValues> = FormSelectPath<TFieldValues>,
	TTransformedValues = TFieldValues
>({
	children,
	selectProps,
	triggerProps,
	contentProps,
	...props
}: FormSelectProps<TFieldValues, TName, TTransformedValues>) => {
	const { field, rootProps, shellProps } = useFormField(props);

	// Controlled from the first render: an empty value is `''`, which Radix
	// shows as the placeholder, rather than `undefined`, which would leave the
	// select uncontrolled until the first pick.
	const rootControlProps: Partial<SelectRootProps> = {
		name: field.name,
		value: (field.value ?? '') as string,
		onValueChange: field.onChange
	};
	const triggerControlProps: Partial<SelectTriggerProps> = {
		// Opening the list moves the focus from the trigger to the options, and
		// closing it brings it back. Only a blur to somewhere else leaves the field,
		// so a form validating on blur does not show the error as the list opens.
		onBlur: event => {
			const next = event.relatedTarget;
			if (next instanceof Element && next.closest('[data-slot=select-content]')) return;
			field.onBlur();
		},
		ref: field.ref
	};

	return (
		<Field.Root {...rootProps}>
			<FormFieldShell {...shellProps} wrapContent>
				<Root {...mergeProps(rootControlProps, selectProps ?? {})}>
					<Trigger {...mergeProps(triggerControlProps, triggerProps ?? {})} />
					<Content {...contentProps}>{children}</Content>
				</Root>
			</FormFieldShell>
		</Field.Root>
	);
};

FormSelect.displayName = 'FormSelect';
