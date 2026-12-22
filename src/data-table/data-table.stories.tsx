import { ComponentProps, useMemo, useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import type { SortingState } from '@tanstack/react-table';
import { ArrowRightIcon, EllipsisVerticalIcon, HomeIcon } from 'lucide-react';
import { expect, fireEvent, userEvent, within } from 'storybook/test';

import { createDataTableColumnHelper, DataTable } from '.';
import { Button } from '../button';
import { DropdownMenu } from '../dropdown-menu';
import { DEBOUNCE_TIME, DebouncedInputSearch, useDiscardPendingSearch } from '../input-search';
import { Pagination } from '../pagination';
import { Table } from '../table';

/* -------------------------------------------------------------------------- */
/* Inline icons / badges that stand in for application-provided components in   */
/* these stories. The DataTable itself ships none.                             */
/* -------------------------------------------------------------------------- */

type LeadStatus = 'quoted' | 'readyToQuote';

const statusLabel: Record<LeadStatus, string> = {
	quoted: 'Quoted',
	readyToQuote: 'Ready to quote'
};

/* -------------------------------------------------------------------------- */
/* Sample data for a representative leads-management table                      */
/* -------------------------------------------------------------------------- */

type Lead = {
	leadId: string;
	contact: string;
	address: string;
	phoneNumber: string;
	email: string;
	insuranceType: string;
	createdAt: string;
	status: LeadStatus;
};

const LEADS: Lead[] = [
	{
		leadId: '1',
		contact: 'Alice Williams',
		address: 'Austin, TX',
		phoneNumber: '(512) 555-0142',
		email: 'alice@example.com',
		insuranceType: 'Home',
		createdAt: 'Jun 2, 2026',
		status: 'quoted'
	},
	{
		leadId: '2',
		contact: 'Bob Johnson',
		address: 'Denver, CO',
		phoneNumber: '(303) 555-0188',
		email: 'bob@example.com',
		insuranceType: 'Auto',
		createdAt: 'Jun 5, 2026',
		status: 'readyToQuote'
	},
	{
		leadId: '3',
		contact: 'Charlie Brown',
		address: 'Seattle, WA',
		phoneNumber: '(206) 555-0119',
		email: 'charlie@example.com',
		insuranceType: 'Home',
		createdAt: 'Jun 7, 2026',
		status: 'readyToQuote'
	},
	{
		leadId: '4',
		contact: 'Diana Prince',
		address: 'Miami, FL',
		phoneNumber: '(305) 555-0167',
		email: 'diana@example.com',
		insuranceType: 'Renters',
		createdAt: 'Jun 9, 2026',
		status: 'quoted'
	},
	{
		leadId: '5',
		contact: 'Evan Davis',
		address: 'Chicago, IL',
		phoneNumber: '(312) 555-0153',
		email: 'evan@example.com',
		insuranceType: 'Auto',
		createdAt: 'Jun 11, 2026',
		status: 'readyToQuote'
	},
	{
		leadId: '6',
		contact: 'Fiona Clark',
		address: 'Boston, MA',
		phoneNumber: '(617) 555-0124',
		email: 'fiona@example.com',
		insuranceType: 'Home',
		createdAt: 'Jun 13, 2026',
		status: 'quoted'
	}
];

const columnHelper = createDataTableColumnHelper<Lead>();

const columns = columnHelper.columns([
	columnHelper.accessor('contact', {
		header: 'Applicant',
		enableSorting: false,
		meta: { style: { width: 'auto' } },
		cell: ({ row }) => (
			<div className="flex flex-col">
				<span className="truncate font-bold">{row.original.contact}</span>
				<span className="text-sm text-text-default-base-secondary">{row.original.address}</span>
			</div>
		)
	}),
	columnHelper.accessor('phoneNumber', {
		header: 'Contact info',
		enableSorting: false,
		meta: { style: { width: '15rem' } },
		cell: ({ row }) => (
			<div className="flex flex-col">
				<span className="text-sm text-text-default-base-secondary">{row.original.phoneNumber}</span>
				<a
					href={`mailto:${row.original.email}`}
					className="text-sm text-text-default-base-secondary underline hover:no-underline">
					{row.original.email}
				</a>
			</div>
		)
	}),
	columnHelper.accessor('insuranceType', {
		header: 'Insurance type',
		enableSorting: false,
		meta: { style: { width: '10rem' } },
		cell: ({ row }) => (
			<div className="flex items-center gap-1">
				<HomeIcon className="size-5 shrink-0 text-icon-default-base-secondary" />
				<span className="truncate text-sm font-bold">{row.original.insuranceType}</span>
			</div>
		)
	}),
	columnHelper.accessor('createdAt', {
		header: 'Created',
		enableSorting: true,
		sortDescFirst: true,
		meta: { style: { width: '8rem' } }
	}),
	columnHelper.accessor('status', {
		header: 'Status',
		enableSorting: false,
		meta: { style: { width: '8.75rem' } },
		// NOTE: a status badge would normally render here, but the DS has no Tag
		// component yet, so we show plain text rather than faking one.
		cell: ({ row }) => statusLabel[row.original.status]
	}),
	columnHelper.display({
		id: 'actions',
		header: () => <span className="sr-only">Actions</span>,
		meta: { style: { width: '0.0625rem', position: 'sticky', right: 0, textAlign: 'right' } },
		cell: ({ row }) => (
			<Table.RowActions>
				<Button asChild variant="ghost" size="sm" iconOnly aria-label="View lead details">
					<a href={`/leads/${row.original.leadId}`}>
						<ArrowRightIcon />
					</a>
				</Button>
				<DropdownMenu.Root>
					<DropdownMenu.Trigger asChild>
						<Button
							variant="ghost"
							size="sm"
							data-slot="button"
							aria-label="Lead actions"
							className="data-[state=open]:opacity-100">
							<EllipsisVerticalIcon />
						</Button>
					</DropdownMenu.Trigger>
					<DropdownMenu.Portal>
						<DropdownMenu.Content align="end">
							<DropdownMenu.Item>View lead details</DropdownMenu.Item>
							<DropdownMenu.Item>Get quotes</DropdownMenu.Item>
						</DropdownMenu.Content>
					</DropdownMenu.Portal>
				</DropdownMenu.Root>
			</Table.RowActions>
		)
	})
]);

/**
 * DataTable is the data-driven table compound built on TanStack Table. This
 * story shows a representative leads table: an `Applicant` column with a name +
 * address, contact info, insurance type with an icon, a sortable `Created`
 * column, a status badge, and hover-revealed row actions (open + a kebab menu).
 * The toolbar (search + filters) and the footer pagination are **separate
 * components** composed inside `ToolBar` / `Footer`.
 */
const meta = {
	title: 'Components/DataTable',
	component: DataTable.Root,
	subcomponents: {
		'DataTable.ToolBar': DataTable.ToolBar,
		'DataTable.Table': DataTable.Table,
		'DataTable.Footer': DataTable.Footer,
		'DataTable.Pagination': DataTable.Pagination
	},
	tags: ['autodocs'],
	parameters: { layout: 'fullscreen' },
	decorators: [
		Story => (
			<div className="flex h-112 flex-col">
				<Story />
			</div>
		)
	]
} satisfies Meta;

export default meta;
type Story = StoryObj;

/**
 * Playground for `DataTable.Table` display props — toggle `size`, `embed`,
 * `enclosed`, and `sticky` from the controls panel.
 *
 * @summary Display props playground (size / embed / enclosed / sticky)
 */
export const Playground: Story = {
	argTypes: {
		size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
		embed: { control: 'boolean' },
		enclosed: { control: 'boolean' },
		sticky: { control: 'inline-radio', options: [undefined, 'header', 'headerAndFooter'] }
	},
	args: { size: 'md', embed: true, enclosed: false, sticky: 'header' },
	render: (args: ComponentProps<typeof DataTable.Table>) => (
		// `enclosed` is a bordered card, so give it breathing room from the canvas
		// edges; `contents` keeps the layout untouched when it's off.
		<div className={args.enclosed ? 'flex min-h-0 flex-1 flex-col p-4' : 'contents'}>
			<DataTable.Root data={LEADS} columns={columns}>
				<DataTable.Table
					aria-label="Leads"
					size={args.size}
					embed={args.embed}
					enclosed={args.enclosed}
					sticky={args.sticky}
				/>
			</DataTable.Root>
		</div>
	)
};

/**
 * A leads-table composition: sortable `Created` column, a status badge, row
 * navigation via `rowHref`, hover-revealed actions, a search input + filters in
 * the toolbar, and pagination in the footer.
 *
 * @summary Representative leads table composition
 */
export const Leads: Story = {
	render: () => {
		const [sorting, setSorting] = useState<SortingState>([]);
		const [page, setPage] = useState(1);
		const [search, setSearch] = useState('');

		const data = useMemo(
			() => LEADS.filter(l => l.contact.toLowerCase().includes(search.toLowerCase())),
			[search]
		);

		return (
			<DataTable.Root
				data={data}
				columns={columns}
				state={{ sorting }}
				onSortingChange={setSorting}
				enableSortingRemoval={false}
				rowHref={lead => `/leads/${lead.leadId}`}>
				<DataTable.ToolBar>
					<input
						value={search}
						onChange={e => setSearch(e.target.value)}
						placeholder="Search..."
						aria-label="Search leads"
						className="h-8 w-60 rounded-md border border-border-default-base-primary px-3 text-sm outline-none"
					/>
					<Button variant="secondary" size="sm">
						Filters
					</Button>
				</DataTable.ToolBar>

				<DataTable.Table aria-label="Leads" />

				<DataTable.Footer>
					<Pagination
						totalCount={LEADS.length}
						currentPage={page}
						pageSize={10}
						onPageChange={setPage}
					/>
				</DataTable.Footer>
			</DataTable.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('toolbar')).toBeInTheDocument();
		await expect(canvas.getByText('Alice Williams')).toBeInTheDocument();
		await expect(canvas.getByText(/1 - 6 of 6/)).toBeInTheDocument();

		const created = canvas.getByRole('columnheader', { name: /Created/ });
		const firstRow = () => canvas.getAllByRole('row')[1]?.textContent;

		await userEvent.click(canvas.getByText('Created'));
		await expect(created).toHaveAttribute('aria-sort', 'descending');
		await expect(firstRow()).toContain('Jun 13, 2026');

		await userEvent.click(canvas.getByText('Created'));
		await expect(created).toHaveAttribute('aria-sort', 'ascending');
		await expect(firstRow()).toContain('Jun 2, 2026');
	}
};

const SavedViewButton = ({ onApply }: { onApply: () => void }) => {
	const discardPendingSearch = useDiscardPendingSearch();

	return (
		<Button
			variant="secondary"
			size="sm"
			onClick={() => {
				discardPendingSearch();
				onApply();
			}}>
			Alice's leads
		</Button>
	);
};

/**
 * A saved view and a debounced search in the same toolbar. The view discards
 * what the user was still typing, so it never overwrites the view's search.
 *
 * @summary Saved view that discards the search still being typed
 */
export const SavedViewOverPendingSearch: Story = {
	tags: ['!dev', '!autodocs', '!manifest'],
	render: function Render() {
		const [search, setSearch] = useState('');
		const data = useMemo(
			() => LEADS.filter(l => l.contact.toLowerCase().includes(search.toLowerCase())),
			[search]
		);

		return (
			<DataTable.Root data={data} columns={columns}>
				<DataTable.ToolBar>
					<DebouncedInputSearch
						aria-label="Search leads"
						value={search}
						onChange={event => setSearch(event.target.value)}
					/>
					<SavedViewButton onApply={() => setSearch('Alice')} />
				</DataTable.ToolBar>
				<DataTable.Table aria-label="Leads" />
			</DataTable.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('searchbox', { name: 'Search leads' });

		// Typing and the click run in the same task, so the delay cannot run out between them.
		fireEvent.change(input, { target: { value: 'Nobody' } });
		canvas.getByRole('button', { name: "Alice's leads" }).click();

		await new Promise(resolve => setTimeout(resolve, DEBOUNCE_TIME * 2));
		await expect(input).toHaveValue('Alice');
		await expect(canvas.getByText('Alice Williams')).toBeInTheDocument();
	}
};

/**
 * No rows: the table renders its default empty state instead of body rows.
 *
 * @summary Empty state when there are no rows
 */
export const Empty: Story = {
	render: () => (
		<DataTable.Root data={[] as Lead[]} columns={columns}>
			<DataTable.Table aria-label="Leads" />
		</DataTable.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await expect(canvas.getByText('No results.')).toBeInTheDocument();
	}
};

/**
 * Loading: the body is dimmed and the empty state is suppressed while data is
 * in flight.
 *
 * @summary Loading state dims the table and hides the empty state
 */
export const Loading: Story = {
	render: () => (
		<DataTable.Root data={[] as Lead[]} columns={columns} isLoading>
			<DataTable.Table aria-label="Leads" />
		</DataTable.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await expect(canvas.queryByText('No results.')).not.toBeInTheDocument();
	}
};
