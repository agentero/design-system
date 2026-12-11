import { describe, expect, expectTypeOf, it } from 'vitest';

import { countFilters } from './filters';
import type { FiltersArrayKey, FiltersStringKey } from './index';

type CarrierFilters = {
	lobs: string[];
	states?: string[] | null;
	statuses: number[];
	carrier?: string | null;
	appointed: boolean;
	searchText: string;
	page: number;
};

describe('FiltersArrayKey', () => {
	it('should take only the keys holding a string or number array on a typed filters object', () => {
		expectTypeOf<FiltersArrayKey<CarrierFilters>>().toEqualTypeOf<'lobs' | 'states' | 'statuses'>();
	});

	it('should take any key on an untyped one', () => {
		expectTypeOf<FiltersArrayKey<Record<string, unknown>>>().toEqualTypeOf<string>();
	});
});

describe('FiltersStringKey', () => {
	it('should take only the keys holding a string on a typed filters object', () => {
		expectTypeOf<FiltersStringKey<CarrierFilters>>().toEqualTypeOf<'carrier' | 'searchText'>();
	});

	it('should take any key on an untyped one', () => {
		expectTypeOf<FiltersStringKey<Record<string, unknown>>>().toEqualTypeOf<string>();
	});
});

describe('countFilters', () => {
	it('should count each checked option, range, true, number and text once', () => {
		expect(
			countFilters({
				lobs: ['home', 'auto'],
				premium: [100, 500, 'range'],
				effective: { start: '2027-01-01', end: null },
				appointed: true,
				minAge: 30,
				carrier: 'acme'
			})
		).toBe(7);
	});

	it('should leave out empty values and the page keys', () => {
		expect(
			countFilters({
				lobs: [],
				effective: { start: null, end: '' },
				appointed: false,
				carrier: '',
				owner: null,
				searchText: 'acme',
				page: 2,
				limit: 25
			})
		).toBe(0);
	});
});
