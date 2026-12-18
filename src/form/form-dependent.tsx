'use client';

import { use } from 'react';

import { type FieldPath, type FieldValues } from 'react-hook-form';

import { Field, type FieldDependentProps } from '../field';
import { FormIdContext, formFieldLabelId } from './context';

export type FormDependentProps<TFieldValues extends FieldValues = FieldValues> = Omit<
	FieldDependentProps,
	'aria-labelledby'
> & {
	/**
	 * Path of the field that reveals these fields, as that field's `name`. The
	 * block takes that field's label as its name.
	 */
	name: FieldPath<TFieldValues>;
};

/**
 * `Field.Dependent` for a react-hook-form form: the block of fields another
 * field reveals, named after that field's label, found by the field's `name`.
 * Render it inside a `Form.Root`, right after the field, and only while the
 * answer calls for it: the condition stays in the app (`useWatch`). A screen
 * reader announces the revealed fields as a group named after the question.
 *
 * Fields inside keep their values while hidden, as every `Form<X>` does by
 * default; pass `shouldUnregister` on them to drop the values instead.
 *
 * The label is found by `name` alone, so it takes one `Form<X>` field per
 * `name` in a form, as react-hook-form does: two fields bound to the same
 * `name` share its value and its label id. Outside a `Form.Root` there is no
 * form id to find the label by, and the block renders unnamed.
 *
 * @summary Indented block for the form fields another field reveals
 *
 * @example
 * const hasClaims = useWatch({ control: methods.control, name: 'hasClaims' });
 *
 * <FormRadioGroup name="hasClaims" label="Any claims in the last 5 years?">…</FormRadioGroup>
 * {hasClaims === 'yes' && (
 *   <Form.Dependent name="hasClaims">
 *     <FormInteger name="claimCount" label="How many?" />
 *   </Form.Dependent>
 * )}
 */
export const Dependent = <TFieldValues extends FieldValues = FieldValues>({
	name,
	...props
}: FormDependentProps<TFieldValues>) => {
	const formId = use(FormIdContext);

	return (
		<Field.Dependent
			aria-labelledby={formId ? formFieldLabelId(formId, name) : undefined}
			{...props}
		/>
	);
};
Dependent.displayName = 'Form.Dependent';
