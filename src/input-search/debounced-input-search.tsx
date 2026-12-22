'use client';

import {
	ChangeEvent,
	ChangeEventHandler,
	KeyboardEvent,
	use,
	useEffect,
	useEffectEvent,
	useState
} from 'react';

import { useDebouncedCallback } from 'use-debounce';

import { chain } from '../../lib';
import { DEBOUNCE_TIME } from './constants';
import { InputSearch, InputSearchProps } from './input-search';
import { PendingSearchContext } from './pending-search';

export type DebouncedInputSearchProps = Omit<
	InputSearchProps,
	'value' | 'defaultValue' | 'onChange'
> & {
	/**
	 * The query the page is filtering by. The field shows it, and follows it
	 * when it changes from outside (a reset button, a saved filter, navigation),
	 * unless the user is in the middle of typing: then what they typed stays,
	 * and `onChange` reports it once they pause. A `value` that echoes a text
	 * reported before the latest one is skipped too, so a slow navigation for an
	 * earlier query never shows over newer text.
	 */
	value: string;
	/**
	 * Fires once the user has stopped typing for `DEBOUNCE_TIME` milliseconds,
	 * with the change event of the last keystroke; clearing the field goes
	 * through the same delay. A pending call fires at once when the user
	 * presses Enter, and is dropped when the field unmounts, so a page that is
	 * navigating away is not sent back. Read the text from `event.target.value`, which is
	 * what the field shows at that moment. `event.currentTarget` is no longer
	 * set by then, since the event is delivered after the browser's dispatch.
	 */
	onChange: ChangeEventHandler<HTMLInputElement>;
};

/**
 * DebouncedInputSearch is an [InputSearch](?path=/docs/components-inputsearch--docs)
 * for filters that are expensive to run: a table query, a request to the
 * server. Keystrokes show up in the field at once, but `onChange` fires only
 * once the user pauses for `DEBOUNCE_TIME` (300ms), with the last change
 * event, so the page runs one search per pause instead of one per key. It is
 * always controlled: `value` and `onChange` are required, the page owns the
 * query, and the field follows a `value` changed from outside while the user
 * is not typing.
 *
 * A control that replaces the search, such as a saved views menu, calls
 * `useDiscardPendingSearch` first: a query still pending is dropped and the
 * field goes back to `value`, instead of overwriting the view a moment later.
 * The two have to share a `DataTable.ToolBar` or a `PendingSearchProvider`.
 *
 * Every other prop goes to the InputSearch and from there to the `<input>`:
 * the `ref`, `size`, `isLoading`, `placeholder`, `aria-*` and every other
 * standard attribute. Only `type` is not accepted. `className` styles the
 * frame.
 *
 * Do not use it where every keystroke matters, such as filtering a short list
 * already in memory; that is a plain
 * [InputSearch](?path=/docs/components-inputsearch--docs). To pick a value from
 * the results, use [Combobox](?path=/docs/components-combobox--docs).
 *
 * @summary Search input that reports the query once the user pauses typing
 * @dataAttribute {string} data-slot - Always set to "input-search" on the frame
 *
 * @example
 * <DebouncedInputSearch
 *   aria-label="Search agencies"
 *   value={filters.query}
 *   onChange={event => setFilters({ ...filters, query: event.target.value })}
 *   isLoading={isFetching}
 * />
 */
export const DebouncedInputSearch = ({
	value,
	onChange,
	onKeyDown,
	...props
}: DebouncedInputSearchProps) => {
	const [text, setText] = useState(value);
	const [prevValue, setPrevValue] = useState(value);
	// The texts sent through `onChange` whose echo has not come back as `value` yet, oldest first.
	const [sent, setSent] = useState<string[]>([]);
	const debouncedChange = useDebouncedCallback((event: ChangeEvent<HTMLInputElement>) => {
		setSent(texts => [...texts, event.target.value]);
		onChange(event);
	}, DEBOUNCE_TIME);
	const pendingSearch = use(PendingSearchContext);

	const discard = useEffectEvent(() => {
		if (!debouncedChange.isPending()) return;
		debouncedChange.cancel();
		setText(value);
		// The field follows `value` again, so none of the texts still in flight is
		// newer than it: a view that searches for one of them has to show.
		setSent([]);
	});

	useEffect(() => pendingSearch?.register(() => discard()), [pendingSearch]);

	// Follows a `value` changed from outside, but not while a change is pending:
	// the page is about to receive what the user typed and would overwrite it.
	// Nor when it is the late echo of a text sent before the latest one, as a page
	// that keeps the query in the URL sends while an earlier navigation settles.
	if (value !== prevValue) {
		setPrevValue(value);
		// Echoes come back in the order the texts were sent, so this one answers the
		// oldest match, and every text sent before it has been answered or skipped.
		const echoed = sent.indexOf(value);
		const isLateEcho = echoed !== -1 && echoed < sent.length - 1;
		if (echoed !== -1) setSent(sent.slice(echoed + 1));
		if (!debouncedChange.isPending() && !isLateEcho) {
			setText(value);
			// A value from outside supersedes every text still in flight: a navigation
			// it replaced never echoes, so a later value equal to it is not one either.
			if (echoed === -1) setSent([]);
		}
	}

	// React does not reuse the event object, and its `target` is the live input,
	// so when the delayed call fires `event.target.value` is what the field shows.
	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		setText(event.target.value);
		debouncedChange(event);
	};

	// Safari sends the Enter that commits an IME candidate with `isComposing`
	// false, but still with `keyCode` 229.
	const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
		const isComposing = event.nativeEvent.isComposing || event.keyCode === 229;
		if (event.key === 'Enter' && !isComposing) debouncedChange.flush();
	};

	return (
		<InputSearch
			{...props}
			value={text}
			onChange={handleChange}
			onKeyDown={chain(handleKeyDown, onKeyDown)}
		/>
	);
};

DebouncedInputSearch.displayName = 'DebouncedInputSearch';
