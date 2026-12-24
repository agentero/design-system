import { SubmitEvent, useRef, useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { Combobox } from '.';
import { Avatar } from '../avatar';
import { Button } from '../button';
import { Field } from '../field';
import { FieldText } from '../field-text';
import { Label } from '../label';
import { Modal } from '../modal';
import { Popover } from '../popover';
import { Skeleton } from '../skeleton';
import { Tag } from '../tag';

/**
 * Combobox is a text input that filters a list and writes the chosen option back
 * into itself. Focusing the input or typing opens the list; picking a row fills the
 * input and closes it. With `multiple` the rows become checkbox-like toggles and the
 * list stays open between picks. Built on Base UI, whose Combobox primitive owns
 * the filtering, the keyboard navigation and the `role="combobox"` wiring.
 */
// Annotated rather than `satisfies`: `Root`'s inferred props reach into Base UI's internal
// `AriaCombobox` module, which stock tsc cannot name from here (TS2742).
const meta: Meta<typeof Combobox.Root> = {
	title: 'Components/Combobox',
	component: Combobox.Root,
	subcomponents: {
		'Combobox.Input': Combobox.Input,
		'Combobox.Content': Combobox.Content,
		'Combobox.List': Combobox.List,
		'Combobox.Item': Combobox.Item,
		'Combobox.Skeleton': Combobox.Skeleton,
		'Combobox.Empty': Combobox.Empty,
		'Combobox.Status': Combobox.Status
	},
	tags: ['autodocs'],
	parameters: {
		docs: { story: { height: '320px' } }
	},
	// The surface takes the input's width; 592px is what the marketplace forms give it.
	decorators: [
		Story => (
			<div className="w-148 max-w-full p-4">
				<Story />
			</div>
		)
	]
};

export default meta;
type Story = StoryObj<typeof meta>;

const STATES = ['California', 'Colorado', 'Connecticut', 'Florida', 'Texas', 'Washington'];

// The list anchors to the whole field, not the bare input: as wide as the frame, from its left
// edge. Synchronous, for `waitFor`.
const expectListAlignedWithField = (canvasElement: HTMLElement) => {
	const field = canvasElement
		.querySelector('[data-slot="combobox-field"]')!
		.getBoundingClientRect();
	const content = document.body
		.querySelector('[data-slot="combobox-content"]')!
		.getBoundingClientRect();

	expect(content.width).toBeCloseTo(field.width, 0);
	expect(content.left).toBeCloseTo(field.left, 0);
};

/**
 * The common case: options are already in memory and Base UI filters them against
 * what you type. Selecting a row fills the input and closes the list. The field is
 * a search out of the box — a magnifier in front, a clear button once something is
 * picked — and the list hangs from the whole field. Clearing drops the picked option.
 *
 * @summary Search field with a magnifier and clear button over an in-memory list
 */
export const Default: Story = {
	render: () => (
		<Combobox.Root items={STATES}>
			<Combobox.Input placeholder="Search states" aria-label="Search states" />
			<Combobox.Content>
				<Combobox.Empty>No matches found</Combobox.Empty>
				<Combobox.List>
					{(state: string) => (
						<Combobox.Item key={state} value={state}>
							{state}
						</Combobox.Item>
					)}
				</Combobox.List>
			</Combobox.Content>
		</Combobox.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const input = canvas.getByRole('combobox', { name: /search states/i });

		// The magnifier is decoration inside an input group addon.
		const icon = canvasElement.querySelector('[data-slot="input-group-addon"] svg');
		await expect(icon).toHaveAttribute('aria-hidden', 'true');

		await userEvent.click(input);
		await waitFor(() => expect(body.getAllByRole('option')).toHaveLength(STATES.length));
		await waitFor(() => expectListAlignedWithField(canvasElement));
		// Named on its own: borrowing the input's name would resolve to the typed text.
		await expect(body.getByRole('listbox')).toHaveAccessibleName('Suggestions');
		// A single-value list has no selection indicator: that is the multi-select row's.
		await expect(
			document.body.querySelector('[data-slot="combobox-item-indicator"]')
		).not.toBeInTheDocument();

		// The default filter is `contains`: Colorado and Connecticut, not California.
		await userEvent.type(input, 'co');
		await waitFor(() => expect(body.getAllByRole('option')).toHaveLength(2));

		await expect(canvas.queryByRole('button', { name: /clear/i })).not.toBeInTheDocument();

		await userEvent.click(body.getByRole('option', { name: 'Colorado' }));
		await waitFor(() => expect(input).toHaveValue('Colorado'));

		await userEvent.click(await canvas.findByRole('button', { name: /clear/i }));
		await waitFor(() => expect(input).toHaveValue(''));
		await expect(input).toHaveFocus();
		// Emptying the text drops the picked option too: reopened, no row is selected.
		await userEvent.keyboard('{ArrowDown}');
		await waitFor(() => expect(body.getAllByRole('option')).toHaveLength(STATES.length));
		await expect(body.getByRole('option', { name: 'Colorado' })).not.toHaveAttribute(
			'aria-selected',
			'true'
		);
		await userEvent.keyboard('{Escape}');

		await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
	}
};

/**
 * `variant="plain"`: the input alone, with no magnifier and no clear button, for a
 * field that needs no affordance — a FEIN lookup, a template name. The list still
 * matches the field's width.
 *
 * @summary Bare input with no icon and no clear button
 */
export const Plain: Story = {
	render: () => (
		<Combobox.Root items={STATES}>
			<Combobox.Input variant="plain" placeholder="State" aria-label="State" />
			<Combobox.Content>
				<Combobox.Empty>No matches found</Combobox.Empty>
				<Combobox.List>
					{(state: string) => (
						<Combobox.Item key={state} value={state}>
							{state}
						</Combobox.Item>
					)}
				</Combobox.List>
			</Combobox.Content>
		</Combobox.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const input = canvas.getByRole('combobox', { name: 'State' });

		await expect(canvasElement.querySelector('svg')).not.toBeInTheDocument();
		// Alone in the frame, the text sits at a plain `Input`'s 16px inset, not the group's 12px.
		const field = canvasElement.querySelector<HTMLElement>('[data-slot="combobox-field"]')!;
		await expect(getComputedStyle(field).paddingLeft).toBe('16px');

		await userEvent.type(input, 'tex');
		await waitFor(() => expectListAlignedWithField(canvasElement));
		await userEvent.click(await body.findByRole('option', { name: 'Texas' }));
		await waitFor(() => expect(input).toHaveValue('Texas'));

		// A picked value would mount the clear button in the other variants.
		await expect(canvas.queryByRole('button', { name: /clear/i })).not.toBeInTheDocument();
		await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
	}
};

/**
 * `variant="select"`: a chevron after the input opens and closes the list, for a
 * short known list the user may want to browse before typing. It has no clear
 * button by default. The chevron is out of the tab order — the input already
 * opens the list from the keyboard with the arrow keys.
 *
 * @summary Field with a chevron that toggles the list, for short known lists
 */
export const Select: Story = {
	render: () => (
		<Combobox.Root items={STATES}>
			<Combobox.Input variant="select" placeholder="Choose a state" aria-label="State" />
			<Combobox.Content>
				<Combobox.Empty>No matches found</Combobox.Empty>
				<Combobox.List>
					{(state: string) => (
						<Combobox.Item key={state} value={state}>
							{state}
						</Combobox.Item>
					)}
				</Combobox.List>
			</Combobox.Content>
		</Combobox.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const input = canvas.getByRole('combobox', { name: 'State' });
		const trigger = canvas.getByRole('button', { name: 'Show options' });

		await expect(trigger).toHaveAttribute('aria-expanded', 'false');

		await userEvent.click(trigger);
		await waitFor(() => expect(body.getAllByRole('option')).toHaveLength(STATES.length));
		await expect(trigger).toHaveAttribute('aria-expanded', 'true');
		await waitFor(() => expectListAlignedWithField(canvasElement));

		await userEvent.click(trigger);
		await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
		await expect(trigger).toHaveAttribute('aria-expanded', 'false');

		await userEvent.click(trigger);
		await userEvent.click(await body.findByRole('option', { name: 'Florida' }));
		await waitFor(() => expect(input).toHaveValue('Florida'));
		await expect(canvas.queryByRole('button', { name: /clear/i })).not.toBeInTheDocument();
		await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
	}
};

/**
 * `showClear` overrides the variant's default: here it adds the clear button to a
 * `select`, so a picked option can be removed without selecting the text and
 * deleting it. While there is a value it takes the chevron's place; clearing
 * brings the chevron back. Passing `false` drops it from `search`.
 *
 * @summary Select field with a clear button added through showClear
 */
export const SelectWithClear: Story = {
	render: () => (
		<Combobox.Root items={STATES} defaultValue="Florida">
			<Combobox.Input variant="select" showClear placeholder="Choose a state" aria-label="State" />
			<Combobox.Content>
				<Combobox.Empty>No matches found</Combobox.Empty>
				<Combobox.List>
					{(state: string) => (
						<Combobox.Item key={state} value={state}>
							{state}
						</Combobox.Item>
					)}
				</Combobox.List>
			</Combobox.Content>
		</Combobox.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('combobox', { name: 'State' });
		const trigger = canvasElement.querySelector<HTMLElement>('[data-slot="combobox-trigger"]')!;

		// A value: the clear button stands where the chevron was.
		await expect(trigger).not.toBeVisible();
		await userEvent.click(canvas.getByRole('button', { name: /clear/i }));
		await waitFor(() => expect(input).toHaveValue(''));
		await expect(input).toHaveFocus();
		await userEvent.keyboard('{Escape}');
		await waitFor(() =>
			expect(within(document.body).queryByRole('listbox')).not.toBeInTheDocument()
		);

		// No value: the clear button is gone and the chevron is back.
		await expect(canvas.queryByRole('button', { name: /clear/i })).not.toBeInTheDocument();
		await expect(trigger).toBeVisible();
	}
};

/**
 * `disabled` goes on `Root`, or on the surrounding `FieldText`. The field keeps
 * its value, shows no clear button, and its chevron is disabled, so the list
 * cannot open.
 *
 * @summary Disabled field that keeps its value
 */
export const Disabled: Story = {
	render: () => (
		<Combobox.Root items={STATES} defaultValue="Florida" disabled>
			<Combobox.Input variant="select" showClear aria-label="State" />
			<Combobox.Content>
				<Combobox.List>
					{(state: string) => (
						<Combobox.Item key={state} value={state}>
							{state}
						</Combobox.Item>
					)}
				</Combobox.List>
			</Combobox.Content>
		</Combobox.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const trigger = canvas.getByRole('button', { name: 'Show options' });

		await expect(canvas.getByRole('combobox', { name: 'State' })).toHaveValue('Florida');
		await expect(canvas.queryByRole('button', { name: /clear/i })).not.toBeInTheDocument();
		// With no clear button to stand in for it, the chevron stays in place.
		await expect(trigger).toBeVisible();
		await expect(trigger).toBeDisabled();
	}
};

/**
 * `readOnly` goes on `Root`, or on the surrounding `FieldText` as here. It locks
 * the value, not the list: there is no clear button, but the chevron still
 * opens the list to browse it, and picking a row leaves the value as it was.
 *
 * @summary Read-only field whose list can be browsed but not picked from
 */
export const ReadOnly: Story = {
	render: () => (
		<FieldText readOnly>
			<Label>State</Label>
			<Combobox.Root items={STATES} defaultValue="Texas">
				<Combobox.Input variant="select" showClear />
				<Combobox.Content>
					<Combobox.List>
						{(state: string) => (
							<Combobox.Item key={state} value={state}>
								{state}
							</Combobox.Item>
						)}
					</Combobox.List>
				</Combobox.Content>
			</Combobox.Root>
		</FieldText>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const input = canvas.getByRole('combobox', { name: 'State' });
		const trigger = canvas.getByRole('button', { name: 'Show options' });

		await expect(canvas.queryByRole('button', { name: /clear/i })).not.toBeInTheDocument();
		await expect(trigger).toBeVisible();

		await userEvent.click(trigger);
		await waitFor(() => expect(body.getByRole('listbox')).toBeInTheDocument());
		await userEvent.click(body.getByRole('option', { name: 'Florida' }));
		await expect(input).toHaveValue('Texas');
	}
};

/**
 * Regression check, kept out of the manifest: `disabled` passed to the input
 * alone, not to `Root`, still hides the clear button and disables the chevron,
 * and a press on the frame does not open the list, so the value cannot change.
 *
 * @summary Chevron disabled when only the input is disabled
 */
export const DisabledOnInput: Story = {
	tags: ['!manifest'],
	// Base UI calls `onOpenChange` inside the press handler, so the spy reports an opening
	// at once, where the listbox would only mount a few frames later.
	args: { onOpenChange: fn() },
	render: args => (
		<Combobox.Root items={STATES} defaultValue="Florida" onOpenChange={args.onOpenChange}>
			<Combobox.Input variant="select" showClear disabled aria-label="State" />
			<Combobox.Content>
				<Combobox.List>
					{(state: string) => (
						<Combobox.Item key={state} value={state}>
							{state}
						</Combobox.Item>
					)}
				</Combobox.List>
			</Combobox.Content>
		</Combobox.Root>
	),
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const trigger = canvas.getByRole('button', { name: 'Show options' });

		await expect(canvas.queryByRole('button', { name: /clear/i })).not.toBeInTheDocument();
		await expect(trigger).toBeVisible();
		await expect(trigger).toBeDisabled();
		await userEvent.click(trigger);
		await userEvent.click(canvasElement.querySelector('[data-slot="combobox-field"]')!);
		await expect(args.onOpenChange).not.toHaveBeenCalled();
		await expect(canvas.getByRole('combobox', { name: 'State' })).toHaveValue('Florida');
	}
};

/**
 * `Empty` stays mounted so screen readers announce the change; it renders its
 * children only while nothing matches. It needs `items` on `Root` to know that.
 */
export const NoMatches: Story = {
	render: () => (
		<Combobox.Root items={STATES}>
			<Combobox.Input placeholder="Search states" aria-label="Search states" />
			<Combobox.Content>
				<Combobox.Empty>No matches found</Combobox.Empty>
				<Combobox.List>
					{(state: string) => (
						<Combobox.Item key={state} value={state}>
							{state}
						</Combobox.Item>
					)}
				</Combobox.List>
			</Combobox.Content>
		</Combobox.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);

		await userEvent.type(canvas.getByRole('combobox', { name: /search states/i }), 'zzz');

		await expect(await body.findByText(/no matches found/i)).toBeInTheDocument();
		await expect(body.queryByRole('option')).not.toBeInTheDocument();
	}
};

/**
 * Several values from one list, the way Lines of Authority or locations are
 * assigned: each row leads with a checkbox-shaped indicator, picking a row toggles
 * it, and the list stays open with the query intact so the next pick is one click
 * away. The input never shows the selection; the field renders it alongside,
 * here as tags.
 */
export const MultipleSelection: Story = {
	render: () => {
		const [selected, setSelected] = useState<string[]>([]);

		return (
			<div className="flex flex-col gap-4">
				<Combobox.Root items={STATES} multiple value={selected} onValueChange={setSelected}>
					<Combobox.Input placeholder="Assign states" aria-label="Assign states" />
					<Combobox.Content>
						<Combobox.Empty>No matches found</Combobox.Empty>
						<Combobox.List aria-label="States">
							{(state: string) => (
								<Combobox.Item key={state} value={state}>
									{state}
								</Combobox.Item>
							)}
						</Combobox.List>
					</Combobox.Content>
				</Combobox.Root>
				{selected.length > 0 && (
					<ul aria-label="Selected states" className="flex flex-wrap gap-2">
						{selected.map(state => (
							<li key={state}>
								<Tag size="sm">{state}</Tag>
							</li>
						))}
					</ul>
				)}
			</div>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const input = canvas.getByRole('combobox', { name: /assign states/i });

		await userEvent.type(input, 'co');
		const list = await body.findByRole('listbox', { name: 'States' });
		await expect(list).toHaveAttribute('aria-multiselectable', 'true');
		await waitFor(() => expect(body.getAllByRole('option')).toHaveLength(2));

		// Every row carries an indicator, empty until the row is picked.
		const colorado = body.getByRole('option', { name: 'Colorado' });
		const indicator = colorado.querySelector('[data-slot="combobox-item-indicator"]');
		await expect(indicator).toBeInTheDocument();
		await expect(indicator).not.toHaveAttribute('data-selected');
		await expect(colorado).toHaveAttribute('aria-selected', 'false');

		// Keyboard: the first row is highlighted already, so Enter picks it. The list stays open and
		// the query stays put.
		await userEvent.keyboard('{Enter}');
		await waitFor(() => expect(colorado).toHaveAttribute('aria-selected', 'true'));
		await expect(indicator).toHaveAttribute('data-selected');
		await expect(input).toHaveValue('co');
		await expect(body.getByRole('listbox', { name: 'States' })).toBeInTheDocument();
		await expect(
			within(canvas.getByRole('list', { name: /selected states/i })).getByText('Colorado')
		).toBeInTheDocument();

		// Mouse: the next pick adds to the selection without reopening or retyping.
		await userEvent.click(body.getByRole('option', { name: 'Connecticut' }));
		await waitFor(() =>
			expect(body.getByRole('option', { name: 'Connecticut' })).toHaveAttribute(
				'aria-selected',
				'true'
			)
		);
		await expect(colorado).toHaveAttribute('aria-selected', 'true');
		await expect(input).toHaveValue('co');
		await expect(canvas.getAllByRole('listitem')).toHaveLength(2);
		// No clear button here: Base UI's clear would wipe the selection, not the query.
		await expect(canvas.queryByRole('button', { name: /clear/i })).not.toBeInTheDocument();

		// Picking a selected row again clears it.
		await userEvent.click(colorado);
		await waitFor(() => expect(colorado).toHaveAttribute('aria-selected', 'false'));
		await expect(indicator).not.toHaveAttribute('data-selected');
		await expect(canvas.getAllByRole('listitem')).toHaveLength(1);

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
	}
};

/**
 * `variant="select"` under a `multiple` root keeps the chevron: it marks the
 * field as a dropdown, opens the list, and closes it once the user is done
 * picking — the list itself stays open between picks. `showClear` is still
 * ignored, so the chevron never gives way to a clear button.
 *
 * @summary Multi-select dropdown with a chevron that opens and closes the list
 */
export const MultipleSelect: Story = {
	render: () => {
		const [selected, setSelected] = useState<string[]>([]);

		return (
			<div className="flex flex-col gap-4">
				<Combobox.Root items={STATES} multiple value={selected} onValueChange={setSelected}>
					<Combobox.Input variant="select" placeholder="Choose states" aria-label="States" />
					<Combobox.Content>
						<Combobox.Empty>No matches found</Combobox.Empty>
						<Combobox.List>
							{(state: string) => (
								<Combobox.Item key={state} value={state}>
									{state}
								</Combobox.Item>
							)}
						</Combobox.List>
					</Combobox.Content>
				</Combobox.Root>
				{selected.length > 0 && (
					<ul aria-label="Selected states" className="flex flex-wrap gap-2">
						{selected.map(state => (
							<li key={state}>
								<Tag size="sm">{state}</Tag>
							</li>
						))}
					</ul>
				)}
			</div>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const trigger = canvas.getByRole('button', { name: 'Show options' });

		await expect(trigger).toHaveAttribute('aria-expanded', 'false');
		await userEvent.click(trigger);
		await waitFor(() => expect(body.getAllByRole('option')).toHaveLength(STATES.length));
		await expect(trigger).toHaveAttribute('aria-expanded', 'true');

		// Two picks: the list stays open and the chevron stays put.
		await userEvent.click(body.getByRole('option', { name: 'Florida' }));
		await userEvent.click(body.getByRole('option', { name: 'Texas' }));
		await waitFor(() => expect(canvas.getAllByRole('listitem')).toHaveLength(2));
		await expect(body.getByRole('listbox')).toBeInTheDocument();
		await expect(canvas.queryByRole('button', { name: /clear/i })).not.toBeInTheDocument();
		await expect(trigger).toBeVisible();

		// The chevron closes the list and keeps the selection.
		await userEvent.click(trigger);
		await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
		await expect(trigger).toHaveAttribute('aria-expanded', 'false');
		await expect(canvas.getAllByRole('listitem')).toHaveLength(2);
	}
};

type Agency = { id: string; name: string; state: string };

const ALL_AGENCIES: Agency[] = [
	{ id: 'acme', name: 'Acme Insurance', state: 'CA' },
	{ id: 'anchor', name: 'Anchor Brokers', state: 'TX' },
	{ id: 'beacon', name: 'Beacon Risk', state: 'NY' },
	{ id: 'cardinal', name: 'Cardinal Agency', state: 'FL' }
];

const searchAgencies = (query: string) =>
	new Promise<Agency[]>(resolve => {
		setTimeout(
			() => resolve(ALL_AGENCIES.filter(a => a.name.toLowerCase().includes(query.toLowerCase()))),
			800
		);
	});

// What the apps wait for before asking the API.
const MIN_QUERY_LENGTH = 2;

/**
 * Options fetched from an API as you type: `filter={null}`, the rows arrive
 * through `items` and `filteredItems`, and the data layer's `loading` flag goes
 * to `Root`. That is all the wiring the wait needs:
 * `Content` is marked busy, `loadingLabel` is announced once when the request
 * starts, and `Empty` holds back "no results" until the answer is in.
 * `Skeleton` draws placeholder rows only while there are no rows to show,
 * hidden from assistive technology since the label already speaks for them;
 * after that, the previous rows stay until the new ones replace them. A request
 * that is no longer the latest is dropped.
 *
 * `minInputLength` keeps the list shut until two characters are typed — focusing
 * the field opens nothing, and deleting back under the minimum closes it — and
 * no request goes out for a shorter query either.
 *
 * @summary API search that waits for two characters and announces its loading state
 */
export const AsyncSearchWithLoading: Story = {
	render: () => {
		const [results, setResults] = useState<Agency[]>([]);
		const [isLoading, setIsLoading] = useState(false);
		// Only the latest request may land; fast typing returns responses out of order.
		const latestRequest = useRef(0);

		const onInputValueChange = async (query: string) => {
			const request = ++latestRequest.current;
			if (query.trim().length < MIN_QUERY_LENGTH) {
				setResults([]);
				setIsLoading(false);
				return;
			}

			// The previous rows stay through the wait, marked busy, rather than blinking out and back.
			setIsLoading(true);
			const agencies = await searchAgencies(query);
			if (request !== latestRequest.current) return;

			setResults(agencies);
			setIsLoading(false);
		};

		return (
			// `filter={null}` hands filtering to the server; `filteredItems` is what came back.
			<Combobox.Root
				items={results}
				filteredItems={results}
				filter={null}
				minInputLength={MIN_QUERY_LENGTH}
				loading={isLoading}
				loadingLabel="Searching agencies…"
				itemToStringLabel={(agency: Agency) => agency.name}
				isItemEqualToValue={(a: Agency, b: Agency) => a.id === b.id}
				onInputValueChange={onInputValueChange}>
				<Combobox.Input placeholder="Search agencies" aria-label="Search agencies" />
				<Combobox.Content>
					<Combobox.Skeleton />
					<Combobox.Empty>No agencies found</Combobox.Empty>
					<Combobox.List>
						{(agency: Agency) => (
							<Combobox.Item key={agency.id} value={agency}>
								{agency.name}
							</Combobox.Item>
						)}
					</Combobox.List>
				</Combobox.Content>
			</Combobox.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const input = canvas.getByRole('combobox', { name: /search agencies/i });

		// The loading region is on the page, empty, before the list ever opens.
		const region = canvasElement.querySelector('[data-slot="combobox-loading"]');
		await expect(region).toBeInTheDocument();
		await expect(region).toBeEmptyDOMElement();

		// Under the minimum nothing opens: not on focus, not on the first character.
		await userEvent.click(input);
		await userEvent.type(input, 'a');
		await expect(input).toHaveAttribute('aria-expanded', 'false');
		await expect(body.queryByRole('listbox')).not.toBeInTheDocument();

		await userEvent.type(input, 'n');
		const placeholder = await waitFor(() => {
			const row = document.body.querySelector<HTMLElement>('[data-slot="combobox-skeleton-row"]');
			expect(row).toBeInTheDocument();
			return row;
		});
		// Layout height, not the box on screen: the list is still scaling in when these are read.
		const placeholderHeight = placeholder?.offsetHeight;

		// One live region speaks for the wait; the placeholder rows and `Empty` stay silent.
		await waitFor(() => expect(region).toHaveTextContent(/searching agencies/i));
		const content = document.body.querySelector('[data-slot="combobox-content"]');
		await expect(content).toHaveAttribute('aria-busy', 'true');
		const speaking = body.getAllByRole('status').filter(status => status.textContent?.trim());
		await expect(speaking).toHaveLength(1);
		await expect(speaking).toEqual([region]);
		await expect(body.queryByText(/no agencies found/i)).not.toBeInTheDocument();
		await expect(body.queryByRole('option')).not.toBeInTheDocument();
		// The placeholder rows are as tall as the rows that replace them.
		await waitFor(() => expect(body.getAllByRole('option').length).toBeGreaterThan(0));
		await expect(body.getAllByRole('option')[0]?.offsetHeight).toBe(placeholderHeight);
		await expect(content).not.toHaveAttribute('aria-busy');
		// Rows that arrive after the query are highlighted too, so Enter picks the first.
		await waitFor(() => expect(body.getAllByRole('option')[0]).toHaveAttribute('data-highlighted'));
		await expect(body.queryByText(/searching agencies/i)).not.toBeInTheDocument();

		await expect(
			document.body.querySelector('[data-slot="combobox-skeleton"]')
		).not.toBeInTheDocument();

		// Narrowing the query keeps the previous rows, marked busy, until the new ones land.
		const previous = body.getAllByRole('option').length;
		await userEvent.type(input, 'ch');
		await expect(content).toHaveAttribute('aria-busy', 'true');
		await waitFor(() => expect(region).toHaveTextContent(/searching agencies/i));
		await expect(body.getAllByRole('option')).toHaveLength(previous);
		await expect(
			document.body.querySelector('[data-slot="combobox-skeleton"]')
		).not.toBeInTheDocument();
		// The highlighted row answers the previous query, so Enter waits for the new one.
		await expect(body.getAllByRole('option')[0]).toHaveAttribute('data-highlighted');
		await userEvent.keyboard('{Enter}');
		await expect(input).toHaveValue('anch');
		await expect(input).toHaveAttribute('aria-expanded', 'true');
		await waitFor(() => expect(body.getAllByRole('option')).toHaveLength(1));
		await expect(content).not.toHaveAttribute('aria-busy');

		// Deleting back under the minimum closes the list. The search clears its rows on that same
		// keystroke, and the closing list never says "no agencies found" on its way out.
		// From the records, not the live DOM: text added and cleared before the callback runs counts too.
		const emptyShown: string[] = [];
		const watcher = new MutationObserver(records => {
			for (const { target, addedNodes } of records) {
				if (!(target instanceof Element) || !target.closest('[data-slot="combobox-empty"]'))
					continue;
				for (const node of addedNodes) if (node.textContent) emptyShown.push(node.textContent);
			}
		});
		watcher.observe(document.body, { childList: true, subtree: true });
		await userEvent.type(input, '{Backspace}{Backspace}{Backspace}');
		await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
		watcher.disconnect();
		await expect(emptyShown).toEqual([]);
		await expect(input).toHaveAttribute('aria-expanded', 'false');
		// What is left of the query stays: the user is still typing it.
		await expect(input).toHaveValue('a');

		// An answer with no rows still says so, once it lands.
		await userEvent.type(input, 'zz');
		await expect(document.body.querySelector('[data-slot="combobox-content"]')).toHaveAttribute(
			'aria-busy',
			'true'
		);
		await expect(body.queryByText(/no agencies found/i)).not.toBeInTheDocument();
		await expect(await body.findByText(/no agencies found/i, {}, { timeout: 2000 })).toBeVisible();
		await userEvent.type(input, '{Backspace}{Backspace}');
		await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());

		await userEvent.type(input, 'nch');
		await userEvent.click(await body.findByRole('option', { name: 'Anchor Brokers' }));
		await waitFor(() => expect(input).toHaveValue('Anchor Brokers'));
		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
	}
};

/**
 * Placeholder rows shaped like the rows that replace them. Each agency row
 * shows an avatar, the name and its state, so `Skeleton` gets the same three
 * pieces as its children; as a function, it receives the row's index to vary
 * the name's width. Its rows take an item's padding, so they come out as tall as
 * the agency rows that replace them.
 *
 * @summary Placeholder rows shaped like the results they stand in for
 */
export const SkeletonShapedLikeTheRows: Story = {
	render: () => {
		const [results, setResults] = useState<Agency[]>([]);
		const [isLoading, setIsLoading] = useState(false);
		const latestRequest = useRef(0);

		const onInputValueChange = async (query: string) => {
			const request = ++latestRequest.current;
			if (query.trim().length < MIN_QUERY_LENGTH) {
				setResults([]);
				setIsLoading(false);
				return;
			}

			setIsLoading(true);
			const agencies = await searchAgencies(query);
			if (request !== latestRequest.current) return;

			setResults(agencies);
			setIsLoading(false);
		};

		return (
			<Combobox.Root
				items={results}
				filteredItems={results}
				filter={null}
				minInputLength={MIN_QUERY_LENGTH}
				loading={isLoading}
				loadingLabel="Searching agencies…"
				itemToStringLabel={(agency: Agency) => agency.name}
				isItemEqualToValue={(a: Agency, b: Agency) => a.id === b.id}
				onInputValueChange={onInputValueChange}>
				<Combobox.Input placeholder="Search agencies" aria-label="Search agencies" />
				<Combobox.Content>
					<Combobox.Skeleton>
						{index => (
							<>
								<Skeleton className="size-6 shrink-0 rounded-[38.5%]" />
								<Skeleton className={index % 2 === 0 ? 'h-4 w-2/5' : 'h-4 w-3/5'} />
								<Skeleton className="ml-auto h-3 w-6 shrink-0" />
							</>
						)}
					</Combobox.Skeleton>
					<Combobox.Empty>No agencies found</Combobox.Empty>
					<Combobox.List>
						{(agency: Agency) => (
							<Combobox.Item key={agency.id} value={agency}>
								<Avatar
									fallback={agency.name
										.split(' ')
										.map(word => word[0])
										.join('')}
									size="xs"
									variant="pillow"
									aria-hidden="true"
								/>
								<span className="truncate">{agency.name}</span>
								<span className="ml-auto text-xs text-text-default-base-secondary">
									{agency.state}
								</span>
							</Combobox.Item>
						)}
					</Combobox.List>
				</Combobox.Content>
			</Combobox.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const input = canvas.getByRole('combobox', { name: /search agencies/i });

		// While the first search runs, each placeholder row holds an avatar, a name and a state.
		await userEvent.type(input, 'an');
		const rows = await waitFor(() => {
			const placeholders = document.body.querySelectorAll<HTMLElement>(
				'[data-slot="combobox-skeleton-row"]'
			);
			expect(placeholders).toHaveLength(5);
			return placeholders;
		});
		await expect(rows[0]?.children).toHaveLength(3);
		// Layout height, not the box on screen: the list is still scaling in when these are read.
		const rowHeight = rows[0]?.offsetHeight;

		// The agency rows replace them at the same height.
		const acme = await body.findByRole('option', { name: /acme insurance/i }, { timeout: 2000 });
		await expect(
			document.body.querySelector('[data-slot="combobox-skeleton"]')
		).not.toBeInTheDocument();
		await expect(acme.offsetHeight).toBe(rowHeight);

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
	}
};

// Counts the form's submits and reads the picked state from its data, so a story shows when Enter
// reaches the form and what it sent.
const useSubmissions = () => {
	const [submissions, setSubmissions] = useState<{ count: number; state: string }>();

	const onSubmit = (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		const state = String(new FormData(event.currentTarget).get('state') ?? '');
		setSubmissions(previous => ({ count: (previous?.count ?? 0) + 1, state }));
	};

	const status = submissions
		? `Submitted ${submissions.count}× — state: ${submissions.state || 'none'}`
		: 'Not submitted';

	return { onSubmit, status };
};

/**
 * Inside a form, Enter in an open list picks the highlighted row instead of
 * submitting. The first row is highlighted as soon as the list shows one, so
 * typing a search and pressing Enter picks the top match. With no match, Enter
 * does nothing. Once the list is closed, Enter submits the form as in any input,
 * with no value if none was picked: mark the root `required` to block that.
 *
 * @summary Enter picks the highlighted row while the list is open, submits once closed
 */
export const InsideForm: Story = {
	render: () => {
		const { onSubmit, status } = useSubmissions();

		return (
			<form className="flex flex-col items-start gap-4" onSubmit={onSubmit}>
				<Combobox.Root items={STATES} name="state">
					<Combobox.Input placeholder="Search states" aria-label="State" />
					<Combobox.Content>
						<Combobox.Empty>No matches found</Combobox.Empty>
						<Combobox.List>
							{(state: string) => (
								<Combobox.Item key={state} value={state}>
									{state}
								</Combobox.Item>
							)}
						</Combobox.List>
					</Combobox.Content>
				</Combobox.Root>
				<div className="flex items-center gap-4">
					<Button type="submit">Save</Button>
					{/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- a live region on a paragraph, not a form <output> */}
					<p role="status" className="text-sm text-text-default-base-secondary">
						{status}
					</p>
				</div>
			</form>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const input = canvas.getByRole('combobox', { name: 'State' });
		const status = canvas.getByRole('status');

		await userEvent.click(input);
		await waitFor(() =>
			expect(body.getByRole('option', { name: 'California' })).toHaveAttribute('data-highlighted')
		);
		await userEvent.type(input, 'co');
		await waitFor(() => expect(body.getAllByRole('option')).toHaveLength(2));
		await expect(body.getByRole('option', { name: 'Colorado' })).toHaveAttribute(
			'data-highlighted'
		);

		await userEvent.keyboard('{Enter}');
		await waitFor(() => expect(input).toHaveValue('Colorado'));
		await expect(status).toHaveTextContent('Not submitted');
		await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());

		// With the list closed, Enter is the form's again.
		await userEvent.keyboard('{Enter}');
		await expect(status).toHaveTextContent('Submitted 1× — state: Colorado');

		// Nothing to pick: Enter leaves the query and the list as they are.
		await userEvent.clear(input);
		await userEvent.type(input, 'zz');
		await waitFor(() => expect(body.getByText('No matches found')).toBeVisible());
		await userEvent.keyboard('{Enter}');
		await expect(status).toHaveTextContent('Submitted 1× — state: Colorado');
		await expect(input).toHaveValue('zz');
		await expect(input).toHaveAttribute('aria-expanded', 'true');

		// A modifier leaves Enter to the form, as Base UI does with a row highlighted.
		await userEvent.keyboard('{Meta>}{Enter}{/Meta}');
		await expect(status).toHaveTextContent(/Submitted 2×/);

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
	}
};

/**
 * `autoHighlight={false}` on the root and `submitOnEnter` on the input bring
 * back Base UI's defaults: nothing is highlighted until the arrow keys or the
 * pointer move onto a row, and with no row highlighted, Enter closes the list,
 * drops the typed query and submits the form. A highlighted row is still picked.
 *
 * @summary Enter submits the form when no row is highlighted
 */
export const SubmitOnEnter: Story = {
	render: () => {
		const { onSubmit, status } = useSubmissions();

		return (
			<form className="flex flex-col items-start gap-4" onSubmit={onSubmit}>
				<Combobox.Root items={STATES} name="state" autoHighlight={false}>
					<Combobox.Input submitOnEnter placeholder="Search states" aria-label="State" />
					<Combobox.Content>
						<Combobox.Empty>No matches found</Combobox.Empty>
						<Combobox.List>
							{(state: string) => (
								<Combobox.Item key={state} value={state}>
									{state}
								</Combobox.Item>
							)}
						</Combobox.List>
					</Combobox.Content>
				</Combobox.Root>
				<div className="flex items-center gap-4">
					<Button type="submit">Save</Button>
					{/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- a live region on a paragraph, not a form <output> */}
					<p role="status" className="text-sm text-text-default-base-secondary">
						{status}
					</p>
				</div>
			</form>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const input = canvas.getByRole('combobox', { name: 'State' });
		const status = canvas.getByRole('status');

		await userEvent.click(input);
		await userEvent.type(input, 'co');
		await waitFor(() => expect(body.getAllByRole('option')).toHaveLength(2));

		// The typed query is not a value: the form goes out with no state.
		await userEvent.keyboard('{Enter}');
		await expect(status).toHaveTextContent('Submitted 1× — state: none');
		await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
		await expect(input).not.toHaveValue('Colorado');
	}
};

/**
 * Dropped into a `FieldText`, the input takes the label, the description and
 * the error from the field with nothing wired by hand: `Combobox.Input` reads the
 * same `InputContext` the plain `Input` does. It also points `aria-labelledby`
 * at the label, so the name survives the list opening: Base UI then hides the
 * rest of the page from assistive technology, label included, and a
 * `<label for>` alone would stop naming the input.
 */
export const InsideFieldText: Story = {
	render: () => (
		<FieldText invalid required>
			<Label>Agency</Label>
			<Combobox.Root items={STATES}>
				<Combobox.Input placeholder="Search agencies" />
				<Combobox.Content>
					<Combobox.Empty>No matches found</Combobox.Empty>
					<Combobox.List>
						{(state: string) => (
							<Combobox.Item key={state} value={state}>
								{state}
							</Combobox.Item>
						)}
					</Combobox.List>
				</Combobox.Content>
			</Combobox.Root>
			<Field.Description>The agency this agent will be added to.</Field.Description>
			<Field.Error errors={[{ message: 'Pick an agency from the list' }]} />
		</FieldText>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('combobox', { name: 'Agency' });

		await expect(input).toHaveAttribute('data-slot', 'combobox-input');
		await expect(input).toBeRequired();
		await expect(input).toHaveAttribute('aria-invalid', 'true');
		await expect(input).toHaveAccessibleDescription(
			'The agency this agent will be added to. Pick an agency from the list'
		);

		// Named through a direct reference to the label as well as its `for`. The JS matcher
		// cannot see the `aria-hidden` Base UI sets while open — only a browser's accessibility
		// tree does — so this checks the wiring; the name itself from Chrome stays a manual check.
		const label = canvas.getByText('Agency').closest('label');
		await expect(label).toHaveAttribute('id');
		await expect(input).toHaveAttribute('aria-labelledby', label?.getAttribute('id') ?? '');
		await userEvent.click(input);
		await within(document.body).findByRole('listbox');
		await expect(input).toHaveAccessibleName('Agency');
		await userEvent.keyboard('{Escape}');
		await waitFor(() =>
			expect(within(document.body).queryByRole('listbox')).not.toBeInTheDocument()
		);
	}
};

/**
 * Inside a `Modal`, which is a Radix Dialog. The surface portals to the body, so
 * this checks that the dialog's modal layer neither blocks pointer events on the
 * list nor treats a click in it as a click outside and closes. With a value
 * picked, Escape closes the list, then clears the value, then closes the modal.
 */
export const InsideModal: Story = {
	render: args => (
		<Modal.Root>
			<Modal.Trigger asChild>
				<Button variant="secondary">Assign agency</Button>
			</Modal.Trigger>
			<Modal.Content>
				<Modal.Title>Assign agency</Modal.Title>
				<Modal.Body>
					<Combobox.Root {...args} items={STATES}>
						<Combobox.Input placeholder="Search states" aria-label="Search states" />
						<Combobox.Content>
							<Combobox.Empty>No matches found</Combobox.Empty>
							<Combobox.List>
								{(state: string) => (
									<Combobox.Item key={state} value={state}>
										{state}
									</Combobox.Item>
								)}
							</Combobox.List>
						</Combobox.Content>
					</Combobox.Root>
				</Modal.Body>
			</Modal.Content>
		</Modal.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);

		await userEvent.click(canvas.getByRole('button', { name: /assign agency/i }));
		const dialog = await body.findByRole('dialog', { name: /assign agency/i });
		const input = within(dialog).getByRole('combobox', { name: /search states/i });

		await userEvent.click(input);
		await userEvent.type(input, 'flo');
		const option = await body.findByRole('option', { name: 'Florida' });

		await userEvent.click(option);
		await waitFor(() => expect(input).toHaveValue('Florida'));
		// The dialog must survive the click on the portalled list — still open, not exiting.
		await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
		await expect(dialog).toHaveAttribute('data-state', 'open');

		// With a value picked, each Escape undoes one thing: the list, then the value, then the dialog.
		await userEvent.keyboard('{ArrowDown}');
		await body.findByRole('listbox');
		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
		await expect(input).toHaveValue('Florida');
		await expect(dialog).toHaveAttribute('data-state', 'open');
		await userEvent.keyboard('{Escape}');
		await expect(input).toHaveValue('');
		await expect(dialog).toHaveAttribute('data-state', 'open');
		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(dialog).toHaveAttribute('data-state', 'closed'));
	}
};

/**
 * Regression check, kept out of the manifest: a multi-select inside a `Modal`.
 * Escape on the closed list clears a short query and stops there; on the empty
 * field it closes the modal. Neither touches the selection or calls
 * `onValueChange`.
 *
 * @summary Escape on a closed multi-select keeps the selection
 */
export const InsideModalMultiple: Story = {
	...InsideModal,
	tags: ['!manifest'],
	args: {
		multiple: true,
		defaultValue: ['Colorado', 'Texas'],
		minInputLength: 2,
		onValueChange: fn()
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);

		await userEvent.click(canvas.getByRole('button', { name: /assign agency/i }));
		const dialog = await body.findByRole('dialog', { name: /assign agency/i });
		const input = within(dialog).getByRole('combobox', { name: /search states/i });

		// One character is under the minimum, so the list stays shut with text in the field.
		await userEvent.type(input, 'c');
		await expect(body.queryByRole('listbox')).not.toBeInTheDocument();
		await userEvent.keyboard('{Escape}');
		await expect(input).toHaveValue('');
		await expect(dialog).toHaveAttribute('data-state', 'open');

		await userEvent.type(input, 'xas');
		await expect(await body.findByRole('option', { name: 'Texas' })).toHaveAttribute(
			'aria-selected',
			'true'
		);
		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
		await expect(dialog).toHaveAttribute('data-state', 'open');

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(dialog).toHaveAttribute('data-state', 'closed'));
		await expect(args.onValueChange).not.toHaveBeenCalled();
	}
};

/**
 * Inside a `Popover`. Escape on the open list closes the list only, and the next
 * Escape closes the popover.
 */
export const InsidePopover: Story = {
	render: () => (
		<Popover.Root>
			<Popover.Trigger asChild>
				<Button variant="secondary">Filter by state</Button>
			</Popover.Trigger>
			<Popover.Content aria-label="Filter by state">
				<Combobox.Root items={STATES}>
					<Combobox.Input placeholder="Search states" aria-label="Search states" />
					<Combobox.Content>
						<Combobox.Empty>No matches found</Combobox.Empty>
						<Combobox.List>
							{(state: string) => (
								<Combobox.Item key={state} value={state}>
									{state}
								</Combobox.Item>
							)}
						</Combobox.List>
					</Combobox.Content>
				</Combobox.Root>
			</Popover.Content>
		</Popover.Root>
	),
	play: async ({ canvasElement }) => {
		const body = within(document.body);
		const trigger = within(canvasElement).getByRole('button', { name: /filter by state/i });

		await userEvent.click(trigger);
		const input = await body.findByRole('combobox', { name: /search states/i });
		await userEvent.click(input);
		await body.findByRole('listbox');

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
		await expect(trigger).toHaveAttribute('data-state', 'open');

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(trigger).toHaveAttribute('data-state', 'closed'));
	}
};

/**
 * Inside a `Popover`, with a value picked. Base UI clears the value on an Escape
 * from the closed list, so it takes three: the list, the value, then the popover.
 */
export const InsidePopoverWithValue: Story = {
	render: InsidePopover.render,
	play: async ({ canvasElement }) => {
		const body = within(document.body);
		const trigger = within(canvasElement).getByRole('button', { name: /filter by state/i });

		await userEvent.click(trigger);
		const input = await body.findByRole('combobox', { name: /search states/i });
		await userEvent.click(input);
		await userEvent.click(await body.findByRole('option', { name: 'Texas' }));
		await waitFor(() => expect(input).toHaveValue('Texas'));

		await userEvent.keyboard('{ArrowDown}');
		await body.findByRole('listbox');
		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
		await expect(input).toHaveValue('Texas');

		await userEvent.keyboard('{Escape}');
		await expect(input).toHaveValue('');
		await expect(trigger).toHaveAttribute('data-state', 'open');

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(trigger).toHaveAttribute('data-state', 'closed'));
	}
};

/**
 * Inside a `Modal`, with no `Empty`. When nothing matches there is no list to
 * close, so Base UI lets the first Escape through and it closes the modal.
 */
export const InsideModalWithoutEmpty: Story = {
	render: () => (
		<Modal.Root>
			<Modal.Trigger asChild>
				<Button variant="secondary">Assign agency</Button>
			</Modal.Trigger>
			<Modal.Content>
				<Modal.Title>Assign agency</Modal.Title>
				<Modal.Body>
					<Combobox.Root items={STATES}>
						<Combobox.Input placeholder="Search states" aria-label="Search states" />
						<Combobox.Content>
							<Combobox.List>
								{(state: string) => (
									<Combobox.Item key={state} value={state}>
										{state}
									</Combobox.Item>
								)}
							</Combobox.List>
						</Combobox.Content>
					</Combobox.Root>
				</Modal.Body>
			</Modal.Content>
		</Modal.Root>
	),
	play: async ({ canvasElement }) => {
		const body = within(document.body);

		await userEvent.click(within(canvasElement).getByRole('button', { name: /assign agency/i }));
		const dialog = await body.findByRole('dialog', { name: /assign agency/i });
		const input = within(dialog).getByRole('combobox', { name: /search states/i });

		await userEvent.type(input, 'zzz');
		await expect(body.queryByRole('option')).not.toBeInTheDocument();
		await expect(document.querySelector('[data-slot="combobox-content"]')).not.toBeVisible();

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(dialog).toHaveAttribute('data-state', 'closed'));
	}
};
