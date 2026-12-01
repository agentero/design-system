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
import { FormFieldShell, type FormFieldProps, useFormField } from '../form/form-field';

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

/**
 * The paths of a form's values a `FormFileDrop` can bind to: those holding a
 * `FileDropValue` (`{ file?, url?, name? }`, or any object with those keys),
 * `null` and `undefined` included, since an empty upload starts from either. A
 * path to a string, a number or a bare `File` (which has a `name` too, so it
 * would otherwise fit) is rejected at compile time. Untyped forms
 * (`FieldValues`) accept any path.
 */
export type FormFileDropPath<TFieldValues extends FieldValues> = {
	[TPath in FileValuePath<TFieldValues>]: 0 extends 1 & PathValue<TFieldValues, TPath>
		? TPath
		: Extract<PathValue<TFieldValues, TPath>, Blob> extends never
			? TPath
			: never;
}[FileValuePath<TFieldValues>];

export type FormFileDropProps<
	TFieldValues extends FieldValues = FieldValues,
	TName extends FormFileDropPath<TFieldValues> = FormFileDropPath<TFieldValues>,
	TTransformedValues = TFieldValues
> = Omit<FieldFileDropProps, 'invalid' | 'children'> &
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
 * `rejectMessage` and marks the zone invalid until the next file is accepted
 * or removed. The form's errors do not hold it, so it does not stop a submit,
 * which sends the file the field still shows.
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
	const { field, rootProps, shellProps } = useFormField(props);
	const [rejection, setRejection] = useState<FieldError>();

	// `FormFileDropPath` guarantees a `FileDropValue` once the form holds one; the
	// cast only collapses the unresolved generic.
	const controlProps: Partial<FileDropProps> = {
		name: field.name,
		value: (field.value ?? null) as FileDropValue | null,
		onFileChange: file => {
			setRejection(undefined);
			field.onChange({ file });
		},
		onFileReject: () => setRejection({ type: 'accept', message: rejectMessage }),
		onFileRemove: removable
			? () => {
					setRejection(undefined);
					field.onChange(null);
				}
			: undefined,
		onBlur: field.onBlur,
		ref: field.ref
	};

	return (
		<FieldFileDrop {...rootProps} invalid={rootProps.invalid || !!rejection}>
			<FormFieldShell {...shellProps} error={rejection ?? shellProps.error}>
				<FileDrop {...mergeProps(controlProps, fileDropProps ?? {})} />
			</FormFieldShell>
		</FieldFileDrop>
	);
};

FormFileDrop.displayName = 'FormFileDrop';
