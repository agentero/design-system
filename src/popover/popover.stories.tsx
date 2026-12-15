import { useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Popover } from '.';
import { Button } from '../button';
import { Modal } from '../modal';

/**
 * Popover is a non-modal floating surface anchored to a trigger, used for
 * rich interactive overlays such as forms, filters, and pickers. Compose it
 * from `Root` / `Trigger` / `Content`, plus optional `Anchor` and `Close`.
 * Built on Radix UI's Popover primitive, so focus management, dismissal, and
 * collision detection come for free.
 */
const meta = {
	title: 'Components/Popover',
	component: Popover.Root,
	subcomponents: {
		'Popover.Trigger': Popover.Trigger,
		'Popover.Anchor': Popover.Anchor,
		'Popover.Close': Popover.Close,
		'Popover.Portal': Popover.Portal,
		'Popover.Content': Popover.Content
	},
	tags: ['autodocs'],
	decorators: [
		Story => (
			<div className="flex min-h-60 items-center justify-center p-10">
				<Story />
			</div>
		)
	]
} satisfies Meta<typeof Popover.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * A minimal Popover: a trigger button that reveals a short text surface on
 * click and dismisses on outside click or Escape.
 *
 * @summary Basic click-to-open popover surface
 */
export const Default: Story = {
	render: () => (
		<Popover.Root>
			<Popover.Trigger asChild>
				<Button variant="secondary">Open popover</Button>
			</Popover.Trigger>
			<Popover.Content>
				<p className="text-sm text-text-default-base-primary">
					This carrier is appointed for 3 lines of business.
				</p>
			</Popover.Content>
		</Popover.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const trigger = canvas.getByRole('button', { name: /open popover/i });

		await expect(body.queryByText(/3 lines of business/i)).not.toBeInTheDocument();

		await userEvent.click(trigger);

		const content = await body.findByText(/3 lines of business/i);
		await expect(content).toBeInTheDocument();
		await expect(content.closest('[data-slot="popover-content"]')).toHaveAttribute(
			'data-state',
			'open'
		);

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByText(/3 lines of business/i)).not.toBeInTheDocument());
	}
};

/**
 * Closing the popover from inside hands focus back to its trigger. After a
 * pointer close the trigger takes focus without a focus ring; after Escape the
 * ring shows, so a keyboard user can see where focus went.
 *
 * @summary Focus returns to the trigger, with a ring only after a keyboard close
 */
export const FocusReturn: Story = {
	render: () => (
		<div className="flex gap-4">
			<Popover.Root>
				<Popover.Trigger asChild>
					<Button variant="secondary">Carrier details</Button>
				</Popover.Trigger>
				<Popover.Content>
					<div className="flex flex-col items-start gap-2">
						<p className="text-sm text-text-default-base-primary">Appointed in 12 states.</p>
						<Popover.Close asChild>
							<Button size="xs" variant="tertiary">
								Done
							</Button>
						</Popover.Close>
					</div>
				</Popover.Content>
			</Popover.Root>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const trigger = canvas.getByRole('button', { name: 'Carrier details' });

		await userEvent.click(trigger);
		await body.findByText('Appointed in 12 states.');
		await userEvent.click(body.getByRole('button', { name: 'Done' }));
		await waitFor(() =>
			expect(body.queryByText('Appointed in 12 states.')).not.toBeInTheDocument()
		);
		await expect(trigger).toHaveFocus();
		await expect(trigger.matches(':focus-visible')).toBe(false);

		await userEvent.keyboard('{Enter}');
		await body.findByText('Appointed in 12 states.');
		await userEvent.keyboard('{Escape}');
		await waitFor(() =>
			expect(body.queryByText('Appointed in 12 states.')).not.toBeInTheDocument()
		);
		await expect(trigger).toHaveFocus();
		await expect(trigger.matches(':focus-visible')).toBe(true);
	}
};

/**
 * Clicking a field outside closes the popover and leaves focus in that field:
 * Radix does not move focus back to the trigger, and the field gets no extra
 * blur.
 *
 * @summary Clicking a field outside keeps focus in that field
 */
export const CloseIntoField: Story = {
	render: () => {
		const [blurCount, setBlurCount] = useState(0);
		return (
			<div className="flex items-center gap-4">
				<Popover.Root>
					<Popover.Trigger asChild>
						<Button variant="secondary">Carrier details</Button>
					</Popover.Trigger>
					<Popover.Content>
						<p className="text-sm text-text-default-base-primary">Appointed in 12 states.</p>
					</Popover.Content>
				</Popover.Root>
				<input aria-label="Agency name" onBlur={() => setBlurCount(count => count + 1)} />
				<span>Blurred {blurCount} times</span>
			</div>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const field = canvas.getByRole('textbox', { name: 'Agency name' });

		await userEvent.click(canvas.getByRole('button', { name: 'Carrier details' }));
		await body.findByText('Appointed in 12 states.');
		await userEvent.click(field);
		await waitFor(() =>
			expect(body.queryByText('Appointed in 12 states.')).not.toBeInTheDocument()
		);
		await new Promise(resolve => setTimeout(resolve, 50));
		await expect(field).toHaveFocus();
		await expect(canvas.getByText('Blurred 0 times')).toBeInTheDocument();
	}
};

/**
 * `side` sets the preferred placement; Radix flips it on viewport collision.
 *
 * @summary Popover placement on each of the four sides
 */
export const Sides: Story = {
	render: () => (
		<div className="grid grid-cols-2 gap-6">
			{(['top', 'right', 'bottom', 'left'] as const).map(side => (
				<Popover.Root key={side}>
					<Popover.Trigger asChild>
						<Button variant="secondary">{side}</Button>
					</Popover.Trigger>
					<Popover.Content side={side}>
						<p className="text-sm text-text-default-base-primary">Opens on {side}</p>
					</Popover.Content>
				</Popover.Root>
			))}
		</div>
	)
};

/**
 * Rich interactive content — the primary reason to reach for a Popover over a
 * Tooltip. A `Close` inside the surface dismisses it after submitting.
 *
 * @summary Popover holding an interactive form with a `Close` action
 */
export const WithForm: Story = {
	render: () => (
		<Popover.Root>
			<Popover.Trigger asChild>
				<Button variant="secondary">Rename</Button>
			</Popover.Trigger>
			<Popover.Content align="start">
				<div className="flex flex-col gap-3">
					<label className="flex flex-col gap-1 text-sm text-text-default-base-primary">
						New name
						<input
							type="text"
							defaultValue="Untitled"
							className="rounded-md border border-border-default-base-primary px-2 py-1 text-sm"
						/>
					</label>
					<Popover.Close asChild>
						<Button variant="primary" size="sm">
							Save
						</Button>
					</Popover.Close>
				</div>
			</Popover.Content>
		</Popover.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);

		await userEvent.click(canvas.getByRole('button', { name: /rename/i }));

		const input = await body.findByRole('textbox');
		await expect(input).toBeInTheDocument();

		await userEvent.click(body.getByRole('button', { name: /save/i }));
		await waitFor(() => expect(body.queryByRole('textbox')).not.toBeInTheDocument());
	}
};

/**
 * `Anchor` positions the Content against an element other than the Trigger —
 * useful when the visual anchor differs from the toggle button.
 *
 * @summary Popover positioned against a separate `Anchor` element
 */
export const WithAnchor: Story = {
	render: () => (
		<Popover.Root>
			<div className="flex flex-col items-center gap-4">
				<Popover.Anchor className="rounded-md border border-border-default-base-primary px-4 py-2 text-sm text-text-default-base-secondary">
					Anchored here
				</Popover.Anchor>
				<Popover.Trigger asChild>
					<Button variant="secondary">Toggle from below</Button>
				</Popover.Trigger>
			</div>
			<Popover.Content side="top">
				<p className="text-sm text-text-default-base-primary">Positioned against the anchor</p>
			</Popover.Content>
		</Popover.Root>
	)
};

// Each surface portals to the body, so the body child containing it is what stacks.
const layerOf = (element: Element) =>
	[...document.body.children].findIndex(child => child.contains(element));

const zIndexOf = (element: Element) =>
	getComputedStyle(document.body.children[layerOf(element)]!).zIndex;

/**
 * A Modal opened from a button inside the Popover. Both share
 * `--z-index-top-layer`, so the modal opens last and paints over the popover
 * while the overlay dims it. The popover stays mounted underneath, which keeps
 * focus returning to its trigger once the modal closes.
 *
 * @summary Modal opened from inside a Popover paints above it
 */
export const ModalFromInsidePopover: Story = {
	render: () => (
		<Popover.Root>
			<Popover.Trigger asChild>
				<Button variant="secondary">Renewal 2026</Button>
			</Popover.Trigger>
			<Popover.Content align="start">
				<div className="flex flex-col gap-3">
					<p className="text-sm text-text-default-base-primary">
						Applied to 12 contracts across 3 carriers.
					</p>
					<Modal.Root>
						<Modal.Trigger asChild>
							<Button variant="secondary" size="sm">
								Delete tag
							</Button>
						</Modal.Trigger>
						<Modal.Content>
							<Modal.Title>Delete this tag?</Modal.Title>
							<Modal.Description>
								It will be removed from the 12 contracts that carry it.
							</Modal.Description>
							<Modal.Footer>
								<Modal.Close asChild>
									<Button variant="ghost">Cancel</Button>
								</Modal.Close>
								<Button variant="primary">Delete</Button>
							</Modal.Footer>
						</Modal.Content>
					</Modal.Root>
				</div>
			</Popover.Content>
		</Popover.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);

		await userEvent.click(canvas.getByRole('button', { name: 'Renewal 2026' }));
		const popover = await body.findByText(/12 contracts across 3 carriers/i);

		await userEvent.click(body.getByRole('button', { name: 'Delete tag' }));
		const dialog = await body.findByRole('dialog', { name: 'Delete this tag?' });
		await waitFor(() => expect(dialog).toBeVisible());

		// The popover is still there — the modal covers it rather than replacing it.
		await expect(popover).toBeInTheDocument();

		await expect(zIndexOf(dialog)).toBe(zIndexOf(popover));
		await expect(layerOf(dialog)).toBeGreaterThan(layerOf(popover));
	}
};
