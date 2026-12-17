import { ComponentPropsWithRef } from 'react';

import { Slot } from '@radix-ui/react-slot';
import { tv, VariantProps } from 'tailwind-variants';

import { cn } from '../../lib';

/**
 * Style recipe for Card. Slots: `root` (the surface: base background,
 * primary border, `md` radius and `xs` shadow, a column whose padding and gap
 * come from `spacing`) and `actionArea` (the clickable layer of
 * `Card.ActionArea`, which bleeds over the root padding through the
 * `--card-padding` custom property so the whole card is the hit area).
 *
 * @summary tailwind-variants recipe backing the Card surface and action area
 */
export const cardRecipe = tv({
	slots: {
		root: [
			'relative flex flex-col gap-(--card-gap) p-(--card-padding)',
			'rounded-md border border-border-default-base-primary bg-bg-default-base-primary shadow-xs'
		],
		actionArea: [
			'-m-(--card-padding) flex h-[calc(100%+var(--card-padding)*2)] flex-col gap-(--card-gap) p-(--card-padding)',
			'cursor-pointer rounded-[inherit] text-start text-inherit no-underline',
			'transition-colors duration-150 hover:bg-bg-button-ghost-hover',
			// Inset, so the ring stays inside the card's border.
			'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring-button-primary focus-visible:outline-solid'
		]
	},
	variants: {
		spacing: {
			// With a unit: a bare 0 would make the action area's calc() invalid.
			none: { root: '[--card-gap:0px] [--card-padding:0px]' },
			sm: { root: '[--card-gap:--spacing(3)] [--card-padding:--spacing(4)]' },
			md: { root: '[--card-gap:--spacing(4)] [--card-padding:--spacing(6)]' },
			lg: { root: '[--card-gap:--spacing(6)] [--card-padding:--spacing(10)]' }
		}
	},
	defaultVariants: {
		spacing: 'md'
	}
});

type CardVariants = VariantProps<typeof cardRecipe>;

export type CardProps = ComponentPropsWithRef<'div'> & {
	/**
	 * Padding around the content and gap between its children. Defaults to
	 * `'md'`.
	 * - `none` — no padding or gap, for content that reaches the edges (a
	 *   table, an image, bands split by a `Divider`)
	 * - `sm` (16px padding, 12px gap) — dense grids of small cards
	 * - `md` (24px padding, 16px gap) — the standard card
	 * - `lg` (40px padding, 24px gap) — a prominent card that stands alone
	 */
	spacing?: CardVariants['spacing'];
	/**
	 * Renders the single child element as the card instead of a `<div>`,
	 * merging the card's classes and props into it: use it for an `<article>`,
	 * a `<section>` or an `<li>`. Defaults to `false`.
	 */
	asChild?: boolean;
};

/**
 * Card is a bordered surface that groups related content: a summary of a
 * record, a carrier in a grid, a block of settings. It draws the surface and
 * spaces its children in a column; what goes inside is the app's, with no
 * fixed width and no built-in header or footer. Every native attribute is
 * accepted and forwarded, such as `id`, `aria-labelledby` or `role`.
 *
 * Renders a `<div>`. Pass `asChild` to render your own element instead, such
 * as an `<article>` for a self-contained item or an `<li>` in a list of cards.
 * To make the whole card clickable, wrap its content in
 * [`Card.ActionArea`](?path=/docs/components-card--docs).
 *
 * The card does not clip its content, so focus rings near its edge stay
 * visible. When content must follow the rounded corners, such as an image at
 * the edge of a `spacing="none"` card, add `overflow-clip` through `className`.
 *
 * Do not use it for a floating surface anchored to a trigger; that is
 * [Popover](?path=/docs/components-popover--docs) or
 * [HoverCard](?path=/docs/components-hovercard--docs). For a message about
 * the state of the page, use [Alert](?path=/docs/components-alert--docs).
 *
 * @summary Bordered surface that groups related content
 *
 * @example
 * <Card>
 *   <h3 className="font-semibold">Homeowners</h3>
 *   <p>Quoted with 4 carriers</p>
 * </Card>
 */
export const Card = ({ spacing, asChild = false, className, ...props }: CardProps) => {
	const Component = asChild ? Slot : 'div';

	return (
		<Component
			data-slot="card"
			className={cn(cardRecipe({ spacing }).root(), className)}
			{...props}
		/>
	);
};

export type CardActionAreaProps = ComponentPropsWithRef<'button'> & {
	/**
	 * Renders the single child element as the action area instead of a
	 * `<button>`, merging its classes and props into it: pass an `<a>` or your
	 * router's link to make the card navigate. Defaults to `false`.
	 */
	asChild?: boolean;
};

/**
 * Makes the whole card clickable. Wrap the card's content in it as the card's
 * only child: it covers the card up to its border, takes the card's padding
 * and gap, and shows the hover and focus states. Renders a
 * `<button type="button">`; pass `asChild` with an `<a>` or a router link to
 * navigate instead. Every native attribute is accepted and forwarded.
 *
 * Its accessible name is the text inside it, so keep that text short and
 * lead with what the card is. Keep other interactive elements out of it,
 * since a button or a link cannot contain another one.
 *
 * A `<button>` only takes phrasing content: text, `<span>`, icons. A heading,
 * a `<p>` or a `<div>` inside it is invalid HTML, and the heading is not
 * exposed as one. When the card holds a heading or blocks of text, pass
 * `asChild` with a link, which can contain them.
 *
 * @summary Clickable layer that turns the whole card into a button or link
 *
 * @example
 * <Card>
 *   <Card.ActionArea asChild>
 *     <a href="/carriers/branch">
 *       <h3 className="font-semibold">Branch</h3>
 *       <p>Homeowners, Personal Auto</p>
 *     </a>
 *   </Card.ActionArea>
 * </Card>
 */
export const CardActionArea = ({ asChild = false, className, ...props }: CardActionAreaProps) => {
	const Component = asChild ? Slot : 'button';

	return (
		<Component
			data-slot="card-action-area"
			{...(asChild ? {} : { type: 'button' as const })}
			className={cn(cardRecipe().actionArea(), className)}
			{...props}
		/>
	);
};

Card.ActionArea = CardActionArea;
Card.displayName = 'Card';
CardActionArea.displayName = 'Card.ActionArea';
