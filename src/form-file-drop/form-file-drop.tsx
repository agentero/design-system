'use client';

import { useState } from 'react';

import {
	type FieldError,
	type FieldPathByValue,
	type FieldValues,
	type PathValue
} from 'react-hook-form';

import { mergeProps } from '../../lib';
import { FieldFileDrop, type FieldFileDropProps } from '../field-file-drop';
import { FileDrop, type FileDropProps, type FileDropValue } from '../file-drop';
import {
	FormFieldShell,
	type FormFieldProps,
	type FormFieldRootProps,
	useFormField
} from '../form/form-field';

/** Props `FormFileDrop` forwards to its `FileDrop`: see `fileDropProps`. */
export type FormFileDropFileDropProps = Omit<
	FileDropProps,
	| 'id'
	| 'name'
	| 'value'
	| 'ref'
	| 'disabled'
	| 'required'
	| 'readOnly'
	| 'aria-invalid'
	| 'onFileRemove'
>;

type FileValuePath<TFieldValues extends FieldValues> = FieldPathByValue<
	TFieldValues,
	FileDropValue | null | undefined
>;

// The keys an object holds beyond `FileDropValue`'s, member by member of a union.
type ExtraKeys<TValue> = TValue extends object ? Exclude<keyof TValue, keyof FileDropValue> : never;

/**
 * The paths of a form's values a `FormFileDrop` can bind to: those holding a
 * `FileDropValue` (an object with no keys but `file`, `url` and `name`, all
 * optional), `null` and `undefined` included, since an empty upload starts
 * from either. A path to a string, a number, a bare `File` or an object with
 * other keys (`{ name, npn }`, `{ url, isChanged }`) is rejected at compile
 * time: a pick stores `{ file }` and would drop them. Untyped forms
 * (`FieldValues`) accept any path.
 */
export type FormFileDropPath<TFieldValues extends FieldValues> = {
	[TPath in FileValuePath<TFieldValues>]: 0 extends 1 & PathValue<TFieldValues, TPath>
		? TPath
		: [ExtraKeys<PathValue<TFieldValues, TPath>>] extends [never]
			? TPath
			: never;
}[FileValuePath<TFieldValues>];

export type FormFileDropProps<
	TFieldValues extends FieldValues = FieldValues,
	TName extends FormFileDropPath<TFieldValues> = FormFileDropPath<TFieldValues>,
	TTransformedValues = TFieldValues
> = FormFieldRootProps<FieldFileDropProps> &
	FormFieldProps<TFieldValues, TName, TTransformedValues> & {
		/**
		 * The message shown when `accept` turns a file down. Defaults to "This
		 * file type isn't accepted."; name the formats the field takes when the
		 * list under the prompt is hidden.
		 */
		rejectMessage?: string;
		/**
		 * Adds a "Remove" button next to "Replace file", which sets the value to
		 * `null` and brings the drop zone back. Without it a file can only be
		 * replaced.
		 */
		removable?: boolean;
		/**
		 * Everything else the `FileDrop` should receive: `accept`, `className`,
		 * `previewLoading`, an alternative source as `children`… Handlers such as
		 * `onFileChange` and `onFileReject` run after the field's, which are
		 * already wired, and `aria-describedby` ids join the ones the field wires.
		 * The rest is owned elsewhere, so it is left out: the field sets `id`
		 * (choose it with `controlId`) and names the zone with its `label`;
		 * react-hook-form sets `name` and `value` (start it in `useForm`'s
		 * `defaultValues`); `removable` adds the "Remove" button; `disabled`,
		 * `required` and `readOnly` are props of `FormFileDrop`, so the label and
		 * the root follow them too.
		 */
		fileDropProps?: FormFileDropFileDropProps;
	};

const isError = (error: FieldError | undefined) => !!error;

/**
 * A complete one-file upload field bound to one react-hook-form value: the
 * label, the drop zone or the file's preview, helper text and validation
 * error, wired through `useController`. It renders inside a `Form.Root`, which
 * provides the form, and needs only a `name`, which on a typed form must point
 * at a `FileDropValue` (`FormFileDropPath`). The `required`, `invalid` and
 * error states reach the label, the zone and the message with no ids written
 * by hand.
 *
 * The layout is [FieldFileDrop](?path=/docs/components-fieldfiledrop--docs)'s:
 * the label over the box. The form's value is the file shown: start it from a
 * stored file's `{ url, name }`, and a pick or a drop stores `{ file }`;
 * "Remove" (`removable`) stores `null`. `rules.required` fails on an empty
 * value, so it is how an upload the user must provide is validated.
 *
 * A file `accept` turns down never reaches the value: the field shows
 * `rejectMessage`, after the form's own error if there is one, and marks the
 * zone invalid until the value changes (a pick, "Remove", `setValue`) or the
 * form resets the field. The form's errors do not hold it, so it does not stop
 * a submit, which sends the file the field still shows.
 *
 * The field is touched, and validates in the `onBlur` and `onTouched` modes,
 * when the focus leaves it, not when it moves to "Replace file", or when a
 * file arrives with the focus elsewhere, as a drop or a mouse pick does.
 *
 * Use it for the common case: one labelled upload in a form. For another
 * layout, compose the primitives yourself: `useController` with
 * `FieldFileDrop`, `FileDrop`, `Label`, `Field.Description` and `Field.Error`.
 *
 * Errors come from `useController`'s per-field state, never from
 * `formState.errors`, so the message stays fresh under the React Compiler.
 *
 * @summary Upload zone, label, description and error bound to one react-hook-form file value
 *
 * @example
 * <FormFileDrop
 *   name="w9"
 *   label="W-9"
 *   required
 *   rules={{ required: 'Upload the signed W-9.' }}
 *   rejectMessage="Upload the W-9 as a PDF."
 *   fileDropProps={{ accept: 'application/pdf' }}
 * />
 */
export const FormFileDrop = <
	TFieldValues extends FieldValues = FieldValues,
	TName extends FormFileDropPath<TFieldValues> = FormFileDropPath<TFieldValues>,
	TTransformedValues = TFieldValues
>({
	rejectMessage = "This file type isn't accepted.",
	removable,
	fileDropProps,
	...props
}: FormFileDropProps<TFieldValues, TName, TTransformedValues>) => {
	const { field, fieldState, rootProps, shellProps } = useFormField(props);
	const [focused, setFocused] = useState(false);

	// A rejection touches the field and holds while the value it was about does:
	// a new value, from the user or the form, or a reset, which untouches the
	// field even when the value stays empty, clears it.
	const [rejected, setRejected] = useState<{ value: unknown; error: FieldError }>();
	const rejection =
		fieldState.isTouched && rejected && rejected.value === field.value ? rejected.error : undefined;

	// Opening the picker or moving to "Replace file" keeps the focus inside, so
	// only a blur out of the whole field leaves it.
	const rootControlProps: Partial<FieldFileDropProps> = {
		onFocus: () => setFocused(true),
		onBlur: event => {
			if (event.currentTarget.contains(event.relatedTarget)) return;
			setFocused(false);
			field.onBlur();
		}
	};

	// `FormFileDropPath` guarantees a `FileDropValue` once the form holds one; the
	// cast only collapses the unresolved generic.
	const controlProps: Partial<FileDropProps> = {
		name: field.name,
		value: (field.value ?? null) as FileDropValue | null,
		onFileChange: file => {
			field.onChange({ file });
			// A drop or a mouse pick never focuses the field, so nothing blurs it.
			if (!focused) field.onBlur();
		},
		onFileReject: () => {
			setRejected({ value: field.value, error: { type: 'accept', message: rejectMessage } });
			field.onBlur();
		},
		onFileRemove: removable ? () => field.onChange(null) : undefined,
		ref: field.ref
	};

	return (
		<FieldFileDrop
			{...mergeProps(rootControlProps, rootProps)}
			invalid={rootProps.invalid || !!rejection}>
			<FormFieldShell
				{...shellProps}
				error={rejection ? [shellProps.error, rejection].filter(isError) : shellProps.error}>
				<FileDrop {...mergeProps(controlProps, fileDropProps ?? {})} />
			</FormFieldShell>
		</FieldFileDrop>
	);
};

FormFileDrop.displayName = 'FormFileDrop';
