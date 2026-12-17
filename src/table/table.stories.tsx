import { Fragment, useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { PencilIcon, Trash2Icon } from 'lucide-react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Table, type TableRootProps } from '.';
import { Button } from '../button';
import { DropdownMenu } from '../dropdown-menu';
import { Switch } from '../switch';

const runningTransitions = (element: Element) =>
	element.getAnimations({ subtree: true }).filter(animation => animation instanceof CSSTransition);

type Row = { id: string; name: string; email: string; role: string; amount: string };

const ROWS: Row[] = [
	{ id: '1', name: 'Alice Williams', email: 'alice@example.com', role: 'Admin', amount: '$1,200' },
	{ id: '2', name: 'Bob Johnson', email: 'bob@example.com', role: 'User', amount: '$340' },
	{ id: '3', name: 'Charlie Brown', email: 'charlie@example.com', role: 'User', amount: '$980' },
	{ id: '4', name: 'Diana Prince', email: 'diana@example.com', role: 'Editor', amount: '$2,450' },
	{ id: '5', name: 'Evan Davis', email: 'evan@example.com', role: 'User', amount: '$75' },
	{ id: '6', name: 'Fiona Clark', email: 'fiona@example.com', role: 'Admin', amount: '$610' },
	{ id: '7', name: 'George Hill', email: 'george@example.com', role: 'User', amount: '$1,890' },
	{ id: '8', name: 'Hannah Scott', email: 'hannah@example.com', role: 'Editor', amount: '$430' }
];

/** Builds a standard table from the Root args; `extras` toggles optional columns. */
const renderTable = (
	args: Partial<TableRootProps>,
	extras: { checkbox?: boolean; actions?: boolean; totals?: boolean } = {}
) => {
	return (
		<Table.Root {...args}>
			<Table.Head>
				<Table.Row>
					{extras.checkbox && (
						<Table.Header>
							<input type="checkbox" aria-label="Select all rows" />
						</Table.Header>
					)}
					<Table.Header>Name</Table.Header>
					<Table.Header>Email</Table.Header>
					<Table.Header>Role</Table.Header>
					<Table.Header style={{ textAlign: 'right' }}>Amount</Table.Header>
					{extras.actions && (
						<Table.Header>
							<span className="sr-only">Actions</span>
						</Table.Header>
					)}
				</Table.Row>
			</Table.Head>
			<Table.Body>
				{ROWS.map(row => (
					<Table.Row key={row.id}>
						{extras.checkbox && (
							<Table.Cell>
								<input type="checkbox" aria-label={`Select ${row.name}`} />
							</Table.Cell>
						)}
						<Table.Cell className="font-bold">{row.name}</Table.Cell>
						<Table.Cell className="text-text-default-base-secondary">{row.email}</Table.Cell>
						<Table.Cell>{row.role}</Table.Cell>
						<Table.Cell style={{ textAlign: 'right' }}>{row.amount}</Table.Cell>
						{extras.actions && (
							<Table.Cell style={{ width: '0.0625rem', position: 'sticky', right: 0 }}>
								<Table.RowActions>
									<Button variant="ghost" size="sm" iconOnly aria-label={`Edit ${row.name}`}>
										<PencilIcon />
									</Button>
									<Button variant="ghost" size="sm" iconOnly aria-label={`Delete ${row.name}`}>
										<Trash2Icon />
									</Button>
								</Table.RowActions>
							</Table.Cell>
						)}
					</Table.Row>
				))}
				{extras.totals && (
					<Table.Row>
						<Table.Cell className="font-bold">Total</Table.Cell>
						<Table.Cell />
						<Table.Cell />
						<Table.Cell className="font-bold" style={{ textAlign: 'right' }}>
							$8,375
						</Table.Cell>
					</Table.Row>
				)}
			</Table.Body>
		</Table.Root>
	);
};

/**
 * Low-level presentational table primitive: native `<table>` markup themed for
 * scrolling, sticky rows, cell padding, dividers, hover, and expandable rows.
 * For sorting/toolbar/pagination, prefer `DataTable`.
 */
const meta = {
	title: 'Components/Table',
	component: Table.Root,
	subcomponents: {
		'Table.Head': Table.Head,
		'Table.Body': Table.Body,
		'Table.Row': Table.Row,
		'Table.Header': Table.Header,
		'Table.Cell': Table.Cell,
		'Table.ExpandButton': Table.ExpandButton,
		'Table.ExpandedRow': Table.ExpandedRow,
		'Table.RowActions': Table.RowActions
	},
	tags: ['autodocs'],
	parameters: { layout: 'fullscreen' },
	decorators: [
		Story => (
			<div className="p-4">
				<Story />
			</div>
		)
	],
	argTypes: {
		size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
		embed: { control: 'boolean' },
		enclosed: { control: 'boolean' },
		sticky: {
			control: 'inline-radio',
			options: [undefined, 'header', 'headerAndFooter']
		}
	},
	args: { size: 'md', embed: false, 'aria-label': 'Team members' },
	render: args => renderTable(args)
} satisfies Meta<typeof Table.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default args playground.
 *
 * @summary Default table
 */
export const Default: Story = {
	parameters: { a11y: { test: 'error' } },
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await expect(canvas.getByText('Alice Williams')).toBeInTheDocument();
		await expect(canvas.getByRole('columnheader', { name: 'Name' })).toBeInTheDocument();

		// The scroll viewport takes keyboard focus, so it needs a name and a visible
		// ring, which an overlay on the root draws above the sticky rows.
		const region = canvas.getByRole('region', { name: 'Team members' });
		const ring = () => getComputedStyle(region.parentElement!, '::after');
		await expect(ring().outlineStyle).toBe('none');
		await userEvent.tab();
		await expect(region).toHaveFocus();
		await expect(ring().outlineStyle).toBe('solid');
		await expect(ring().outlineOffset).toBe('-2px');
	}
};

/**
 * The three row densities. `size` sets row min-height: sm 48 / md 64 / lg 88px.
 *
 * @summary size — sm / md / lg
 */
export const Sizes: Story = {
	render: () => (
		<div className="flex flex-col gap-6">
			{(['sm', 'md', 'lg'] as const).map(size => (
				<div key={size} className="flex flex-col gap-1">
					<span className="text-xs text-text-default-base-tertiary">size=&quot;{size}&quot;</span>
					{renderTable({ size })}
				</div>
			))}
		</div>
	)
};

/**
 * `sticky="header"` pins the header while the body scrolls. Needs a bounded-height parent.
 *
 * @summary sticky="header" with a scrolling body
 */
export const StickyHeader: Story = {
	args: { sticky: 'header' },
	decorators: [
		Story => (
			<div className="flex h-55 flex-col">
				<Story />
			</div>
		)
	],
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const header = canvas.getByRole('columnheader', { name: 'Name' });
		const scroll = canvasElement.querySelector('[data-slot=table-scroll]');

		scroll?.scrollTo({ top: 120 });

		// The separator must survive scrolling — a `border-b` would not, since
		// `border-collapse: collapse` leaves it behind when the cell pins.
		await expect(header).toHaveStyle({ borderBottomWidth: '0px' });
		await expect(getComputedStyle(header).boxShadow).not.toBe('none');
	}
};

/**
 * `sticky="headerAndFooter"` pins the header and the last body row (totals here).
 *
 * @summary sticky="headerAndFooter" with a pinned totals row
 */
export const StickyHeaderAndFooter: Story = {
	args: { sticky: 'headerAndFooter' },
	render: args => renderTable(args, { totals: true }),
	decorators: [
		Story => (
			<div className="flex h-55 flex-col">
				<Story />
			</div>
		)
	]
};

/**
 * `embed` drops the per-row dividers and tightens the edge gutter to 1rem.
 *
 * @summary embed — no row dividers, 1rem edge gutter
 */
export const Embed: Story = {
	args: { embed: true }
};

/**
 * `enclosed` wraps the table in a bordered, rounded container — the standalone
 * "card" look, as opposed to a full-bleed page table.
 *
 * @summary enclosed — bordered, rounded card container
 */
export const Enclosed: Story = {
	args: { enclosed: true }
};

/**
 * A leading checkbox column; checkbox cells collapse to zero width.
 *
 * @summary Selectable rows with a collapsing checkbox column
 */
export const WithCheckbox: Story = {
	render: args => renderTable(args, { checkbox: true }),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const cell = canvas.getByLabelText('Select Alice Williams').closest('td')!;

		await expect(getComputedStyle(cell).paddingInlineEnd).toBe('0px');
	}
};

/**
 * A Switch renders a hidden checkbox so a form can read its value without JS.
 * Radix keeps it while the Switch sits in a form, and on the server render
 * before hydration. A cell holding a Switch is not a selection column, so it
 * keeps its padding.
 *
 * @summary A cell holding a Switch keeps its padding
 */
export const WithSwitch: Story = {
	render: args => (
		<form>
			<Table.Root {...args}>
				<Table.Body>
					{ROWS.slice(0, 3).map(row => (
						<Table.Row key={row.id}>
							<Table.Cell>{row.name}</Table.Cell>
							<Table.Cell>
								<Switch size="sm" defaultChecked aria-label={`Notify ${row.name}`} />
							</Table.Cell>
						</Table.Row>
					))}
				</Table.Body>
			</Table.Root>
		</form>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const cell = canvas.getByRole('switch', { name: 'Notify Alice Williams' }).closest('td')!;

		await expect(cell.querySelector('input[type="checkbox"][aria-hidden]')).not.toBeNull();
		await expect(getComputedStyle(cell).paddingInlineEnd).not.toBe('0px');
	}
};

/**
 * Hover-revealed row actions pinned to the trailing edge.
 *
 * @summary Hover-revealed row actions
 */
export const WithRowActions: Story = {
	render: args => renderTable(args, { actions: true }),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		// Controls are present in the DOM (hidden until row hover, a visual-only behavior).
		await expect(canvas.getAllByRole('button', { name: /Edit / })).toHaveLength(ROWS.length);
		await expect(canvas.getAllByRole('button', { name: /Delete / })).toHaveLength(ROWS.length);
	}
};

/**
 * A row keeps its hover look, and its actions stay visible, while a menu
 * opened from one of those actions is open. The pointer leaves the row for the
 * menu, so without it the actions would fade out under the open menu. Escape
 * hands keyboard focus back to the action, so the row keeps that look.
 *
 * @summary Row stays highlighted while its actions menu is open
 */
export const WithRowActionsMenu: Story = {
	render: args => (
		<Table.Root {...args}>
			<Table.Head>
				<Table.Row>
					<Table.Header>Name</Table.Header>
					<Table.Header>Email</Table.Header>
					<Table.Header>
						<span className="sr-only">Actions</span>
					</Table.Header>
				</Table.Row>
			</Table.Head>
			<Table.Body>
				{ROWS.slice(0, 3).map(row => (
					<Table.Row key={row.id}>
						<Table.Cell className="font-bold">{row.name}</Table.Cell>
						<Table.Cell className="text-text-default-base-secondary">{row.email}</Table.Cell>
						<Table.Cell style={{ width: '0.0625rem', position: 'sticky', right: 0 }}>
							<Table.RowActions>
								<DropdownMenu.Root>
									<DropdownMenu.Trigger asChild>
										<Button
											variant="ghost"
											size="sm"
											iconOnly
											aria-label={`Actions for ${row.name}`}>
											<PencilIcon />
										</Button>
									</DropdownMenu.Trigger>
									<DropdownMenu.Portal>
										<DropdownMenu.Content align="end">
											<DropdownMenu.Item>Edit</DropdownMenu.Item>
											<DropdownMenu.Item>Delete</DropdownMenu.Item>
										</DropdownMenu.Content>
									</DropdownMenu.Portal>
								</DropdownMenu.Root>
							</Table.RowActions>
						</Table.Cell>
					</Table.Row>
				))}
			</Table.Body>
		</Table.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const trigger = canvas.getByRole('button', { name: `Actions for ${ROWS[0]!.name}` });
		const actions = trigger.closest<HTMLElement>('[data-slot=table-row-actions]')!;
		const row = trigger.closest('tr')!;
		const idleRow = canvas
			.getByRole('button', { name: `Actions for ${ROWS[1]!.name}` })
			.closest('tr')!;
		await expect(getComputedStyle(actions).opacity).toBe('0');

		await userEvent.click(trigger);
		await within(document.body).findByRole('menu');

		await waitFor(() => expect(runningTransitions(row)).toHaveLength(0));
		await expect(getComputedStyle(actions).opacity).toBe('1');
		const rowOpenBackground = getComputedStyle(row).backgroundColor;
		await expect(rowOpenBackground).not.toBe(getComputedStyle(idleRow).backgroundColor);
		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(within(document.body).queryByRole('menu')).not.toBeInTheDocument());
		await expect(trigger).toHaveFocus();
		await waitFor(() => expect(runningTransitions(row)).toHaveLength(0));
		await expect(getComputedStyle(actions).opacity).toBe('1');
		await expect(getComputedStyle(row).backgroundColor).toBe(rowOpenBackground);
	}
};

const ArchiveRowActions = ({ name }: { name: string }) => {
	const [isArchiving, setIsArchiving] = useState(false);

	return (
		<Table.RowActions>
			<DropdownMenu.Root>
				<DropdownMenu.Trigger asChild>
					<Button
						variant="ghost"
						size="sm"
						iconOnly
						loading={isArchiving}
						aria-label={`Actions for ${name}`}>
						<PencilIcon />
					</Button>
				</DropdownMenu.Trigger>
				<DropdownMenu.Portal>
					<DropdownMenu.Content align="end">
						<DropdownMenu.Item
							onSelect={event => {
								event.preventDefault();
								setIsArchiving(true);
							}}>
							Archive
						</DropdownMenu.Item>
					</DropdownMenu.Content>
				</DropdownMenu.Portal>
			</DropdownMenu.Root>
		</Table.RowActions>
	);
};

/**
 * The row stays highlighted while its menu is open even when the trigger turns
 * `loading`, and with it disabled, because the menu item that started the work
 * keeps the menu open.
 *
 * @summary Row stays highlighted while a loading trigger's menu is open
 */
export const WithLoadingRowActionsMenu: Story = {
	render: args => (
		<Table.Root {...args}>
			<Table.Head>
				<Table.Row>
					<Table.Header>Name</Table.Header>
					<Table.Header>
						<span className="sr-only">Actions</span>
					</Table.Header>
				</Table.Row>
			</Table.Head>
			<Table.Body>
				{ROWS.slice(0, 2).map(row => (
					<Table.Row key={row.id}>
						<Table.Cell className="font-bold">{row.name}</Table.Cell>
						<Table.Cell style={{ width: '0.0625rem', position: 'sticky', right: 0 }}>
							<ArchiveRowActions name={row.name} />
						</Table.Cell>
					</Table.Row>
				))}
			</Table.Body>
		</Table.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const trigger = canvas.getByRole('button', { name: `Actions for ${ROWS[0]!.name}` });
		const actions = trigger.closest<HTMLElement>('[data-slot=table-row-actions]')!;
		const row = trigger.closest('tr')!;
		const idleRow = canvas
			.getByRole('button', { name: `Actions for ${ROWS[1]!.name}` })
			.closest('tr')!;

		await userEvent.click(trigger);
		await userEvent.click(await body.findByRole('menuitem', { name: 'Archive' }));

		await waitFor(() => expect(trigger).toBeDisabled());
		await expect(body.getByRole('menu')).toBeInTheDocument();
		await waitFor(() => expect(runningTransitions(row)).toHaveLength(0));
		await expect(getComputedStyle(actions).opacity).toBe('1');
		await expect(getComputedStyle(row).backgroundColor).not.toBe(
			getComputedStyle(idleRow).backgroundColor
		);

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());
	}
};

/**
 * `Table.ExpandButton` toggles a `Table.ExpandedRow` detail panel under its row.
 *
 * @summary Expandable rows with a detail panel
 */
export const ExpandableRows: Story = {
	render: args => {
		const [openId, setOpenId] = useState<string | null>(ROWS[0]!.id);
		return (
			<Table.Root {...args}>
				<Table.Head>
					<Table.Row>
						<Table.Header>
							<span className="sr-only">Expand</span>
						</Table.Header>
						<Table.Header>Name</Table.Header>
						<Table.Header>Email</Table.Header>
						<Table.Header>Role</Table.Header>
					</Table.Row>
				</Table.Head>
				<Table.Body>
					{ROWS.slice(0, 4).map(row => (
						<Fragment key={row.id}>
							<Table.Row>
								<Table.Cell>
									<Table.ExpandButton
										isExpanded={openId === row.id}
										toggleExpanded={() => setOpenId(openId === row.id ? null : row.id)}
										aria-label={`Toggle ${row.name}`}
									/>
								</Table.Cell>
								<Table.Cell className="font-bold">{row.name}</Table.Cell>
								<Table.Cell className="text-text-default-base-secondary">{row.email}</Table.Cell>
								<Table.Cell>{row.role}</Table.Cell>
							</Table.Row>
							{openId === row.id && (
								<Table.ExpandedRow>
									<Table.Cell colSpan={4}>
										<div className="py-2 text-text-default-base-secondary">
											Extended details for {row.name} — {row.amount} lifetime value.
										</div>
									</Table.Cell>
								</Table.ExpandedRow>
							)}
						</Fragment>
					))}
				</Table.Body>
			</Table.Root>
		);
	}
};
