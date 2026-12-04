import type { SVGProps } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import {
	CircleAlertIcon,
	CircleCheckIcon,
	InfoIcon,
	LightbulbIcon,
	StarIcon,
	TriangleAlertIcon
} from 'lucide-react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { Button } from '../button';
import { Alert } from './alert';

const LegacyBarePathIcon = (props: SVGProps<SVGSVGElement>) => (
	<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden {...props}>
		<path d="M11.25 12.75H6.25a.75.75 0 0 1 0-1.5h5v-5a.75.75 0 0 1 1.5 0v5h5a.75.75 0 0 1 0 1.5h-5v5a.75.75 0 0 1-1.5 0z" />
	</svg>
);

const LegacyHardcodedFillIcon = (props: SVGProps<SVGSVGElement>) => (
	<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden {...props}>
		<path
			fill="#434856"
			d="M11.25 12.75H6.25a.75.75 0 0 1 0-1.5h5v-5a.75.75 0 0 1 1.5 0v5h5a.75.75 0 0 1 0 1.5h-5v5a.75.75 0 0 1-1.5 0z"
		/>
	</svg>
);

const COLORS = [
	'neutral',
	'success',
	'danger',
	'warning',
	'info',
	'creative',
	'dynamic',
	'playful'
] as const;

const Stack = ({ children }: { children: React.ReactNode }) => (
	<div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>{children}</div>
);

/**
 * Alert surfaces feedback about outcomes or state changes — success, danger,
 * warning, or info. Compose it from `Alert.Content`, `Alert.Title`,
 * `Alert.Paragraph`, `Alert.Actions`, and `Alert.Button` to build the layout
 * your flow needs. Eight colors and a ghost mode cover most feedback
 * scenarios. The icon lines up with the first line of text, and actions and
 * the dismiss button center against the text.
 */
const meta = {
	title: 'Components/Alert',
	component: Alert,
	tags: ['autodocs'],
	argTypes: {
		color: { control: 'select', options: COLORS },
		// Deprecated and ignored: Alert has a single size.
		size: { table: { disable: true } },
		ghost: { control: 'boolean' },
		hasIcon: { control: 'boolean' },
		onDismiss: { control: 'boolean' },
		icon: {
			control: 'select',
			options: ['default', 'star', 'check', 'error', 'info', 'warning'],
			mapping: {
				default: undefined,
				star: StarIcon,
				check: CircleCheckIcon,
				error: CircleAlertIcon,
				info: InfoIcon,
				warning: TriangleAlertIcon
			}
		}
	},
	args: {
		color: 'neutral',
		ghost: false,
		hasIcon: true
	},
	render: ({ onDismiss, ...args }) => (
		<Alert {...args} onDismiss={onDismiss ? () => {} : undefined}>
			<Alert.Content>
				<Alert.Title>Title</Alert.Title>
				<Alert.Paragraph>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Alert.Paragraph>
			</Alert.Content>
		</Alert>
	)
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Args-controlled playground. Toggle `color`, `ghost`, `hasIcon`, and
 * `onDismiss` from the Controls panel to explore every visual combination.
 *
 * @summary Default args playground for Alert
 */
export const Default: Story = {};

/* --------------- Colors --------------- */

/**
 * Neutral color is the default and carries no strong semantic signal — use it
 * for generic inline information.
 *
 * @summary Neutral color (default)
 */
export const Neutral: Story = { args: { color: 'neutral' } };

/**
 * Success color confirms a positive outcome — saved record, completed task,
 * healthy state.
 *
 * @summary Success color for positive outcomes
 */
export const Success: Story = { args: { color: 'success' } };

/**
 * Danger color flags errors and destructive outcomes that require the user's
 * attention.
 *
 * @summary Danger color for errors and destructive outcomes
 */
export const Danger: Story = { args: { color: 'danger' } };

/**
 * Warning color signals caution — the user should review before proceeding.
 *
 * @summary Warning color for cautionary feedback
 */
export const Warning: Story = { args: { color: 'warning' } };

/**
 * Info color highlights tips, hints, or secondary informational content.
 *
 * @summary Info color for informational highlights
 */
export const Info: Story = { args: { color: 'info' } };

/**
 * Creative color uses a brand-aligned purple accent for marketing or
 * onboarding moments.
 *
 * @summary Creative brand accent color
 */
export const Creative: Story = { args: { color: 'creative' } };

/**
 * Dynamic color uses a brand-aligned orange accent for activity or
 * momentum-focused content.
 *
 * @summary Dynamic brand accent color
 */
export const Dynamic: Story = { args: { color: 'dynamic' } };

/**
 * Playful color uses a brand-aligned pink accent for lighter or celebratory
 * content.
 *
 * @summary Playful brand accent color
 */
export const Playful: Story = { args: { color: 'playful' } };

/* --------------- Ghost --------------- */

/**
 * Ghost mode removes the background and padding so the alert blends inline
 * with surrounding text (e.g., form field errors). Colors switch to the ghost
 * token ramp for lower visual weight.
 *
 * @summary Ghost mode for inline, low-emphasis alerts
 */
export const Ghost: Story = { args: { color: 'danger', ghost: true } };

/* --------------- Features --------------- */

/**
 * Dismissible alert. Providing `onDismiss` shows an icon-only close button
 * with `aria-label="Dismiss"` that inherits the alert's color.
 *
 * @summary Alert with a dismiss button
 */
export const WithDismiss: Story = {
	args: { color: 'warning', onDismiss: fn() },
	argTypes: { onDismiss: { control: false, action: 'onDismiss' } },
	render: args => (
		<Alert {...args}>
			<Alert.Content>
				<Alert.Title>Title</Alert.Title>
				<Alert.Paragraph>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Alert.Paragraph>
			</Alert.Content>
		</Alert>
	),
	play: async ({ canvasElement, args }) => {
		const canvas = within(canvasElement);

		const root = canvas.getByRole('alert');
		await expect(root).toHaveAttribute('data-slot', 'alert-root');
		await expect(root).toHaveAccessibleName('Title');

		const dismiss = canvas.getByRole('button', { name: 'Dismiss' });
		await userEvent.click(dismiss);
		await expect(args.onDismiss).toHaveBeenCalledTimes(1);
	}
};

/**
 * Alert with a trailing action pinned to the right edge. Use `Alert.Actions`
 * + `Alert.Button` for the common "message + action" pattern. A `secondary`
 * action takes the Alert's color for its text, border, hover and focus ring.
 *
 * @summary Alert with a trailing action button
 */
export const WithActions: Story = {
	args: { color: 'info' },
	render: ({ onDismiss, ...args }) => (
		<Alert {...args} onDismiss={onDismiss ? () => {} : undefined}>
			<Alert.Content>
				<Alert.Title>Update available</Alert.Title>
				<Alert.Paragraph>Reload to apply the latest version.</Alert.Paragraph>
			</Alert.Content>
			<Alert.Actions>
				<Alert.Button variant="secondary" onClick={() => {}}>
					Reload
				</Alert.Button>
			</Alert.Actions>
		</Alert>
	)
};

/**
 * Alert combining a dismiss button with a trailing action. Dismiss is pinned
 * to the right edge after the actions.
 *
 * @summary Alert with both dismiss and action
 */
export const WithDismissAndAction: Story = {
	args: { color: 'warning', onDismiss: (() => {}) as never },
	render: ({ onDismiss, ...args }) => (
		<Alert {...args} onDismiss={onDismiss ? () => {} : undefined}>
			<Alert.Content>
				<Alert.Title>Session expiring</Alert.Title>
				<Alert.Paragraph>Renew to continue editing.</Alert.Paragraph>
			</Alert.Content>
			<Alert.Actions>
				<Alert.Button variant="secondary" onClick={() => {}}>
					Renew session
				</Alert.Button>
			</Alert.Actions>
		</Alert>
	)
};

/**
 * Alert rendered without the built-in color icon. Use `hasIcon={false}` when
 * the surrounding context already conveys the semantic intent.
 *
 * @summary Alert without the default icon
 */
export const WithoutIcon: Story = {
	args: { color: 'info', hasIcon: false }
};

/**
 * Alert with a caller-supplied icon that replaces the default color icon. The
 * custom icon receives the slot-computed className so color tokens still
 * apply.
 *
 * @summary Alert with a custom icon override
 */
export const WithCustomIcon: Story = {
	args: { color: 'creative', icon: LightbulbIcon }
};

type Paint = ReturnType<typeof paintedWith>;

const paintedWith = (svg: SVGElement) => {
	const path = svg.querySelector('path') as SVGPathElement;
	return {
		color: getComputedStyle(svg).color,
		svgFill: getComputedStyle(svg).fill,
		pathFill: getComputedStyle(path).fill,
		pathStroke: getComputedStyle(path).stroke
	};
};

/**
 * Test only, hidden from the sidebar, the docs and the agents' manifest
 * (`!dev`, `!autodocs`, `!manifest`). The
 * `icon` slot lands on the icon's own `<svg>`, so Alert's compatibility rules
 * target `&`; the legacy shapes must take the alert's color like the lucide default.
 *
 * @summary Legacy filled icons take the alert color like the lucide default
 */
export const LegacyFilledIcon: Story = {
	tags: ['!dev', '!autodocs', '!manifest'],
	args: { color: 'warning' },
	render: args => (
		<div className="flex flex-col gap-2">
			<Alert {...args} icon={LightbulbIcon}>
				<Alert.Title>lucide</Alert.Title>
			</Alert>
			<Alert {...args} icon={LegacyBarePathIcon}>
				<Alert.Title>bare path</Alert.Title>
			</Alert>
			<Alert {...args} icon={LegacyHardcodedFillIcon}>
				<Alert.Title>hardcoded fill</Alert.Title>
			</Alert>
		</div>
	),
	play: async ({ canvasElement }) => {
		const icons = [...canvasElement.querySelectorAll<SVGElement>('[data-slot=alert-icon]')].map(
			paintedWith
		);
		await expect(icons).toHaveLength(3);
		const [lucide, barePath, hardcoded] = icons as [Paint, Paint, Paint];
		await expect(barePath.color).toBe(lucide.color);
		await expect(hardcoded.color).toBe(lucide.color);
		await expect(lucide.pathStroke).toBe(lucide.color);
		await expect(lucide.svgFill).toBe('none');
		await expect(lucide.pathFill).toBe('none');
		await expect(barePath.pathFill).toBe(lucide.color);
		await expect(hardcoded.pathFill).toBe(lucide.color);
	}
};

const centerOf = (element: Element) => {
	const { top, height } = element.getBoundingClientRect();
	return top + height / 2;
};

const firstLineCenterOf = (element: Element) =>
	element.getBoundingClientRect().top + parseFloat(getComputedStyle(element).lineHeight) / 2;

/**
 * Test only, hidden from the sidebar, the docs and the agents' manifest
 * (`!dev`, `!autodocs`, `!manifest`). In every layout the icon centers on
 * the first line of text (the title, or the first paragraph without one),
 * and the dismiss button and the actions center on the text.
 *
 * @summary Icon, text, actions and dismiss line up in every layout
 */
export const Alignment: Story = {
	tags: ['!dev', '!autodocs', '!manifest'],
	args: { color: 'warning' },
	render: ({ onDismiss: _onDismiss, ...args }) => (
		<div className="flex flex-col gap-2">
			<Alert {...args}>
				<Alert.Content>
					<Alert.Title>Title and paragraph</Alert.Title>
					<Alert.Paragraph>
						Lorem ipsum dolor sit amet, consectetur adipiscing elit.
					</Alert.Paragraph>
				</Alert.Content>
			</Alert>
			<Alert {...args}>
				<Alert.Title>Title only</Alert.Title>
			</Alert>
			<Alert {...args}>
				<Alert.Paragraph>Paragraph only</Alert.Paragraph>
			</Alert>
			<Alert {...args} onDismiss={() => {}}>
				<Alert.Paragraph>Paragraph and dismiss</Alert.Paragraph>
			</Alert>
			<Alert {...args} onDismiss={() => {}}>
				<Alert.Content>
					<Alert.Title>Title, paragraph and dismiss</Alert.Title>
					<Alert.Paragraph>
						Lorem ipsum dolor sit amet, consectetur adipiscing elit.
					</Alert.Paragraph>
				</Alert.Content>
			</Alert>
			<Alert {...args}>
				<Alert.Content>
					<Alert.Paragraph>Paragraph and action</Alert.Paragraph>
				</Alert.Content>
				<Alert.Actions>
					<Alert.Button variant="secondary" onClick={() => {}}>
						Reload
					</Alert.Button>
				</Alert.Actions>
			</Alert>
			<Alert {...args} onDismiss={() => {}}>
				<Alert.Content>
					<Alert.Title>Title, paragraph, action and dismiss</Alert.Title>
					<Alert.Paragraph>
						Lorem ipsum dolor sit amet, consectetur adipiscing elit.
					</Alert.Paragraph>
				</Alert.Content>
				<Alert.Actions>
					<Alert.Button variant="secondary" onClick={() => {}}>
						Reload
					</Alert.Button>
				</Alert.Actions>
			</Alert>
			<Alert {...args} ghost onDismiss={() => {}}>
				<Alert.Paragraph>Ghost paragraph and dismiss</Alert.Paragraph>
			</Alert>
		</div>
	),
	play: async ({ canvasElement }) => {
		const roots = [...canvasElement.querySelectorAll('[data-slot=alert-root]')];
		await expect(roots).toHaveLength(8);
		for (const root of roots) {
			const label = root.textContent;
			const firstLine = (root.querySelector('[data-slot=alert-title]') ??
				root.querySelector('[data-slot=alert-paragraph]')) as Element;
			const text = root.querySelector('[data-slot=alert-content]') ?? firstLine;
			const icon = root.querySelector('[data-slot=alert-icon]') as Element;
			const dismiss = root.querySelector('button[aria-label=Dismiss]');
			const actions = root.querySelector('[data-slot=alert-actions]');

			await expect(
				Math.abs(centerOf(icon) - firstLineCenterOf(firstLine)),
				`icon on the first line: ${label}`
			).toBeLessThanOrEqual(0.5);
			if (dismiss) {
				await expect(
					Math.abs(centerOf(dismiss) - centerOf(text)),
					`dismiss centered on the text: ${label}`
				).toBeLessThanOrEqual(0.5);
			}
			if (actions) {
				await expect(
					Math.abs(centerOf(actions) - centerOf(text)),
					`actions centered on the text: ${label}`
				).toBeLessThanOrEqual(0.5);
			}
		}
	}
};

/**
 * Alert rendering a paragraph from pre-sanitized HTML via
 * `Alert.ParagraphHtml`. The caller is responsible for sanitizing the HTML
 * string before passing it in.
 *
 * @summary Alert paragraph rendered from HTML
 */
export const WithParagraphHtml: Story = {
	args: { color: 'success' },
	render: ({ onDismiss, ...args }) => (
		<Alert {...args} onDismiss={onDismiss ? () => {} : undefined}>
			<Alert.Content>
				<Alert.Title>Formatted content</Alert.Title>
				<Alert.ParagraphHtml html="Review the <strong>terms</strong> or <a href='https://example.com'>read the docs</a>." />
			</Alert.Content>
		</Alert>
	)
};

/**
 * Alert with a 64×64 pictogram in place of the inline icon. Use
 * `Alert.Pictograms` when the message benefits from a richer illustration.
 *
 * @summary Alert with a pictogram illustration
 */
export const WithPictograms: Story = {
	args: { color: 'info', hasIcon: false },
	render: ({ onDismiss, ...args }) => (
		<Alert {...args} onDismiss={onDismiss ? () => {} : undefined}>
			<Alert.Pictograms>
				<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden>
					<circle cx="32" cy="32" r="28" fill="currentColor" opacity="0.15" />
					<circle cx="32" cy="32" r="14" fill="currentColor" />
				</svg>
			</Alert.Pictograms>
			<Alert.Content>
				<Alert.Title>Pictogram example</Alert.Title>
				<Alert.Paragraph>
					Pictograms render at 64×64px whatever the illustration's own size.
				</Alert.Paragraph>
			</Alert.Content>
		</Alert>
	),
	play: async ({ canvasElement }) => {
		const pictogram = canvasElement.querySelector('[data-slot=alert-pictograms]') as Element;
		const content = canvasElement.querySelector('[data-slot=alert-content]') as Element;
		const gap = content.getBoundingClientRect().left - pictogram.getBoundingClientRect().right;
		await expect(gap).toBe(16);
	}
};

/**
 * Alert rendered with only a paragraph — no title. The root omits
 * `aria-labelledby` since there is no title to reference.
 *
 * @summary Alert with only a paragraph body
 */
export const OnlyParagraph: Story = {
	args: { color: 'neutral' },
	render: ({ onDismiss, ...args }) => (
		<Alert {...args} onDismiss={onDismiss ? () => {} : undefined}>
			<Alert.Paragraph>This field is required.</Alert.Paragraph>
		</Alert>
	)
};

/**
 * Single-paragraph alert with a dismiss button. The paragraph and its icon
 * center on the button instead of sitting above it.
 *
 * @summary Paragraph-only alert with a dismiss button
 */
export const OnlyParagraphWithDismiss: Story = {
	args: { color: 'warning', onDismiss: (() => {}) as never },
	render: ({ onDismiss, ...args }) => (
		<Alert {...args} onDismiss={onDismiss ? () => {} : undefined}>
			<Alert.Paragraph>Your session expires in 5 minutes.</Alert.Paragraph>
		</Alert>
	)
};

/**
 * Single-paragraph alert with a trailing action. The paragraph and its icon
 * center on the action button.
 *
 * @summary Paragraph-only alert with a trailing action
 */
export const OnlyParagraphWithAction: Story = {
	args: { color: 'info' },
	render: ({ onDismiss, ...args }) => (
		<Alert {...args} onDismiss={onDismiss ? () => {} : undefined}>
			<Alert.Content>
				<Alert.Paragraph>A new version of the portal is available.</Alert.Paragraph>
			</Alert.Content>
			<Alert.Actions>
				<Alert.Button variant="secondary" onClick={() => {}}>
					Reload
				</Alert.Button>
			</Alert.Actions>
		</Alert>
	)
};

/**
 * Action button rendered inline below the paragraphs, inside
 * `Alert.Content`, rather than pinned to the right via `Alert.Actions`.
 *
 * @summary Alert with actions placed below the content
 */
export const WithActionsBelow: Story = {
	args: { color: 'success' },
	render: ({ onDismiss, ...args }) => (
		<Alert {...args} onDismiss={onDismiss ? () => {} : undefined}>
			<Alert.Content>
				<Alert.Title>Upload complete</Alert.Title>
				<Alert.Paragraph>12 documents were added to the policy.</Alert.Paragraph>
				<div>
					<Alert.Button variant="secondary" onClick={() => {}}>
						View documents
					</Alert.Button>
				</div>
			</Alert.Content>
		</Alert>
	)
};

/**
 * Low-emphasis action. A `ghost` `Alert.Button` has no border and takes the
 * Alert's color for its text and hover.
 *
 * @summary Alert with a ghost action
 */
export const WithGhostAction: Story = {
	args: { color: 'success' },
	render: ({ onDismiss, ...args }) => (
		<Alert {...args} onDismiss={onDismiss ? () => {} : undefined}>
			<Alert.Content>
				<Alert.Title>Policy renewed</Alert.Title>
				<Alert.Paragraph>The new term starts on January 1.</Alert.Paragraph>
			</Alert.Content>
			<Alert.Actions>
				<Alert.Button variant="ghost" onClick={() => {}}>
					View policy
				</Alert.Button>
			</Alert.Actions>
		</Alert>
	)
};

/**
 * Action that navigates. With `asChild` the `Alert.Button` renders the
 * anchor itself: it keeps the button look in the Alert's color and is not
 * underlined. Links inside the paragraphs stay underlined.
 *
 * @summary Alert action rendered as a link with `asChild`
 */
export const WithLinkAction: Story = {
	args: { color: 'info' },
	render: ({ onDismiss, ...args }) => (
		<Alert {...args} onDismiss={onDismiss ? () => {} : undefined}>
			<Alert.Content>
				<Alert.Title>This agency is retired</Alert.Title>
				<Alert.Paragraph>
					Its producers moved to a new agency. Read the <a href="#retirement">retirement policy</a>{' '}
					to see what changed.
				</Alert.Paragraph>
			</Alert.Content>
			<Alert.Actions>
				<Alert.Button variant="secondary" asChild>
					<a href="#new-agency">Go to Acme Insurance</a>
				</Alert.Button>
			</Alert.Actions>
		</Alert>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const root = canvasElement.querySelector('[data-slot=alert-root]') as Element;
		const action = canvas.getByRole('link', { name: 'Go to Acme Insurance' });
		const paragraphLink = canvas.getByRole('link', { name: 'retirement policy' });
		await expect(getComputedStyle(action).textDecorationLine).toBe('none');
		await expect(getComputedStyle(action).color).toBe(getComputedStyle(root).color);
		await expect(getComputedStyle(paragraphLink).textDecorationLine).toBe('underline');
	}
};

/**
 * Test only, hidden from the sidebar, the docs and the agents' manifest
 * (`!dev`, `!autodocs`, `!manifest`). When the Alert is narrow the text
 * wraps and the action keeps its label on one line.
 *
 * @summary Actions keep one line in a narrow Alert
 */
export const NarrowActions: Story = {
	tags: ['!dev', '!autodocs', '!manifest'],
	args: { color: 'info' },
	render: ({ onDismiss: _onDismiss, ...args }) => (
		<div className="w-120">
			<Alert {...args}>
				<Alert.Content>
					<Alert.Title>This agency is retired</Alert.Title>
					<Alert.Paragraph>
						Its producers moved to a new agency. Read the retirement policy to see what changed.
					</Alert.Paragraph>
				</Alert.Content>
				<Alert.Actions>
					<Alert.Button variant="secondary">Go to Acme Insurance</Alert.Button>
				</Alert.Actions>
			</Alert>
		</div>
	),
	play: async ({ canvasElement }) => {
		const action = within(canvasElement).getByRole('button', { name: 'Go to Acme Insurance' });
		await expect(action.scrollHeight).toBeLessThanOrEqual(action.clientHeight);
	}
};

/**
 * Test only, hidden from the sidebar, the docs and the agents' manifest
 * (`!dev`, `!autodocs`, `!manifest`). Every `secondary`, `ghost` and `link`
 * Button inside the Alert, `Alert.Button` or plain, as a `<button>` or as an
 * anchor through `asChild`, is painted in the Alert's text color. Among the
 * anchors, only the paragraph link and the `link` Button are underlined.
 * The focus ring takes the Alert's color on `Alert.Button` only, so a
 * `primary` Button keeps the theme's.
 *
 * @summary Buttons inside an Alert take its color
 */
export const ButtonColors: Story = {
	tags: ['!dev', '!autodocs', '!manifest'],
	args: { color: 'success' },
	render: ({ onDismiss: _onDismiss, ...args }) => (
		<Alert {...args}>
			<Alert.Content>
				<Alert.Paragraph>
					Read the <a href="#terms">terms</a>.
				</Alert.Paragraph>
			</Alert.Content>
			<Alert.Actions>
				<Alert.Button variant="secondary">Alert secondary</Alert.Button>
				<Alert.Button variant="ghost">Alert ghost</Alert.Button>
				<Alert.Button>Alert link</Alert.Button>
				<Button variant="secondary">Plain secondary</Button>
				<Button variant="ghost">Plain ghost</Button>
				<Button variant="link">Plain link</Button>
				<Button variant="secondary" asChild>
					<a href="#secondary">Anchor secondary</a>
				</Button>
				<Button variant="link" asChild>
					<a href="#link">Anchor link</a>
				</Button>
				<Button variant="primary">Plain primary</Button>
			</Alert.Actions>
		</Alert>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const alertColor = getComputedStyle(
			canvasElement.querySelector('[data-slot=alert-root]') as Element
		).color;
		const buttons = [
			'Alert secondary',
			'Alert ghost',
			'Alert link',
			'Plain secondary',
			'Plain ghost',
			'Plain link'
		].map(name => canvas.getByRole('button', { name }));
		const anchorSecondary = canvas.getByRole('link', { name: 'Anchor secondary' });
		const anchorLink = canvas.getByRole('link', { name: 'Anchor link' });
		for (const element of [...buttons, anchorSecondary, anchorLink]) {
			await expect(getComputedStyle(element).color, element.textContent).toBe(alertColor);
		}
		await expect(getComputedStyle(anchorSecondary).textDecorationLine).toBe('none');
		await expect(getComputedStyle(anchorLink).textDecorationLine).toBe('underline');
		const terms = canvas.getByRole('link', { name: 'terms' });
		await expect(getComputedStyle(terms).textDecorationLine).toBe('underline');

		// The Alert's own Buttons draw their focus ring in its color; any other one keeps the theme's.
		const focusRing = (element: Element) =>
			getComputedStyle(element).getPropertyValue('--color-focus-ring-button-primary').toLowerCase();
		await expect(focusRing(canvas.getByRole('button', { name: 'Alert secondary' }))).toBe(
			'currentcolor'
		);
		await expect(focusRing(canvas.getByRole('button', { name: 'Plain primary' }))).not.toBe(
			'currentcolor'
		);
	}
};

/* --------------- Showcases --------------- */

/**
 * All eight colors in their primary (non-ghost) treatment, stacked for
 * comparison. Each alert uses the built-in icon mapping for its color.
 *
 * @summary Visual comparison of all Alert colors
 */
export const AllColors: Story = {
	render: () => (
		<Stack>
			{COLORS.map(color => (
				<Alert key={color} color={color}>
					<Alert.Content>
						<Alert.Title>{color}</Alert.Title>
						<Alert.Paragraph>
							This is a {color} alert variant with the default icon.
						</Alert.Paragraph>
					</Alert.Content>
				</Alert>
			))}
		</Stack>
	)
};

/**
 * All eight colors in ghost mode, stacked for comparison. Ghost alerts use a
 * lower-weight token ramp and omit background + padding.
 *
 * @summary Visual comparison of all Alert colors in ghost mode
 */
export const AllGhostColors: Story = {
	render: () => (
		<Stack>
			{COLORS.map(color => (
				<Alert key={color} color={color} ghost>
					<Alert.Content>
						<Alert.Title>{color} (ghost)</Alert.Title>
						<Alert.Paragraph>
							This is a {color} ghost alert variant with the ghost icon color.
						</Alert.Paragraph>
					</Alert.Content>
				</Alert>
			))}
		</Stack>
	)
};

/**
 * The two action variants, enabled and disabled, on all eight colors.
 * Text, border and hover come from the Alert's text color, so every color
 * gets matching buttons without tokens of its own.
 *
 * @summary Secondary and ghost actions on every Alert color
 */
export const AllColorsWithActions: Story = {
	render: () => (
		<Stack>
			{COLORS.map(color => (
				<Alert key={color} color={color}>
					<Alert.Content>
						<Alert.Title>{color}</Alert.Title>
						<Alert.Paragraph>Secondary and ghost actions, enabled and disabled.</Alert.Paragraph>
					</Alert.Content>
					<Alert.Actions>
						<div className="flex items-center gap-2">
							<Alert.Button variant="secondary" onClick={() => {}}>
								Secondary
							</Alert.Button>
							<Alert.Button variant="secondary" disabled>
								Disabled
							</Alert.Button>
							<Alert.Button variant="ghost" onClick={() => {}}>
								Ghost
							</Alert.Button>
							<Alert.Button variant="ghost" disabled>
								Disabled
							</Alert.Button>
						</div>
					</Alert.Actions>
				</Alert>
			))}
		</Stack>
	)
};
