import { MultipleCheckbox, MultipleCheckboxSyncSearch, Root, Select } from './filters';

export { countFilters, filtersRecipe } from './filters';

export type {
	FiltersArrayKey,
	FiltersMultipleCheckboxProps,
	FiltersMultipleCheckboxSyncSearchProps,
	FiltersOption,
	FiltersRootProps,
	FiltersSelectProps,
	FiltersStringKey,
	FiltersTopSlotApi
} from './filters';

// Assembled here, outside the 'use client' module. See src/tabs/index.ts.
export const Filters = { Root, MultipleCheckbox, MultipleCheckboxSyncSearch, Select };
