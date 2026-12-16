'use client';

import { createContext } from 'react';

/** Id `Form.Root` generates, so its fields and `Form.Dependent` agree on each label's id. */
export const FormIdContext = createContext<string | null>(null);

/** The label id of the `Form<X>` field bound to `name` inside the form `formId`. */
export const formFieldLabelId = (formId: string, name: string) => `${formId}-${name}-label`;
