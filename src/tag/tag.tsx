import { Children, ComponentPropsWithRef, isValidElement, ReactNode, Ref } from 'react';

import { Slot, Slottable } from '@radix-ui/react-slot';
import { tv, VariantProps } from 'tailwind-variants';

import { cn } from '../../lib';
import { legacyIconFill } from '../icons/legacy-fill';

/**
 * Style recipe for Tag. Each color maps to its dedicated `*-tag-*` semantic
 * tokens (bg enable/hover, border, text/icon) defined in the theme — one ramp
 * per color, so the recipe carries no raw palette values.
 *
 * @summary tailwind-variants recipe backing the Tag component styles
 */
export const tagRecipe = tv({
	base: [
		'inline-flex w-fit min-w-fit items-center gap-1',
		'rounded-md border border-solid border-transparent px-2',
		'font-normal leading-normal whitespace-nowrap no-underline',
		'transition-[background-color,opacity] duration-150',
		// shrink-0: an icon is a flex item, so without it a narrow Tag squashes it
		// horizontally instead of clipping the label.
		'[&_svg]:size-3.5 [&_svg]:shrink-0',
		legacyIconFill
	],
	variants: {
		color: {
			neutral: 'bg-bg-tag-neutral-enable text-text-tag-neutral border-border-tag-neutral',
			positive: 'bg-bg-tag-positive-enable text-text-tag-positive border-border-tag-positive',
			danger: 'bg-bg-tag-danger-enable text-text-tag-danger border-border-tag-danger',
			warning: 'bg-bg-tag-warning-enable text-text-tag-warning border-border-tag-warning',
			informative:
				'bg-bg-tag-informative-enable text-text-tag-informative border-border-tag-informative',
			creative: 'bg-bg-tag-creative-enable text-text-tag-creative border-border-tag-creative',
			dynamic: 'bg-bg-tag-dynamic-enable text-text-tag-dynamic border-border-tag-dynamic',
			playful: 'bg-bg-tag-playful-enable text-text-tag-playful border-border-tag-playful'
		},
		variant: {
			secondary: '',
			tertiary: 'border-transparent',
			ghost: 'border-transparent bg-transparent',
			// Keeps the color's border and text tokens: only the stroke style and the
			// fill change, so it reads as the same Tag with an unconfirmed value.
			dashed: 'border-dashed bg-transparent',
			invisible: 'border-transparent bg-transparent opacity-0'
		},
		size: {
			xs: 'h-5 px-1.5 text-xs [&_svg]:size-3',
			sm: 'h-6 text-xs',
			md: 'h-8 text-sm'
		},
		pill: {
			true: 'rounded-full'
		},
		// The ellipsis lives on the text wrapper, not here: the Tag is a flex
		// container, and `text-overflow` never applies to one — it would clip
		// mid-glyph with no ellipsis. `whitespace-nowrap` already lives on the
		// base, so this only needs to let the box shrink and hide the overflow.
		truncate: {
			true: 'max-w-full min-w-0 overflow-hidden'
		},
		interactive: {
			true: 'cursor-pointer'
		},
		// Icon-only Tags are square (per-size dimensions set in compoundVariants) with the icon centered.
		hasOnlyIcon: {
			true: 'justify-center px-0'
		}
	},
	compoundVariants: [
		// Icon-only: square box + larger centered icon, sized per size token.
		{ hasOnlyIcon: true, size: 'xs', class: 'size-5' },
		{ hasOnlyIcon: true, size: 'sm', class: 'size-6' },
		{ hasOnlyIcon: true, size: 'md', class: 'size-8 [&_svg]:size-4' },
		// Hover, and the open look of a menu or popover trigger, only apply when the Tag is
		// interactive (asChild); a static badge has none.
		{
			color: 'neutral',
			interactive: true,
			class: 'hover:bg-bg-tag-neutral-hover overlay-open:bg-bg-tag-neutral-hover'
		},
		{
			color: 'positive',
			interactive: true,
			class: 'hover:bg-bg-tag-positive-hover overlay-open:bg-bg-tag-positive-hover'
		},
		{
			color: 'danger',
			interactive: true,
			class: 'hover:bg-bg-tag-danger-hover overlay-open:bg-bg-tag-danger-hover'
		},
		{
			color: 'warning',
			interactive: true,
			class: 'hover:bg-bg-tag-warning-hover overlay-open:bg-bg-tag-warning-hover'
		},
		{
			color: 'informative',
			interactive: true,
			class: 'hover:bg-bg-tag-informative-hover overlay-open:bg-bg-tag-informative-hover'
		},
		{
			color: 'creative',
			interactive: true,
			class: 'hover:bg-bg-tag-creative-hover overlay-open:bg-bg-tag-creative-hover'
		},
		{
			color: 'dynamic',
			interactive: true,
			class: 'hover:bg-bg-tag-dynamic-hover overlay-open:bg-bg-tag-dynamic-hover'
		},
		{
			color: 'playful',
			interactive: true,
			class: 'hover:bg-bg-tag-playful-hover overlay-open:bg-bg-tag-playful-hover'
		},
		{ variant: 'invisible', interactive: true, class: 'hover:opacity-100 overlay-open:opacity-100' }
	],
	defaultVariants: {
		color: 'neutral',
		variant: 'tertiary',
		size: 'sm'
	}
});

/**
 * @summary Tag color union (`neutral`, `positive`, `danger`, `warning`, `informative`, `creative`, `dynamic`, `playful`)
 */
export type TagColor = NonNullable<VariantProps<typeof tagRecipe>['color']>;

/**
 * Fill treatments: `secondary` (tinted fill + border), `tertiary` (tinted fill,
 * no border — default), `ghost` (text only), `dashed` (dashed border, no fill:
 * an assumed or unconfirmed value), and `invisible` (transparent until hovered).
 *
 * @summary Tag variant union (`secondary`, `tertiary`, `ghost`, `dashed`, `invisible`)
 */
export type TagVariant = NonNullable<VariantProps<typeof tagRecipe>['variant']>;

/**
 * @summary Tag size union (`xs`, `sm`, `md`)
 */
export type TagSize = NonNullable<VariantProps<typeof tagRecipe>['size']>;

/**
 * Tag props. Accepts all standard `<span>` attributes plus the style variants.
 *
 * @summary Props accepted by Tag; use `asChild` to render a different element
 */
export type TagProps = Omit<ComponentPropsWithRef<'span'>, 'color'> &
	Omit<VariantProps<typeof tagRecipe>, 'variant' | 'interactive' | 'hasOnlyIcon'> & {
		/**
		 * Fill treatment. Defaults to `'tertiary'`.
		 * - `secondary` — tinted fill plus a matching border.
		 * - `tertiary` — tinted fill, no border; the everyday label.
		 * - `ghost` — colored text alone, no fill or border.
		 * - `dashed` — dashed border in the color's border token, no fill. Marks a
		 *   value the system assumed and nobody confirmed, next to the solid Tags
		 *   holding confirmed ones (e.g. a detail inferred by default versus one
		 *   read from property records).
		 * - `invisible` — transparent until hovered; only useful with `asChild`.
		 */
		variant?: TagVariant;
		/**
		 * Render the single child element instead of a `<span>` (via Radix `Slot`),
		 * keeping Tag framework-agnostic. Marks the Tag interactive: adds the pointer
		 * cursor and the hover fill (a plain `<span>` Tag is a static badge).
		 */
		asChild?: boolean;
		children?: ReactNode;
		ref?: Ref<HTMLElement>;
	};

/**
 * Gives every text run its own block box so `text-overflow` has something to
 * act on: React cannot style a bare text node and CSS cannot select the
 * anonymous flex item one becomes, so the ellipsis has nowhere else to live.
 * Element children pass through untouched — an icon keeps its own flex item,
 * and so keeps the gap between it and the label.
 */
const ellipsizeTextRuns = (children: ReactNode) =>
	Children.map(children, child =>
		typeof child === 'string' || typeof child === 'number' ? (
			<span className="min-w-0 truncate">{child}</span>
		) : (
			child
		)
	);

/**
 * Tag is a compact label for statuses, categories, counts, and attributes. As a
 * plain `<span>` it reads as a static badge with no hover. Pass `asChild` to
 * render an interactive link or button instead — that adds the pointer cursor
 * and the hover fill. Pick `color` for meaning and `variant` for fill emphasis;
 * use `variant="dashed"` for a value that is assumed rather than confirmed, so it
 * reads apart from the solid Tags around it at a glance.
 *
 * @summary Compact semantic label; renders a static badge `<span>` or, with `asChild`, an interactive element
 *
 * @example
 * <Tag color="positive">Active</Tag>
 *
 * @example
 * <Tag variant="dashed">Built 1998</Tag>
 *
 * @example
 * <Tag asChild color="informative">
 *   <a href="/carriers">View carriers</a>
 * </Tag>
 */
export const Tag = ({
	children,
	asChild,
	color,
	variant,
	size,
	pill,
	truncate,
	className,
	ref,
	...props
}: TagProps) => {
	const Comp = asChild ? Slot : 'span';

	// With asChild the content lives inside the wrapper child, so inspect its children.
	const contentChildren = Children.toArray(
		asChild && isValidElement<{ children?: ReactNode }>(children)
			? children.props.children
			: children
	);
	const hasOnlyIcon = contentChildren.length > 0 && contentChildren.every(isValidElement);

	const mergedClassName = cn(
		tagRecipe({ color, variant, size, pill, truncate, interactive: asChild, hasOnlyIcon }),
		className
	);

	const content = truncate && !asChild ? ellipsizeTextRuns(children) : children;

	return (
		<Comp data-slot="tag" {...props} className={mergedClassName} ref={ref}>
			{asChild ? <Slottable>{children}</Slottable> : content}
		</Comp>
	);
};
