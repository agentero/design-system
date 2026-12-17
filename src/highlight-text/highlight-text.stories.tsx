import { useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Combobox } from '../combobox';
import { HighlightText } from './highlight-text';

const ADDRESSES = [
	'123 Main Street, Springfield, IL',
	'456 Maine Avenue, Portland, ME',
	'789 Mainsail Drive, Naples, FL',
	'12 Ocean Boulevard, Miami, FL'
];

const getMatches = (canvasElement: HTMLElement) =>
	[...canvasElement.querySelectorAll('[data-slot="highlight-text-match"]')].map(
		match => match.textContent
	);

/**
 * HighlightText renders a string with the parts that match the user's search
 * in semibold. Pass the `query` to match its words, or the `ranges` a search
 * service already returned. Use it inside Combobox and Autocomplete items.
 */
const meta = {
	title: 'Components/HighlightText',
	component: HighlightText,
	tags: ['autodocs'],
	argTypes: {
		text: { control: 'text' },
		query: { control: 'text' },
		ranges: { control: 'object' }
	},
	args: {
		text: '123 Main Street, Springfield, IL',
		query: 'main spring'
	}
} satisfies Meta<typeof HighlightText>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Each word of the query is matched on its own and without regard to case,
 * anywhere in the text.
 *
 * @summary Words of the query marked in semibold
 */
export const Default: Story = {
	play: async ({ canvasElement }) => {
		const matches = canvasElement.querySelectorAll<HTMLElement>(
			'[data-slot="highlight-text-match"]'
		);

		await expect(getMatches(canvasElement)).toEqual(['Main', 'Spring']);
		await expect(matches[0]?.tagName).toBe('MARK');
		await expect(getComputedStyle(matches[0]!).fontWeight).toBe('600');
		await expect(getComputedStyle(matches[0]!).backgroundColor).toBe('rgba(0, 0, 0, 0)');
		await expect(canvasElement.querySelector('[data-slot="highlight-text"]')).toHaveTextContent(
			'123 Main Street, Springfield, IL'
		);
	}
};

/**
 * `ranges` marks the exact stretches a search service reports, such as Google
 * Places' `main_text_matched_substrings`, and takes precedence over `query`.
 *
 * @summary Exact match ranges from a search service
 */
export const WithRanges: Story = {
	args: {
		text: '123 Main Street',
		query: undefined,
		ranges: [
			{ offset: 0, length: 3 },
			{ offset: 4, length: 4 }
		]
	},
	play: async ({ canvasElement }) => {
		await expect(getMatches(canvasElement)).toEqual(['123', 'Main']);
	}
};

/**
 * With no match, or no query, the text renders as is.
 *
 * @summary Plain text when nothing matches
 */
export const NoMatch: Story = {
	args: { query: 'ocean' },
	play: async ({ canvasElement }) => {
		await expect(getMatches(canvasElement)).toEqual([]);
		await expect(canvasElement.querySelector('[data-slot="highlight-text"]')).toHaveTextContent(
			'123 Main Street, Springfield, IL'
		);
	}
};

/**
 * Inside the items of a Combobox: each suggestion marks what the user typed.
 *
 * @summary Suggestions in a Combobox with the typed text marked
 */
export const InCombobox: Story = {
	render: function Render() {
		const [query, setQuery] = useState('');

		return (
			<div className="w-96">
				<Combobox.Root items={ADDRESSES} onInputValueChange={setQuery}>
					<Combobox.Input placeholder="Search an address" aria-label="Address" />
					<Combobox.Content>
						<Combobox.Empty>No addresses found</Combobox.Empty>
						<Combobox.List>
							{(address: string) => (
								<Combobox.Item key={address} value={address}>
									<HighlightText text={address} query={query} />
								</Combobox.Item>
							)}
						</Combobox.List>
					</Combobox.Content>
				</Combobox.Root>
			</div>
		);
	},
	play: async ({ canvasElement }) => {
		const body = within(document.body);

		await userEvent.type(within(canvasElement).getByRole('combobox', { name: 'Address' }), 'main');
		await waitFor(() => expect(body.getAllByRole('option')).toHaveLength(3));

		const options = body.getAllByRole('option');
		await expect(options[0]).toHaveAccessibleName('123 Main Street, Springfield, IL');
		await expect(getMatches(document.body)).toEqual(['Main', 'Main', 'Main']);
	}
};
