import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import { Button } from '../button';
import { Divider } from '../divider';
import { Tag } from '../tag';
import { Card } from './card';

const CarrierSummary = () => (
	<>
		<div className="flex items-center justify-between gap-4">
			<h3 className="text-base font-semibold text-text-default-base-primary">Branch</h3>
			<Tag color="positive" size="sm">
				Appointed
			</Tag>
		</div>
		<p className="text-sm text-text-default-base-secondary">
			Homeowners and Personal Auto in 24 states, quoted through the rater.
		</p>
	</>
);

/**
 * Card is a bordered surface that groups related content. It draws the
 * surface and spaces its children in a column; the content is the app's.
 * `spacing` sets the padding and the gap, `asChild` renders your own element,
 * and `Card.ActionArea` makes the whole card a button or a link.
 */
const meta = {
	title: 'Components/Card',
	component: Card,
	subcomponents: { 'Card.ActionArea': Card.ActionArea },
	tags: ['autodocs'],
	argTypes: {
		spacing: {
			control: 'radio',
			options: ['none', 'sm', 'md', 'lg']
		},
		asChild: { control: false }
	},
	args: {
		spacing: 'md',
		className: 'w-100',
		children: <CarrierSummary />
	}
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The standard card: 24px of padding and 16px between its children.
 *
 * @summary Default card with medium spacing
 */
export const Default: Story = {
	play: async ({ canvasElement }) => {
		const card = canvasElement.querySelector<HTMLElement>('[data-slot="card"]');

		await expect(card?.tagName).toBe('DIV');
		await expect(getComputedStyle(card!).padding).toBe('24px');
		await expect(getComputedStyle(card!).rowGap).toBe('16px');
		await expect(getComputedStyle(card!).borderTopWidth).toBe('1px');
	}
};

/**
 * `spacing="sm"`, 16px of padding and 12px of gap, for dense grids of small
 * cards.
 *
 * @summary Small spacing for dense card grids
 */
export const Small: Story = {
	args: { spacing: 'sm' },
	play: async ({ canvasElement }) => {
		const card = canvasElement.querySelector<HTMLElement>('[data-slot="card"]');

		await expect(getComputedStyle(card!).padding).toBe('16px');
		await expect(getComputedStyle(card!).rowGap).toBe('12px');
	}
};

/**
 * `spacing="lg"`, 40px of padding and 24px of gap, for a prominent card that
 * stands alone on the page.
 *
 * @summary Large spacing for a prominent standalone card
 */
export const Large: Story = {
	args: { spacing: 'lg' },
	play: async ({ canvasElement }) => {
		const card = canvasElement.querySelector<HTMLElement>('[data-slot="card"]');

		await expect(getComputedStyle(card!).padding).toBe('40px');
		await expect(getComputedStyle(card!).rowGap).toBe('24px');
	}
};

/**
 * `spacing="none"` leaves the content at the edges. Each band pads itself,
 * and a `Divider` between them splits the card into a header, a body and
 * a footer.
 *
 * @summary No spacing, with bands split by dividers
 */
export const NoSpacing: Story = {
	args: {
		spacing: 'none',
		children: (
			<>
				<div className="flex items-center justify-between gap-4 px-6 py-4">
					<h3 className="text-base font-semibold text-text-default-base-primary">Branch</h3>
					<Tag color="positive" size="sm">
						Appointed
					</Tag>
				</div>
				<Divider />
				<p className="p-6 text-sm text-text-default-base-secondary">
					Homeowners and Personal Auto in 24 states, quoted through the rater.
				</p>
				<Divider />
				<div className="flex gap-3 px-6 py-4">
					<Button variant="primary">Get quotes</Button>
					<Button variant="secondary">View details</Button>
				</div>
			</>
		)
	},
	play: async ({ canvasElement }) => {
		const card = canvasElement.querySelector<HTMLElement>('[data-slot="card"]');

		await expect(getComputedStyle(card!).padding).toBe('0px');
		await expect(getComputedStyle(card!).rowGap).toBe('0px');
	}
};

/**
 * `asChild` renders your own element as the card. Here each card is an `<li>`
 * of a list, so a screen reader announces how many there are.
 *
 * @summary Cards rendered as list items through asChild
 */
export const AsChild: Story = {
	render: args => (
		<ul aria-label="Carriers" className="grid w-180 grid-cols-2 gap-4">
			<Card {...args} asChild className="w-auto">
				<li>
					<CarrierSummary />
				</li>
			</Card>
			<Card {...args} asChild className="w-auto">
				<li>
					<h3 className="text-base font-semibold text-text-default-base-primary">Openly</h3>
					<p className="text-sm text-text-default-base-secondary">Homeowners in 19 states.</p>
				</li>
			</Card>
		</ul>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const items = within(canvas.getByRole('list', { name: 'Carriers' })).getAllByRole('listitem');

		await expect(items).toHaveLength(2);
		await expect(items[0]).toHaveAttribute('data-slot', 'card');
	}
};

/**
 * `Card.ActionArea` makes the whole card a button: it covers the card up to
 * its border and shows the hover and focus states. A button only takes
 * phrasing content, so its text goes in `<span>` elements; for a heading or
 * blocks of text, use the link below.
 *
 * @summary Whole card as a button through Card.ActionArea
 */
export const ActionArea: Story = {
	args: {
		children: (
			<Card.ActionArea onClick={fn()}>
				<span className="text-base font-semibold text-text-default-base-primary">Branch</span>
				<span className="text-sm text-text-default-base-secondary">
					Homeowners and Personal Auto in 24 states.
				</span>
			</Card.ActionArea>
		)
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const card = canvasElement.querySelector<HTMLElement>('[data-slot="card"]')!;
		const button = canvas.getByRole('button', { name: /^Branch/ });

		await expect(button).toHaveAttribute('type', 'button');
		await expect(getComputedStyle(button).padding).toBe('24px');
		await expect(getComputedStyle(button).rowGap).toBe('16px');
		await expect(button.getBoundingClientRect().width).toBe(card.clientWidth);
		await expect(button.getBoundingClientRect().height).toBe(card.clientHeight);

		await userEvent.tab();
		await expect(button).toHaveFocus();
	}
};

/**
 * `Card.ActionArea` with `asChild` and an `<a>` makes the whole card a link.
 * Pass your router's link the same way.
 *
 * @summary Whole card as a link through Card.ActionArea asChild
 */
export const ActionAreaAsLink: Story = {
	args: {
		children: (
			<Card.ActionArea asChild>
				<a href="#branch">
					<CarrierSummary />
				</a>
			</Card.ActionArea>
		)
	},
	play: async ({ canvasElement }) => {
		const link = within(canvasElement).getByRole('link', { name: /Branch/ });

		await expect(link).toHaveAttribute('href', '#branch');
		await expect(link).not.toHaveAttribute('type');
		await expect(link).toHaveAttribute('data-slot', 'card-action-area');
	}
};

/**
 * In a grid, the cards of a row stretch to the tallest one, and each action
 * area stretches with its card, so the whole card stays the hit area. The
 * last card uses `spacing="none"` and pads its own content.
 *
 * @summary Action areas filling cards stretched by a grid
 */
export const ActionAreaInGrid: Story = {
	render: args => (
		<ul aria-label="Carriers" className="grid w-180 grid-cols-3 gap-4">
			{[
				{
					name: 'Branch',
					text: 'Homeowners and Personal Auto in 24 states, quoted through the rater.'
				},
				{ name: 'Openly', text: 'Homeowners in 19 states.' }
			].map(({ name, text }) => (
				<Card key={name} {...args} asChild className="w-auto">
					<li>
						<Card.ActionArea asChild>
							<a href={`#${name.toLowerCase()}`}>
								<h3 className="text-base font-semibold text-text-default-base-primary">{name}</h3>
								<p className="text-sm text-text-default-base-secondary">{text}</p>
							</a>
						</Card.ActionArea>
					</li>
				</Card>
			))}
			<Card {...args} spacing="none" asChild className="w-auto">
				<li>
					<Card.ActionArea asChild>
						<a href="#lemonade" className="p-4">
							<h3 className="text-base font-semibold text-text-default-base-primary">Lemonade</h3>
						</a>
					</Card.ActionArea>
				</li>
			</Card>
		</ul>
	),
	play: async ({ canvasElement }) => {
		const cards = canvasElement.querySelectorAll<HTMLElement>('[data-slot="card"]');
		const tallest = Math.max(...[...cards].map(card => card.clientHeight));

		await expect(cards).toHaveLength(3);
		for (const card of cards) {
			const area = card.querySelector<HTMLElement>('[data-slot="card-action-area"]')!;

			// The card's rect minus its 1px border on each side, unrounded like the area's.
			const inner = card.getBoundingClientRect();

			await expect(card.clientHeight).toBe(tallest);
			await expect(area.getBoundingClientRect().height).toBeCloseTo(inner.height - 2, 1);
			await expect(area.getBoundingClientRect().width).toBeCloseTo(inner.width - 2, 1);
		}
	}
};

/**
 * Every spacing side by side.
 *
 * @summary Visual comparison of all card spacings
 */
export const AllSpacings: Story = {
	render: args => (
		<div className="flex flex-wrap items-start gap-6">
			{(['none', 'sm', 'md', 'lg'] as const).map(spacing => (
				<Card key={spacing} {...args} spacing={spacing} className="w-72">
					<p className="text-sm font-semibold text-text-default-base-primary">{spacing}</p>
					<p className="text-sm text-text-default-base-secondary">
						Homeowners and Personal Auto in 24 states.
					</p>
				</Card>
			))}
		</div>
	)
};
