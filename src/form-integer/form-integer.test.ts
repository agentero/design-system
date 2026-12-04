import { type FieldValues } from 'react-hook-form';
import { expectTypeOf, it } from 'vitest';

import { type FormIntegerPath } from './index';

type AgencyValues = {
	employees: number;
	lossRatio: number | null;
	split: { agent?: number | null; agency: number | undefined };
	npn: string;
	premium: string | null;
	active: boolean;
};

it('should take only the paths holding a number that can be null on a typed form', () => {
	expectTypeOf<FormIntegerPath<AgencyValues>>().toEqualTypeOf<'lossRatio' | 'split.agent'>();
});

it('should take any path on an untyped form', () => {
	expectTypeOf<FormIntegerPath<FieldValues>>().toEqualTypeOf<string>();
});
