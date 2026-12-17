import { type FieldPathByValue, type FieldValues } from 'react-hook-form';
import { describe, expectTypeOf, it } from 'vitest';

import { type FileDropValue } from '../file-drop';
import { type FormCheckboxPath } from '../form-checkbox';
import { type FormCheckboxGroupPath } from '../form-checkbox-group';
import { type FormComboboxPath } from '../form-combobox';
import { type FormFileDropPath } from '../form-file-drop';
import { type FormIntegerPath } from '../form-integer';
import { type FormNumberPath } from '../form-number';
import { type FormPasswordPath } from '../form-password';
import { type FormRadioGroupPath } from '../form-radio-group';
import { type FormSelectPath } from '../form-select';
import { type FormSwitchPath } from '../form-switch';
import { type FormTelPath } from '../form-tel';
import { type FormTextPath } from '../form-text';
import { type FormTextAreaPath } from '../form-textarea';
import { type FormPathByValue, type FormStringPath } from './form-field';

type AgencyValues = {
	name: string;
	npn: string | null;
	website?: string;
	employees: number;
	limit: number | null;
	active: boolean;
	licensed: boolean | null;
	founded: Date;
	address: { street: string; zip: string | null; unit: number };
	phones: string[];
	owners: { name: string; share: number }[];
	location: [string, number];
	notes: null;
	archived?: undefined;
};

// One state's credentials per key, one value per credential field.
type CredentialsValues = Record<string, Record<string, string>>;

type CarrierValues = {
	carrier: string;
	credentials: Record<string, Record<string, string>>;
	limits: Record<string, number>;
};

type TreeValues = { label: string; children: TreeValues[] };

// One state's answers per key, one value per line of business, for each value an entry stores.
type StateValues = {
	carrier: string;
	answers: Record<string, Record<string, string>>;
	enabled: Record<string, Record<string, boolean>>;
	limits: Record<string, Record<string, number | null>>;
	lobs: Record<string, Record<string, string[]>>;
	documents: Record<string, Record<string, FileDropValue | null>>;
};

// A file next to objects a `FileDropValue` also accepts, since its keys are all optional.
type DocumentValues = {
	name: string;
	license: FileDropValue | null;
	owners: { name: string; share: number }[];
	founded: Date;
};

type BooleanValue = boolean | null | undefined;
type NumberValue = number | null | undefined;
type StringListValue = string[] | null | undefined;
type FileValue = FileDropValue | null | undefined;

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
			| 'notes'
			| 'archived'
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

describe('FormPathByValue', () => {
	it('should take a path into a nested record whose leaf holds the entry value', () => {
		expectTypeOf<'answers.CA.auto'>().toExtend<FormRadioGroupPath<StateValues>>();
		expectTypeOf<'enabled.CA.auto'>().toExtend<FormCheckboxPath<StateValues>>();
		expectTypeOf<`enabled.${string}.${string}`>().toExtend<FormSwitchPath<StateValues>>();
		expectTypeOf<'limits.CA.auto'>().toExtend<FormIntegerPath<StateValues>>();
		expectTypeOf<'lobs.CA.auto'>().toExtend<FormCheckboxGroupPath<StateValues>>();
		expectTypeOf<'documents.CA.license'>().toExtend<FormFileDropPath<StateValues>>();
	});

	it('should reject a path to another value or to the record itself', () => {
		expectTypeOf<'limits.CA.auto'>().not.toExtend<FormCheckboxPath<StateValues>>();
		expectTypeOf<'enabled.CA.auto'>().not.toExtend<FormIntegerPath<StateValues>>();
		expectTypeOf<'answers.CA.auto'>().not.toExtend<FormCheckboxGroupPath<StateValues>>();
		expectTypeOf<'lobs.CA.auto'>().not.toExtend<FormRadioGroupPath<StateValues>>();
		expectTypeOf<'carrier'>().not.toExtend<FormFileDropPath<StateValues>>();
		expectTypeOf<'enabled.CA'>().not.toExtend<FormSwitchPath<StateValues>>();
	});

	it('should match react-hook-form on the shapes it handles', () => {
		expectTypeOf<FormPathByValue<AgencyValues, BooleanValue>>().toEqualTypeOf<
			FieldPathByValue<AgencyValues, BooleanValue>
		>();
		expectTypeOf<FormPathByValue<AgencyValues, NumberValue>>().toEqualTypeOf<
			FieldPathByValue<AgencyValues, NumberValue>
		>();
		expectTypeOf<FormPathByValue<AgencyValues, StringListValue>>().toEqualTypeOf<
			FieldPathByValue<AgencyValues, StringListValue>
		>();
		expectTypeOf<FormPathByValue<DocumentValues, FileValue>>().toEqualTypeOf<
			FieldPathByValue<DocumentValues, FileValue>
		>();
		expectTypeOf<FormPathByValue<TreeValues, StringListValue>>().toEqualTypeOf<
			FieldPathByValue<TreeValues, StringListValue>
		>();
	});

	it('should take any path on an untyped form', () => {
		expectTypeOf<FormPathByValue<FieldValues, BooleanValue>>().toEqualTypeOf<string>();
		expectTypeOf<FormPathByValue<FieldValues, FileValue>>().toEqualTypeOf<string>();
	});

	it('should be the path type of the entries that store a boolean, a list or a string', () => {
		expectTypeOf<FormCheckboxPath<StateValues>>().toEqualTypeOf<
			FormPathByValue<StateValues, BooleanValue>
		>();
		expectTypeOf<FormSwitchPath<StateValues>>().toEqualTypeOf<
			FormPathByValue<StateValues, BooleanValue>
		>();
		expectTypeOf<FormCheckboxGroupPath<StateValues>>().toEqualTypeOf<
			FormPathByValue<StateValues, StringListValue>
		>();
		expectTypeOf<FormRadioGroupPath<StateValues>>().toEqualTypeOf<FormStringPath<StateValues>>();
	});
});
