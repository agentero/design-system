import { type FieldValues } from 'react-hook-form';
import { expectTypeOf, it } from 'vitest';

import { type FormRadioGroupPath, type FormRadioGroupProps } from './index';

type PolicyValues = {
	plan: string;
	payer: { kind: string | null; relation?: string };
	renews: boolean;
	term: number;
};

it('should take only the paths holding a string on a typed form', () => {
	expectTypeOf<FormRadioGroupPath<PolicyValues>>().toEqualTypeOf<
		'plan' | 'payer.kind' | 'payer.relation'
	>();
});

it('should take any path on an untyped form', () => {
	expectTypeOf<FormRadioGroupPath<FieldValues>>().toEqualTypeOf<string>();
});

it('should reject the legacy value props a migration would leave on the field', () => {
	expectTypeOf<FormRadioGroupProps>().not.toHaveProperty('defaultValue');
	expectTypeOf<FormRadioGroupProps>().not.toHaveProperty('onChange');
});
