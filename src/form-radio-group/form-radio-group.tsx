'use client';

import { type ReactNode } from 'react';

import { type FieldPathByValue, type FieldValues } from 'react-hook-form';

import { mergeProps } from '../../lib';
import { Field, type FieldRootProps } from '../field';
import {
	FormFieldGroupShell,
	type FormFieldProps,
	type FormFieldRootProps,
	useFormField
} from '../form/form-field';
import { Root, type RadioGroupRootProps } from '../radio-group/radio-group';

/** Props `FormRadioGroup` forwards to its `RadioGroup.Root`: see `radioGroupProps`. */
export type FormRadioGroupRootProps = Omit<
	RadioGroupRootProps,
	| 'name'
	| 'value'
	| 'defaultValue'
	| 'disabled'
	| 'required'
	| 'readOnly'
	| 'controlRef'
	| 'aria-invalid'
	| 'aria-label'
	| 'aria-labelledby'
	| 'children'
>;

/**
 * The paths of a form's values a `FormRadioGroup` can bind to: those holding a
 * string, `null` and `undefined` included. The group stores the picked
 * option's `value`, which is always a string; an empty value leaves every
 * option unselected. A path to a number or a boolean is rejected at compile
 * time. Untyped forms (`FieldValues`) accept any path.
 */
export type FormRadioGroupPath<TFieldValues extends FieldValues> = FieldPathByValue<
	TFieldValues,
	string | null | undefined
>;

export type FormRadioGroupProps<
	TFieldValues extends FieldValues = FieldValues,
	TName extends FormRadioGroupPath<TFieldValues> = FormRadioGroupPath<TFieldValues>,
	TTransformedValues = TFieldValues
> = Omit<FormFieldRootProps<FieldRootProps>, 'orientation' | 'controlId'> &
	FormFieldProps<TFieldValues, TName, TTransformedValues> & {
		/** The options: one `RadioGroup.Item` each. */
		children: ReactNode;
		/**
		 * Everything else the `RadioGroup.Root` should receive: `orientation`,
		 * `onValueChange`, `className`, `aria-*`… `onValueChange` runs after
		 * react-hook-form's, with the picked option's string `value`, and so does
		 * `onBlur`, on every blur (react-hook-form's only when the focus leaves the
		 * group). `aria-describedby` ids join the ones the field wires. The field
		 * owns `name`, `value`, `controlRef`, `aria-invalid` and the group's name,
		 * which is its `label`; `disabled`, `required` and `readOnly` are props of
		 * `FormRadioGroup`, so the title follows them too.
		 */
		radioGroupProps?: FormRadioGroupRootProps;
	};

/**
 * A complete radio group field bound to one react-hook-form value: a title,
 * its helper text, the options passed as children and the validation error,
 * wired through `useController`. It renders inside a `Form.Root`, which
 * provides the form, and needs only a `name`, which on a typed form must point
 * at a string (`FormRadioGroupPath`). The `required`, `invalid` and error
 * states reach the title, the group's `aria-*` attributes and the message with
 * no ids written by hand.
 *
 * The title names the group through `aria-labelledby`: it is not a `<label>`,
 * which names a single control. Its description sits under it and the error
 * under the options. The options stack by default; pass
 * `radioGroupProps={{ orientation: 'horizontal' }}` for a few short ones side
 * by side.
 *
 * The form stores the picked option's `value`. An empty value (`undefined`,
 * `null`) leaves every option unselected, and `rules.required` fails on it, so
 * it is how a pick the user must make is validated. `''` can be an option's
 * value, for a choice such as "None", but `rules.required` reads it as empty
 * too: a required group with that option validates through `rules.validate`.
 * A value the form writes (`defaultValues`, `reset`, `setValue`) that no
 * option holds leaves every option unselected and still passes
 * `rules.required`, so keep those values among the options.
 * A form validating on blur validates the group when the focus leaves it, not
 * when the arrow keys or a click move it from one option to the next.
 *
 * Use it for a pick from a handful of options that should all stay visible.
 * For a long list, use a select or a combobox; for several values, a checkbox
 * group. For another layout, compose the primitives yourself: `useController`
 * with `Field.Root`, a title the group points at, `RadioGroup` (`field.ref` as
 * its `controlRef`), `Field.Description` and `Field.Error`.
 *
 * Errors come from `useController`'s per-field state, never from
 * `formState.errors`, so the message stays fresh under the React Compiler.
 *
 * @summary Title, RadioGroup, description and error bound to one react-hook-form field
 *
 * @example
 * <FormRadioGroup
 *   name="plan"
 *   label="Payment plan"
 *   required
 *   rules={{ required: 'Choose a payment plan.' }}>
 *   <RadioGroup.Item value="monthly">Monthly</RadioGroup.Item>
 *   <RadioGroup.Item value="annual">Annual</RadioGroup.Item>
 * </FormRadioGroup>
 */
export const FormRadioGroup = <
	TFieldValues extends FieldValues = FieldValues,
	TName extends FormRadioGroupPath<TFieldValues> = FormRadioGroupPath<TFieldValues>,
	TTransformedValues = TFieldValues
>({
	children,
	radioGroupProps,
	...props
}: FormRadioGroupProps<TFieldValues, TName, TTransformedValues>) => {
	const { field, rootProps, shellProps } = useFormField(props);

	// Controlled from the first render: an empty value is `null`, which leaves
	// every option unselected, rather than `undefined`, which would leave the
	// group uncontrolled until the first pick.
	const controlProps: Partial<RadioGroupRootProps> = {
		name: field.name,
		value: (field.value ?? null) as string | null,
		onValueChange: field.onChange,
		// The arrow keys move the focus between the options; only a blur to
		// somewhere outside the group leaves the field.
		onBlur: event => {
			if (event.currentTarget.contains(event.relatedTarget)) return;
			field.onBlur();
		},
		controlRef: field.ref
	};

	return (
		<Field.Root {...rootProps}>
			<FormFieldGroupShell {...shellProps}>
				<Root {...mergeProps(controlProps, radioGroupProps ?? {})}>{children}</Root>
			</FormFieldGroupShell>
		</Field.Root>
	);
};

FormRadioGroup.displayName = 'FormRadioGroup';
