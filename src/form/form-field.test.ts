import { type FieldPathByValue, type FieldValues } from 'react-hook-form';
import { describe, expectTypeOf, it } from 'vitest';

import { type FormComboboxPath } from '../form-combobox';
import { type FormNumberPath } from '../form-number';
import { type FormPasswordPath } from '../form-password';
import { type FormSelectPath } from '../form-select';
import { type FormTelPath } from '../form-tel';
import { type FormTextPath } from '../form-text';
import { type FormTextAreaPath } from '../form-textarea';
import { type FormStringPath } from './form-field';

type AgencyValues = {
	name: string;
	npn: string | null;
	website?: string;
	employees: number;
	active: boolean;
	founded: Date;
	address: { street: string; zip: string | null; unit: number };
	phones: string[];
	owners: { name: string; share: number }[];
	location: [string, number];
};

// One state's credentials per key, one value per credential field.
type CredentialsValues = Record<string, Record<string, string>>;

type CarrierValues = {
	carrier: string;
	credentials: Record<string, Record<string, string>>;
	limits: Record<string, number>;
};

type TreeValues = { label: string; children: TreeValues[] };

describe('FormStringPath', () => {
	it('should take only the paths holding a string on a typed form', () => {
		expectTypeOf<FormStringPath<AgencyValues>>().toEqualTypeOf<
			| 'name'
			| 'npn'
			| 'website'
			| 'address.street'
			| 'address.zip'
			| `phones.${number}`
			| `owners.${number}.name`
			| 'location.0'
		>();
	});

	it('should take a path into a nested record with string keys', () => {
		expectTypeOf<'CA.user'>().toExtend<FormStringPath<CredentialsValues>>();
		expectTypeOf<`${string}.${string}`>().toExtend<FormStringPath<CredentialsValues>>();
		expectTypeOf<'credentials.CA.user'>().toExtend<FormStringPath<CarrierValues>>();
	});

	it('should reject the record itself and a record of numbers', () => {
		expectTypeOf<'CA'>().not.toExtend<FormStringPath<CredentialsValues>>();
		expectTypeOf<'credentials.CA'>().not.toExtend<FormStringPath<CarrierValues>>();
		expectTypeOf<'limits.CA'>().not.toExtend<FormStringPath<CarrierValues>>();
	});

	it('should match react-hook-form on the shapes it handles', () => {
		expectTypeOf<FormStringPath<AgencyValues>>().toEqualTypeOf<
			FieldPathByValue<AgencyValues, string | null | undefined>
		>();
		expectTypeOf<FormStringPath<TreeValues>>().toEqualTypeOf<
			FieldPathByValue<TreeValues, string | null | undefined>
		>();
	});

	it('should take any path on an untyped form', () => {
		expectTypeOf<FormStringPath<FieldValues>>().toEqualTypeOf<string>();
	});

	it('should be the path type of every entry that stores a string', () => {
		expectTypeOf<FormTextPath<CarrierValues>>().toEqualTypeOf<FormStringPath<CarrierValues>>();
		expectTypeOf<FormTextAreaPath<CarrierValues>>().toEqualTypeOf<FormStringPath<CarrierValues>>();
		expectTypeOf<FormTelPath<CarrierValues>>().toEqualTypeOf<FormStringPath<CarrierValues>>();
		expectTypeOf<FormNumberPath<CarrierValues>>().toEqualTypeOf<FormStringPath<CarrierValues>>();
		expectTypeOf<FormPasswordPath<CarrierValues>>().toEqualTypeOf<FormStringPath<CarrierValues>>();
		expectTypeOf<FormSelectPath<CarrierValues>>().toEqualTypeOf<FormStringPath<CarrierValues>>();
		expectTypeOf<FormComboboxPath<CarrierValues>>().toEqualTypeOf<FormStringPath<CarrierValues>>();
	});
});
