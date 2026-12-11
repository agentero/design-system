import { type FieldValues } from 'react-hook-form';
import { expectTypeOf, it } from 'vitest';

import { type FormDateInputProps, type FormDatePath } from './index';

type PolicyValues = {
	effectiveDate: string;
	expirationDate?: string | null;
	issuedAt: Date;
	termMonths: number;
	insured: { birthDate: string; age: number };
};

it('should take only the paths holding a string on a typed form', () => {
	expectTypeOf<FormDatePath<PolicyValues>>().toEqualTypeOf<
		'effectiveDate' | 'expirationDate' | 'insured.birthDate'
	>();
});

it('should take any path on an untyped form', () => {
	expectTypeOf<FormDatePath<FieldValues>>().toEqualTypeOf<string>();
});

it('should leave the binding to the field', () => {
	expectTypeOf<FormDateInputProps>().not.toHaveProperty('value');
	expectTypeOf<FormDateInputProps>().not.toHaveProperty('controlRef');
	expectTypeOf<FormDateInputProps>().toHaveProperty('min');
});
