import { ChangeEvent, useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fireEvent, fn, userEvent, waitFor, within } from 'storybook/test';

import { Button } from '../button';
import { DEBOUNCE_TIME } from './constants';
import { DebouncedInputSearch } from './debounced-input-search';
import { PendingSearchProvider, useDiscardPendingSearch } from './pending-search';

/**
 * DebouncedInputSearch is an `InputSearch` for filters that are expensive to
 * run. Keystrokes show up at once, but `onChange` fires only once the user
 * pauses for 300ms, with the last change event. It is always controlled:
 * `value` and `onChange` are required, and the field follows a `value`
 * changed from outside.
 */
const meta = {
	title: 'Components/DebouncedInputSearch',
	component: DebouncedInputSearch,
	subcomponents: { PendingSearchProvider },
	tags: ['autodocs'],
	argTypes: {
		// Each story keeps the query in its own state, as a page would.
		value: { control: false },
		size: {
			control: 'radio',
			options: ['sm', 'md', 'lg']
		},
		placeholder: { control: 'text' },
		isLoading: { control: 'boolean' },
		disabled: { control: 'boolean' },
		readOnly: { control: 'boolean' },
		'aria-invalid': { control: 'boolean' }
	},
	args: {
		'aria-label': 'Search agencies',
		value: '',
		onChange: fn((event: ChangeEvent<HTMLInputElement>) => event.target.value)
	},
	decorators: [
		Story => (
			<div style={{ maxWidth: '24rem' }}>
				<Story />
			</div>
		)
	]
} satisfies Meta<typeof DebouncedInputSearch>;

export default meta;

type Story = StoryObj<typeof meta>;

// The spy returns `event.target.value` as it was when `onChange` ran: the
// target is the live input, so reading it later would only show its current value.
const calls = (onChange: unknown) =>
	(onChange as ReturnType<typeof fn>).mock.results.map(r => r.value);

/**
 * A page filtering by a query it owns, shown below the field. Typing shows up
 * in the field at once; `onChange` arrives once the user pauses, with the
 * whole text in `event.target.value`, and only then does the query below
 * change. Clearing the field goes through the same delay.
 *
 * @summary Controlled query reported once the user stops typing
 */
export const Default: Story = {
	render: function Render(args) {
		const [query, setQuery] = useState(args.value);

		return (
			<div style={{ display: 'grid', gap: '1rem' }}>
				<DebouncedInputSearch
					{...args}
					value={query}
					onChange={event => {
						setQuery(event.target.value);
						args.onChange(event);
					}}
				/>
				<output>Filtering by: {query}</output>
			</div>
		);
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('searchbox', { name: 'Search agencies' });

		// Four keystrokes, one call: only the gap between keys has to stay under
		// the delay, not the whole sequence.
		await userEvent.type(input, 'Acme');
		await expect(input).toHaveValue('Acme');

		await waitFor(() => expect(args.onChange).toHaveBeenCalledTimes(1));
		await expect(calls(args.onChange)).toEqual(['Acme']);
		await expect(canvas.getByRole('status')).toHaveTextContent('Filtering by: Acme');

		await userEvent.click(canvas.getByRole('button', { name: 'Clear search' }));
		await expect(input).toHaveValue('');

		await waitFor(() => expect(args.onChange).toHaveBeenCalledTimes(2));
		await expect(calls(args.onChange)).toEqual(['Acme', '']);
		await expect(canvas.getByRole('status')).toHaveTextContent(/^Filtering by:$/);
	}
};

/**
 * The field follows `value` when the page changes it from outside, here a
 * saved search applied with a button: nothing is being typed, so the new
 * query replaces the text.
 *
 * @summary Field following a value changed from outside while idle
 */
export const ExternalValue: Story = {
	render: function Render(args) {
		const [query, setQuery] = useState('Acme');

		return (
			<div style={{ display: 'grid', gap: '1rem' }}>
				<DebouncedInputSearch
					{...args}
					value={query}
					onChange={event => {
						setQuery(event.target.value);
						args.onChange(event);
					}}
				/>
				<Button variant="secondary" size="sm" onClick={() => setQuery('Travelers')}>
					Apply saved search
				</Button>
				<output>Filtering by: {query}</output>
			</div>
		);
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('searchbox', { name: 'Search agencies' });

		await expect(input).toHaveValue('Acme');
		await userEvent.click(canvas.getByRole('button', { name: 'Apply saved search' }));
		await expect(input).toHaveValue('Travelers');
		await expect(canvas.getByRole('status')).toHaveTextContent('Filtering by: Travelers');
		await expect(args.onChange).not.toHaveBeenCalled();
	}
};

/**
 * A `value` that changes from outside while the user is still typing does not
 * overwrite the text. The page gets what was typed once the user pauses, and
 * the field keeps showing it.
 *
 * @summary Typing in progress wins over a value changed from outside
 */
export const TypingWins: Story = {
	// Runs as a test only: by hand, clicking the button always takes longer than
	// the delay, so nothing is pending and the field follows the new value.
	tags: ['!dev', '!autodocs', '!manifest'],
	render: function Render(args) {
		const [query, setQuery] = useState('');

		return (
			<div style={{ display: 'grid', gap: '1rem' }}>
				<DebouncedInputSearch
					{...args}
					value={query}
					onChange={event => {
						setQuery(event.target.value);
						args.onChange(event);
					}}
				/>
				<Button variant="secondary" size="sm" onClick={() => setQuery('Travelers')}>
					Apply saved search
				</Button>
			</div>
		);
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('searchbox', { name: 'Search agencies' });

		// Typing and the outside change run in the same task, so the delay cannot
		// run out between them however slow the runner is.
		fireEvent.change(input, { target: { value: 'Acme' } });
		canvas.getByRole('button', { name: 'Apply saved search' }).click();
		await expect(input).toHaveValue('Acme');

		await waitFor(() => expect(args.onChange).toHaveBeenCalledTimes(1));
		await expect(calls(args.onChange)).toEqual(['Acme']);
		await expect(input).toHaveValue('Acme');
	}
};

const ApplyViewButton = ({ onApply }: { onApply: () => void }) => {
	const discardPendingSearch = useDiscardPendingSearch();

	return (
		<Button
			variant="secondary"
			size="sm"
			onClick={() => {
				discardPendingSearch();
				onApply();
			}}>
			Apply saved view
		</Button>
	);
};

/**
 * A saved view replaces the whole filter, so the button that applies it calls
 * `useDiscardPendingSearch` first. A query typed right before the click is
 * dropped: `onChange` never fires for it and the field shows the view's search.
 * The button and the field share a `PendingSearchProvider`, which a
 * `DataTable.ToolBar` already includes.
 *
 * @summary Saved view that discards the query still being typed
 */
export const DiscardPendingSearch: Story = {
	render: function Render(args) {
		const [query, setQuery] = useState('');

		return (
			<PendingSearchProvider>
				<div style={{ display: 'grid', gap: '1rem' }}>
					<DebouncedInputSearch
						{...args}
						value={query}
						onChange={event => {
							setQuery(event.target.value);
							args.onChange(event);
						}}
					/>
					<ApplyViewButton onApply={() => setQuery('Travelers')} />
					<output>Filtering by: {query}</output>
				</div>
			</PendingSearchProvider>
		);
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('searchbox', { name: 'Search agencies' });
		const applyView = canvas.getByRole('button', { name: 'Apply saved view' });

		// Typing and the click run in the same task, so the delay cannot run out
		// between them however slow the runner is.
		fireEvent.change(input, { target: { value: 'Acme' } });
		applyView.click();
		await waitFor(() => expect(input).toHaveValue('Travelers'));

		// The view's search is already the query, so `value` does not change.
		fireEvent.change(input, { target: { value: 'Acme' } });
		applyView.click();
		await waitFor(() => expect(input).toHaveValue('Travelers'));

		await new Promise(resolve => setTimeout(resolve, DEBOUNCE_TIME * 2));
		await expect(args.onChange).not.toHaveBeenCalled();
		await expect(canvas.getByRole('status')).toHaveTextContent('Filtering by: Travelers');
	}
};

/**
 * Discarding while the page has not caught up with earlier queries. With
 * nothing pending the field keeps the text it already sent; with a query
 * pending it goes back to `value`, and a view that searches for one of the
 * texts in flight still shows.
 *
 * @summary Discarding while earlier queries are in flight
 */
export const DiscardWithQueriesInFlight: Story = {
	tags: ['!dev', '!autodocs', '!manifest'],
	render: function Render(args) {
		const [query, setQuery] = useState('');

		return (
			<PendingSearchProvider>
				<div style={{ display: 'grid', gap: '1rem' }}>
					<DebouncedInputSearch {...args} value={query} />
					<ApplyViewButton onApply={() => {}} />
					<Button variant="secondary" size="sm" onClick={() => setQuery('ab')}>
						Settle on the view
					</Button>
				</div>
			</PendingSearchProvider>
		);
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('searchbox', { name: 'Search agencies' });
		const applyView = canvas.getByRole('button', { name: 'Apply saved view' });

		await userEvent.type(input, 'ab{Enter}');
		await userEvent.type(input, 'c{Enter}');
		await userEvent.click(applyView);
		await expect(input).toHaveValue('abc');

		fireEvent.change(input, { target: { value: 'abcd' } });
		applyView.click();
		await waitFor(() => expect(input).toHaveValue(''));

		await userEvent.click(canvas.getByRole('button', { name: 'Settle on the view' }));
		await expect(input).toHaveValue('ab');

		await new Promise(resolve => setTimeout(resolve, DEBOUNCE_TIME * 2));
		await expect(calls(args.onChange)).toEqual(['ab', 'abc']);
	}
};

/**
 * A page that keeps the query in the URL answers each `onChange` with a
 * navigation, and an earlier one can settle after the user has sent newer text.
 * Its `value` is the echo of an older query: the field keeps the newer text, and
 * still follows a value changed from outside once the echoes are in, or once a
 * value from outside has replaced navigations that never settle.
 *
 * @summary A late echo of an earlier query never shows over newer text
 */
export const LateEcho: Story = {
	tags: ['!dev', '!autodocs', '!manifest'],
	render: function Render(args) {
		const [query, setQuery] = useState('');
		// The navigations started by `onChange`, oldest first, settled by hand.
		const [navigations, setNavigations] = useState<string[]>([]);

		return (
			<div style={{ display: 'grid', gap: '1rem' }}>
				<DebouncedInputSearch
					{...args}
					value={query}
					onChange={event => {
						const text = event.target.value;
						setNavigations(pending => [...pending, text]);
						args.onChange(event);
					}}
				/>
				<Button
					variant="secondary"
					size="sm"
					onClick={() => {
						const [next, ...rest] = navigations;
						if (next === undefined) return;
						setNavigations(rest);
						setQuery(next);
					}}>
					Settle next navigation
				</Button>
				<Button variant="secondary" size="sm" onClick={() => setNavigations([])}>
					Drop pending navigations
				</Button>
				<Button variant="secondary" size="sm" onClick={() => setQuery('')}>
					Reset filters
				</Button>
				<Button variant="secondary" size="sm" onClick={() => setQuery('ab')}>
					Apply saved search
				</Button>
			</div>
		);
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('searchbox', { name: 'Search agencies' });
		const settle = canvas.getByRole('button', { name: 'Settle next navigation' });
		const applySaved = canvas.getByRole('button', { name: 'Apply saved search' });

		await userEvent.type(input, 'ab{Enter}');
		await userEvent.type(input, 'c{Enter}');
		await expect(calls(args.onChange)).toEqual(['ab', 'abc']);

		await userEvent.click(settle);
		await expect(input).toHaveValue('abc');

		await userEvent.click(settle);
		await expect(input).toHaveValue('abc');

		// The saved search equals a text sent earlier, so it only shows once that echo is answered.
		await userEvent.click(applySaved);
		await expect(input).toHaveValue('ab');

		await userEvent.clear(input);
		await userEvent.type(input, 'ab{Enter}');
		await userEvent.type(input, 'c{Enter}');
		await userEvent.click(canvas.getByRole('button', { name: 'Drop pending navigations' }));
		await userEvent.click(canvas.getByRole('button', { name: 'Reset filters' }));
		await expect(input).toHaveValue('');

		// Neither navigation settled, and the reset replaced both.
		await userEvent.click(applySaved);
		await expect(input).toHaveValue('ab');
	}
};

/**
 * Pressing Enter reports the text at once instead of waiting for the pause.
 *
 * @summary Enter reports the pending query without waiting
 */
export const SubmitOnEnter: Story = {
	render: function Render(args) {
		const [query, setQuery] = useState(args.value);

		return (
			<div style={{ display: 'grid', gap: '1rem' }}>
				<DebouncedInputSearch
					{...args}
					value={query}
					onChange={event => {
						setQuery(event.target.value);
						args.onChange(event);
					}}
				/>
				<output>Filtering by: {query}</output>
			</div>
		);
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('searchbox', { name: 'Search agencies' });

		await userEvent.type(input, 'Acme{Enter}');
		await expect(calls(args.onChange)).toEqual(['Acme']);
		await expect(canvas.getByRole('status')).toHaveTextContent('Filtering by: Acme');
	}
};

/**
 * When the field unmounts with a call pending, here because the panel holding
 * it closes, the call is dropped: on a client-side navigation the page is
 * leaving, and an `onChange` that writes the query to the URL would send it back.
 *
 * @summary Pending query dropped when the field unmounts
 */
export const DiscardOnUnmount: Story = {
	tags: ['!dev', '!autodocs', '!manifest'],
	render: function Render(args) {
		const [open, setOpen] = useState(true);

		return (
			<div style={{ display: 'grid', gap: '1rem' }}>
				{open && <DebouncedInputSearch {...args} />}
				<Button variant="secondary" size="sm" onClick={() => setOpen(false)}>
					Close filters
				</Button>
			</div>
		);
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);

		await userEvent.type(canvas.getByRole('searchbox', { name: 'Search agencies' }), 'Acme');
		await userEvent.click(canvas.getByRole('button', { name: 'Close filters' }));
		await expect(canvas.queryByRole('searchbox')).not.toBeInTheDocument();

		await new Promise(resolve => setTimeout(resolve, DEBOUNCE_TIME * 2));
		await expect(args.onChange).not.toHaveBeenCalled();
	}
};
