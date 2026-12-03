'use client';

import { type FieldPathByValue, type FieldValues } from 'react-hook-form';

import { mergeProps } from '../../lib';
import { FieldText, type FieldTextProps } from '../field-text';
import { FormFieldShell, type FormFieldProps, useFormField } from '../form/form-field';
import { InputInteger, type InputIntegerProps } from '../input-integer';

/**
 * Props `FormInteger` forwards to its `InputInteger`. The field owns `id`
 * (pass `controlId` on `FormInteger` to choose it) and react-hook-form owns
 * `name`, `value`, `defaultValue` (set it in `useForm`'s `defaultValues`) and
 * `onValueChange`, which stores the number.
 *
 * The state is the field's as well: `disabled`, `required` and `readOnly` are
 * props of `FormInteger` itself and `aria-invalid` follows its validation
 * state. `aria-describedby` stays open: its ids join the ones the field wires
 * rather than replacing them.
 */
export type FormIntegerInputProps = Omit<
	InputIntegerProps,
	| 'id'
	| 'name'
	| 'value'
	| 'defaultValue'
	| 'onValueChange'
	| 'ref'
	| 'disabled'
	| 'required'
	| 'readOnly'
	| 'aria-invalid'
>;

/**
 * The paths of a form's values a `FormInteger` can bind to: those holding a
 * number, `null` and `undefined` included. The field stores a number, or
 * `null` when it is empty, so a path typed `string` is rejected at compile
 * time. Untyped forms (`FieldValues`) accept any path.
 */
export type FormIntegerPath<TFieldValues extends FieldValues> = FieldPathByValue<
	TFieldValues,
	number | null | undefined
>;

export type FormIntegerProps<
	TFieldValues extends FieldValues = FieldValues,
	TName extends FormIntegerPath<TFieldValues> = FormIntegerPath<TFieldValues>,
	TTransformedValues = TFieldValues
> = Omit<FieldTextProps, 'invalid' | 'children'> &
	FormFieldProps<TFieldValues, TName, TTransformedValues> & {
		/**
		 * Everything else the `InputInteger` should receive: `maxNumber`,
		 * `thousandSeparator`, `placeholder`, `size`, `className`… Handlers such
		 * as `onChange` and `onBlur` run after react-hook-form's, which are
		 * already wired.
		 */
		inputProps?: FormIntegerInputProps;
	};

/**
 * A complete whole-number field bound to one react-hook-form value: label,
 * `InputInteger`, helper text and validation error, laid out in the standard
 * order and wired through `useController`. It renders inside a `Form.Root`,
 * which provides the form, and needs only a `name`, which on a typed form
 * must point at a number (`FormIntegerPath`).
 *
 * The form stores a number: `1234` whatever the field shows, `null` once it
 * is emptied. Start the value in `useForm`'s `defaultValues` as a number or
 * `null`. `rules.required` fails on `null` and passes on `0`, and `rules.min`
 * and `rules.max` compare the number. The field takes digits only, so the
 * value is never negative nor a fraction; `inputProps.maxNumber` stops the
 * keystroke that would exceed a maximum, where `rules.max` only reports it.
 *
 * It is [FormText](?path=/docs/components-formtext--docs) with an
 * [InputInteger](?path=/docs/components-inputinteger--docs) in place of the
 * `Input`: same props, same layout, the same `required`, `invalid` and error
 * wiring. Every root prop of
 * [FieldText](?path=/docs/components-fieldtext--docs) is accepted and
 * forwarded, such as `orientation`, `className` or `controlId`.
 *
 * Use it for a count, a percentage or a year. For an amount with decimals or
 * an identifier that keeps its leading zeros, use
 * [FormNumber](?path=/docs/components-formnumber--docs), which stores the text.
 *
 * @summary Label, InputInteger, description and error bound to one react-hook-form number
 *
 * @example
 * <FormInteger
 *   name="lossRatio"
 *   label="Loss ratio"
 *   required
 *   rules={{ required: 'Enter the loss ratio.' }}
 *   inputProps={{ maxNumber: 100 }}
 * />
 */
export const FormInteger = <
	TFieldValues extends FieldValues = FieldValues,
	TName extends FormIntegerPath<TFieldValues> = FormIntegerPath<TFieldValues>,
	TTransformedValues = TFieldValues
>({
	inputProps,
	...props
}: FormIntegerProps<TFieldValues, TName, TTransformedValues>) => {
	const { field, rootProps, shellProps } = useFormField(props);

	// `FormIntegerPath` guarantees a number; the cast only collapses the
	// unresolved generic. `?? null` keeps the input controlled from the start.
	const controlProps: Partial<InputIntegerProps> = {
		name: field.name,
		value: (field.value ?? null) as number | null,
		onValueChange: field.onChange,
		onBlur: field.onBlur,
		ref: field.ref
	};

	return (
		<FieldText {...rootProps}>
			<FormFieldShell {...shellProps} wrapContent>
				<InputInteger {...mergeProps(controlProps, inputProps ?? {})} />
			</FormFieldShell>
		</FieldText>
	);
};

FormInteger.displayName = 'FormInteger';
