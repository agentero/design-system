import { describe, expect, it } from 'vitest';

import { getHighlightRanges } from './highlight-text';

describe('getHighlightRanges', () => {
	it('should match every word of the query without regard to case', () => {
		expect(getHighlightRanges('123 Main St', 'main st')).toEqual([
			{ offset: 4, length: 4 },
			{ offset: 9, length: 2 }
		]);
	});

	it('should match nothing for an empty or blank query', () => {
		expect(getHighlightRanges('123 Main St', '')).toEqual([]);
		expect(getHighlightRanges('123 Main St', '   ')).toEqual([]);
		expect(getHighlightRanges('123 Main St')).toEqual([]);
	});

	it('should treat regular expression characters in the query as text', () => {
		expect(getHighlightRanges('Suite (B) 1.5', '(b) 1.5')).toEqual([
			{ offset: 6, length: 3 },
			{ offset: 10, length: 3 }
		]);
	});

	it('should merge overlapping and adjacent matches', () => {
		expect(getHighlightRanges('Mainstreet', 'main mainst street')).toEqual([
			{ offset: 0, length: 10 }
		]);
	});

	it('should mark every word even when one starts another', () => {
		expect(getHighlightRanges('Mainsail', 'main mainsail')).toEqual([{ offset: 0, length: 8 }]);
		expect(getHighlightRanges('E Evergreen', 'e ev')).toEqual([
			{ offset: 0, length: 1 },
			{ offset: 2, length: 3 },
			{ offset: 8, length: 2 }
		]);
	});

	it('should match without regard to accents in the text or the query', () => {
		expect(getHighlightRanges('San José', 'san jose')).toEqual([
			{ offset: 0, length: 3 },
			{ offset: 4, length: 4 }
		]);
		expect(getHighlightRanges('San Jose', 'josé')).toEqual([{ offset: 4, length: 4 }]);
		expect(getHighlightRanges('Jose\u0301 St', 'jose')).toEqual([{ offset: 0, length: 5 }]);
	});

	it('should merge a given range that falls inside another', () => {
		expect(
			getHighlightRanges('Mainstreet 12', undefined, [
				{ offset: 0, length: 10 },
				{ offset: 2, length: 3 }
			])
		).toEqual([{ offset: 0, length: 10 }]);
	});

	it('should prefer the given ranges over the query', () => {
		expect(getHighlightRanges('123 Main St', 'st', [{ offset: 0, length: 3 }])).toEqual([
			{ offset: 0, length: 3 }
		]);
	});

	it('should sort ranges and clip or drop the ones outside the text', () => {
		expect(
			getHighlightRanges('Main St', undefined, [
				{ offset: 5, length: 10 },
				{ offset: 0, length: 4 },
				{ offset: 20, length: 2 },
				{ offset: 2, length: 0 }
			])
		).toEqual([
			{ offset: 0, length: 4 },
			{ offset: 5, length: 2 }
		]);
	});
});
