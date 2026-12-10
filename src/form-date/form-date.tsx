'use client';

import { type FieldValues } from 'react-hook-form';

import { mergeProps } from '../../lib';
import { FieldText, type FieldTextProps } from '../field-text';
import {
	type FormControlProps,
	type FormFieldProps,
	type FormFieldRootProps,
	FormFieldShell,
	type FormStringPath,
	useFormField
} from '../form/form-field';
import { InputDate, type InputDateProps } from '../input-date';

/** Props `FormDate` forwards to its `InputDate`: see `inputProps`. */
export type FormDateInputProps = Omit<FormControlProps<InputDateProps>, 'controlRef'>;

/**
 * The paths of a form's values a `FormDate` can bind to: those holding a
 * string, `null` and `undefined` included. A date field stores `YYYY-MM-DD`,
 * and an empty value leaves the segments empty. A path to a number, a boolean
 * or a `Date` is rejected at compile time. Untyped forms (`FieldValues`)
 * accept any path.
 */
export type FormDatePath<TFieldValues extends FieldValues> = FormStringPath<TFieldValues>;

export type FormDateProps<
	TFieldValues extends FieldValues = FieldValues,
	TName extends FormDatePath<TFieldValues> = FormDatePath<TFieldValues>,
	TTransformedValues = TFieldValues
> = FormFieldRootProps<FieldTextProps> &
	FormFieldProps<TFieldValues, TName, TTransformedValues> & {
		/**
		 * Everything else the `InputDate` should receive: `min`, `max`, `size`,
		 * `className`, `aria-*`… `onValueChange` and `onBlur` run after
		 * react-hook-form's, and `aria-describedby` ids join the ones the field
		 * wires. The field owns `id` (choose it with `controlId`), `name`,
		 * `value`, `controlRef` and `aria-invalid`; `disabled`, `readOnly` and
		 * `required` are props of `FormDate`, so the label follows them too.
		 */
		inputProps?: FormDateInputProps;
	};

/**
 * A complete date field bound to one react-hook-form value: label, an
 * `InputDate` the user types month, day and year into, helper text and
 * validation error, laid out in the standard order and wired through
 * `useController`. It renders inside a `Form.Root`, which provides the form,
 * and needs only a `name`, which on a typed form must point at a string
 * (`FormDatePath`). The `required`, `invalid` and error states reach the
 * label, the segments' `aria-*` attributes and the message with no ids written
 * by hand.
 *
 * The form stores the date as `YYYY-MM-DD`, and `''` while a segment is empty
 * or the day does not exist in that month, so `rules.required` fails on an
 * unfinished date and an optional string schema still accepts an empty one. An
 * empty value (`''`, `undefined`, `null`) leaves the segments empty. The year
 * is a date from its first digit, so a rule comparing dates sees `0002-…`
 * while the year is typed: validate on blur or on submit, not on every change.
 * `inputProps.min` and `max` paint a date outside them invalid but do not
 * validate; put the bound in `rules` too for the message.
 *
 * A failed submit focuses the month. A form that validates on blur validates
 * when the focus leaves the field, not when it moves between segments.
 *
 * Errors come from `useController`'s per-field state, never from
 * `formState.errors`, so the message stays fresh under the React Compiler.
 *
 * @summary Label, InputDate, description and error bound to one react-hook-form field
 *
 * @example
 * <FormDate
 *   name="effectiveDate"
 *   label="Effective date"
 *   required
 *   rules={{ required: 'Enter the effective date.' }}
 * />
 */
export const FormDate = <
	TFieldValues extends FieldValues = FieldValues,
	TName extends FormDatePath<TFieldValues> = FormDatePath<TFieldValues>,
	TTransformedValues = TFieldValues
>({
	inputProps,
	...props
}: FormDateProps<TFieldValues, TName, TTransformedValues>) => {
	const { field, rootProps, shellProps } = useFormField(props);

	const controlProps: Partial<InputDateProps> = {
		name: field.name,
		value: (field.value ?? null) as string | null,
		onValueChange: value => field.onChange(value ?? ''),
		onBlur: field.onBlur,
		controlRef: field.ref
	};

	return (
		<FieldText {...rootProps}>
			<FormFieldShell {...shellProps} wrapContent>
				<InputDate {...mergeProps(controlProps, inputProps ?? {})} />
			</FormFieldShell>
		</FieldText>
	);
};

FormDate.displayName = 'FormDate';
