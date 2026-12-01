import { type FieldValues } from 'react-hook-form';
import { expectTypeOf, it } from 'vitest';

import { type FormFileDropPath } from './index';

type StoredFile = { url?: string; name?: string; file?: File; isChanged?: boolean };

type AgencyValues = {
	w9: { file?: File; url?: string; name?: string } | null;
	compliance: { eo?: StoredFile; license: StoredFile | undefined };
	name: string;
	logo: File;
	carriers: number;
};

it('should take only the paths holding a file value on a typed form', () => {
	expectTypeOf<FormFileDropPath<AgencyValues>>().toEqualTypeOf<
		'w9' | 'compliance.eo' | 'compliance.license'
	>();
});

it('should take any path on an untyped form', () => {
	expectTypeOf<FormFileDropPath<FieldValues>>().toEqualTypeOf<string>();
});
