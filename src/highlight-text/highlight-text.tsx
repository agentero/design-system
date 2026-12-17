import { ComponentPropsWithRef, ReactNode } from 'react';

import { tv } from 'tailwind-variants';

import { cn } from '../../lib';

/**
 * A stretch of the text to mark: `length` characters from `offset`. The shape
 * Google Places returns in `matched_substrings`, so its ranges pass through
 * unchanged.
 *
 * @summary Offset and length of one match inside the text
 */
export type HighlightRange = { offset: number; length: number };

/**
 * Style recipe for HighlightText. Slots: `root` (the inline wrapper) and
 * `match` (each `<mark>`, semibold with no background, so a match reads as
 * emphasis in a list row instead of a search hit in a document).
 *
 * @summary tailwind-variants recipe backing the HighlightText styles
 */
export const highlightTextRecipe = tv({
	slots: {
		root: '',
		match: 'bg-transparent font-semibold text-inherit'
	}
});

const slots = highlightTextRecipe();

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const foldAccents = (value: string) => value.normalize('NFD').replace(/\p{M}/gu, '');

/**
 * `text` without accents, plus where each of its characters starts in `text`,
 * so a match found in the folded text maps back to the original.
 */
const foldWithOffsets = (text: string) => {
	let folded = '';
	const starts: number[] = [];

	for (let index = 0; index < text.length; index++) {
		const char = foldAccents(text.charAt(index));
		folded += char;
		for (let k = 0; k < char.length; k++) starts.push(index);
	}
	starts.push(text.length);

	return { folded, starts };
};

/**
 * The ranges of `text` to mark, sorted and with overlaps merged. Explicit
 * `ranges` win; otherwise every word of `query` is matched anywhere in the
 * text, without regard to case or accents.
 */
export const getHighlightRanges = (
	text: string,
	query?: string,
	ranges?: readonly HighlightRange[]
): HighlightRange[] => {
	let found: HighlightRange[] = [];

	if (ranges) {
		found = ranges.filter(
			({ offset, length }) => length > 0 && offset >= 0 && offset < text.length
		);
	} else {
		const words = foldAccents(query ?? '')
			.split(/\s+/)
			.filter(Boolean);
		if (words.length === 0) return [];

		const { folded, starts } = foldWithOffsets(text);
		// One search per word, so overlapping words all count: with a single
		// alternation, `main mainsail` would stop at `Main` in `Mainsail`.
		for (const word of words) {
			for (const match of folded.matchAll(new RegExp(escapeRegExp(word), 'gi'))) {
				const offset = starts[match.index] ?? 0;
				const end = starts[match.index + word.length] ?? text.length;
				found.push({ offset, length: end - offset });
			}
		}
	}

	const merged: HighlightRange[] = [];
	for (const range of [...found].sort((a, b) => a.offset - b.offset)) {
		const end = Math.min(range.offset + range.length, text.length);
		const last = merged.at(-1);

		if (last && range.offset <= last.offset + last.length) {
			last.length = Math.max(last.length, end - last.offset);
		} else {
			merged.push({ offset: range.offset, length: end - range.offset });
		}
	}

	return merged;
};

export type HighlightTextProps = Omit<ComponentPropsWithRef<'span'>, 'children'> & {
	/** The text to render. It is shown in full; only the matches change style. */
	text: string;
	/**
	 * What the user typed. Each word is matched on its own and without regard
	 * to case or accents, so `"main st"` marks both `Main` and `St` in
	 * `123 Main St`, and `"jose"` marks `José`, as the Combobox filter finds it.
	 * Ignored when `ranges` is set.
	 */
	query?: string;
	/**
	 * The exact stretches to mark, as `{ offset, length }`. Pass them when the
	 * source already knows what matched, such as Google Places'
	 * `structured_formatting.main_text_matched_substrings`. Takes precedence
	 * over `query`.
	 */
	ranges?: readonly HighlightRange[];
};

/**
 * HighlightText renders a string with the parts that match the user's search
 * in semibold, so the user sees why a suggestion was offered. Use it inside a
 * [Combobox](?path=/docs/components-combobox--docs) or
 * [Autocomplete](?path=/docs/components-autocomplete--docs) item that lists
 * results for what the user typed. Every native `<span>` attribute is accepted
 * and forwarded, such as `id` or `className`.
 *
 * Give it the `query` and it marks every word of it, or give it the `ranges`
 * the search service returned. Each match is a `<mark>`, which assistive
 * technologies read as part of the text.
 *
 * Do not use it to emphasise fixed copy; write `<strong>` for that.
 *
 * @summary Text with the parts that match a search in semibold
 *
 * @example
 * <Combobox.Item value={place.id}>
 *   <HighlightText text={place.mainText} query={search} />
 * </Combobox.Item>
 */
export const HighlightText = ({ text, query, ranges, className, ...props }: HighlightTextProps) => {
	const matches = getHighlightRanges(text, query, ranges);
	const parts: ReactNode[] = [];
	let cursor = 0;

	for (const { offset, length } of matches) {
		if (offset > cursor) parts.push(text.slice(cursor, offset));
		parts.push(
			<mark key={offset} data-slot="highlight-text-match" className={slots.match()}>
				{text.slice(offset, offset + length)}
			</mark>
		);
		cursor = offset + length;
	}
	if (cursor < text.length) parts.push(text.slice(cursor));

	return (
		<span data-slot="highlight-text" className={cn(slots.root(), className)} {...props}>
			{parts}
		</span>
	);
};
