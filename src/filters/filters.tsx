'use client';

import {
	Component,
	type ReactNode,
	Suspense,
	createContext,
	use,
	useId,
	useRef,
	useState
} from 'react';

import { ListFilterIcon } from 'lucide-react';
import { tv } from 'tailwind-variants';

import { cn } from '../../lib';
import { Button } from '../button';
import { CheckboxGroup } from '../checkbox-group';
import { InputSearch } from '../input-search';
import { Modal } from '../modal';
import { Select as SelectMenu } from '../select';
import { Skeleton } from '../skeleton';

export const filtersRecipe = tv({
	slots: {
		// The badge is drawn from `data-count`, so the number is never an element nested in the
		// button. Every class waits for a count other than 0, so no filter applied means no badge.
		trigger: [
			'data-count:not-data-[count=0]:relative',
			'data-count:not-data-[count=0]:border-2',
			'data-count:not-data-[count=0]:border-border-default-base-inverse-secondary',
			'data-count:not-data-[count=0]:before:absolute',
			'data-count:not-data-[count=0]:before:-top-2',
			'data-count:not-data-[count=0]:before:-right-2',
			'data-count:not-data-[count=0]:before:flex',
			'data-count:not-data-[count=0]:before:h-5',
			'data-count:not-data-[count=0]:before:min-w-5',
			'data-count:not-data-[count=0]:before:items-center',
			'data-count:not-data-[count=0]:before:justify-center',
			'data-count:not-data-[count=0]:before:rounded-full',
			'data-count:not-data-[count=0]:before:border-2',
			'data-count:not-data-[count=0]:before:border-bg-default-base-primary',
			'data-count:not-data-[count=0]:before:bg-bg-default-base-inverse-tertiary',
			'data-count:not-data-[count=0]:before:px-1',
			'data-count:not-data-[count=0]:before:text-2xs',
			'data-count:not-data-[count=0]:before:font-semibold',
			'data-count:not-data-[count=0]:before:text-text-default-base-inverse-primary',
			'data-count:not-data-[count=0]:before:content-[attr(data-count)]'
		],
		// The legacy `@agentero/ui` look, the same in agentero/mono and producerflow: the modal has no
		// padding of its own, a small centered title over a rule, and the footer over another.
		content: 'gap-0 py-0',
		// Only groups the body and the footer, so Enter in a field applies the filters.
		form: 'contents',
		// `pl-14` adds the width of the close button to the left, so the title centers on the modal.
		title:
			'grid grid-cols-[1fr_auto] gap-3 border-b border-border-default-base-primary p-3 pl-14 text-center text-sm leading-5.5',
		body: 'my-0 flex min-h-0 flex-1 flex-col gap-6 px-6 py-8',
		footer: 'justify-between border-t border-border-default-base-primary px-6 py-4',
		group: 'flex flex-col gap-3',
		controls: 'flex w-full flex-col items-start gap-4',
		label: 'text-sm font-semibold text-text-default-base-primary',
		options: 'w-full',
		select: 'w-full',
		// The legacy box, as tall as in agentero/mono. It cuts the fourth option, so the list shows it scrolls.
		searchList:
			'h-33 w-full overflow-y-auto rounded-md border border-border-default-neutral-primary p-2',
		empty: 'text-sm text-text-default-base-secondary',
		loading: 'flex w-full flex-col gap-2',
		loadingRow: 'flex h-6 items-center gap-3',
		loadingControl: 'flex size-6 items-center justify-center'
	}
});

const styles = filtersRecipe();

/** An option of a filter. A number `value` fits a key holding a `number[]`, such as an enum. */
export type FiltersOption = { value: string | number; label: string };

/** The draft a `Filters.Root` hands to the `topSlot` it renders above the filters. */
export type FiltersTopSlotApi<Search extends object> = {
	/** The values in the modal, applied or not. */
	getFilters: () => Partial<Search>;
	/** Merges values into the draft; the filters they belong to show them at once. */
	setFilters: (filters: Partial<Search>) => void;
	/** Does what "Clear all" does. */
	clearFilters: () => void;
};

// Query and paging keys a list page keeps next to its filters: they are not counted and
// "Clear all" leaves them alone.
const pageKeys = new Set([
	'searchText',
	'searchTerm',
	'offset',
	'limit',
	'page',
	'pageSize',
	'field',
	'direction'
]);

const isNumberRange = (value: unknown) =>
	Array.isArray(value) && value.length === 3 && value[2] === 'range';

const isFilled = (value: unknown) => value !== undefined && value !== null && value !== '';

const isDateRange = (value: unknown) =>
	typeof value === 'object' &&
	value !== null &&
	'start' in value &&
	'end' in value &&
	(isFilled(value.start) || isFilled(value.end));

const countValue = (value: unknown) => {
	if (isNumberRange(value) || isDateRange(value)) return 1;
	if (Array.isArray(value)) return value.length;
	if (typeof value === 'string') return value === '' ? 0 : 1;
	return value === true || typeof value === 'number' ? 1 : 0;
};

/**
 * Every checked option counts once; a range, a `true`, a number or a text count once each. Exported
 * for the tests only: the package does not expose it.
 */
export const countFilters = (filters: object) =>
	Object.entries(filters).reduce(
		(count, [key, value]) => (pageKeys.has(key) ? count : count + countValue(value)),
		0
	);

const emptyValueOf = (value: unknown) => {
	if (typeof value === 'string') return '';
	return Array.isArray(value) && !isNumberRange(value) ? [] : null;
};

const clearValues = <Search extends object>(filters: Partial<Search>) =>
	Object.fromEntries(
		Object.entries(filters).map(([key, value]) => [
			key,
			pageKeys.has(key) ? value : emptyValueOf(value)
		])
	) as Partial<Search>;

// The page's own keys stay out of what is applied, so a search typed while the
// modal is open is not put back to the one it opened with.
const withoutPageKeys = <Search extends object>(filters: Partial<Search>) =>
	Object.fromEntries(
		Object.entries(filters).filter(([key]) => !pageKeys.has(key))
	) as Partial<Search>;

type FiltersContextValue = {
	values: Record<string, unknown>;
	setValue: (name: string, value: unknown) => void;
};

const FiltersContext = createContext<FiltersContextValue | null>(null);

const useFiltersContext = (part: string) => {
	const context = use(FiltersContext);
	if (!context) throw new Error(`${part} must be rendered inside a Filters.Root`);
	return context;
};

/** The keys of `Search` holding a `string[]` or a `number[]`, or any key when `Search` is not typed. */
export type FiltersArrayKey<Search extends object> = string extends keyof Search
	? string
	: {
			[Key in keyof Search]-?: NonNullable<Search[Key]> extends string[] | number[] ? Key : never;
		}[keyof Search] &
			string;

/** The keys of `Search` holding a `string`, or any key when `Search` is not typed. */
export type FiltersStringKey<Search extends object> = string extends keyof Search
	? string
	: {
			[Key in keyof Search]-?: NonNullable<Search[Key]> extends string ? Key : never;
		}[keyof Search] &
			string;

export type FiltersRootProps<Search extends object> = {
	/**
	 * The applied values. The modal starts from them each time it opens, and the
	 * trigger's badge counts them. The page's own query and paging keys
	 * (`searchText`, `page`, `limit`…) may stay in: they are not counted, and
	 * "Clear all" keeps them.
	 */
	filters: Partial<Search>;
	/**
	 * Receives the draft's filters when "Apply filters" is pressed, then the
	 * modal closes. The page's query and paging keys are left out, so merge the
	 * values into the page's state instead of replacing it. "Clear all" empties
	 * a `string` key to `''` and a list to `[]`, but any other key to `null`,
	 * whatever its type says, as nuqs drops a `null` from the URL.
	 */
	onFiltersChange: (filters: Partial<Search>) => void;
	/** Content rendered above the filters, handed the draft to read and write. */
	topSlot?: (api: FiltersTopSlotApi<Search>) => ReactNode;
	/** The filters: `Filters.MultipleCheckbox`, `Filters.MultipleCheckboxSyncSearch` and `Filters.Select`. */
	children: ReactNode;
};

/**
 * Filters for a list page: a "Filters" button that opens a modal with the
 * filters a page passes as children. The modal edits a draft of `filters`:
 * "Apply filters" sends the whole draft to `onFiltersChange` and closes it,
 * "Clear all" empties every filter, and closing it any other way drops the
 * draft. The button shows how many values are applied in a badge.
 *
 * Pass the filters type as the generic, `<Filters.Root<CarrierFilters>>`, and
 * the same type to each filter, so `name` only takes the keys that fit it.
 *
 * @summary Modal of filters for a list page, applied together
 *
 * @example
 * ```tsx
 * import { Filters } from '@agentero/design-system/filters';
 *
 * type CarrierFilters = { states: string[]; lobs: string[]; searchText: string };
 *
 * <Filters.Root<CarrierFilters> filters={filters} onFiltersChange={setFilters}>
 *   <Filters.MultipleCheckbox<CarrierFilters> name="lobs" label="Line of business" options={lobs} />
 *   <Filters.MultipleCheckboxSyncSearch<CarrierFilters> name="states" label="State" options={states} />
 * </Filters.Root>
 * ```
 *
 * @dataAttribute {number} data-count - On the trigger: how many values are applied
 */
export const Root = <Search extends object>({
	filters,
	onFiltersChange,
	topSlot,
	children
}: FiltersRootProps<Search>) => {
	const [open, setOpen] = useState(false);
	const count = countFilters(filters);

	return (
		<Modal.Root open={open} onOpenChange={setOpen}>
			<Modal.Trigger asChild>
				<Button
					variant="ghost"
					size="sm"
					data-slot="filters-trigger"
					data-count={count}
					aria-label={count > 0 ? `Filters, ${count} applied` : undefined}
					className={styles.trigger()}>
					<ListFilterIcon />
					Filters
				</Button>
			</Modal.Trigger>
			<Modal.Content
				className={styles.content()}
				onEscapeKeyDown={event => {
					// An Escape in a search field with text empties it first; the next one closes the modal.
					if (isFilledSearch(event.target)) event.preventDefault();
				}}>
				<Modal.Title className={styles.title()}>Filters</Modal.Title>
				{/* Inside the content, so the draft starts over from `filters` each time it opens. */}
				<Draft
					filters={filters}
					topSlot={topSlot}
					onApply={values => {
						onFiltersChange(values);
						setOpen(false);
					}}>
					{children}
				</Draft>
			</Modal.Content>
		</Modal.Root>
	);
};
Root.displayName = 'Filters.Root';

const isFilledSearch = (target: EventTarget | null) =>
	target instanceof HTMLInputElement && target.type === 'search' && target.value !== '';

const Draft = <Search extends object>({
	filters,
	topSlot,
	onApply,
	children
}: Pick<FiltersRootProps<Search>, 'filters' | 'topSlot' | 'children'> & {
	onApply: (filters: Partial<Search>) => void;
}) => {
	const [draft, setDraftState] = useState(filters);
	// The latest draft, ahead of the render it schedules, so a `topSlot` that calls `clearFilters` and
	// then `getFilters` in one handler reads the cleared values.
	const latest = useRef(filters);
	const setDraft = (update: (current: Partial<Search>) => Partial<Search>) => {
		latest.current = update(latest.current);
		setDraftState(latest.current);
	};
	const clearAll = () => setDraft(current => clearValues(current));
	const pending = countFilters(draft);

	return (
		<FiltersContext
			value={{
				values: draft,
				setValue: (name, value) => setDraft(current => ({ ...current, [name]: value }))
			}}>
			<form
				noValidate
				className={styles.form()}
				onSubmit={event => {
					event.preventDefault();
					// The modal is portaled, but React still bubbles the submit to a form around the trigger.
					event.stopPropagation();
					onApply(withoutPageKeys(draft));
				}}>
				<Modal.Body data-slot="filters-body" className={styles.body()}>
					{/* oxlint-disable-next-line react/refs -- the topSlot reads the ref in its handlers, not while rendering */}
					{topSlot?.({
						getFilters: () => latest.current,
						setFilters: values => setDraft(current => ({ ...current, ...values })),
						clearFilters: clearAll
					})}
					{children}
				</Modal.Body>
				<Modal.Footer data-slot="filters-footer" className={styles.footer()}>
					<Button type="button" variant="ghost" size="md" onClick={clearAll}>
						Clear all
					</Button>
					<Button type="submit" size="md">
						{pending > 0 ? `Apply filters (${pending})` : 'Apply filters'}
					</Button>
				</Modal.Footer>
			</form>
		</FiltersContext>
	);
};

const Group = ({
	label,
	labelId,
	onClear,
	children
}: {
	label: string;
	labelId: string;
	onClear?: () => void;
	children: ReactNode;
}) => (
	<div data-slot="filters-group" className={styles.group()}>
		<h3 id={labelId} className={styles.label()}>
			{label}
		</h3>
		<div className={styles.controls()}>
			{children}
			{onClear && (
				<Button type="button" variant="link" onClick={onClear}>
					Clear filter
				</Button>
			)}
		</div>
	</div>
);

// Options that fail to load leave the filter with a line saying so instead of
// taking the page down with them.
class OptionsBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
	state = { failed: false };

	static getDerivedStateFromError() {
		return { failed: true };
	}

	render() {
		if (this.state.failed) return <p className={styles.empty()}>The options could not be loaded</p>;
		return this.props.children;
	}
}

const skeletonWidths = ['w-28', 'w-36', 'w-24', 'w-32', 'w-28'];

// Shaped like the checkbox rows it stands for, so the options take its place without a jump.
const OptionsSkeleton = ({ rows }: { rows: number }) => (
	<div data-slot="filters-loading" className={styles.loading()}>
		{skeletonWidths.slice(0, rows).map((width, index) => (
			<div key={index} className={styles.loadingRow()}>
				<span className={styles.loadingControl()}>
					<Skeleton className="size-4" />
				</span>
				<Skeleton className={cn('h-4', width)} />
			</div>
		))}
	</div>
);

const Options = ({
	options,
	query,
	filter,
	labelId,
	value,
	onValueChange
}: {
	options: FiltersOption[] | Promise<FiltersOption[]>;
	query?: string;
	filter?: (query: string) => FiltersOption[];
	labelId: string;
	value: FiltersOption['value'][];
	onValueChange: (value: FiltersOption['value'][]) => void;
}) => {
	const all = options instanceof Promise ? use(options) : options;
	// The checkboxes take strings; a number value goes back to the filter as the number it was.
	const original = new Map([...value, ...all.map(option => option.value)].map(v => [String(v), v]));
	const shown =
		query === undefined
			? all
			: filter
				? filter(query)
				: all.filter(option => option.label.toLowerCase().includes(query.toLowerCase()));

	if (shown.length === 0) return <p className={styles.empty()}>No results</p>;

	return (
		<CheckboxGroup.Root
			aria-labelledby={labelId}
			value={value.map(String)}
			onValueChange={next => onValueChange(next.map(key => original.get(key) ?? key))}
			className={styles.options()}>
			{shown.map(option => (
				<CheckboxGroup.Item key={option.value} value={String(option.value)}>
					{option.label}
				</CheckboxGroup.Item>
			))}
		</CheckboxGroup.Root>
	);
};

const useArrayFilter = (name: string, part: string) => {
	const { values, setValue } = useFiltersContext(part);
	const value = values[name];

	return {
		value: Array.isArray(value) ? (value as FiltersOption['value'][]) : [],
		setValue: (next: FiltersOption['value'][]) => setValue(name, next)
	};
};

export type FiltersMultipleCheckboxProps<Search extends object> = {
	/** The key of the filters it edits, one holding a `string[]` or a `number[]`. */
	name: FiltersArrayKey<Search>;
	/** Heading of the filter, and the name of its checkbox group. */
	label: string;
	/**
	 * The options, or a promise of them: the filter shows a skeleton until it
	 * resolves, and a line saying the options could not be loaded if it rejects.
	 */
	options: FiltersOption[] | Promise<FiltersOption[]>;
	/** Adds a "Clear filter" link under the options. Defaults to `false`. */
	isClearable?: boolean;
};

/**
 * One filter of a `Filters.Root`: a heading and a checkbox per option, editing
 * a `string[]` or `number[]` key of the filters. Each checked option counts once in the
 * trigger's badge.
 *
 * @summary Checkbox filter editing a string array key
 */
export const MultipleCheckbox = <Search extends object>({
	name,
	label,
	options,
	isClearable = false
}: FiltersMultipleCheckboxProps<Search>) => {
	const labelId = useId();
	const { value, setValue } = useArrayFilter(name, 'Filters.MultipleCheckbox');

	return (
		<Group label={label} labelId={labelId} onClear={isClearable ? () => setValue([]) : undefined}>
			<OptionsBoundary>
				<Suspense fallback={<OptionsSkeleton rows={3} />}>
					<Options options={options} labelId={labelId} value={value} onValueChange={setValue} />
				</Suspense>
			</OptionsBoundary>
		</Group>
	);
};
MultipleCheckbox.displayName = 'Filters.MultipleCheckbox';

export type FiltersMultipleCheckboxSyncSearchProps<Search extends object> =
	FiltersMultipleCheckboxProps<Search> & {
		/**
		 * Returns the options to show for the text typed. Defaults to the options
		 * whose label contains it, case ignored.
		 */
		onSearch?: (query: string) => FiltersOption[];
	};

/**
 * `Filters.MultipleCheckbox` for a long list: a search field above the
 * options, which scroll in a fixed height. The search narrows what is shown
 * only; an option checked and then searched out of view stays checked.
 *
 * @summary Checkbox filter with a search field, for long lists
 */
export const MultipleCheckboxSyncSearch = <Search extends object>({
	name,
	label,
	options,
	isClearable = false,
	onSearch
}: FiltersMultipleCheckboxSyncSearchProps<Search>) => {
	const labelId = useId();
	const [query, setQuery] = useState('');
	const listRef = useRef<HTMLDivElement>(null);
	const { value, setValue } = useArrayFilter(name, 'Filters.MultipleCheckboxSyncSearch');

	return (
		<Group label={label} labelId={labelId} onClear={isClearable ? () => setValue([]) : undefined}>
			<InputSearch
				aria-label={`Search ${label}`}
				clearLabel={`Clear ${label} search`}
				size="sm"
				value={query}
				onChange={event => {
					setQuery(event.target.value);
					listRef.current?.scrollTo(0, 0);
				}}
				onKeyDown={event => {
					if (event.key === 'Escape') setQuery('');
				}}
				className="w-full"
			/>
			<div ref={listRef} data-slot="filters-search-list" className={styles.searchList()}>
				<OptionsBoundary>
					<Suspense fallback={<OptionsSkeleton rows={5} />}>
						<Options
							options={options}
							query={query}
							filter={onSearch}
							labelId={labelId}
							value={value}
							onValueChange={setValue}
						/>
					</Suspense>
				</OptionsBoundary>
			</div>
		</Group>
	);
};
MultipleCheckboxSyncSearch.displayName = 'Filters.MultipleCheckboxSyncSearch';

// Radix keeps `''` for "nothing picked", so the empty option needs a value of its own.
const emptyValue = '__filters-empty__';

export type FiltersSelectProps<Search extends object> = {
	/** The key of the filters it edits, one holding a `string`. */
	name: FiltersStringKey<Search>;
	/** Heading of the filter, and the name of its select. */
	label: string;
	/** The options. A `value` cannot be `''`: an empty filter is `emptyOption` or the placeholder. */
	options: FiltersOption[];
	/**
	 * Label of a first option that empties the filter, such as "All carriers".
	 * Without it, an empty filter shows `placeholder` and only "Clear filter" or
	 * "Clear all" empty it.
	 */
	emptyOption?: string;
	/** Shown while the filter is empty and there is no `emptyOption`. */
	placeholder?: string;
	/** Adds a "Clear filter" link under the select. Defaults to `false`. */
	isClearable?: boolean;
};

/**
 * One filter of a `Filters.Root` picking a single option: a heading and a
 * select, editing a `string` key of the filters. Emptied, the key is `''`.
 * A picked option counts once in the trigger's badge.
 *
 * @summary Select filter editing a string key
 */
export const Select = <Search extends object>({
	name,
	label,
	options,
	emptyOption,
	placeholder,
	isClearable = false
}: FiltersSelectProps<Search>) => {
	const labelId = useId();
	const { values, setValue } = useFiltersContext('Filters.Select');
	const value = values[name];
	const picked = typeof value === 'string' && value !== '' ? value : emptyOption ? emptyValue : '';

	return (
		<Group
			label={label}
			labelId={labelId}
			onClear={isClearable ? () => setValue(name, '') : undefined}>
			<SelectMenu.Root
				value={picked}
				onValueChange={next => setValue(name, next === emptyValue ? '' : next)}>
				<SelectMenu.Trigger
					aria-labelledby={labelId}
					placeholder={placeholder}
					className={styles.select()}
				/>
				<SelectMenu.Content>
					{emptyOption && <SelectMenu.Item value={emptyValue}>{emptyOption}</SelectMenu.Item>}
					{options.map(option => (
						<SelectMenu.Item key={option.value} value={String(option.value)}>
							{option.label}
						</SelectMenu.Item>
					))}
				</SelectMenu.Content>
			</SelectMenu.Root>
		</Group>
	);
};
Select.displayName = 'Filters.Select';
