import { type FieldValues } from 'react-hook-form';
import { expectTypeOf, it } from 'vitest';

import { type FormComboboxContentProps, type FormComboboxPath } from './index';

type PolicyValues = {
	carrier: string;
	lineOfBusiness?: string | null;
	premium: number;
	renewal: boolean;
	insured: { state: string; age: number };
};

it('should take only the paths holding a string on a typed form', () => {
	expectTypeOf<FormComboboxPath<PolicyValues>>().toEqualTypeOf<
		'carrier' | 'lineOfBusiness' | 'insured.state'
	>();
});

it('should take any path on an untyped form', () => {
	expectTypeOf<FormComboboxPath<FieldValues>>().toEqualTypeOf<string>();
});

it('should take data attributes in an object literal', () => {
	expectTypeOf({
		'data-react-aria-top-layer': true,
		side: 'bottom'
	} satisfies FormComboboxContentProps).toExtend<FormComboboxContentProps>();
});
