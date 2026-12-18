import { useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test';

import { Filters, type FiltersOption, type FiltersRootProps } from '.';
import { Button } from '../button';

/**
 * Filters is the "Filters" button of a list page and the modal it opens. The
 * modal edits a draft of the page's filters; "Apply filters" hands the draft's
 * filters back, and the button counts what is applied in a badge.
 */
const meta = {
	title: 'Components/Filters',
	component: Filters.Root,
	subcomponents: {
		'Filters.MultipleCheckbox': Filters.MultipleCheckbox,
		'Filters.MultipleCheckboxSyncSearch': Filters.MultipleCheckboxSyncSearch,
		'Filters.Select': Filters.Select
	},
	tags: ['autodocs'],
	argTypes: {
		filters: { control: false },
		topSlot: { control: false },
		children: { control: false }
	},
	args: {
		filters: {},
		onFiltersChange: fn(),
		children: null
	}
} satisfies Meta<typeof Filters.Root>;

export default meta;

type Story = StoryObj<typeof meta>;

// The stories with no play are the ones the Docs page shows; the hidden ones
// open the modal, pick and apply, and run as tests only.
const testOnly = ['!dev', '!autodocs', '!manifest'];

type CarrierFilters = {
	lobs: string[];
	states: string[];
	requested?: string;
	appointed?: boolean | null;
	searchText?: string;
	page?: number;
};

const lobs: FiltersOption[] = [
	{ value: 'home', label: 'Home' },
	{ value: 'auto', label: 'Auto' },
	{ value: 'umbrella', label: 'Umbrella' }
];

const states: FiltersOption[] = [
	{ value: 'AZ', label: 'Arizona' },
	{ value: 'CA', label: 'California' },
	{ value: 'CO', label: 'Colorado' },
	{ value: 'FL', label: 'Florida' },
	{ value: 'NV', label: 'Nevada' },
	{ value: 'TX', label: 'Texas' },
	{ value: 'WA', label: 'Washington' }
];

const periods: FiltersOption[] = [
	{ value: '7', label: 'Last 7 days' },
	{ value: '30', label: 'Last 30 days' },
	{ value: '90', label: 'Last 90 days' }
];

const onFiltersChange = fn();

const CarrierList = ({
	initial = { lobs: [], states: [] },
	isClearable,
	stateOptions = states,
	onSearch,
	topSlot
}: {
	initial?: Partial<CarrierFilters>;
	isClearable?: boolean;
	stateOptions?: FiltersOption[] | Promise<FiltersOption[]>;
	onSearch?: (query: string) => FiltersOption[];
	topSlot?: FiltersRootProps<CarrierFilters>['topSlot'];
}) => {
	const [filters, setFilters] = useState(initial);

	return (
		<div className="p-4">
			<Filters.Root<CarrierFilters>
				filters={filters}
				topSlot={topSlot}
				onFiltersChange={next => {
					onFiltersChange(next);
					setFilters(current => ({ ...current, ...next }));
				}}>
				<Filters.MultipleCheckbox<CarrierFilters>
					name="lobs"
					label="Line of business"
					options={lobs}
					isClearable={isClearable}
				/>
				<Filters.MultipleCheckboxSyncSearch<CarrierFilters>
					name="states"
					label="State"
					options={stateOptions}
					onSearch={onSearch}
				/>
				<Filters.Select<CarrierFilters>
					name="requested"
					label="Requested"
					options={periods}
					emptyOption="Any time"
				/>
			</Filters.Root>
		</div>
	);
};

const openFilters = async (canvasElement: HTMLElement) => {
	await userEvent.click(within(canvasElement).getByRole('button', { name: /^Filters/ }));
	return within(await screen.findByRole('dialog', { name: 'Filters' }));
};

/**
 * A list page's filters: a checkbox filter, a searchable one for a long list
 * and a select. Open the modal, pick some options and apply them.
 *
 * @summary Filters modal with checkbox, searchable and select filters
 */
export const Default: Story = {
	render: () => <CarrierList />
};

/**
 * With values applied, the trigger counts them in a badge and the modal opens
 * on them. `isClearable` adds a "Clear filter" link under a filter.
 */
export const WithAppliedFilters: Story = {
	render: () => <CarrierList isClearable initial={{ lobs: ['home', 'auto'], states: ['CA'] }} />
};

const pendingStates = new Promise<FiltersOption[]>(() => {});

/** Options passed as a promise show rows of skeleton until it resolves. */
export const LoadingOptions: Story = {
	render: () => <CarrierList stateOptions={pendingStates} />
};

const presets: FiltersRootProps<CarrierFilters>['topSlot'] = api => (
	<div className="flex flex-wrap gap-2">
		<Button
			type="button"
			variant="secondary"
			size="sm"
			onClick={() => {
				api.clearFilters();
				api.setFilters({ lobs: ['umbrella'], states: ['WA'] });
			}}>
			Northwest umbrella
		</Button>
		<Button type="button" variant="secondary" size="sm" onClick={api.clearFilters}>
			Reset
		</Button>
	</div>
);

/**
 * `topSlot` renders above the filters and reads and writes the draft, here as
 * two presets: what one sets shows in the filters at once. A preset that
 * replaces the draft calls `clearFilters` and then `setFilters`.
 */
export const WithTopSlot: Story = {
	render: () => <CarrierList topSlot={presets} />
};

/**
 * Nothing reaches the page until "Apply filters", which sends the draft's
 * filters without the page's own keys, closes the modal and puts the count on
 * the trigger.
 */
export const AppliesTheDraft: Story = {
	tags: testOnly,
	render: () => <CarrierList initial={{ lobs: [], states: [], searchText: 'acme', page: 2 }} />,
	play: async ({ canvasElement }) => {
		onFiltersChange.mockClear();
		const canvas = within(canvasElement);
		const trigger = canvas.getByRole('button', { name: /^Filters/ });
		await expect(trigger).toHaveAttribute('data-count', '0');

		const dialog = await openFilters(canvasElement);
		await expect(dialog.getByRole('group', { name: 'Line of business' })).toBeInTheDocument();
		await userEvent.click(dialog.getByRole('checkbox', { name: 'Home' }));
		await userEvent.click(dialog.getByRole('checkbox', { name: 'Texas' }));
		await expect(trigger).toHaveAttribute('data-count', '0');
		await expect(onFiltersChange).not.toHaveBeenCalled();

		await userEvent.click(dialog.getByRole('button', { name: 'Apply filters (2)' }));
		await expect(onFiltersChange).toHaveBeenCalledWith({ lobs: ['home'], states: ['TX'] });
		await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
		await expect(trigger).toHaveAttribute('data-count', '2');
		await expect(trigger).toHaveAccessibleName('Filters, 2 applied');
		await expect(trigger).toHaveFocus();
	}
};

/** Closing the modal without applying drops the draft: it opens again on the applied values. */
export const DropsTheDraftOnClose: Story = {
	tags: testOnly,
	render: () => <CarrierList initial={{ lobs: ['auto'], states: [] }} />,
	play: async ({ canvasElement }) => {
		onFiltersChange.mockClear();
		let dialog = await openFilters(canvasElement);
		await expect(dialog.getByRole('checkbox', { name: 'Auto' })).toBeChecked();
		await userEvent.click(dialog.getByRole('checkbox', { name: 'Auto' }));
		await userEvent.click(dialog.getByRole('checkbox', { name: 'Home' }));
		await userEvent.click(dialog.getByRole('button', { name: 'Close' }));
		await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());

		dialog = await openFilters(canvasElement);
		await expect(dialog.getByRole('checkbox', { name: 'Auto' })).toBeChecked();
		await expect(dialog.getByRole('checkbox', { name: 'Home' })).not.toBeChecked();
		await expect(onFiltersChange).not.toHaveBeenCalled();
	}
};

/**
 * "Clear all" empties every filter in the draft, a text to `''` and any other
 * value that is not a list to `null`; "Clear filter" empties one.
 */
export const Clears: Story = {
	tags: testOnly,
	render: () => (
		<CarrierList
			isClearable
			initial={{
				lobs: ['home', 'auto'],
				states: ['CA'],
				requested: '30',
				appointed: true,
				searchText: 'acme'
			}}
		/>
	),
	play: async ({ canvasElement }) => {
		onFiltersChange.mockClear();
		const trigger = within(canvasElement).getByRole('button', { name: /^Filters/ });
		await expect(trigger).toHaveAttribute('data-count', '5');

		const dialog = await openFilters(canvasElement);
		await userEvent.click(dialog.getByRole('button', { name: 'Clear filter' }));
		await expect(dialog.getByRole('checkbox', { name: 'Home' })).not.toBeChecked();
		await expect(dialog.getByRole('checkbox', { name: 'California' })).toBeChecked();
		await expect(dialog.getByRole('button', { name: 'Apply filters (3)' })).toBeInTheDocument();

		await userEvent.click(dialog.getByRole('button', { name: 'Clear all' }));
		await expect(dialog.getByRole('checkbox', { name: 'California' })).not.toBeChecked();
		await userEvent.click(dialog.getByRole('button', { name: 'Apply filters' }));
		await expect(onFiltersChange).toHaveBeenCalledWith({
			lobs: [],
			states: [],
			requested: '',
			appointed: null
		});
		await expect(trigger).toHaveAttribute('data-count', '0');
	}
};

/**
 * The search narrows the options shown; an option checked and searched out of
 * view stays checked, and a search with no match says so.
 */
export const SearchesTheOptions: Story = {
	tags: testOnly,
	render: () => <CarrierList />,
	play: async ({ canvasElement }) => {
		onFiltersChange.mockClear();
		const dialog = await openFilters(canvasElement);
		const search = dialog.getByRole('searchbox', { name: 'Search State' });

		await userEvent.click(dialog.getByRole('checkbox', { name: 'Arizona' }));
		const list = document.querySelector<HTMLElement>('[data-slot="filters-search-list"]')!;
		list.scrollTop = list.scrollHeight;
		await expect(list.scrollTop).toBeGreaterThan(0);
		// Every state has an "a", so the list stays as long and only the search can scroll it back.
		await userEvent.type(search, 'a');
		await expect(list.scrollTop).toBe(0);
		await userEvent.clear(search);
		await userEvent.type(search, 'co');
		await expect(dialog.getByRole('checkbox', { name: 'Colorado' })).toBeInTheDocument();
		await expect(dialog.queryByRole('checkbox', { name: 'Arizona' })).not.toBeInTheDocument();
		await userEvent.click(dialog.getByRole('checkbox', { name: 'Colorado' }));

		await userEvent.type(search, 'x');
		await expect(dialog.getByText('No results')).toBeInTheDocument();
		await userEvent.click(dialog.getByRole('button', { name: 'Clear State search' }));
		await expect(dialog.getByRole('checkbox', { name: 'Arizona' })).toBeChecked();

		await userEvent.click(dialog.getByRole('button', { name: 'Apply filters (2)' }));
		await expect(onFiltersChange).toHaveBeenCalledWith({ lobs: [], states: ['AZ', 'CO'] });
	}
};

let resolveStates: (options: FiltersOption[]) => void = () => {};

/** Options passed as a promise show a skeleton until it resolves. */
export const LoadsTheOptions: Story = {
	tags: testOnly,
	render: () => (
		<CarrierList
			stateOptions={
				new Promise<FiltersOption[]>(resolve => {
					resolveStates = resolve;
				})
			}
		/>
	),
	play: async ({ canvasElement }) => {
		await openFilters(canvasElement);
		const dialog = within(screen.getByRole('dialog'));
		await expect(dialog.getByRole('checkbox', { name: 'Home' })).toBeInTheDocument();
		await expect(
			screen.getByRole('dialog').querySelector('[data-slot=filters-loading]')
		).not.toBeNull();

		resolveStates(states);
		await expect(await dialog.findByRole('checkbox', { name: 'Texas' })).toBeInTheDocument();
	}
};

const failingStates = Promise.reject<FiltersOption[]>(new Error('Network error'));
// Handled here so the test runner does not report the rejection the story is about.
failingStates.catch(() => {});

/** Options whose promise rejects leave a line in their filter; the rest of the modal works. */
export const FailsToLoadTheOptions: Story = {
	tags: testOnly,
	render: () => <CarrierList stateOptions={failingStates} />,
	play: async ({ canvasElement }) => {
		const dialog = await openFilters(canvasElement);
		await expect(await dialog.findByText('The options could not be loaded')).toBeInTheDocument();
		await userEvent.click(dialog.getByRole('checkbox', { name: 'Home' }));
		await expect(dialog.getByRole('button', { name: 'Apply filters (1)' })).toBeInTheDocument();
	}
};

/**
 * `onSearch` replaces the label match: here a state is found by its code, which
 * no label contains.
 */
export const SearchesWithOnSearch: Story = {
	tags: testOnly,
	render: () => (
		<CarrierList
			onSearch={query =>
				states.filter(state => String(state.value).toLowerCase() === query.toLowerCase())
			}
		/>
	),
	play: async ({ canvasElement }) => {
		const dialog = await openFilters(canvasElement);
		await userEvent.type(dialog.getByRole('searchbox', { name: 'Search State' }), 'nv');
		await expect(dialog.getByRole('checkbox', { name: 'Nevada' })).toBeInTheDocument();
		await expect(dialog.queryByRole('checkbox', { name: 'Arizona' })).not.toBeInTheDocument();
	}
};

/**
 * Escape in a search field with text empties it and keeps the modal and its
 * draft; the next Escape closes the modal.
 */
export const EscapeEmptiesTheSearchFirst: Story = {
	tags: testOnly,
	render: () => <CarrierList />,
	play: async ({ canvasElement }) => {
		onFiltersChange.mockClear();
		const dialog = await openFilters(canvasElement);
		await userEvent.click(dialog.getByRole('checkbox', { name: 'Home' }));
		const search = dialog.getByRole('searchbox', { name: 'Search State' });
		await userEvent.type(search, 'ca');

		await userEvent.keyboard('{Escape}');
		await expect(search).toHaveValue('');
		// The modal stays mounted while it animates out, so its state is what says it is still open.
		await expect(screen.getByRole('dialog', { name: 'Filters' })).toHaveAttribute(
			'data-state',
			'open'
		);
		await expect(dialog.getByRole('checkbox', { name: 'Home' })).toBeChecked();

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
		await expect(onFiltersChange).not.toHaveBeenCalled();
	}
};

/** What the `topSlot` sets or clears lands in the draft, and "Apply filters" sends it. */
export const TopSlotEditsTheDraft: Story = {
	tags: testOnly,
	render: () => <CarrierList topSlot={presets} initial={{ lobs: ['auto'], states: ['CA'] }} />,
	play: async ({ canvasElement }) => {
		onFiltersChange.mockClear();
		const dialog = await openFilters(canvasElement);

		await userEvent.click(dialog.getByRole('button', { name: 'Northwest umbrella' }));
		await expect(dialog.getByRole('checkbox', { name: 'Auto' })).not.toBeChecked();
		await expect(dialog.getByRole('checkbox', { name: 'California' })).not.toBeChecked();
		await expect(dialog.getByRole('checkbox', { name: 'Umbrella' })).toBeChecked();
		await expect(dialog.getByRole('checkbox', { name: 'Washington' })).toBeChecked();
		await userEvent.click(dialog.getByRole('button', { name: 'Reset' }));
		await expect(dialog.getByRole('checkbox', { name: 'Umbrella' })).not.toBeChecked();
		await userEvent.click(dialog.getByRole('checkbox', { name: 'Auto' }));

		await userEvent.click(dialog.getByRole('button', { name: 'Apply filters (1)' }));
		await expect(onFiltersChange).toHaveBeenCalledWith({ lobs: ['auto'], states: [] });
	}
};

const keepWashington: FiltersRootProps<CarrierFilters>['topSlot'] = api => (
	<Button
		type="button"
		variant="secondary"
		size="sm"
		onClick={() => {
			api.clearFilters();
			api.setFilters({ ...api.getFilters(), states: ['WA'] });
		}}>
		Only Washington
	</Button>
);

/** `getFilters` reads the draft as the handler left it, so a `clearFilters` just before is already in. */
export const TopSlotReadsTheLatestDraft: Story = {
	tags: testOnly,
	render: () => (
		<CarrierList topSlot={keepWashington} initial={{ lobs: ['auto'], states: ['CA'] }} />
	),
	play: async ({ canvasElement }) => {
		onFiltersChange.mockClear();
		const dialog = await openFilters(canvasElement);
		await userEvent.click(dialog.getByRole('button', { name: 'Only Washington' }));
		await expect(dialog.getByRole('checkbox', { name: 'Auto' })).not.toBeChecked();
		await expect(dialog.getByRole('checkbox', { name: 'California' })).not.toBeChecked();
		await expect(dialog.getByRole('checkbox', { name: 'Washington' })).toBeChecked();

		await userEvent.click(dialog.getByRole('button', { name: 'Apply filters (1)' }));
		await expect(onFiltersChange).toHaveBeenCalledWith({ lobs: [], states: ['WA'] });
	}
};

/** A select filter stores the option picked; its empty option sets the key back to `''`. */
export const SelectsAnOption: Story = {
	tags: testOnly,
	render: () => <CarrierList />,
	play: async ({ canvasElement }) => {
		onFiltersChange.mockClear();
		let dialog = await openFilters(canvasElement);
		const requested = () => dialog.getByRole('combobox', { name: 'Requested' });
		await expect(requested()).toHaveTextContent('Any time');

		await userEvent.click(requested());
		await userEvent.click(await screen.findByRole('option', { name: 'Last 30 days' }));
		// The list closes with an animation; until it is gone Radix hides the rest of the page.
		await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
		await expect(requested()).toHaveTextContent('Last 30 days');
		await userEvent.click(dialog.getByRole('button', { name: 'Apply filters (1)' }));
		await expect(onFiltersChange).toHaveBeenLastCalledWith({
			lobs: [],
			states: [],
			requested: '30'
		});
		await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());

		dialog = await openFilters(canvasElement);
		await userEvent.click(requested());
		await userEvent.click(await screen.findByRole('option', { name: 'Any time' }));
		// The list closes with an animation; until it is gone Radix hides the rest of the page.
		await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
		await userEvent.click(dialog.getByRole('button', { name: 'Apply filters' }));
		await expect(onFiltersChange).toHaveBeenLastCalledWith({
			lobs: [],
			states: [],
			requested: ''
		});
	}
};

const onPageSubmit = fn();

/**
 * Enter in a field of the modal applies the filters, as the button does, and
 * does not submit a form the trigger sits in.
 */
export const EnterApplies: Story = {
	tags: testOnly,
	render: () => (
		<form
			onSubmit={event => {
				event.preventDefault();
				onPageSubmit();
			}}>
			<CarrierList />
		</form>
	),
	play: async ({ canvasElement }) => {
		onFiltersChange.mockClear();
		onPageSubmit.mockClear();
		const dialog = await openFilters(canvasElement);
		await userEvent.click(dialog.getByRole('checkbox', { name: 'Home' }));
		await userEvent.type(dialog.getByRole('searchbox', { name: 'Search State' }), 'tex{Enter}');

		await expect(onFiltersChange).toHaveBeenCalledWith({ lobs: ['home'], states: [] });
		await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
		await expect(onPageSubmit).not.toHaveBeenCalled();
	}
};

type ProducerFilters = { statuses: number[] };

const onProducerFiltersChange = fn();

/** Options with number values edit a `number[]` key, such as an enum, and apply numbers. */
export const NumberValues: Story = {
	tags: testOnly,
	render: () => (
		<Filters.Root<ProducerFilters>
			filters={{ statuses: [1] }}
			onFiltersChange={onProducerFiltersChange}>
			<Filters.MultipleCheckbox<ProducerFilters>
				name="statuses"
				label="Onboarding status"
				options={[
					{ value: 1, label: 'Approved' },
					{ value: 2, label: 'Ready to quote' },
					{ value: 3, label: 'Terminated' }
				]}
			/>
		</Filters.Root>
	),
	play: async ({ canvasElement }) => {
		onProducerFiltersChange.mockClear();
		const dialog = await openFilters(canvasElement);
		await expect(dialog.getByRole('checkbox', { name: 'Approved' })).toBeChecked();
		await userEvent.click(dialog.getByRole('checkbox', { name: 'Terminated' }));
		await userEvent.click(dialog.getByRole('button', { name: 'Apply filters (2)' }));
		await expect(onProducerFiltersChange).toHaveBeenCalledWith({ statuses: [1, 3] });
	}
};

type PeriodFilters = { requested: string };

const onPeriodFiltersChange = fn();

/**
 * Without `emptyOption`, an empty select shows its `placeholder`, and only
 * "Clear filter" (`isClearable`) or "Clear all" empty it again.
 */
export const ClearsASelect: Story = {
	tags: testOnly,
	render: () => (
		<Filters.Root<PeriodFilters>
			filters={{ requested: '7' }}
			onFiltersChange={onPeriodFiltersChange}>
			<Filters.Select<PeriodFilters>
				name="requested"
				label="Requested"
				options={periods}
				placeholder="Pick a period"
				isClearable
			/>
		</Filters.Root>
	),
	play: async ({ canvasElement }) => {
		onPeriodFiltersChange.mockClear();
		const dialog = await openFilters(canvasElement);
		const requested = dialog.getByRole('combobox', { name: 'Requested' });
		await expect(requested).toHaveTextContent('Last 7 days');

		await userEvent.click(dialog.getByRole('button', { name: 'Clear filter' }));
		await expect(requested).toHaveTextContent('Pick a period');
		await userEvent.click(dialog.getByRole('button', { name: 'Apply filters' }));
		await expect(onPeriodFiltersChange).toHaveBeenCalledWith({ requested: '' });
	}
};
