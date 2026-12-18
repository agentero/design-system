import { Root } from './form';
import { Dependent } from './form-dependent';

export type { FormRootProps } from './form';
export type { FormDependentProps } from './form-dependent';

// Assembled here on purpose: this file must stay free of the 'use client'
// directive. See AGENTS.md, component authoring conventions.
export const Form = { Root, Dependent };
