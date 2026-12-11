'use client';

import { type ComponentProps, type ReactNode, useMemo } from 'react';

import { type FieldPathByValue, type FieldValues } from 'react-hook-form';

import { mergeProps } from '../../lib';
import {
	Content,
	Empty,
	Input,
	Item,
	List,
	Root,
	type ComboboxRootProps
} from '../combobox/combobox';
import { useFieldContext } from '../field';
import { FieldText, type FieldTextProps } from '../field-text';
import {
	FormFieldShell,
	type FormFieldProps,
	type FormFieldRootProps,
	useFormField
} from '../form/form-field';

/** One option of a `FormCombobox`: the `value` the form stores and the `label` the list and the input show. */
export type FormComboboxItem = { value: string; label: string };

type ComboboxInputProps = ComponentProps<typeof Input>;

/** Props `FormCombobox` forwards to its `Combobox.Root`: see `comboboxProps`. */
export type FormComboboxRootProps = Omit<
	ComboboxRootProps<FormComboboxItem, false, FormComboboxItem>,
	| 'name'
	| 'value'
	| 'defaultValue'
	| 'items'
	| 'filteredItems'
	| 'multiple'
	| 'itemToStringLabel'
	| 'itemToStringValue'
	| 'isItemEqualToValue'
	| 'inputValue'
	| 'defaultInputValue'
	| 'virtualized'
	| 'inline'
	| 'disabled'
	| 'readOnly'
	| 'required'
	| 'children'
>;

/** Props `FormCombobox` forwards to its `Combobox.Input`: see `inputProps`. */
export type FormComboboxInputProps = Omit<
	ComboboxInputProps,
	'id' | 'name' | 'value' | 'defaultValue' | 'ref' | 'disabled' | 'readOnly' | 'aria-invalid'
>;

/** Props `FormCombobox` forwards to its `Combobox.Content`: see `contentProps`. */
export type FormComboboxContentProps = Omit<ComponentProps<typeof Content>, 'children'> & {
	[attribute: `data-${string}`]: string | boolean | undefined;
};

/**
 * The paths of a form's values a `FormCombobox` can bind to: those holding a
 * string, `null` and `undefined` included. A combobox stores the picked
 * item's `value`, and an empty value leaves the input empty. A path to a
 * number or a boolean is rejected at compile time. Untyped forms
 * (`FieldValues`) accept any path.
 */
export type FormComboboxPath<TFieldValues extends FieldValues> = FieldPathByValue<
	TFieldValues,
	string | null | undefined
>;

export type FormComboboxProps<
	TFieldValues extends FieldValues = FieldValues,
	TName extends FormComboboxPath<TFieldValues> = FormComboboxPath<TFieldValues>,
	TTransformedValues = TFieldValues
> = FormFieldRootProps<FieldTextProps> &
	FormFieldProps<TFieldValues, TName, TTransformedValues> & {
		/**
		 * The options, filtered in memory as the user types. Each one's `value` is
		 * what the form stores, and cannot be `''`, which is "nothing picked".
		 */
		items: readonly FormComboboxItem[];
		/** What the list shows when nothing matches the query. Defaults to `'No options found'`. */
		emptyMessage?: ReactNode;
		/**
		 * Everything else the `Combobox.Root` should receive: `onValueChange`,
		 * `onInputValueChange`, `filter`, `open`, `minInputLength`… `onValueChange`
		 * runs after react-hook-form's, with the picked item or `null` once
		 * cleared, so cancelling it does not undo the change. The field owns
		 * `name`, `value`, `items`, the typed text and the item mapping;
		 * `disabled` and `readOnly` are props of `FormCombobox`, so the label
		 * follows them too.
		 */
		comboboxProps?: FormComboboxRootProps;
		/**
		 * Everything else the `Combobox.Input` should receive: `placeholder`,
		 * `variant`, `size`, `showClear`, `clearLabel`, `className`, `aria-*`…
		 * `onBlur` runs after react-hook-form's, and `aria-describedby` ids join
		 * the ones the field wires. The field owns `id` (choose it with
		 * `controlId`), `aria-invalid` and the ref, which react-hook-form uses to
		 * focus the field on a failed submit.
		 */
		inputProps?: FormComboboxInputProps;
		/**
		 * Everything else the `Combobox.Content` should receive: `side`, `align`,
		 * `className`, data attributes for a surrounding layer… `data-*` keys are
		 * typed because an object literal, unlike a JSX attribute, takes only the
		 * keys its type declares.
		 */
		contentProps?: FormComboboxContentProps;
	};

// The list is named after the field's label, as the input is.
const FieldList = (props: ComponentProps<typeof List>) => (
	<List aria-labelledby={useFieldContext()?.labelId} {...props} />
);

const itemLabel = (item: FormComboboxItem) => item.label;
const itemValue = (item: FormComboboxItem) => item.value;
const isSameItem = (item: FormComboboxItem, selected: FormComboboxItem) =>
	item.value === selected.value;

/**
 * A complete combobox field bound to one react-hook-form value: label, a
 * `Combobox` filtering the `items` as the user types, helper text and
 * validation error, laid out in the standard order and wired through
 * `useController`. It renders inside a `Form.Root`, which provides the form,
 * and needs only a `name`, which on a typed form must point at a string
 * (`FormComboboxPath`), and the `items`. The `required`, `invalid` and error
 * states reach the label, the input's `aria-*` attributes and the message with
 * no ids written by hand.
 *
 * The form stores the picked item's `value`, and the input shows its `label`.
 * Clearing the field stores `''`, so `rules.required` fails on it and an
 * optional string schema still accepts it. An empty value (`''`, `undefined`,
 * `null`) leaves the input empty. A value the form writes (`defaultValues`,
 * `reset`, `setValue`) that no item holds leaves the input empty too and still
 * passes `rules.required`, so keep those values among the items.
 *
 * Text typed without a pick is a query, not a value: closing the list drops
 * it. Escape on a closed list clears the value, as the clear button does. A
 * form that validates on blur validates when the focus leaves the field, not
 * when an option, the list, the clear button or the chevron is pressed.
 * `readOnly` keeps the value but lets the list open; `disabled` locks the
 * whole field.
 *
 * Use it for a pick from a list long enough to search. For a short known list,
 * use `FormSelect`. The items are filtered in memory: a search against an API,
 * or rows other than the label, need the primitives composed by hand —
 * `useController` with `FieldText`, `Field.Label`, `Combobox`,
 * `Field.Description` and `Field.Error`.
 *
 * Errors come from `useController`'s per-field state, never from
 * `formState.errors`, so the message stays fresh under the React Compiler.
 *
 * @summary Label, Combobox, description and error bound to one react-hook-form field
 *
 * @example
 * <FormCombobox
 *   name="carrier"
 *   label="Carrier"
 *   required
 *   rules={{ required: 'Pick a carrier.' }}
 *   items={[
 *     { value: 'acme', label: 'Acme Insurance' },
 *     { value: 'beacon', label: 'Beacon Risk' }
 *   ]}
 *   inputProps={{ placeholder: 'Search carriers' }}
 * />
 */
export const FormCombobox = <
	TFieldValues extends FieldValues = FieldValues,
	TName extends FormComboboxPath<TFieldValues> = FormComboboxPath<TFieldValues>,
	TTransformedValues = TFieldValues
>({
	items,
	emptyMessage = 'No options found',
	comboboxProps,
	inputProps,
	contentProps,
	...props
}: FormComboboxProps<TFieldValues, TName, TTransformedValues>) => {
	const { field, rootProps, shellProps } = useFormField(props);

	// Controlled from the first render: `null`, not `undefined`, is Base UI's
	// "nothing picked". Base UI writes the label back into the input whenever
	// `value` is a new object, so the object only changes with the pick: items
	// rebuilt on every render would otherwise overwrite what the user types.
	const match = items.find(item => item.value === field.value);
	const selectedValue = match?.value;
	const selectedLabel = match?.label ?? '';
	const selected = useMemo(
		() => (selectedValue === undefined ? null : { value: selectedValue, label: selectedLabel }),
		[selectedValue, selectedLabel]
	);

	const rootControlProps: Partial<ComboboxRootProps<FormComboboxItem, false, FormComboboxItem>> = {
		name: field.name,
		items,
		value: selected,
		onValueChange: item => field.onChange(item?.value ?? ''),
		itemToStringLabel: itemLabel,
		itemToStringValue: itemValue,
		isItemEqualToValue: isSameItem
	};
	const inputControlProps: Partial<ComboboxInputProps> = {
		// A press on the list's padding or on its empty message focuses the list,
		// which is still the field.
		onBlur: event => {
			const next = event.relatedTarget;
			if (next instanceof Element && next.closest('[data-slot=combobox-content]')) return;
			field.onBlur();
		},
		ref: field.ref
	};

	return (
		<FieldText {...rootProps}>
			<FormFieldShell {...shellProps} wrapContent>
				<Root {...mergeProps(rootControlProps, comboboxProps ?? {})}>
					<Input {...mergeProps(inputControlProps, inputProps ?? {})} />
					<Content {...contentProps}>
						<Empty>{emptyMessage}</Empty>
						<FieldList>
							{(item: FormComboboxItem) => (
								<Item key={item.value} value={item}>
									{item.label}
								</Item>
							)}
						</FieldList>
					</Content>
				</Root>
			</FormFieldShell>
		</FieldText>
	);
};

FormCombobox.displayName = 'FormCombobox';
