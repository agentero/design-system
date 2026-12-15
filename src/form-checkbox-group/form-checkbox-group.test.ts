import { type FieldValues } from 'react-hook-form';
import { expectTypeOf, it } from 'vitest';

import { type FormCheckboxGroupPath } from './index';

type AgencyValues = {
	lines: string[];
	carriers: { ids: string[] | null; excluded?: string[] };
	name: string;
	states: number[];
};

it('should take only the paths holding a list of strings on a typed form', () => {
	expectTypeOf<FormCheckboxGroupPath<AgencyValues>>().toEqualTypeOf<
		'lines' | 'carriers.ids' | 'carriers.excluded'
	>();
});

it('should take any path on an untyped form', () => {
	expectTypeOf<FormCheckboxGroupPath<FieldValues>>().toEqualTypeOf<string>();
});
