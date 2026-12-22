'use client';

import { createContext, PropsWithChildren, use, useState } from 'react';

type DiscardPendingSearch = () => void;

type PendingSearchRegistry = {
	/** Adds a field's discard and returns the function that removes it. */
	register: (discard: DiscardPendingSearch) => () => void;
	discardAll: DiscardPendingSearch;
};

export const PendingSearchContext = createContext<PendingSearchRegistry | null>(null);

export type PendingSearchProviderProps = PropsWithChildren;

/**
 * PendingSearchProvider connects the
 * [DebouncedInputSearch](?path=/docs/components-debouncedinputsearch--docs)
 * fields inside it with the controls that replace the whole filter, such as a
 * saved views menu, which discard what the user was still typing with
 * `useDiscardPendingSearch`. It renders no element of its own.
 *
 * Do not add one inside a `DataTable.ToolBar`: the toolbar already provides it.
 * A field answers only to its closest provider, so the control and the field
 * have to share it.
 *
 * @summary Lets the controls around a search field discard its pending query
 *
 * @example
 * <PendingSearchProvider>
 *   <DebouncedInputSearch aria-label="Search agencies" value={query} onChange={handleSearch} />
 *   <SavedViewsMenu onApply={applyView} />
 * </PendingSearchProvider>
 */
export const PendingSearchProvider = ({ children }: PendingSearchProviderProps) => {
	const [registry] = useState<PendingSearchRegistry>(() => {
		const discards = new Set<DiscardPendingSearch>();

		return {
			register: discard => {
				discards.add(discard);
				return () => {
					discards.delete(discard);
				};
			},
			discardAll: () => discards.forEach(discard => discard())
		};
	});

	return <PendingSearchContext value={registry}>{children}</PendingSearchContext>;
};

PendingSearchProvider.displayName = 'PendingSearchProvider';

/**
 * Returns a function that discards the query pending in every
 * `DebouncedInputSearch` of the closest `PendingSearchProvider` or
 * `DataTable.ToolBar`: its `onChange` never fires and the field goes back to
 * its `value`. A field with nothing pending is left alone. Call it right before
 * applying filters that replace the search, so a query typed a moment earlier
 * does not overwrite them. Throws outside a provider.
 *
 * @summary Discard the queries still pending in the search fields around
 *
 * @example
 * const discardPendingSearch = useDiscardPendingSearch();
 *
 * const applyView = (view: SavedView) => {
 *   discardPendingSearch();
 *   onApply(view.filters);
 * };
 */
export const useDiscardPendingSearch = () => {
	const registry = use(PendingSearchContext);
	if (!registry) {
		throw new Error(
			'useDiscardPendingSearch must be used within a PendingSearchProvider or a DataTable.ToolBar'
		);
	}
	return registry.discardAll;
};
