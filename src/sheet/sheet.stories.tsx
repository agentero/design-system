import { useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Sheet } from '.';
import { Button } from '../button';
import { Select } from '../select';

/**
 * Sheet is a side panel built on Radix UI Dialog: `Root` owns the open state,
 * `Content` is the panel floating 1rem from the right edge, and
 * `Header`/`Title`/`Description`/`Body`/`Footer` structure it. Close it with
 * `Escape`, the X button in the header, a click on the overlay, or a
 * `Sheet.Close asChild` around your own button.
 *
 * `Root` also takes `modal={false}` for a panel the user works next to: no
 * overlay, and the page behind it stays usable.
 */
const meta = {
	title: 'Components/Sheet',
	component: Sheet.Root,
	subcomponents: {
		'Sheet.Trigger': Sheet.Trigger,
		'Sheet.Content': Sheet.Content,
		'Sheet.Header': Sheet.Header,
		'Sheet.Title': Sheet.Title,
		'Sheet.Description': Sheet.Description,
		'Sheet.Body': Sheet.Body,
		'Sheet.Footer': Sheet.Footer,
		'Sheet.Close': Sheet.Close
	},
	tags: ['autodocs']
} satisfies Meta<typeof Sheet.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Trigger-driven sheet with a title, a description, content and footer
 * actions. Open it, then close it with the X button in the header.
 *
 * @summary Side panel opened from a trigger, with header, body and footer
 */
export const Default: Story = {
	render: () => (
		<Sheet.Root>
			<Sheet.Trigger asChild>
				<Button variant="secondary">View contracts</Button>
			</Sheet.Trigger>
			<Sheet.Content>
				<Sheet.Header>
					<Sheet.Title>Contracts</Sheet.Title>
					<Sheet.Description>Harbor Insurance Group</Sheet.Description>
				</Sheet.Header>
				<Sheet.Body>
					<p>Three contracts are active for this agency. The oldest renews on March 1.</p>
				</Sheet.Body>
				<Sheet.Footer>
					<Sheet.Close asChild>
						<Button variant="ghost">Cancel</Button>
					</Sheet.Close>
					<Button variant="primary">Add contract</Button>
				</Sheet.Footer>
			</Sheet.Content>
		</Sheet.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);

		await userEvent.click(canvas.getByRole('button', { name: 'View contracts' }));

		const sheet = await body.findByRole('dialog', { name: 'Contracts' });
		await waitFor(() => expect(sheet).toBeVisible());
		await expect(sheet).toHaveAccessibleDescription('Harbor Insurance Group');
		await expect(body.getByRole('region', { name: 'Contracts' })).toBeVisible();

		await userEvent.click(body.getByRole('button', { name: 'Close' }));
		await waitFor(() => expect(body.queryByRole('dialog')).not.toBeInTheDocument());
	}
};

/**
 * Without `Sheet.Description` the title sits alone in the header, and without
 * `Sheet.Footer` the body runs to the bottom of the panel.
 *
 * @summary Sheet with only a title and a body
 */
export const TitleOnly: Story = {
	render: () => (
		<Sheet.Root>
			<Sheet.Trigger asChild>
				<Button variant="secondary">Open changelog</Button>
			</Sheet.Trigger>
			<Sheet.Content>
				<Sheet.Header>
					<Sheet.Title>Changelog</Sheet.Title>
				</Sheet.Header>
				<Sheet.Body>
					<p>Bulk appointments now support every tier.</p>
				</Sheet.Body>
			</Sheet.Content>
		</Sheet.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);

		await userEvent.click(canvas.getByRole('button', { name: 'Open changelog' }));
		const sheet = await body.findByRole('dialog', { name: 'Changelog' });
		await waitFor(() => expect(sheet).toBeVisible());

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByRole('dialog')).not.toBeInTheDocument());
	}
};

/**
 * Controlled with `open`/`onOpenChange`, the usual pattern for a sheet showing
 * the detail of a selected row: the selection opens it and closing it clears
 * the selection.
 *
 * @summary Sheet whose open state lives in the consumer
 */
export const Controlled: Story = {
	render: () => {
		const [selected, setSelected] = useState<string | null>(null);

		return (
			<>
				<Button variant="secondary" onClick={() => setSelected('Openly')}>
					Open Openly
				</Button>
				<Sheet.Root open={!!selected} onOpenChange={isOpen => !isOpen && setSelected(null)}>
					<Sheet.Content>
						<Sheet.Header>
							<Sheet.Title>{selected}</Sheet.Title>
							<Sheet.Description>Appointment status</Sheet.Description>
						</Sheet.Header>
						<Sheet.Body>
							<p>Appointed in California since June.</p>
						</Sheet.Body>
					</Sheet.Content>
				</Sheet.Root>
			</>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);

		await userEvent.click(canvas.getByRole('button', { name: 'Open Openly' }));
		const sheet = await body.findByRole('dialog', { name: 'Openly' });
		await waitFor(() => expect(sheet).toBeVisible());

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByRole('dialog')).not.toBeInTheDocument());
	}
};

/**
 * With `modal={false}` there is no overlay and the page behind the sheet stays
 * usable: a click on it reaches the page and leaves the sheet open. It closes
 * from its X button, `Escape` or the consumer's state, and closing it leaves
 * focus on the page where the user was working.
 *
 * @summary Non-modal sheet the user works next to
 */
export const NonModal: Story = {
	render: () => {
		const [count, setCount] = useState(0);

		return (
			<div className="flex gap-2">
				<Sheet.Root modal={false}>
					<Sheet.Trigger asChild>
						<Button variant="secondary">Open detail</Button>
					</Sheet.Trigger>
					<Sheet.Content>
						<Sheet.Header>
							<Sheet.Title>Row detail</Sheet.Title>
						</Sheet.Header>
						<Sheet.Body>
							<p>The list behind this panel stays usable.</p>
						</Sheet.Body>
					</Sheet.Content>
				</Sheet.Root>
				<Button variant="ghost" onClick={() => setCount(count + 1)}>
					Next row ({count})
				</Button>
			</div>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);

		await userEvent.click(canvas.getByRole('button', { name: 'Open detail' }));
		const sheet = await body.findByRole('dialog', { name: 'Row detail' });
		await waitFor(() => expect(sheet).toBeVisible());

		await userEvent.click(canvas.getByRole('button', { name: 'Next row (0)' }));
		const nextRow = canvas.getByRole('button', { name: 'Next row (1)' });
		await expect(nextRow).toBeVisible();
		await expect(sheet).toBeVisible();

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByRole('dialog')).not.toBeInTheDocument());
		await expect(nextRow).toHaveFocus();
	}
};

/**
 * Long content scrolls inside `Sheet.Body` while the header and the footer
 * actions stay in place.
 *
 * @summary Scrolling body with the header and footer kept in sight
 */
export const LongContent: Story = {
	render: () => (
		<Sheet.Root>
			<Sheet.Trigger asChild>
				<Button variant="secondary">View history</Button>
			</Sheet.Trigger>
			<Sheet.Content>
				<Sheet.Header>
					<Sheet.Title>Status history</Sheet.Title>
					<Sheet.Description>Openly · California</Sheet.Description>
				</Sheet.Header>
				<Sheet.Body className="flex flex-col gap-4">
					{Array.from({ length: 30 }, (_, index) => (
						<p key={index}>
							Status changed to {index % 2 ? 'In review' : 'Submitted'} on day {index + 1}.
						</p>
					))}
				</Sheet.Body>
				<Sheet.Footer>
					<Sheet.Close asChild>
						<Button variant="primary">Done</Button>
					</Sheet.Close>
				</Sheet.Footer>
			</Sheet.Content>
		</Sheet.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);

		await userEvent.click(canvas.getByRole('button', { name: 'View history' }));
		const sheet = await body.findByRole('dialog', { name: 'Status history' });
		await waitFor(() => expect(sheet).toBeVisible());

		const region = body.getByRole('region', { name: 'Status history' });
		await expect(region.scrollHeight).toBeGreaterThan(region.clientHeight);
		await expect(within(sheet).getByRole('button', { name: 'Done' })).toBeVisible();
	}
};

/**
 * `onEscapeKeyDown` on `Sheet.Content` can keep `Escape` for the content: here
 * it cancels an edit in progress, and only the next `Escape` closes the sheet.
 *
 * @summary Escape cancels an edit before it closes the sheet
 */
export const EscapeCancelsEdit: Story = {
	render: () => {
		const [isEditing, setIsEditing] = useState(false);

		return (
			<Sheet.Root>
				<Sheet.Trigger asChild>
					<Button variant="secondary">Edit status</Button>
				</Sheet.Trigger>
				<Sheet.Content
					onEscapeKeyDown={event => {
						if (!isEditing) return;
						event.preventDefault();
						setIsEditing(false);
					}}>
					<Sheet.Header>
						<Sheet.Title>Appointment status</Sheet.Title>
					</Sheet.Header>
					<Sheet.Body>
						{isEditing ? (
							<Select.Root defaultValue="appointed">
								<Select.Trigger aria-label="Status" />
								<Select.Content>
									<Select.Item value="appointed">Appointed</Select.Item>
									<Select.Item value="declined">Declined</Select.Item>
								</Select.Content>
							</Select.Root>
						) : (
							<Button variant="secondary" onClick={() => setIsEditing(true)}>
								Change status
							</Button>
						)}
					</Sheet.Body>
				</Sheet.Content>
			</Sheet.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);

		await userEvent.click(canvas.getByRole('button', { name: 'Edit status' }));
		const sheet = await body.findByRole('dialog', { name: 'Appointment status' });
		await waitFor(() => expect(sheet).toBeVisible());

		await userEvent.click(body.getByRole('button', { name: 'Change status' }));
		const status = body.getByRole('combobox', { name: 'Status' });
		// A focused combobox takes the Escape first, and the sheet has to be able to cancel the one it hands back.
		status.focus();
		await expect(status).toHaveFocus();

		await userEvent.keyboard('{Escape}');
		await expect(body.getByRole('button', { name: 'Change status' })).toBeVisible();
		// Its state rather than its visibility: a closing sheet stays visible until its animation ends.
		await expect(sheet).toHaveAttribute('data-state', 'open');

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByRole('dialog')).not.toBeInTheDocument());
	}
};
