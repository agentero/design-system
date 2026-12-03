'use client';

import { NumericFormat } from 'react-number-format';

import { Input, InputContext, InputProps, useInputContext } from '../input';

// Module scope: `customInput` must be a stable component type, or
// react-number-format would remount the input on every render. Rendered under a
// null context because `InputInteger` has already merged it once; letting
// `Input` merge it again would run the context handlers twice.
const BareInput = (props: InputProps) => (
	<InputContext value={null}>
		<Input data-slot="input-integer" {...props} />
	</InputContext>
);

export type InputIntegerProps = Omit<InputProps, 'type' | 'value' | 'defaultValue'> & {
	/**
	 * Highest value the field accepts. A keystroke or paste that would take
	 * the number above it is dropped before it reaches the field. No limit by
	 * default.
	 */
	maxNumber?: number;
	/**
	 * Groups the digits in thousands with a comma as the user types
	 * (`1,234,567`). Only the display changes: `onValueChange` still reports
	 * `1234567`. Defaults to `false`.
	 */
	thousandSeparator?: boolean;
	/**
	 * The number to show. `null` clears the field. A string of digits is
	 * accepted too, as a surrounding form adapter may pass one.
	 */
	value?: number | string | null;
	/** Initial value of an uncontrolled field, in the same forms as `value`. */
	defaultValue?: number | string | null;
	/**
	 * Called with the number the user typed, or `null` once the field is
	 * empty. A value set through `value` does not call it. `onChange` still
	 * fires with the event, whose `target.value` is the text shown.
	 */
	onValueChange?: (value: number | null) => void;
};

/**
 * InputInteger is a text field for a whole number that is zero or more. It
 * takes digits only: a minus sign, a decimal point, an exponent and letters
 * are ignored as they are typed or pasted, and `maxNumber` drops any edit
 * that would exceed it. `onValueChange` reports the number (`1234`), or
 * `null` when the field is empty, so a form stores a number rather than text.
 * Zeros typed in front are dropped once the field loses focus.
 *
 * On mobile devices it brings up a digits-only keypad
 * (`inputMode="numeric"`).
 *
 * It is an [Input](?path=/docs/components-input--docs) driven by
 * `react-number-format`, so it keeps the caret in place while it reformats
 * and takes its wiring from a surrounding `FieldText` as a plain `Input`
 * does. Every standard `<input>` attribute is accepted and forwarded, such as
 * `placeholder`, `required` or `aria-invalid`. Place it inside an
 * [InputGroup](?path=/docs/components-inputgroup--docs) to show a unit.
 *
 * Use it for a count, a percentage or a year. For an amount with decimals or
 * an identifier that keeps its leading zeros (an NPN, a ZIP code), use
 * [InputNumber](?path=/docs/components-inputnumber--docs), which reports the
 * text. It is not a `type="number"` input on purpose: that one accepts `e`
 * and `-`, and changes the value on a mouse wheel.
 *
 * It renders from `value`, not from the DOM, so bind it to a form through a
 * controlled value (react-hook-form's `Controller` or `useController`), not
 * through `register`.
 *
 * @summary Whole-number input reporting a number, built on react-number-format
 * @dataAttribute {string} data-slot - Always set to "input-integer"
 *
 * @example
 * <FieldText>
 *   <Label>Years in business</Label>
 *   <InputInteger name="yearsInBusiness" value={years} onValueChange={setYears} />
 * </FieldText>
 */
export const InputInteger = (props: InputIntegerProps) => {
	const {
		ref,
		maxNumber,
		thousandSeparator = false,
		value,
		onValueChange,
		...rest
	} = useInputContext(props);

	return (
		<NumericFormat
			{...rest}
			// react-number-format reads `null` as "no value given" and keeps what
			// it shows; `''` is the value that empties it.
			value={value === null ? '' : value}
			inputMode={rest.inputMode ?? 'numeric'}
			customInput={BareInput}
			getInputRef={ref}
			thousandSeparator={thousandSeparator}
			decimalScale={0}
			allowNegative={false}
			allowLeadingZeros={false}
			// Only the user's edits are reported: a value set through `value` is
			// already the caller's.
			onValueChange={({ floatValue }, { source }) => {
				if (source !== 'event') return;
				onValueChange?.(floatValue ?? null);
			}}
			isAllowed={({ floatValue }) =>
				maxNumber === undefined || floatValue === undefined || floatValue <= maxNumber
			}
		/>
	);
};

InputInteger.displayName = 'InputInteger';
