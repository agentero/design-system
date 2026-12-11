import type { SubmitEvent } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { Button } from '../button';
import { Tooltip, TooltipProvider } from './tooltip';

/**
 * Tooltip reveals a short, non-essential hint anchored to a trigger element
 * on hover or focus.
 */
const meta = {
	title: 'Components/Tooltip',
	component: Tooltip,
	tags: ['autodocs'],
	argTypes: {
		content: {
			control: 'text'
		},
		side: {
			control: 'radio',
			options: ['top', 'right', 'bottom', 'left']
		},
		align: {
			control: 'radio',
			options: ['start', 'center', 'end']
		},
		sideOffset: {
			control: 'number'
		},
		delayDuration: {
			control: 'number'
		},
		asChild: {
			control: 'boolean'
		},
		children: {
			table: { disable: true }
		}
	},
	args: {
		content: 'Archive this carrier',
		side: 'top',
		asChild: true,
		children: <Button variant="secondary">Hover me</Button>
	},
	decorators: [
		Story => (
			<div className="flex min-h-40 items-center justify-center p-10">
				<Story />
			</div>
		)
	]
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Default hint revealed on hover; hides again on unhover. */
export const Default: Story = {
	render: args => (
		<Tooltip {...args}>
			<Button variant="secondary">Hover me</Button>
		</Tooltip>
	),
	play: async ({ canvasElement, args }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const trigger = canvas.getByRole('button', { name: /hover me/i });

		await expect(body.queryByText(args.content as string)).not.toBeInTheDocument();

		await userEvent.hover(trigger);

		const tooltips = await body.findAllByText(args.content as string);
		await expect(tooltips.length).toBeGreaterThan(0);
		await expect(trigger).toHaveAttribute('aria-describedby');

		await userEvent.unhover(trigger);
		await waitFor(() => expect(body.queryByText(args.content as string)).not.toBeInTheDocument());
	}
};

/** Opens on keyboard focus too, wiring `aria-describedby` on the trigger. */
export const OpensOnFocus: Story = {
	render: args => (
		<Tooltip {...args}>
			<Button variant="secondary">Focus me</Button>
		</Tooltip>
	),
	play: async ({ canvasElement, args }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const trigger = canvas.getByRole('button', { name: /focus me/i });

		await userEvent.tab();
		await expect(trigger).toHaveFocus();

		const tooltips = await body.findAllByText(args.content as string);
		await expect(tooltips.length).toBeGreaterThan(0);
		await expect(trigger).toHaveAttribute('aria-describedby');
	}
};

/**
 * Inside a `TooltipProvider`, the first tooltip waits for the hover delay; the next one opens at once.
 *
 * @summary Shared provider: only the first tooltip waits for the hover delay
 */
export const SharedProvider: Story = {
	render: () => (
		<TooltipProvider>
			<div className="flex gap-2">
				<Tooltip content="Edit carrier" asChild>
					<Button variant="secondary">Edit</Button>
				</Tooltip>
				<Tooltip content="Archive carrier" asChild>
					<Button variant="secondary">Archive</Button>
				</Tooltip>
			</div>
		</TooltipProvider>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const edit = canvas.getByRole('button', { name: 'Edit' });
		const archive = canvas.getByRole('button', { name: 'Archive' });

		await userEvent.hover(edit);
		await waitFor(() => expect(edit).toHaveAttribute('data-state', 'delayed-open'));

		await userEvent.unhover(edit);
		await userEvent.hover(archive);
		await waitFor(() => expect(archive).toHaveAttribute('data-state', 'instant-open'));
	}
};

/** `side` sets the preferred placement; it flips on viewport collision. */
export const Sides: Story = {
	render: () => (
		<div className="grid grid-cols-2 gap-6">
			<Tooltip content="Tooltip on top" side="top" asChild>
				<Button variant="secondary">Top</Button>
			</Tooltip>
			<Tooltip content="Tooltip on the right" side="right" asChild>
				<Button variant="secondary">Right</Button>
			</Tooltip>
			<Tooltip content="Tooltip on the bottom" side="bottom" asChild>
				<Button variant="secondary">Bottom</Button>
			</Tooltip>
			<Tooltip content="Tooltip on the left" side="left" asChild>
				<Button variant="secondary">Left</Button>
			</Tooltip>
		</div>
	)
};

/** `asChild` decorates an already-interactive trigger instead of wrapping it in a `<button>`. */
export const AsChild: Story = {
	render: args => (
		<Tooltip {...args} content="Opens in a new tab" side="bottom" asChild>
			<a
				href="https://agentero.com"
				target="_blank"
				rel="noreferrer"
				className="text-text-default-base-primary underline">
				Docs
			</a>
		</Tooltip>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const link = canvas.getByRole('link', { name: /docs/i });

		await userEvent.hover(link);
		const tooltips = await body.findAllByText(/opens in a new tab/i);
		await expect(tooltips.length).toBeGreaterThan(0);
	}
};

const onSubmit = fn((event: SubmitEvent) => event.preventDefault());

/** Without `asChild` the trigger is a `type="button"`, so a tooltip inside a form never submits it. */
export const InsideAForm: Story = {
	args: { asChild: false },
	render: args => (
		<form onSubmit={onSubmit}>
			<Tooltip {...args} content="Rated through ITC">
				<span className="rounded-sm border border-border-default-base-primary px-1.5 text-xs">
					RATER
				</span>
			</Tooltip>
		</form>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const trigger = canvas.getByRole('button', { name: /rater/i });

		await expect(trigger).toHaveAttribute('type', 'button');
		await userEvent.click(trigger);
		await expect(onSubmit).not.toHaveBeenCalled();
	}
};

/** Content that wraps onto two lines puts every word that fits on the first line, so the gap on its right is narrower than the next word. */
export const TwoLineContent: Story = {
	args: {
		content: 'Merged into a regional carrier network.'
	},
	render: args => (
		<Tooltip {...args}>
			<Button variant="secondary">Retired</Button>
		</Tooltip>
	)
};

/** Content wraps at the `32ch` max width. */
export const LongContent: Story = {
	args: {
		content:
			'This carrier requires a completed appointment before you can request quotes for this line of business.'
	},
	render: args => (
		<Tooltip {...args}>
			<Button variant="secondary">Why is this disabled?</Button>
		</Tooltip>
	)
};
