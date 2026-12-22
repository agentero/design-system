'use client';

import {
	createContext,
	CSSProperties,
	ElementType,
	Fragment,
	HTMLAttributes,
	PropsWithChildren,
	RefObject,
	use,
	useRef
} from 'react';

import {
	flexRender,
	type ReactTable,
	type RowData,
	type TableOptions,
	useTable
} from '@tanstack/react-table';
import { ArrowUpDownIcon, ArrowUpIcon } from 'lucide-react';
import { tv } from 'tailwind-variants';

import { cn } from '../../lib';
import { PendingSearchProvider } from '../input-search/pending-search';
import { Pagination, type PaginationProps } from '../pagination';
import { Table, type TableRootProps } from '../table';
import { dataTableFeatures, type DataTableFeatures } from './features';

/* ------------ Column meta ------------ */

/**
 * Shape a column's `meta` may carry; spread onto the `<th>`/`<td>`.
 * Right alignment of the header content is derived from either `style.textAlign: 'right'`
 * or a `text-right` utility in `className`.
 */
export type DataTableColumnMeta = HTMLAttributes<HTMLTableCellElement> & {
	style?: CSSProperties;
};

/* ------------ DataTable Context ------------ */

type DataTableContextValue<TData extends RowData> = {
	table: ReactTable<DataTableFeatures, TData>;
	isLoading: boolean;
	scrollRef: RefObject<HTMLElement | null>;
	onRowClick?: (row: TData) => void;
	rowHref?: (row: TData) => string;
	linkComponent: ElementType;
};

const DataTableContext = createContext<DataTableContextValue<RowData> | null>(null);

/**
 * Accesses the DataTable context (the TanStack table instance and shared
 * config). Must be called within a `DataTable.Root`.
 *
 * @summary Access the DataTable context and table instance
 */
export const useDataTable = () => {
	const context = use(DataTableContext);
	if (!context) {
		throw new Error('useDataTable must be used within a DataTable.Root');
	}
	return context;
};

/* ------------ DataTable Root ------------ */

type DataTableProps<TData extends RowData> = Omit<
	TableOptions<DataTableFeatures, TData>,
	'features'
>;

export type DataTableRootProps<TData extends RowData> = DataTableProps<TData> & {
	/** Dims the table while data is loading and suppresses the empty state. */
	isLoading?: boolean;
	/** Called with the row's data when a non-interactive part of the row is clicked. */
	onRowClick?: (row: TData) => void;
	/** Returns an href for a row; the row becomes a link (see `linkComponent`). */
	rowHref?: (row: TData) => string;
	/** Renders the per-row link when `rowHref` is set. Defaults to `'a'`; pass a
	 * framework link (e.g. Next.js `Link`) for client-side navigation. */
	linkComponent?: ElementType;
};

/**
 * Root of the DataTable, the data-driven table compound built on TanStack Table
 * and the `Table` primitive. It builds the TanStack table instance from
 * `data`/`columns` (plus any TanStack options) and shares it with the
 * subcomponents. It registers the sorting feature and sorts on the client;
 * pass `manualSorting` when the server already sorted `data`. Build the
 * columns with `createDataTableColumnHelper` so they type-check against it.
 *
 * Compose `Root` with `ToolBar`, `Table` (headers/rows, sorting, navigation,
 * empty state), and `Footer` + `Pagination`. For hand-rendered rows without
 * TanStack, drop to the `Table` primitive.
 *
 * @summary DataTable root that builds the table instance and shares context
 * @see {@link https://tanstack.com/table/latest|TanStack Table}
 *
 * @example
 * ```tsx
 * import { createDataTableColumnHelper, DataTable } from '@agentero/design-system/data-table';
 *
 * const columnHelper = createDataTableColumnHelper<User>();
 * const columns = columnHelper.columns([
 *   columnHelper.accessor('name', { header: 'Name', enableSorting: true }),
 *   columnHelper.accessor('email', { header: 'Email' })
 * ]);
 *
 * <DataTable.Root data={users} columns={columns}>
 *   <DataTable.ToolBar>
 *     <SearchInput />
 *   </DataTable.ToolBar>
 *   <DataTable.Table />
 *   <DataTable.Footer>
 *     <DataTable.Pagination
 *       currentPage={page}
 *       pageSize={10}
 *       totalCount={total}
 *       onPageChange={setPage}
 *     />
 *   </DataTable.Footer>
 * </DataTable.Root>
 * ```
 */
export const Root = <TData extends RowData>({
	children,
	isLoading = false,
	onRowClick,
	rowHref,
	linkComponent = 'a',
	...tableOptions
}: PropsWithChildren<DataTableRootProps<TData>>) => {
	const table = useTable<DataTableFeatures, TData>({
		...tableOptions,
		features: dataTableFeatures
	});
	const scrollRef = useRef<HTMLElement>(null);

	return (
		<DataTableContext
			value={{
				table: table as ReactTable<DataTableFeatures, RowData>,
				isLoading,
				scrollRef,
				onRowClick: onRowClick as ((row: RowData) => void) | undefined,
				rowHref: rowHref as ((row: RowData) => string) | undefined,
				linkComponent
			}}>
			<div data-slot="data-table-root" className="flex min-h-0 flex-1 flex-col">
				{children}
			</div>
		</DataTableContext>
	);
};
Root.displayName = 'DataTable.Root';

/* ------------ DataTable Toolbar ------------ */

/**
 * Toolbar strip above the table for search, filters, and actions. Its `px-4`
 * matches the table's edge cells so toolbar and column content align.
 *
 * It is also a `PendingSearchProvider`: a control inside it that replaces the
 * filters, such as a saved views menu, drops what the user was still typing in
 * a `DebouncedInputSearch` of the same toolbar with `useDiscardPendingSearch`,
 * both from `@agentero/design-system/input-search`.
 *
 * @summary Toolbar row above the table for filters and actions
 */
export const ToolBar = ({ children }: PropsWithChildren) => (
	<PendingSearchProvider>
		<div
			data-slot="data-table-toolbar"
			role="toolbar"
			className="flex gap-2 border-b border-border-default-base-primary px-4 py-3">
			{children}
		</div>
	</PendingSearchProvider>
);
ToolBar.displayName = 'DataTable.ToolBar';

/* ------------ DataTable Table ------------ */

const orderIconStyles = tv({
	base: 'size-3.5 transition-transform duration-200 ease-out-quint motion-reduce:transition-none',
	variants: {
		direction: {
			asc: '',
			desc: 'rotate-180',
			false: ''
		}
	}
});

// Shared by the sortable <button> and static <div>: resets so a <button>
// inherits the header font and fills the cell, letting `align` work.
const headerCell = tv({
	base: 'flex w-full appearance-none items-center bg-transparent p-0 text-left [font:inherit]',
	variants: {
		canSort: {
			true: 'cursor-pointer',
			false: 'cursor-default'
		},
		align: {
			right: 'justify-end',
			left: 'justify-start'
		}
	}
});

const isInteractiveElement = (target: HTMLElement) => !!target.closest('a, button, [role="menu"]');

type DataTableTableProps = PropsWithChildren<{
	/** Row density: `sm` (48px), `md` (64px), `lg` (88px). Defaults to `'md'`. */
	size?: TableRootProps['size'];
	/** Which edges stay sticky on scroll. Defaults to `'header'`. */
	sticky?: TableRootProps['sticky'];
	/** Embedded-in-page style: drops the row dividers and tightens the edge gutter to 1rem. Defaults to `true`. */
	embed?: TableRootProps['embed'];
	/** Wrap the table in a bordered, rounded container (standalone "card" look). Defaults to `false`. */
	enclosed?: TableRootProps['enclosed'];
	/** Names the table's scroll region. Forwards to `Table.Root`. */
	'aria-label'?: TableRootProps['aria-label'];
	/** Id of a visible heading that names the table's scroll region. Forwards to `Table.Root`. */
	'aria-labelledby'?: TableRootProps['aria-labelledby'];
}>;

/**
 * Renders the headers and rows from the table instance. Sortable columns toggle
 * sorting on click; rows become clickable when `onRowClick` or `rowHref` is set.
 * Pass a custom empty state as children. `size`/`sticky`/`embed` and the
 * scroll region's `aria-label`/`aria-labelledby` forward to `Table.Root`.
 *
 * @summary Renders headers and rows, with sorting and row navigation
 *
 * @example
 * ```tsx
 * <DataTable.Table>
 *   <CustomEmptyState />
 * </DataTable.Table>
 * ```
 */
export const DataTableTable = ({
	children = <DataTableEmptyState />,
	size = 'md',
	sticky = 'header',
	embed = true,
	enclosed = false,
	'aria-label': ariaLabel,
	'aria-labelledby': ariaLabelledby
}: DataTableTableProps) => {
	const {
		table,
		isLoading,
		scrollRef,
		onRowClick,
		rowHref,
		linkComponent: LinkComponent
	} = useDataTable();
	const colSpan = table.getAllColumns().length;

	return (
		<div
			data-slot="data-table-loading-overlay"
			className={cn(
				'flex min-h-0 flex-1 flex-col transition-opacity duration-150',
				isLoading && 'opacity-50'
			)}>
			<Table.Root
				size={size}
				sticky={sticky}
				embed={embed}
				enclosed={enclosed}
				aria-label={ariaLabel}
				aria-labelledby={ariaLabelledby}
				ref={scrollRef}>
				<Table.Head>
					{table.getHeaderGroups().map(headerGroup => (
						<Table.Row key={headerGroup.id}>
							{headerGroup.headers.map(header => {
								const meta = header.column.columnDef.meta;
								const canSort = header.column.getCanSort();
								const sorted = header.column.getIsSorted();
								const align =
									meta?.style?.textAlign === 'right' || meta?.className?.includes('text-right')
										? 'right'
										: 'left';
								const content = header.isPlaceholder ? null : (
									<>
										{flexRender(header.column.columnDef.header, header.getContext())}
										{canSort && (
											<span className="size-3.5">
												{sorted ? (
													<ArrowUpIcon className={orderIconStyles({ direction: sorted })} />
												) : (
													<ArrowUpDownIcon className="size-3.5" />
												)}
											</span>
										)}
									</>
								);
								return (
									<Table.Header
										key={header.id}
										{...meta}
										aria-sort={
											canSort
												? sorted === 'asc'
													? 'ascending'
													: sorted === 'desc'
														? 'descending'
														: 'none'
												: undefined
										}>
										{canSort ? (
											<button
												type="button"
												className={headerCell({ canSort: true, align })}
												onClick={header.column.getToggleSortingHandler()}
												title={
													header.column.getNextSortingOrder() === 'asc'
														? 'Sort ascending'
														: header.column.getNextSortingOrder() === 'desc'
															? 'Sort descending'
															: 'Clear sort'
												}>
												{content}
											</button>
										) : (
											<div className={headerCell({ canSort: false, align })}>{content}</div>
										)}
									</Table.Header>
								);
							})}
						</Table.Row>
					))}
				</Table.Head>

				<Table.Body>
					{table.getRowModel().rows.length ? (
						table.getRowModel().rows.map(row => {
							const href = rowHref?.(row.original);
							const isClickable = !!onRowClick || !!href;
							return (
								<Fragment key={row.id}>
									<Table.Row
										className={cn(isClickable && 'cursor-pointer')}
										onClick={
											isClickable
												? e => {
														if (
															isInteractiveElement(e.target as HTMLElement) ||
															!(e.currentTarget as HTMLElement).contains(e.target as HTMLElement)
														)
															return;
														if (onRowClick) {
															onRowClick(row.original);
														} else if (href) {
															const link = (e.currentTarget as HTMLElement).querySelector(
																'[data-row-link]'
															) as HTMLAnchorElement | null;
															link?.click();
														}
													}
												: undefined
										}>
										{row.getAllCells().map((cell, cellIndex) => {
											const meta = cell.column.columnDef.meta;
											return (
												<Table.Cell key={cell.id} {...meta}>
													{cellIndex === 0 && href && (
														<LinkComponent
															href={href}
															data-row-link
															className="hidden"
															tabIndex={-1}
															aria-hidden="true"
														/>
													)}
													{flexRender(cell.column.columnDef.cell, cell.getContext())}
												</Table.Cell>
											);
										})}
									</Table.Row>
								</Fragment>
							);
						})
					) : isLoading ? null : (
						<Table.Row>
							<Table.Cell colSpan={colSpan}>
								<div data-slot="table-empty-state" className="whitespace-normal">
									{children}
								</div>
							</Table.Cell>
						</Table.Row>
					)}
				</Table.Body>
			</Table.Root>
		</div>
	);
};
DataTableTable.displayName = 'DataTable.Table';

/* ------------ DataTable Empty State ------------ */

const DataTableEmptyState = () => (
	<div className="mb-6 flex flex-col items-center gap-4">
		<div className="text-lg">
			<b>No results.</b>
		</div>
	</div>
);

/* ------------ DataTable Footer & Pagination ------------ */

/**
 * Offset/limit pagination state shape, for callers driving server-side paging.
 *
 * @property {number} offset - Zero-based index of the first item on the page.
 * @property {number} limit - Number of items per page.
 */
export type PaginationState = {
	offset: number;
	limit: number;
};

/**
 * Footer strip below the table, typically holding pagination. Separated from
 * the table body by a top border and right-aligns its content.
 *
 * @summary Footer row below the table for pagination
 */
export const Footer = ({ children }: PropsWithChildren) => (
	<div
		data-slot="data-table-pagination"
		className="flex justify-end border-t border-border-default-base-primary px-6 py-3">
		{children}
	</div>
);
Footer.displayName = 'DataTable.Footer';

/**
 * Pagination control wired to the table: scrolls the table viewport back to the
 * top whenever the page changes, then forwards to the caller's `onPageChange`.
 * Place it inside `DataTable.Footer`.
 *
 * @summary Table-aware pagination that scrolls to top on page change
 */
export const DataTablePagination = (props: PaginationProps) => {
	const { scrollRef } = useDataTable();
	return (
		<Pagination
			{...props}
			onPageChange={page => {
				scrollRef.current?.scrollTo({ top: 0 });
				props.onPageChange(page);
			}}
		/>
	);
};
DataTablePagination.displayName = 'DataTable.Pagination';
