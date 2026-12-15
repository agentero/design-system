import { type FocusEvent as ReactFocusEvent, type KeyboardEvent, useRef, useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import {
	ChevronDownIcon,
	CopyIcon,
	FolderInputIcon,
	ShareIcon,
	Trash2Icon,
	UsersIcon
} from 'lucide-react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { DropdownMenu } from '.';
import { Button } from '../button';
import { Command } from '../command';

/**
 * DropdownMenu is a compound overlay for secondary actions, bulk operations,
 * or navigation shortcuts triggered off a button or icon. Compose it from
 * `Root` / `Trigger` / `Portal` / `Content` and fill the menu with `Item`,
 * `Separator`, `Label`, and — for nested flows — `Sub` / `SubTrigger` /
 * `SubContent`. Built on Radix UI's DropdownMenu primitive, so keyboard
 * navigation, focus trapping, typeahead, and collision detection come for
 * free.
 */
const meta = {
	title: 'Components/DropdownMenu',
	component: DropdownMenu.Root,
	subcomponents: {
		'DropdownMenu.Trigger': DropdownMenu.Trigger,
		'DropdownMenu.Portal': DropdownMenu.Portal,
		'DropdownMenu.Content': DropdownMenu.Content,
		'DropdownMenu.Item': DropdownMenu.Item,
		'DropdownMenu.Separator': DropdownMenu.Separator,
		'DropdownMenu.Label': DropdownMenu.Label,
		'DropdownMenu.Sub': DropdownMenu.Sub,
		'DropdownMenu.SubTrigger': DropdownMenu.SubTrigger,
		'DropdownMenu.SubContent': DropdownMenu.SubContent
	},
	tags: ['autodocs']
} satisfies Meta<typeof DropdownMenu.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * A minimal DropdownMenu with four `Item`s — edit/duplicate/archive plus a
 * separator before a destructive delete. Use this as the starting point for
 * most overflow menus.
 *
 * @summary Basic menu with item rows and a separated destructive action
 */
export const Default: Story = {
	render: () => (
		<DropdownMenu.Root>
			<DropdownMenu.Trigger asChild>
				<Button size="md" variant="secondary">
					Click me
					<ChevronDownIcon />
				</Button>
			</DropdownMenu.Trigger>
			<DropdownMenu.Portal>
				<DropdownMenu.Content>
					<DropdownMenu.Item onSelect={() => console.log('Edit clicked')}>Edit</DropdownMenu.Item>
					<DropdownMenu.Item onSelect={() => console.log('Duplicate clicked')}>
						Duplicate
					</DropdownMenu.Item>
					<DropdownMenu.Item onSelect={() => console.log('Archive clicked')}>
						Archive
					</DropdownMenu.Item>
					<DropdownMenu.Separator />
					<DropdownMenu.Item onSelect={() => console.log('Delete clicked')}>
						<span className="text-red-500">Delete</span>
					</DropdownMenu.Item>
				</DropdownMenu.Content>
			</DropdownMenu.Portal>
		</DropdownMenu.Root>
	)
};

/**
 * Multiple clusters of `Item`s split by `Separator` rules — mirrors an
 * "edit history / clipboard / export" overflow menu. Demonstrates the
 * `disabled` state on a menu row.
 *
 * @summary Menu with multiple `Separator`-split groups and a disabled item
 */
export const WithGroupsAndDividers: Story = {
	render: () => (
		<DropdownMenu.Root>
			<DropdownMenu.Trigger asChild>
				<Button size="md" variant="secondary">
					More Options
					<ChevronDownIcon />
				</Button>
			</DropdownMenu.Trigger>
			<DropdownMenu.Portal>
				<DropdownMenu.Content>
					<DropdownMenu.Item onSelect={() => console.log('Undo')}>Undo</DropdownMenu.Item>
					<DropdownMenu.Item onSelect={() => console.log('Redo')}>Redo</DropdownMenu.Item>
					<DropdownMenu.Separator />
					<DropdownMenu.Item onSelect={() => console.log('Copy')}>Copy</DropdownMenu.Item>
					<DropdownMenu.Item onSelect={() => console.log('Cut')}>Cut</DropdownMenu.Item>
					<DropdownMenu.Item onSelect={() => console.log('Paste')}>Paste</DropdownMenu.Item>
					<DropdownMenu.Separator />
					<DropdownMenu.Item disabled>Print (disabled)</DropdownMenu.Item>
					<DropdownMenu.Item onSelect={() => console.log('Export')}>Export</DropdownMenu.Item>
				</DropdownMenu.Content>
			</DropdownMenu.Portal>
		</DropdownMenu.Root>
	)
};

/**
 * Menu items with leading icons and a destructive row using the
 * `data-[highlighted]:bg-red-100` + `text-red-500` escape hatch. Use this
 * pattern when a row should read as destructive.
 *
 * @summary Icon-leading items with a destructive delete row
 */
export const WithIcons: Story = {
	render: () => (
		<DropdownMenu.Root>
			<DropdownMenu.Trigger asChild>
				<Button size="md" variant="secondary">
					Actions
					<ChevronDownIcon />
				</Button>
			</DropdownMenu.Trigger>
			<DropdownMenu.Portal>
				<DropdownMenu.Content>
					<DropdownMenu.Item onSelect={() => console.log('Copy')}>
						<CopyIcon />
						Copy
					</DropdownMenu.Item>
					<DropdownMenu.Separator />
					<DropdownMenu.Item
						onSelect={() => console.log('Delete')}
						className="data-[highlighted]:bg-red-100 [&_svg]:text-icon-default-danger-primary">
						<Trash2Icon />
						<span className="text-red-500">Delete</span>
					</DropdownMenu.Item>
				</DropdownMenu.Content>
			</DropdownMenu.Portal>
		</DropdownMenu.Root>
	)
};

/**
 * `Label`-segmented Profile / Settings / Account sections with a
 * destructive Logout row. Use `Label` to name groups that would otherwise
 * be ambiguous from the item text alone.
 *
 * @summary Menu with `Label`-titled sections and a destructive logout row
 */
export const WithGroupTitles: Story = {
	render: () => (
		<DropdownMenu.Root>
			<DropdownMenu.Trigger asChild>
				<Button size="md" variant="secondary">
					Account Menu
					<ChevronDownIcon />
				</Button>
			</DropdownMenu.Trigger>
			<DropdownMenu.Portal>
				<DropdownMenu.Content>
					<DropdownMenu.Label>Profile</DropdownMenu.Label>
					<DropdownMenu.Item onSelect={() => console.log('View Profile')}>
						View Profile
					</DropdownMenu.Item>
					<DropdownMenu.Item onSelect={() => console.log('Edit Profile')}>
						Edit Profile
					</DropdownMenu.Item>
					<DropdownMenu.Separator />
					<DropdownMenu.Label>Settings</DropdownMenu.Label>
					<DropdownMenu.Item onSelect={() => console.log('Preferences')}>
						Preferences
					</DropdownMenu.Item>
					<DropdownMenu.Item onSelect={() => console.log('Privacy')}>Privacy</DropdownMenu.Item>
					<DropdownMenu.Item onSelect={() => console.log('Notifications')}>
						Notifications
					</DropdownMenu.Item>
					<DropdownMenu.Separator />
					<DropdownMenu.Label>Account</DropdownMenu.Label>
					<DropdownMenu.Item onSelect={() => console.log('Billing')}>Billing</DropdownMenu.Item>
					<DropdownMenu.Item
						onSelect={() => console.log('Logout')}
						className="data-[highlighted]:bg-red-100">
						<span className="text-red-500">Logout</span>
					</DropdownMenu.Item>
				</DropdownMenu.Content>
			</DropdownMenu.Portal>
		</DropdownMenu.Root>
	)
};

/**
 * One level of nesting: Share and Move-to submenus wired via `Sub` /
 * `SubTrigger` / `SubContent`. Each submenu is portaled independently so
 * it escapes the parent's stacking context.
 *
 * @summary Single-level submenus for Share and Move-to flows
 */
export const WithSubmenu: Story = {
	render: () => (
		<DropdownMenu.Root>
			<DropdownMenu.Trigger asChild>
				<Button size="md" variant="secondary">
					File Options
					<ChevronDownIcon />
				</Button>
			</DropdownMenu.Trigger>
			<DropdownMenu.Portal>
				<DropdownMenu.Content>
					<DropdownMenu.Item onSelect={() => console.log('New File')}>New File</DropdownMenu.Item>
					<DropdownMenu.Item onSelect={() => console.log('Open')}>Open</DropdownMenu.Item>
					<DropdownMenu.Separator />
					<DropdownMenu.Sub>
						<DropdownMenu.SubTrigger>
							<ShareIcon />
							Share
						</DropdownMenu.SubTrigger>
						<DropdownMenu.Portal>
							<DropdownMenu.SubContent>
								<DropdownMenu.Item onSelect={() => console.log('Email')}>Email</DropdownMenu.Item>
								<DropdownMenu.Item onSelect={() => console.log('Slack')}>Slack</DropdownMenu.Item>
								<DropdownMenu.Item onSelect={() => console.log('Copy Link')}>
									Copy Link
								</DropdownMenu.Item>
							</DropdownMenu.SubContent>
						</DropdownMenu.Portal>
					</DropdownMenu.Sub>
					<DropdownMenu.Sub>
						<DropdownMenu.SubTrigger>
							<FolderInputIcon />
							Move to
						</DropdownMenu.SubTrigger>
						<DropdownMenu.Portal>
							<DropdownMenu.SubContent>
								<DropdownMenu.Item onSelect={() => console.log('Archive')}>
									Archive
								</DropdownMenu.Item>
								<DropdownMenu.Item onSelect={() => console.log('Projects')}>
									Projects
								</DropdownMenu.Item>
								<DropdownMenu.Item onSelect={() => console.log('Drafts')}>Drafts</DropdownMenu.Item>
							</DropdownMenu.SubContent>
						</DropdownMenu.Portal>
					</DropdownMenu.Sub>
					<DropdownMenu.Separator />
					<DropdownMenu.Item
						onSelect={() => console.log('Delete')}
						className="data-[highlighted]:bg-red-100 [&_svg]:text-icon-default-danger-primary">
						<Trash2Icon />
						<span className="text-red-500">Delete</span>
					</DropdownMenu.Item>
				</DropdownMenu.Content>
			</DropdownMenu.Portal>
		</DropdownMenu.Root>
	)
};

/**
 * Two levels of nesting: Organization → Teams → (Engineering, Design).
 * Deeper nesting is rarely a good UX — prefer splitting into separate
 * screens once the tree grows past two levels.
 *
 * @summary Two-level nested submenus inside a parent menu
 */
export const NestedSubmenus: Story = {
	render: () => (
		<DropdownMenu.Root>
			<DropdownMenu.Trigger asChild>
				<Button size="md" variant="secondary">
					Organization Menu
					<ChevronDownIcon />
				</Button>
			</DropdownMenu.Trigger>
			<DropdownMenu.Portal>
				<DropdownMenu.Content>
					<DropdownMenu.Label>Organization</DropdownMenu.Label>
					<DropdownMenu.Item onSelect={() => console.log('Dashboard')}>Dashboard</DropdownMenu.Item>
					<DropdownMenu.Sub>
						<DropdownMenu.SubTrigger>
							<UsersIcon />
							Teams
						</DropdownMenu.SubTrigger>
						<DropdownMenu.Portal>
							<DropdownMenu.SubContent>
								<DropdownMenu.Item onSelect={() => console.log('View All Teams')}>
									View All Teams
								</DropdownMenu.Item>
								<DropdownMenu.Separator />
								<DropdownMenu.Sub>
									<DropdownMenu.SubTrigger>Engineering</DropdownMenu.SubTrigger>
									<DropdownMenu.Portal>
										<DropdownMenu.SubContent>
											<DropdownMenu.Item onSelect={() => console.log('Frontend')}>
												Frontend
											</DropdownMenu.Item>
											<DropdownMenu.Item onSelect={() => console.log('Backend')}>
												Backend
											</DropdownMenu.Item>
											<DropdownMenu.Item onSelect={() => console.log('DevOps')}>
												DevOps
											</DropdownMenu.Item>
										</DropdownMenu.SubContent>
									</DropdownMenu.Portal>
								</DropdownMenu.Sub>
								<DropdownMenu.Sub>
									<DropdownMenu.SubTrigger>Design</DropdownMenu.SubTrigger>
									<DropdownMenu.Portal>
										<DropdownMenu.SubContent>
											<DropdownMenu.Item onSelect={() => console.log('Product Design')}>
												Product Design
											</DropdownMenu.Item>
											<DropdownMenu.Item onSelect={() => console.log('Brand')}>
												Brand
											</DropdownMenu.Item>
										</DropdownMenu.SubContent>
									</DropdownMenu.Portal>
								</DropdownMenu.Sub>
								<DropdownMenu.Item onSelect={() => console.log('Marketing')}>
									Marketing
								</DropdownMenu.Item>
							</DropdownMenu.SubContent>
						</DropdownMenu.Portal>
					</DropdownMenu.Sub>
					<DropdownMenu.Separator />
					<DropdownMenu.Item onSelect={() => console.log('Settings')}>Settings</DropdownMenu.Item>
				</DropdownMenu.Content>
			</DropdownMenu.Portal>
		</DropdownMenu.Root>
	)
};

/**
 * Submenu that contains `disabled` `Item`s alongside a fully-disabled
 * `SubTrigger`. Use `disabled` sparingly — prefer hiding unavailable
 * actions outright unless the user needs to see them and understand why.
 *
 * @summary Submenu with `disabled` items and a disabled `SubTrigger`
 */
export const SubmenuWithDisabledItems: Story = {
	render: () => (
		<DropdownMenu.Root>
			<DropdownMenu.Trigger asChild>
				<Button size="md" variant="secondary">
					Document Actions
					<ChevronDownIcon />
				</Button>
			</DropdownMenu.Trigger>
			<DropdownMenu.Portal>
				<DropdownMenu.Content>
					<DropdownMenu.Item onSelect={() => console.log('View')}>View</DropdownMenu.Item>
					<DropdownMenu.Item onSelect={() => console.log('Edit')}>Edit</DropdownMenu.Item>
					<DropdownMenu.Separator />
					<DropdownMenu.Sub>
						<DropdownMenu.SubTrigger>
							<CopyIcon />
							Export as
						</DropdownMenu.SubTrigger>
						<DropdownMenu.Portal>
							<DropdownMenu.SubContent>
								<DropdownMenu.Item onSelect={() => console.log('PDF')}>PDF</DropdownMenu.Item>
								<DropdownMenu.Item onSelect={() => console.log('Word')}>
									Word Document
								</DropdownMenu.Item>
								<DropdownMenu.Item disabled>Excel (Premium only)</DropdownMenu.Item>
								<DropdownMenu.Item disabled>PowerPoint (Premium only)</DropdownMenu.Item>
							</DropdownMenu.SubContent>
						</DropdownMenu.Portal>
					</DropdownMenu.Sub>
					<DropdownMenu.Sub>
						<DropdownMenu.SubTrigger disabled>
							<ShareIcon />
							Share (Sign in required)
						</DropdownMenu.SubTrigger>
						<DropdownMenu.Portal>
							<DropdownMenu.SubContent>
								<DropdownMenu.Item>Email</DropdownMenu.Item>
								<DropdownMenu.Item>Link</DropdownMenu.Item>
							</DropdownMenu.SubContent>
						</DropdownMenu.Portal>
					</DropdownMenu.Sub>
				</DropdownMenu.Content>
			</DropdownMenu.Portal>
		</DropdownMenu.Root>
	)
};

const agencies = [
	'Harbor Point Insurance',
	'Summit Ridge Agency',
	'Blue Mesa Insurance Group',
	'Cedar Lane Risk Partners',
	'Northgate Coverage'
];

// Tailwind composes `box-shadow` from several layers, so `shadow-none` computes to a list of
// transparent layers rather than `none`.
const drawsShadow = (element: HTMLElement) =>
	getComputedStyle(element)
		.boxShadow.split(/,(?![^(]*\))/)
		.some(layer => layer !== 'none' && !layer.trim().startsWith('rgba(0, 0, 0, 0)'));

// Radix menus treat letters and arrows as typeahead and item navigation, which would pull focus
// out of the search. Escape and Tab still reach the menu so it can close.
const keepKeysInSearch = (event: KeyboardEvent) => {
	if (event.key !== 'Escape' && event.key !== 'Tab') {
		event.stopPropagation();
	}
};

/**
 * A `SubContent` that holds a `Command` search list instead of `Item`s, for
 * picking one of many options from a menu row. The `Command` draws its own
 * panel, so the submenu drops its border, padding, background and shadow and
 * the search list shows as a single box. `Content` does the same when it
 * holds a `Command`.
 *
 * @summary Submenu whose content is a searchable `Command` list
 */
export const SubmenuWithSearch: Story = {
	render: () => {
		const [open, setOpen] = useState(false);
		const searchRef = useRef<HTMLInputElement>(null);

		const pickAgency = (agency: string) => {
			console.log('Move producers to', agency);
			// cmdk items are not Radix menu items, so picking one does not close the menu on its own.
			setOpen(false);
		};

		// A submenu opened from the keyboard focuses itself, not the search inside it.
		const focusSearch = (event: ReactFocusEvent<HTMLDivElement>) => {
			if (event.target === event.currentTarget) {
				searchRef.current?.focus();
			}
		};

		return (
			<DropdownMenu.Root open={open} onOpenChange={setOpen}>
				<DropdownMenu.Trigger asChild>
					<Button size="md" variant="secondary">
						Producers
						<ChevronDownIcon />
					</Button>
				</DropdownMenu.Trigger>
				<DropdownMenu.Portal>
					<DropdownMenu.Content>
						<DropdownMenu.Item onSelect={() => console.log('Retire with agency')}>
							Retire with agency
						</DropdownMenu.Item>
						<DropdownMenu.Sub>
							<DropdownMenu.SubTrigger>
								<UsersIcon />
								Move producers to
							</DropdownMenu.SubTrigger>
							<DropdownMenu.Portal>
								<DropdownMenu.SubContent className="w-72" onFocus={focusSearch}>
									<Command.Root label="Agencies" onKeyDown={keepKeysInSearch}>
										{/* oxlint-disable-next-line jsx-a11y/no-autofocus -- opening the submenu moves focus to its search, as a menu does */}
										<Command.Input ref={searchRef} autoFocus placeholder="Search agency..." />
										<Command.List aria-label="Agencies">
											{agencies.map(agency => (
												<Command.Item key={agency} onSelect={() => pickAgency(agency)}>
													{agency}
												</Command.Item>
											))}
										</Command.List>
										<Command.Empty>No agencies found</Command.Empty>
									</Command.Root>
								</DropdownMenu.SubContent>
							</DropdownMenu.Portal>
						</DropdownMenu.Sub>
					</DropdownMenu.Content>
				</DropdownMenu.Portal>
			</DropdownMenu.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const body = within(document.body);
		await userEvent.click(within(canvasElement).getByRole('button', { name: 'Producers' }));
		await userEvent.click(await body.findByRole('menuitem', { name: 'Move producers to' }));

		const search = await body.findByRole('combobox', { name: 'Agencies' });
		const subContent = search.closest<HTMLElement>('[data-slot=dropdown-menu-sub-content]')!;
		const commandRoot = search.closest<HTMLElement>('[data-slot=command-root]')!;
		const subStyle = getComputedStyle(subContent);
		const commandStyle = getComputedStyle(commandRoot);

		await expect(subStyle.borderTopWidth).toBe('0px');
		await expect(drawsShadow(subContent)).toBe(false);
		await expect(subStyle.paddingTop).toBe('0px');
		await expect(subStyle.backgroundColor).toBe('rgba(0, 0, 0, 0)');
		await expect(commandStyle.borderTopWidth).toBe('1px');
		await expect(drawsShadow(commandRoot)).toBe(true);

		await userEvent.type(search, 'cedar');
		await waitFor(() =>
			expect(body.getAllByRole('option').map(option => option.textContent)).toEqual([
				'Cedar Lane Risk Partners'
			])
		);

		// Picking an agency closes the whole menu.
		await userEvent.click(body.getByRole('option', { name: 'Cedar Lane Risk Partners' }));
		await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());

		// Keyboard: the submenu hands focus to the search, and letters and arrows stay in it.
		await userEvent.keyboard('{Enter}');
		await body.findByRole('menu');
		await userEvent.keyboard('{ArrowDown}');
		await expect(body.getByRole('menuitem', { name: 'Move producers to' })).toHaveFocus();
		await userEvent.keyboard('{ArrowRight}');
		const keyboardSearch = await body.findByRole('combobox', { name: 'Agencies' });
		await waitFor(() => expect(keyboardSearch).toHaveFocus());
		await userEvent.keyboard('north{ArrowLeft}');
		await expect(keyboardSearch).toHaveFocus();
		await expect(body.getAllByRole('option').map(option => option.textContent)).toEqual([
			'Northgate Coverage'
		]);

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());
	}
};

/**
 * Closing the menu hands focus back to its trigger. After a pointer close the
 * trigger takes focus without a focus ring, since the pointer never asked for
 * one. After a keyboard close (Escape, or choosing a row with Enter) the ring
 * shows, so a keyboard user can see where focus went.
 *
 * @summary Focus returns to the trigger, with a ring only after a keyboard close
 */
export const FocusReturn: Story = {
	render: () => (
		<DropdownMenu.Root>
			<DropdownMenu.Trigger asChild>
				<Button size="md" variant="secondary">
					Contract actions
				</Button>
			</DropdownMenu.Trigger>
			<DropdownMenu.Portal>
				<DropdownMenu.Content>
					<DropdownMenu.Item>Download contract</DropdownMenu.Item>
					<DropdownMenu.Item>Mark as pending</DropdownMenu.Item>
				</DropdownMenu.Content>
			</DropdownMenu.Portal>
		</DropdownMenu.Root>
	),
	play: async ({ canvasElement }) => {
		const body = within(document.body);
		const trigger = within(canvasElement).getByRole('button', { name: 'Contract actions' });
		const triggerFocusEvents: string[] = [];
		const recordFocusEvent = (event: FocusEvent) => triggerFocusEvents.push(event.type);
		trigger.addEventListener('focus', recordFocusEvent);
		trigger.addEventListener('blur', recordFocusEvent);

		await userEvent.click(trigger);
		const downloadItem = await body.findByRole('menuitem', { name: 'Download contract' });
		triggerFocusEvents.length = 0;
		await userEvent.click(downloadItem);
		await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());
		await expect(trigger).toHaveFocus();
		await expect(trigger.matches(':focus-visible')).toBe(false);
		await expect(triggerFocusEvents).toEqual(['focus', 'blur', 'focus']);

		await userEvent.keyboard('{Enter}');
		await body.findByRole('menu');
		triggerFocusEvents.length = 0;
		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());
		await expect(trigger).toHaveFocus();
		await expect(trigger.matches(':focus-visible')).toBe(true);
		await expect(triggerFocusEvents).toEqual(['focus']);
	}
};
