'use client';

import { createContext } from 'react';

/** Id `Form.Root` generates, so its fields and `Form.Dependent` agree on each label's id. */
export const FormIdContext = createContext<string | null>(null);

/**
 * The label id of the `Form<X>` field bound to `name` inside the form `formId`.
 * Whitespace in `name` becomes `_`, since `aria-labelledby` splits on it.
 */
export const formFieldLabelId = (formId: string, name: string) =>
	`${formId}-${name.replace(/\s/g, '_')}-label`;
