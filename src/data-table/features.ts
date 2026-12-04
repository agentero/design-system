import {
	createColumnHelper,
	createSortedRowModel,
	type RowData,
	rowSortingFeature,
	sortFn_alphanumeric,
	sortFn_basic,
	sortFn_datetime,
	sortFn_text,
	tableFeatures
} from '@tanstack/react-table';

import type { DataTableColumnMeta } from './data-table';

/**
 * The TanStack Table features every DataTable registers. Sorting is the only one the
 * DataTable renders, so it is the only one registered; a column option or table method
 * of any other feature does not type-check. The sorted row model sorts on the client,
 * and `manualSorting` turns it off for data the server already sorted. The four sort
 * functions are the ones `sortFn: 'auto'` (the default) picks between, so sorting keeps
 * the TanStack Table 8 behavior.
 */
export const dataTableFeatures = tableFeatures({
	rowSortingFeature,
	sortedRowModel: createSortedRowModel(),
	sortFns: {
		alphanumeric: sortFn_alphanumeric,
		text: sortFn_text,
		datetime: sortFn_datetime,
		basic: sortFn_basic
	},
	columnMeta: {} as DataTableColumnMeta
});

export type DataTableFeatures = typeof dataTableFeatures;

/**
 * TanStack's `createColumnHelper`, bound to the DataTable features, so column
 * definitions type-check against what `DataTable.Root` registers.
 *
 * @summary Column helper typed for the DataTable features
 *
 * @example
 * ```tsx
 * import { createDataTableColumnHelper } from '@agentero/design-system/data-table';
 *
 * const columnHelper = createDataTableColumnHelper<User>();
 * const columns = columnHelper.columns([
 *   columnHelper.accessor('name', { header: 'Name', enableSorting: true }),
 *   columnHelper.accessor('email', { header: 'Email' })
 * ]);
 * ```
 */
export const createDataTableColumnHelper = <TData extends RowData>() =>
	createColumnHelper<DataTableFeatures, TData>();
