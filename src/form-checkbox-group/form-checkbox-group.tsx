'use client';

import { type ReactNode } from 'react';

import { type FieldPathByValue, type FieldValues } from 'react-hook-form';

import { mergeProps } from '../../lib';
import { Root, type CheckboxGroupRootProps } from '../checkbox-group/checkbox-group';
import { Field, type FieldRootProps } from '../field';
import {
	FormFieldGroupShell,
	type FormFieldProps,
	type FormFieldRootProps,
	useFormField
} from '../form/form-field';

/** Props `FormCheckboxGroup` forwards to its `CheckboxGroup.Root`: see `checkboxGroupProps`. */
export type FormCheckboxGroupRootProps = Omit<
	CheckboxGroupRootProps,
	| 'name'
	| 'value'
	| 'defaultValue'
	| 'disabled'
	| 'readOnly'
	| 'controlRef'
	| 'aria-invalid'
	| 'aria-label'
	| 'aria-labelledby'
	| 'children'
>;

/**
 * The paths of a form's values a `FormCheckboxGroup` can bind to: those
 * holding a list of strings, `null` and `undefined` included. The group stores
 * the checked options' `value`s, in the order they were checked; an empty
 * value leaves every option unchecked. Any other path is rejected at compile
 * time. Untyped forms (`FieldValues`) accept any path.
 */
export type FormCheckboxGroupPath<TFieldValues extends FieldValues> = FieldPathByValue<
	TFieldValues,
	string[] | null | undefined
>;

export type FormCheckboxGroupProps<
	TFieldValues extends FieldValues = FieldValues,
	TName extends FormCheckboxGroupPath<TFieldValues> = FormCheckboxGroupPath<TFieldValues>,
	TTransformedValues = TFieldValues
> = Omit<FormFieldRootProps<FieldRootProps>, 'orientation' | 'controlId'> &
	FormFieldProps<TFieldValues, TName, TTransformedValues> & {
		/** The options: one `CheckboxGroup.Item` each. */
		children: ReactNode;
		/**
		 * Everything else the `CheckboxGroup.Root` should receive: `orientation`,
		 * `onValueChange`, `className`, `aria-*`… `onValueChange` runs after
		 * react-hook-form's, with the checked list, and so does `onBlur`, on every
		 * blur (react-hook-form's only when the focus leaves the group).
		 * `aria-describedby` ids join the ones the field wires. The field owns
		 * `name`, `value`, `controlRef`, `aria-invalid` and the group's name, which
		 * is its `label`; `disabled` and `readOnly` are props of
		 * `FormCheckboxGroup`, so the title follows them too.
		 */
		checkboxGroupProps?: FormCheckboxGroupRootProps;
	};

/**
 * A complete checkbox group field bound to one react-hook-form value: a
 * title, its helper text, the options passed as children and the validation
 * error, wired through `useController`. It renders inside a `Form.Root`, which
 * provides the form, and needs only a `name`, which on a typed form must point
 * at a list of strings (`FormCheckboxGroupPath`). The `invalid` and error
 * states reach the checkboxes' `aria-*` attributes and the message with no ids
 * written by hand; `required` marks the title only, since a group of
 * checkboxes has no required state to announce.
 *
 * The title names the group through `aria-labelledby`, as in
 * [FormRadioGroup](?path=/docs/components-formradiogroup--docs). The options
 * stack by default; pass `checkboxGroupProps={{ orientation: 'horizontal' }}`
 * for a few short ones in a row.
 *
 * The form stores the checked options' `value`s. An empty value (`undefined`,
 * `null`) leaves every option unchecked and becomes a list on the first
 * check. `rules.required` fails on an empty list, so it is how "check
 * at least one" is validated; mark the title with `required` as well.
 *
 * A form validating on blur validates the group when the focus leaves it, not
 * when it moves from one checkbox to the next.
 *
 * Use it for several values from a handful of options that should all stay
 * visible. For one value, use a radio group; for a long list, a combobox with
 * multiple selection.
 *
 * Errors come from `useController`'s per-field state, never from
 * `formState.errors`, so the message stays fresh under the React Compiler.
 *
 * @summary Title, CheckboxGroup, description and error bound to one react-hook-form field
 *
 * @example
 * <FormCheckboxGroup
 *   name="lines"
 *   label="Lines of business"
 *   required
 *   rules={{ required: 'Choose at least one line.' }}>
 *   <CheckboxGroup.Item value="home">Home</CheckboxGroup.Item>
 *   <CheckboxGroup.Item value="auto">Auto</CheckboxGroup.Item>
 * </FormCheckboxGroup>
 */
export const FormCheckboxGroup = <
	TFieldValues extends FieldValues = FieldValues,
	TName extends FormCheckboxGroupPath<TFieldValues> = FormCheckboxGroupPath<TFieldValues>,
	TTransformedValues = TFieldValues
>({
	children,
	checkboxGroupProps,
	...props
}: FormCheckboxGroupProps<TFieldValues, TName, TTransformedValues>) => {
	const { field, rootProps, shellProps } = useFormField(props);

	// Controlled from the first render: an empty value is `[]`, which leaves
	// every option unchecked, rather than `undefined`, which would leave the
	// group uncontrolled until the first change.
	const controlProps: Partial<CheckboxGroupRootProps> = {
		name: field.name,
		value: (field.value ?? []) as string[],
		onValueChange: field.onChange,
		// Tab moves the focus between the checkboxes; only a blur to somewhere
		// outside the group leaves the field.
		onBlur: event => {
			if (event.currentTarget.contains(event.relatedTarget)) return;
			field.onBlur();
		},
		controlRef: field.ref
	};

	return (
		<Field.Root {...rootProps}>
			<FormFieldGroupShell {...shellProps}>
				<Root {...mergeProps(controlProps, checkboxGroupProps ?? {})}>{children}</Root>
			</FormFieldGroupShell>
		</Field.Root>
	);
};

FormCheckboxGroup.displayName = 'FormCheckboxGroup';
