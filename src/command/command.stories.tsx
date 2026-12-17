import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { Command, useCommandState } from '.';
import { Button } from '../button';
import { Popover } from '../popover';

/**
 * Command is a filterable list built on `cmdk`. Type to narrow the options,
 * navigate with the arrow keys, select with Enter. It carries its own panel
 * chrome, so dropping it inside a `Popover.Content` yields a combobox.
 * `useCommandState` reads the search text and results of the surrounding
 * `Command.Root` from any component rendered inside it.
 */
const meta = {
	title: 'Components/Command',
	component: Command.Root,
	subcomponents: {
		'Command.Input': Command.Input,
		'Command.List': Command.List,
		'Command.Empty': Command.Empty,
		'Command.Group': Command.Group,
		'Command.Item': Command.Item
	},
	tags: ['autodocs']
} satisfies Meta<typeof Command.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

const OPTIONS = ['Profile', 'Documentation', 'Projects'];

const GROUP_HEADING =
	'**:[[cmdk-group-heading]]:px-3 **:[[cmdk-group-heading]]:py-1.5 **:[[cmdk-group-heading]]:text-xs **:[[cmdk-group-heading]]:text-text-default-base-tertiary';

/** Search field over a flat list. Typing filters the rows through cmdk's default scorer. */
export const Default: Story = {
	render: () => (
		<Command.Root label="Search commands">
			<Command.Input placeholder="Type a command or search..." />
			<Command.List>
				{OPTIONS.map(option => (
					<Command.Item key={option}>{option}</Command.Item>
				))}
			</Command.List>
			<Command.Empty>No results found.</Command.Empty>
		</Command.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('combobox', { name: /search commands/i });

		await expect(input.closest('[data-slot="command-search"]')).toBeInTheDocument();
		await expect(canvas.getAllByRole('option')).toHaveLength(3);

		// "pro" fuzzy-matches Profile and Projects but not Documentation, which has no "p".
		await userEvent.type(input, 'pro');

		await waitFor(() => expect(canvas.getAllByRole('option')).toHaveLength(2));
		await expect(canvas.getByText('Profile')).toBeInTheDocument();
		await expect(canvas.queryByText('Documentation')).not.toBeInTheDocument();
	}
};

/** `Empty` renders only while nothing matches, so it can live permanently in the list. */
export const EmptyState: Story = {
	render: () => (
		<Command.Root label="Search commands">
			<Command.Input placeholder="Search..." />
			<Command.List>
				{OPTIONS.map(option => (
					<Command.Item key={option}>{option}</Command.Item>
				))}
			</Command.List>
			<Command.Empty>No results found for your search.</Command.Empty>
		</Command.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('combobox', { name: /search commands/i });

		await expect(canvas.queryByText(/no results found/i)).not.toBeInTheDocument();

		await userEvent.type(input, 'zzzzz');

		await expect(await canvas.findByText(/no results found/i)).toBeInTheDocument();
		await expect(canvas.queryAllByRole('option')).toHaveLength(0);

		// The itemless listbox stays mounted; it must collapse instead of leaving its py-2 as a gap.
		const list = canvas.getByRole('listbox');
		await expect(list.getBoundingClientRect().height).toBe(0);
	}
};

/**
 * `Group` sections related options. It ships unstyled, so the heading is styled
 * per usage through the `[cmdk-group-heading]` hook.
 */
export const Grouped: Story = {
	render: () => (
		<Command.Root label="Search commands">
			<Command.Input placeholder="Search..." />
			<Command.List>
				<Command.Group heading="Account" className={GROUP_HEADING}>
					<Command.Item>Profile</Command.Item>
					<Command.Item>Billing</Command.Item>
				</Command.Group>
				<Command.Group heading="Workspace" className={GROUP_HEADING}>
					<Command.Item>Projects</Command.Item>
					<Command.Item>Members</Command.Item>
				</Command.Group>
			</Command.List>
			<Command.Empty>No results found.</Command.Empty>
		</Command.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByText('Account')).toBeVisible();
		await expect(canvas.getByText('Workspace')).toBeInTheDocument();

		// cmdk hides an unmatched group with `hidden`, leaving its children mounted.
		await userEvent.type(canvas.getByRole('combobox', { name: /search commands/i }), 'proj');

		await waitFor(() => expect(canvas.getByText('Account')).not.toBeVisible());
		await expect(canvas.getByText('Workspace')).toBeVisible();
	}
};

/**
 * Arrow keys move the active row — marked `data-selected="true"` — and Enter
 * fires `onSelect` on it. `keywords` make a row matchable by terms it does not
 * display, which is how the value/label split is handled.
 */
// Enough rows to overflow the list's max-height and force scrolling.
const US_STATES = [
	'Alabama',
	'Alaska',
	'Arizona',
	'Arkansas',
	'California',
	'Colorado',
	'Connecticut',
	'Delaware',
	'Florida',
	'Georgia',
	'Hawaii',
	'Idaho',
	'Illinois',
	'Indiana',
	'Iowa',
	'Kansas',
	'Kentucky',
	'Louisiana',
	'Maine',
	'Maryland',
	'Massachusetts',
	'Michigan',
	'Minnesota',
	'Mississippi',
	'Missouri',
	'Montana',
	'Nebraska',
	'Nevada',
	'New Hampshire',
	'New Jersey',
	'New Mexico',
	'New York',
	'North Carolina',
	'North Dakota',
	'Ohio',
	'Oklahoma',
	'Oregon',
	'Pennsylvania',
	'Rhode Island',
	'South Carolina',
	'South Dakota',
	'Tennessee',
	'Texas',
	'Utah',
	'Vermont',
	'Virginia',
	'Washington',
	'West Virginia',
	'Wisconsin',
	'Wyoming'
];

/**
 * With more rows than the list cap fits, the list scrolls — by wheel, or by
 * keyboard: cmdk scrolls the active row into view as the arrow keys move it,
 * and `scroll-py-2` keeps that row off the container edges.
 */
export const ScrollingList: Story = {
	render: () => (
		<Command.Root label="Search states">
			<Command.Input placeholder="Search states..." />
			<Command.List>
				{US_STATES.map(state => (
					<Command.Item key={state}>{state}</Command.Item>
				))}
			</Command.List>
			<Command.Empty>No states found.</Command.Empty>
		</Command.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const list = canvas.getByRole('listbox');

		await expect(canvas.getAllByRole('option')).toHaveLength(50);
		await expect(list.scrollHeight).toBeGreaterThan(list.clientHeight);
		await expect(list.scrollTop).toBe(0);

		await userEvent.click(canvas.getByRole('combobox', { name: /search states/i }));
		await userEvent.keyboard('{End}');

		const last = canvas.getByRole('option', { name: 'Wyoming' });
		await waitFor(() => expect(last).toHaveAttribute('data-selected', 'true'));
		await waitFor(() => expect(list.scrollTop).toBeGreaterThan(0));

		// The active row must sit fully inside the list viewport after the scroll.
		const listRect = list.getBoundingClientRect();
		const lastRect = last.getBoundingClientRect();
		await expect(lastRect.top).toBeGreaterThanOrEqual(listRect.top);
		await expect(lastRect.bottom).toBeLessThanOrEqual(listRect.bottom);
	}
};

const handleSelect = fn();

export const KeyboardNavigation: Story = {
	args: { label: 'Search commands' },
	render: args => (
		<Command.Root {...args}>
			<Command.Input placeholder="Search..." />
			<Command.List>
				<Command.Item value="home" keywords={['Homeowners']} onSelect={handleSelect}>
					Homeowners
				</Command.Item>
				<Command.Item value="auto" keywords={['Auto']} onSelect={handleSelect}>
					Auto
				</Command.Item>
			</Command.List>
			<Command.Empty>No results found.</Command.Empty>
		</Command.Root>
	),
	play: async ({ canvasElement }) => {
		handleSelect.mockClear();
		const canvas = within(canvasElement);
		const options = canvas.getAllByRole('option');

		// cmdk activates the first row on mount.
		await expect(options[0]).toHaveAttribute('data-selected', 'true');
		await expect(options[1]).toHaveAttribute('data-selected', 'false');

		await userEvent.click(canvas.getByRole('combobox', { name: /search commands/i }));
		await userEvent.keyboard('{ArrowDown}');

		await waitFor(() => expect(options[1]).toHaveAttribute('data-selected', 'true'));
		await expect(options[0]).toHaveAttribute('data-selected', 'false');

		await userEvent.keyboard('{Enter}');
		await expect(handleSelect).toHaveBeenCalledTimes(1);
		await expect(handleSelect).toHaveBeenCalledWith('auto');
	}
};

const handleDisabledSelect = fn();

/**
 * A `disabled` row stays visible and searchable but cannot be chosen. cmdk skips it with the
 * arrow keys and swallows the click, and the row drops its hover and active styling so the
 * list does not invite the pointer.
 */
export const DisabledItem: Story = {
	args: { label: 'Search agencies' },
	render: args => (
		<Command.Root {...args}>
			<Command.Input placeholder="Search..." />
			<Command.List>
				<Command.Item value="pinnacle" onSelect={handleDisabledSelect}>
					Pinnacle Shield Insurance
				</Command.Item>
				<Command.Item value="horizon" disabled onSelect={handleDisabledSelect}>
					Horizon Risk Solutions
				</Command.Item>
			</Command.List>
			<Command.Empty>No results found.</Command.Empty>
		</Command.Root>
	),
	play: async ({ canvasElement }) => {
		handleDisabledSelect.mockClear();
		const canvas = within(canvasElement);
		const disabledOption = canvas.getByRole('option', { name: 'Horizon Risk Solutions' });

		await expect(disabledOption).toHaveAttribute('data-disabled', 'true');
		await expect(disabledOption).toHaveAttribute('aria-disabled', 'true');

		await userEvent.click(disabledOption);

		await expect(handleDisabledSelect).not.toHaveBeenCalled();
	}
};

const handleCreate = fn();

const CreateItem = () => {
	const search = useCommandState(state => state.search);
	const matches = useCommandState(state => state.filtered.count);
	if (!search || matches > 0) return null;
	return (
		<Command.Item value={`create-${search}`} forceMount onSelect={() => handleCreate(search)}>
			Create agency "{search}"
		</Command.Item>
	);
};

/**
 * `useCommandState` reads the surrounding `Root` from a component inside it. Here the row
 * offering to create an agency appears only when the search text matches no existing one.
 */
export const ReadingState: Story = {
	args: { label: 'Search agencies' },
	render: args => (
		<Command.Root {...args}>
			<Command.Input placeholder="Search agencies..." />
			<Command.List>
				<Command.Item>Pinnacle Shield Insurance</Command.Item>
				<Command.Item>Horizon Risk Solutions</Command.Item>
				<CreateItem />
			</Command.List>
		</Command.Root>
	),
	play: async ({ canvasElement }) => {
		handleCreate.mockClear();
		const canvas = within(canvasElement);
		const input = canvas.getByRole('combobox', { name: /search agencies/i });

		await expect(canvas.queryByText(/create agency/i)).not.toBeInTheDocument();

		await userEvent.type(input, 'Summit');

		const create = await canvas.findByRole('option', { name: 'Create agency "Summit"' });
		await userEvent.click(create);
		await expect(handleCreate).toHaveBeenCalledWith('Summit');
	}
};

/**
 * Inside a `Popover`. The popover hands its border, shadow and padding to the `Command`, so the
 * picker draws a single panel. cmdk's list is always on screen, so Escape closes the popover.
 */
export const InsidePopover: Story = {
	render: () => (
		<Popover.Root>
			<Popover.Trigger asChild>
				<Button variant="secondary">Open commands</Button>
			</Popover.Trigger>
			<Popover.Content aria-label="Commands">
				<Command.Root label="Search commands">
					<Command.Input placeholder="Search..." />
					<Command.List>
						{OPTIONS.map(option => (
							<Command.Item key={option}>{option}</Command.Item>
						))}
					</Command.List>
				</Command.Root>
			</Popover.Content>
		</Popover.Root>
	),
	play: async ({ canvasElement }) => {
		const body = within(document.body);
		const trigger = within(canvasElement).getByRole('button', { name: /open commands/i });

		await userEvent.click(trigger);
		const input = await body.findByRole('combobox', { name: /search commands/i });
		await waitFor(() => expect(input).toHaveFocus());

		const popover = getComputedStyle(body.getByRole('dialog', { name: /commands/i }));
		await expect(popover.borderTopWidth).toBe('0px');
		// Tailwind composes box-shadow from several layers; `shadow-none` leaves each one transparent.
		await expect(popover.boxShadow).toMatch(
			/^rgba\(0, 0, 0, 0\) 0px 0px 0px 0px(, rgba\(0, 0, 0, 0\) 0px 0px 0px 0px)*$/
		);
		await expect(popover.paddingTop).toBe('0px');

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(trigger).toHaveAttribute('data-state', 'closed'));
	}
};
