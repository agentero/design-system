import { type FieldValues } from 'react-hook-form';
import { expectTypeOf, it } from 'vitest';

import { type FormIntegerPath } from './index';

type AgencyValues = {
	employees: number;
	lossRatio: number | null;
	split: { agent?: number; agency: number | undefined };
	npn: string;
	premium: string | null;
	active: boolean;
};

it('should take only the paths holding a number on a typed form', () => {
	expectTypeOf<FormIntegerPath<AgencyValues>>().toEqualTypeOf<
		'employees' | 'lossRatio' | 'split.agent' | 'split.agency'
	>();
});

it('should take any path on an untyped form', () => {
	expectTypeOf<FormIntegerPath<FieldValues>>().toEqualTypeOf<string>();
});
