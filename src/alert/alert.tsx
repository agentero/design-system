'use client';

import {
	Children,
	ComponentProps,
	ComponentType,
	createContext,
	isValidElement,
	PropsWithChildren,
	ReactNode,
	SVGProps,
	use,
	useId
} from 'react';

import {
	CircleAlertIcon,
	CircleCheckIcon,
	InfoIcon,
	StarIcon,
	TriangleAlertIcon,
	XIcon
} from 'lucide-react';
import { tv, VariantProps } from 'tailwind-variants';

import { cn } from '../../lib';
import { Button } from '../button';
import { legacyIconSelfFill } from '../icons/legacy-fill';

/*
 * The Buttons inside an Alert take its color: the `secondary`, `ghost` and `link` tokens are
 * redefined from `currentColor`, which on the Button is the Alert's text color it inherits. A
 * custom property keeps `currentColor` unresolved until the Button reads it, so one set of rules
 * covers every Alert color. Disabled states fade that color; `status="danger"` keeps its own red.
 * The disabled border mixes the disabled text, which is already at 40%, so it lands at 16% of
 * the Alert's color: lighter than the enabled 25%, as on a Button outside an Alert.
 */
const alertButtonColors = [
	'[--color-text-button-link-enable:currentColor]',
	'[--color-text-button-secondary-enable:currentColor]',
	'[--color-text-button-ghost-enable:currentColor]',
	'[--color-border-button-secondary-enable:color-mix(in_srgb,currentColor_25%,transparent)]',
	'[--color-bg-button-secondary-hover:color-mix(in_srgb,currentColor_8%,var(--color-neutrals-000))]',
	'[--color-bg-button-ghost-hover:color-mix(in_srgb,currentColor_10%,var(--color-neutrals-000))]',
	'[--color-text-button-secondary-disable:color-mix(in_srgb,currentColor_40%,transparent)]',
	'[--color-text-button-ghost-disable:color-mix(in_srgb,currentColor_40%,transparent)]',
	'[--color-border-button-secondary-disable:color-mix(in_srgb,currentColor_40%,transparent)]'
];

/*
 * The focus ring of the Alert's own Buttons (`Alert.Button` and dismiss) follows the Alert's
 * color. It is set on them rather than on the root: Tabs, Checkbox, Switch and `primary` Buttons
 * read the same token, and from the root a `primary` Button's white text would draw a white ring.
 */
const alertButtonFocusRing = '[--color-focus-ring-button-primary:currentColor]';

/**
 * Style recipe for Alert using tailwind-variants. Exposes six slots
 * (`root`, `title`, `paragraph`, `content`, `iconWrapper`, `icon`) and two
 * variants (`color`, `ghost`). Compound variants collapse the 8 colors ×
 * ghost boolean matrix into a single row per combination, so each slot's
 * color token is defined exactly once.
 *
 * The icon sits on the first line of text: `iconWrapper` is one line box
 * tall at the font size of that line (the title's when there is one, the
 * paragraph's otherwise) and shares its baseline, and the icon is centered
 * in it.
 *
 * `root` also redefines the `secondary`, `ghost` and `link` Button tokens
 * from `currentColor`, so the Buttons inside the Alert take its text color.
 *
 * Exported for advanced composition (e.g., styling a custom element to
 * match an Alert slot). Prefer rendering the `Alert` component directly.
 *
 * @summary tailwind-variants recipe backing the Alert component styles
 */
export const alertRecipe = tv({
	slots: {
		root: [
			'flex items-baseline gap-2 rounded-md px-4 py-3',
			'[&:has([data-slot=alert-title])>[data-slot=alert-icon-wrapper]]:text-sm',
			// A `Button` rendered as an anchor (`asChild`) keeps its own color and decoration.
			'[&_a:not([data-slot=button])]:text-current [&_a:not([data-slot=button])]:fill-current',
			'[&_a:not([data-slot=button])]:underline [&_a:hover]:no-underline',
			alertButtonColors
		],
		title: 'text-sm font-semibold',
		paragraph: 'text-xs',
		content: 'flex flex-col gap-1',
		// The zero-width space gives the wrapper a line box, and with it the baseline the root
		// aligns to the first line of text. Generated content keeps it out of `textContent`.
		// `String.raw` keeps one backslash in both the source Tailwind scans and the class at runtime.
		iconWrapper: ['flex shrink-0 items-center text-xs', String.raw`before:content-['\200B']`],
		icon: ['size-4 shrink-0', legacyIconSelfFill]
	},
	variants: {
		color: {
			neutral: {},
			success: {},
			danger: {},
			warning: {},
			info: {},
			creative: {},
			dynamic: {},
			playful: {}
		},
		ghost: {
			true: { root: 'bg-transparent p-0' },
			false: {}
		}
	},
	compoundVariants: [
		{
			ghost: false,
			color: 'neutral',
			class: {
				root: 'bg-bg-alert-primary-neutral text-text-alert-primary-neutral',
				icon: 'text-icon-alert-primary-neutral'
			}
		},
		{
			ghost: false,
			color: 'success',
			class: {
				root: 'bg-bg-alert-primary-success text-text-alert-primary-success',
				icon: 'text-icon-alert-primary-success'
			}
		},
		{
			ghost: false,
			color: 'danger',
			class: {
				root: 'bg-bg-alert-primary-danger text-text-alert-primary-danger',
				icon: 'text-icon-alert-primary-danger'
			}
		},
		{
			ghost: false,
			color: 'warning',
			class: {
				root: 'bg-bg-alert-primary-warning text-text-alert-primary-warning',
				icon: 'text-icon-alert-primary-warning'
			}
		},
		{
			ghost: false,
			color: 'info',
			class: {
				root: 'bg-bg-alert-primary-info text-text-alert-primary-info',
				icon: 'text-icon-alert-primary-info'
			}
		},
		{
			ghost: false,
			color: 'creative',
			class: {
				root: 'bg-bg-alert-primary-creative text-text-alert-primary-creative',
				icon: 'text-icon-alert-primary-creative'
			}
		},
		{
			ghost: false,
			color: 'dynamic',
			class: {
				root: 'bg-bg-alert-primary-dynamic text-text-alert-primary-dynamic',
				icon: 'text-icon-alert-primary-dynamic'
			}
		},
		{
			ghost: false,
			color: 'playful',
			class: {
				root: 'bg-bg-alert-primary-playful text-text-alert-primary-playful',
				icon: 'text-icon-alert-primary-playful'
			}
		},
		{
			ghost: true,
			color: 'neutral',
			class: {
				root: 'text-text-alert-ghost-neutral',
				icon: 'text-icon-alert-ghost-neutral'
			}
		},
		{
			ghost: true,
			color: 'success',
			class: {
				root: 'text-text-alert-ghost-success',
				icon: 'text-icon-alert-ghost-success'
			}
		},
		{
			ghost: true,
			color: 'danger',
			class: {
				root: 'text-text-alert-ghost-danger',
				icon: 'text-icon-alert-ghost-danger'
			}
		},
		{
			ghost: true,
			color: 'warning',
			class: {
				root: 'text-text-alert-ghost-warning',
				icon: 'text-icon-alert-ghost-warning'
			}
		},
		{
			ghost: true,
			color: 'info',
			class: {
				root: 'text-text-alert-ghost-info',
				icon: 'text-icon-alert-ghost-info'
			}
		},
		{
			ghost: true,
			color: 'creative',
			class: {
				root: 'text-text-alert-ghost-creative',
				icon: 'text-icon-alert-ghost-creative'
			}
		},
		{
			ghost: true,
			color: 'dynamic',
			class: {
				root: 'text-text-alert-ghost-dynamic',
				icon: 'text-icon-alert-ghost-dynamic'
			}
		},
		{
			ghost: true,
			color: 'playful',
			class: {
				root: 'text-text-alert-ghost-playful',
				icon: 'text-icon-alert-ghost-playful'
			}
		}
	],
	defaultVariants: {
		color: 'neutral',
		ghost: false
	}
});

type AlertVariants = VariantProps<typeof alertRecipe>;
type AlertSlotsStyles = ReturnType<typeof alertRecipe>;

/**
 * Supported alert color variants that drive background, text, and icon tokens.
 *
 * @summary Alert color union (`neutral`, `success`, `danger`, `warning`, `info`, `creative`, `dynamic`, `playful`)
 */
export type AlertColorType = NonNullable<AlertVariants['color']>;

/**
 * Values the deprecated `size` prop still accepts. Alert has a single size,
 * so neither value changes how it renders.
 *
 * @deprecated Alert has a single size; stop passing `size`.
 * @summary Deprecated Alert size union (`sm`, `md`), ignored by Alert
 */
export type AlertSizeType = 'sm' | 'md';

type AlertContextValue = {
	/** @deprecated Alert has a single size; this is always `'sm'`. */
	size: AlertSizeType;
	slotsStyles: AlertSlotsStyles;
	titleId: string;
	descId: string;
};

const AlertContext = createContext<AlertContextValue | null>(null);

/**
 * Returns the current Alert context: the computed slot styles and the ids
 * used for `aria-labelledby` (title) and `aria-describedby` (paragraph
 * wrapper). Must be called within an `Alert` component tree.
 *
 * @summary Access alert context for slot styles and a11y ids
 */
export const useAlert = () => {
	const context = use(AlertContext);
	if (!context) {
		throw new Error('useAlert must be used within an Alert');
	}
	return context;
};

const iconMapping: {
	[key in AlertColorType]: ComponentType<SVGProps<SVGSVGElement>>;
} = {
	neutral: InfoIcon,
	success: CircleCheckIcon,
	danger: CircleAlertIcon,
	warning: TriangleAlertIcon,
	info: InfoIcon,
	creative: StarIcon,
	dynamic: InfoIcon,
	playful: InfoIcon
};

/* --------------- Sub-components --------------- */

/**
 * Renders a styled heading inside an Alert. Its id is wired to the root's
 * `aria-labelledby` so assistive tech announces the title as the accessible
 * name, and the Alert icon lines up with its first line.
 *
 * @summary Alert heading; supplies the accessible name via `aria-labelledby`
 *
 * @example
 * <Alert color="success">
 *   <Alert.Content>
 *     <Alert.Title>Saved</Alert.Title>
 *   </Alert.Content>
 * </Alert>
 */
const AlertTitle = ({ className, children, ...props }: ComponentProps<'h3'>) => {
	const { slotsStyles, titleId } = useAlert();
	return (
		<h3
			id={titleId}
			data-slot="alert-title"
			{...props}
			className={cn(slotsStyles.title(), className)}>
			{children}
		</h3>
	);
};

/**
 * Renders a body paragraph inside an Alert and contributes to the
 * accessible description. Without an `Alert.Title`, the Alert icon lines up
 * with the first line of the first paragraph.
 *
 * @summary Alert body paragraph
 *
 * @example
 * <Alert.Paragraph>Your changes have been saved.</Alert.Paragraph>
 */
const AlertParagraph = ({ className, children, ...props }: ComponentProps<'p'>) => {
	const { slotsStyles } = useAlert();
	return (
		<p data-slot="alert-paragraph" {...props} className={cn(slotsStyles.paragraph(), className)}>
			{children}
		</p>
	);
};

/**
 * Renders raw HTML inside an Alert paragraph slot via
 * `dangerouslySetInnerHTML`. The caller is responsible for sanitizing the
 * `html` string before passing it in — this component does not escape or
 * filter content.
 *
 * @summary Alert paragraph that renders pre-sanitized HTML
 *
 * @example
 * <Alert.ParagraphHtml html={sanitize(rawHtml)} />
 */
const AlertParagraphHtml = ({
	html,
	className,
	...props
}: { html: string } & ComponentProps<'div'>) => {
	const { slotsStyles } = useAlert();
	return (
		<div
			data-slot="alert-paragraph"
			{...props}
			className={cn(slotsStyles.paragraph(), className)}
			dangerouslySetInnerHTML={{ __html: html }}
		/>
	);
};

/**
 * Groups title and paragraph content inside an Alert, stacked in a flex
 * column with consistent spacing. When `Alert.Actions` or the dismiss
 * button are taller than the text, the group is centered against them and
 * the icon follows its first line.
 *
 * @summary Vertical wrapper for Alert title and paragraphs
 *
 * @example
 * <Alert.Content>
 *   <Alert.Title>Heads up</Alert.Title>
 *   <Alert.Paragraph>Action required.</Alert.Paragraph>
 * </Alert.Content>
 */
const AlertContent = ({ className, children, ...props }: ComponentProps<'div'>) => {
	const { slotsStyles } = useAlert();
	return (
		<div data-slot="alert-content" {...props} className={cn(slotsStyles.content(), className)}>
			{children}
		</div>
	);
};

/**
 * Container for action buttons pinned to the right edge of the Alert,
 * vertically centered. Use alongside `Alert.Content` to place actions
 * opposite the main message. The actions keep their width: when the Alert
 * is narrow, the text wraps instead of the button labels.
 *
 * @summary Right-aligned actions container
 *
 * @example
 * <Alert.Actions>
 *   <Alert.Button variant="secondary" onClick={renew}>Renew</Alert.Button>
 * </Alert.Actions>
 */
const AlertActions = ({ className, children, ...props }: ComponentProps<'div'>) => (
	<div
		data-slot="alert-actions"
		{...props}
		className={cn('ml-auto flex shrink-0 flex-col items-center justify-center gap-2', className)}>
		{children}
	</div>
);

/**
 * Container for a 64×64 pictogram/illustration rendered inside an Alert.
 * Forces any `<svg>` descendant to render at 64px square. The pictogram takes
 * the place of the status icon, so pass `hasIcon={false}` to the Alert.
 *
 * @summary Fixed-size pictogram container for Alert
 *
 * @example
 * <Alert.Pictograms><MyIllustration /></Alert.Pictograms>
 */
const AlertPictograms = ({ className, children, ...props }: ComponentProps<'div'>) => (
	<div
		data-slot="alert-pictograms"
		{...props}
		// 16px to the text: the `-mr-6` takes back part of the 40px gap that also keeps the actions apart.
		className={cn('-mr-6 [&_svg]:h-16! [&_svg]:w-16!', className)}>
		{children}
	</div>
);

type AlertButtonProps = Omit<ComponentProps<typeof Button>, 'variant'> & {
	/**
	 * `secondary` or `ghost`, painted in the Alert's color. `link`, the
	 * default, is deprecated: an underlined link in the Alert's text color.
	 * Pass `secondary` or `ghost` instead.
	 */
	variant?: 'secondary' | 'ghost' | 'link';
};

/**
 * Action button for an Alert. `secondary` and `ghost` render a `Button`
 * whose text, border, hover and focus ring take the Alert's color, and
 * that is never underlined, also when it renders an anchor through
 * `asChild`. A plain `secondary` or `ghost` `Button` inside the Alert takes
 * the same colors. `variant="link"`, the default, is deprecated. Takes
 * every other `Button` prop (`size`, `disabled`, `asChild`, `onClick`…).
 *
 * For a link inside the message, put a plain `<a>` in `Alert.Paragraph`: it
 * is underlined in the Alert's text color. Use `Alert.Button` only for the
 * Alert's action.
 *
 * @summary Alert action button (`secondary` or `ghost`) in the Alert's color
 *
 * @example
 * <Alert.Button variant="secondary" onClick={renew}>Renew</Alert.Button>
 *
 * @example
 * <Alert.Button variant="secondary" asChild>
 *   <Link href={agencyUrl}>Go to agency</Link>
 * </Alert.Button>
 */
const AlertButton = ({ variant = 'link', className, ...rest }: AlertButtonProps) => (
	<Button
		variant={variant}
		className={cn(alertButtonFocusRing, variant === 'link' && 'text-current', className)}
		{...rest}
	/>
);

/* --------------- Children traversal --------------- */

const containsComponent = (
	children: ReactNode,
	target: ComponentType<unknown> | ((...args: unknown[]) => unknown)
): boolean =>
	Children.toArray(children).some(child => {
		if (!isValidElement(child)) return false;
		if (child.type === target) return true;
		const grand = (child.props as { children?: ReactNode }).children;
		return grand ? containsComponent(grand, target) : false;
	});

/* --------------- Root --------------- */

type AlertProps = {
	/** Fires when the dismiss button is clicked. When provided, renders an `iconOnly` close button with `aria-label="Dismiss"`. */
	onDismiss?: () => void;
	/** When `true` (default), renders the built-in icon for the current `color`. Set to `false` to omit the icon entirely. */
	hasIcon?: boolean;
	/** Overrides the default icon for the current `color`. Receives the slot-computed className so color tokens still apply. */
	icon?: ComponentType<SVGProps<SVGSVGElement>>;
	/**
	 * Semantic color. Defaults to `'neutral'`.
	 * - `neutral` — generic info; no strong signal.
	 * - `success` — positive confirmation.
	 * - `danger` — error or destructive outcome.
	 * - `warning` — caution; user attention needed.
	 * - `info` — informational highlight.
	 * - `creative`, `dynamic`, `playful` — brand-aligned accents.
	 */
	color?: AlertColorType;
	/**
	 * Deprecated and ignored: Alert has a single size (1rem × 0.75rem padding,
	 * 14px title, 12px paragraph) whatever this is set to. Leave it out.
	 *
	 * @deprecated Alert has a single size; stop passing `size`.
	 */
	size?: AlertSizeType;
	/**
	 * When `true`, removes background and padding so the alert blends inline
	 * with surrounding text (e.g., inline form field errors). Colors switch
	 * to the ghost token ramp for lower visual weight.
	 */
	ghost?: boolean;
} & ComponentProps<'div'>;

/**
 * Alert surfaces feedback about an outcome or state change — success, error,
 * warning, or informational. Compose it from the exposed sub-components to
 * build the layout you need: `Alert.Content` groups a `Alert.Title` and any
 * number of `Alert.Paragraph` / `Alert.ParagraphHtml`; `Alert.Actions` adds
 * trailing buttons, and every `secondary` or `ghost` Button inside the Alert
 * takes its color; `Alert.Pictograms` renders a 64px illustration. Pass
 * `onDismiss` to show a close button; `hasIcon={false}` to hide the default
 * icon; `icon` to substitute a custom icon component.
 *
 * Accessibility: the root carries `role="alert"`; `aria-labelledby` points at
 * the rendered `Alert.Title` (when present) and `aria-describedby` at the
 * paragraph wrapper. Multiple Alerts on the same page receive unique ids via
 * `useId()`. The dismiss control has an accessible name of `Dismiss`.
 *
 * Do **not** use Alert for transient toast notifications (use a Toast
 * component) or for large error pages (use a dedicated empty-state).
 *
 * @summary Feedback banner with color variants, optional icon, and dismiss
 *
 * @example
 * <Alert color="success">
 *   <Alert.Content>
 *     <Alert.Title>Policy saved</Alert.Title>
 *     <Alert.Paragraph>Your changes are live.</Alert.Paragraph>
 *   </Alert.Content>
 * </Alert>
 *
 * @example
 * <Alert color="warning" onDismiss={() => setOpen(false)}>
 *   <Alert.Content>
 *     <Alert.Title>Session expiring</Alert.Title>
 *     <Alert.Paragraph>Renew to continue editing.</Alert.Paragraph>
 *   </Alert.Content>
 *   <Alert.Actions>
 *     <Alert.Button variant="secondary" onClick={renew}>Renew session</Alert.Button>
 *   </Alert.Actions>
 * </Alert>
 *
 * @example
 * <Alert color="danger" ghost>
 *   <Alert.Paragraph>This field is required.</Alert.Paragraph>
 * </Alert>
 */
export const Alert = ({
	children,
	onDismiss,
	hasIcon = true,
	icon,
	color = 'neutral',
	// Deprecated and ignored; taken out so it is not forwarded to the `<div>`.
	size: _size,
	ghost = false,
	className,
	...props
}: PropsWithChildren<AlertProps>) => {
	const slotsStyles = alertRecipe({ color, ghost });
	const rootId = useId();
	const titleId = `${rootId}-title`;
	const descId = `${rootId}-desc`;

	const hasTitle = containsComponent(children, AlertTitle as ComponentType<unknown>);
	const hasDescription =
		containsComponent(children, AlertParagraph as ComponentType<unknown>) ||
		containsComponent(children, AlertParagraphHtml as ComponentType<unknown>);

	const Icon = icon ?? iconMapping[color];
	const shouldRenderIcon = icon ? true : hasIcon;

	return (
		<AlertContext value={{ size: 'sm', slotsStyles, titleId, descId }}>
			<div
				role="alert"
				aria-labelledby={hasTitle ? titleId : undefined}
				aria-describedby={hasDescription ? descId : undefined}
				data-slot="alert-root"
				{...props}
				className={cn(slotsStyles.root(), className)}>
				{onDismiss && (
					<div className="order-last ml-auto self-center pl-2.5">
						<Button
							variant="ghost"
							size="sm"
							iconOnly
							aria-label="Dismiss"
							// `text-current` replaces the ghost text token, so the X follows the alert's color.
							className={cn('text-current', alertButtonFocusRing)}
							onClick={onDismiss}>
							<XIcon />
						</Button>
					</div>
				)}
				{shouldRenderIcon && (
					<span data-slot="alert-icon-wrapper" aria-hidden className={slotsStyles.iconWrapper()}>
						<Icon className={slotsStyles.icon()} data-slot="alert-icon" />
					</span>
				)}
				{/* As tall as the dismiss button at least, so a single line of text centers on it. */}
				<div id={descId} className={cn('flex w-full items-center gap-10', onDismiss && 'min-h-8')}>
					{children}
				</div>
			</div>
		</AlertContext>
	);
};

Alert.Title = AlertTitle;
Alert.Paragraph = AlertParagraph;
Alert.ParagraphHtml = AlertParagraphHtml;
Alert.Content = AlertContent;
Alert.Actions = AlertActions;
Alert.Button = AlertButton;
Alert.Pictograms = AlertPictograms;
