import { expectTypeOf, it } from 'vitest';

import { type FormSelectContentProps } from './index';

it('should take data attributes in an object literal', () => {
	expectTypeOf({
		'data-react-aria-top-layer': true,
		position: 'popper'
	} satisfies FormSelectContentProps).toExtend<FormSelectContentProps>();
});
