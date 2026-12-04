import { DataTablePagination, DataTableTable, Footer, Root, ToolBar } from './data-table';

export { useDataTable } from './data-table';
export type { DataTableColumnMeta, PaginationState } from './data-table';
export { createDataTableColumnHelper, dataTableFeatures } from './features';
export type { DataTableFeatures } from './features';

export const DataTable = {
	Root,
	ToolBar,
	Table: DataTableTable,
	Footer,
	Pagination: DataTablePagination
};
