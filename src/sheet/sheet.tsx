'use client';

import { ComponentProps, createContext, useContext, useId, useLayoutEffect, useState } from 'react';

import * as DialogPrimitive from '@radix-ui/react-dialog';
import { XIcon } from 'lucide-react';
import { tv } from 'tailwind-variants';

import { cn } from '../../lib';
import { deferEscapeToCombobox } from '../../lib/combobox-escape';
import { Button } from '../button';

type RootProps = ComponentProps<typeof DialogPrimitive.Root>;

/**
 * Whether the sheet blocks the page behind it, and what `Sheet.Body` reads to
 * take its name from `Sheet.Title`. The title registers itself through
 * `setHasTitle`, so a titleless sheet leaves the body unnamed instead of
 * pointing it at a missing id.
 */
const SheetContext = createContext<{
	modal: boolean;
	titleId?: string;
	hasTitle?: boolean;
	setHasTitle?: (hasTitle: boolean) => void;
}>({ modal: true });

/**
 * Root of a side panel that slides in from the right edge of the screen, for
 * the detail of a list row, a history, or a form that needs more room than a
 * modal without taking the user off the page. It owns the open state,
 * controlled via `open`/`onOpenChange` or uncontrolled via
 * `defaultOpen`/`Trigger`. Built on Radix UI Dialog, so focus handling,
 * `Escape` dismissal and ARIA wiring come for free.
 *
 * Compose `Root` with `Content` (the panel), and fill it with `Header` (built-in
 * X button) holding `Title` and an optional `Description`, then `Body`
 * (scrollable) and an optional `Footer` (actions that stay in sight). Close it
 * from inside with `Close asChild` around your own button.
 *
 * By default the sheet is modal: it dims the page, traps focus and closes on a
 * click outside. Pass `modal={false}` for a panel the user works next to: no
 * overlay, the page behind stays usable, and the sheet stays open while it is
 * used, closing only from its X button, `Escape` or your own state.
 *
 * For a short confirmation or a form that interrupts the flow, use
 * [Modal](?path=/docs/components-modal--docs) instead. For content anchored to
 * a trigger, use [Popover](?path=/docs/components-popover--docs).
 *
 * @summary Side panel that slides in from the right edge of the screen
 *
 * @example
 * ```tsx
 * import { Sheet } from '@agentero/design-system/sheet';
 *
 * <Sheet.Root open={!!selected} onOpenChange={isOpen => !isOpen && close()}>
 *   <Sheet.Content>
 *     <Sheet.Header>
 *       <Sheet.Title>Appointment status</Sheet.Title>
 *       <Sheet.Description>Openly · California</Sheet.Description>
 *     </Sheet.Header>
 *     <Sheet.Body>…</Sheet.Body>
 *     <Sheet.Footer>
 *       <Sheet.Close asChild>
 *         <Button variant="ghost">Cancel</Button>
 *       </Sheet.Close>
 *       <Button>Save</Button>
 *     </Sheet.Footer>
 *   </Sheet.Content>
 * </Sheet.Root>
 * ```
 */
export const Root = ({ modal = true, ...props }: RootProps) => (
	<SheetContext.Provider value={{ modal }}>
		<DialogPrimitive.Root modal={modal} {...props} />
	</SheetContext.Provider>
);
Root.displayName = 'Sheet.Root';

type TriggerProps = ComponentProps<typeof DialogPrimitive.Trigger>;

/**
 * Button that opens the Sheet. Pass `asChild` to delegate rendering to a
 * custom element (e.g. a `Button`) while inheriting Radix's wiring.
 *
 * @summary Toggle button that opens the Sheet
 */
export const Trigger = (props: TriggerProps) => (
	<DialogPrimitive.Trigger data-slot="sheet-trigger" {...props} />
);
Trigger.displayName = 'Sheet.Trigger';

/**
 * Slots of the Sheet: `overlay` (the dimmed page, modal sheets only), `content`
 * (the floating panel, 1rem from the right edge and 38rem wide at most),
 * `header`, `heading`, `title`, `description`, `body` (scrollable) and
 * `footer`.
 */
// `motion-reduce:animate-none!` — the `!` outranks the higher-specificity data-[state=…] rules
export const sheetRecipe = tv({
	slots: {
		overlay: [
			'fixed inset-0 z-(--z-index-top-layer) bg-overlay-dark-300',
			'data-[state=open]:animate-modal-overlay-in data-[state=closed]:animate-modal-overlay-out',
			'motion-reduce:animate-none!'
		],
		content: [
			'fixed inset-y-4 right-4 z-(--z-index-top-layer) flex w-[calc(100vw-2rem)] max-w-152 flex-col overflow-hidden',
			'rounded-md border border-border-default-base-primary bg-bg-default-base-primary shadow-lg outline-none',
			'data-[state=open]:animate-sheet-in data-[state=closed]:animate-sheet-out',
			'motion-reduce:animate-none!'
		],
		header:
			'flex shrink-0 items-start gap-2 border-b border-border-default-base-primary ps-6 pe-3 pt-4 pb-3',
		heading: 'flex min-w-0 flex-1 flex-col pt-1',
		title: 'truncate text-base font-semibold text-text-default-base-primary',
		description: 'truncate text-sm text-text-default-base-secondary',
		body: 'flex-1 overflow-y-auto px-6 pt-7 pb-6',
		// Outside the scrolling body, so its actions stay in sight; hidden while it holds nothing.
		footer:
			'flex shrink-0 items-center justify-end gap-2 border-t border-border-default-base-primary px-6 py-3 empty:hidden'
	}
});

const slots = sheetRecipe();

const isToastInteraction = (event: Event) =>
	event.target instanceof Element && Boolean(event.target.closest('[data-sonner-toaster]'));

type ContentProps = ComponentProps<typeof DialogPrimitive.Content>;

/**
 * The panel, portalled to the right edge of the viewport. It slides in from the
 * right and back out, and appears and leaves at once when the user prefers
 * reduced motion. Labelled by `Sheet.Title` automatically; pass `aria-label` for the
 * rare titleless sheet. Every Radix `Dialog.Content` prop is forwarded, such as
 * `onCloseAutoFocus` to send focus elsewhere on close.
 *
 * A click on a toast never closes it, so the confirmation of an action taken in
 * the sheet can be dismissed without losing the sheet. Inside a sheet with
 * `modal={false}`, no click outside closes it, and closing it while the user
 * works on the page leaves focus where it is instead of moving it to the
 * `Trigger`.
 *
 * An Escape pressed in a `Combobox` or `Autocomplete` inside it goes to that
 * field first, and only the Escape the field has no use for closes the sheet.
 * `onEscapeKeyDown` runs for that last one only: call `preventDefault()` on it
 * to keep the sheet open, as an edit in progress does to cancel the edit.
 *
 * @summary Side panel surface pinned to the right edge
 */
export const Content = ({
	className,
	children,
	onEscapeKeyDown,
	onInteractOutside,
	onCloseAutoFocus,
	...props
}: ContentProps) => {
	const { modal } = useContext(SheetContext);
	const titleId = useId();
	const [hasTitle, setHasTitle] = useState(false);

	return (
		<SheetContext.Provider value={{ modal, titleId, hasTitle, setHasTitle }}>
			<DialogPrimitive.Portal>
				<DialogPrimitive.Overlay data-slot="sheet-overlay" className={slots.overlay()} />
				<DialogPrimitive.Content
					data-slot="sheet-content"
					className={cn(slots.content(), className)}
					onEscapeKeyDown={event => {
						if (deferEscapeToCombobox(event)) return;
						onEscapeKeyDown?.(event);
					}}
					onInteractOutside={event => {
						onInteractOutside?.(event);
						if (!modal || isToastInteraction(event)) event.preventDefault();
					}}
					onCloseAutoFocus={event => {
						onCloseAutoFocus?.(event);
						// The panel is gone by now, so focus that is not on the body was on the page behind a
						// non-modal sheet, and Radix would pull it back to the trigger.
						const focused = document.activeElement;
						if (!modal && focused && focused !== document.body) event.preventDefault();
					}}
					{...props}>
					{children}
				</DialogPrimitive.Content>
			</DialogPrimitive.Portal>
		</SheetContext.Provider>
	);
};
Content.displayName = 'Sheet.Content';

type HeaderProps = ComponentProps<'header'>;

/**
 * Top bar of the sheet: `Sheet.Title` with an optional `Sheet.Description`
 * below it, the close (X) button on the right, and a divider under it. It stays
 * in place while `Sheet.Body` scrolls.
 *
 * @summary Sheet heading row with built-in close button
 */
export const Header = ({ className, children, ...props }: HeaderProps) => (
	<header data-slot="sheet-header" className={slots.header({ className })} {...props}>
		<div className={slots.heading()}>{children}</div>
		<DialogPrimitive.Close asChild>
			<Button variant="ghost" size="sm" iconOnly aria-label="Close">
				<XIcon />
			</Button>
		</DialogPrimitive.Close>
	</header>
);
Header.displayName = 'Sheet.Header';

// No `asChild`: Slot would clone the inner `<span id>` and its id would replace
// the one Radix names the dialog with.
type TitleProps = Omit<ComponentProps<typeof DialogPrimitive.Title>, 'asChild'>;

/**
 * Title of the sheet, truncated to one line. Radix wires it as the sheet's
 * accessible name via `aria-labelledby`. Place it inside `Sheet.Header`.
 *
 * @summary Sheet title and accessible name
 */
export const Title = ({ className, children, ...props }: TitleProps) => {
	const { titleId, setHasTitle } = useContext(SheetContext);

	useLayoutEffect(() => {
		setHasTitle?.(true);
		return () => setHasTitle?.(false);
	}, [setHasTitle]);

	return (
		<DialogPrimitive.Title
			data-slot="sheet-title"
			className={slots.title({ className })}
			{...props}>
			<span id={titleId}>{children}</span>
		</DialogPrimitive.Title>
	);
};
Title.displayName = 'Sheet.Title';

type DescriptionProps = ComponentProps<typeof DialogPrimitive.Description>;

/**
 * Supporting line under `Sheet.Title`, such as the record the sheet shows or a
 * date, truncated to one line. Wired as the sheet's accessible description via
 * `aria-describedby`. Place it inside `Sheet.Header`.
 *
 * @summary Supporting text below the Sheet title
 */
export const Description = ({ className, ...props }: DescriptionProps) => (
	<DialogPrimitive.Description
		data-slot="sheet-description"
		className={slots.description({ className })}
		{...props}
	/>
);
Description.displayName = 'Sheet.Description';

type BodyProps = ComponentProps<'section'>;

/**
 * Scrollable content area of the sheet, filling the room between the header
 * and the footer. Focusable (`tabIndex 0`) so keyboard users can scroll it with
 * the arrow keys, and a region named after `Sheet.Title` so that focus stop is
 * announced. In a sheet without a `Sheet.Title` it stays unnamed.
 *
 * @summary Scrollable sheet content area
 */
export const Body = ({ className, ...props }: BodyProps) => {
	const { titleId, hasTitle } = useContext(SheetContext);

	return (
		<section
			data-slot="sheet-body"
			aria-labelledby={hasTitle ? titleId : undefined}
			// oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a scrollable region has to take focus to scroll by keyboard
			tabIndex={0}
			className={slots.body({ className })}
			{...props}
		/>
	);
};
Body.displayName = 'Sheet.Body';

type FooterProps = ComponentProps<'div'>;

/**
 * Right-aligned action row under `Sheet.Body`, outside its scroll, so the
 * actions stay in sight however long the content is. It hides itself while it
 * holds nothing, so content deep in the body can render its actions into it
 * through a portal (pass a callback `ref` to get the element).
 *
 * @summary Right-aligned sheet action row that stays in sight
 */
export const Footer = ({ className, ...props }: FooterProps) => (
	<div data-slot="sheet-footer" className={slots.footer({ className })} {...props} />
);
Footer.displayName = 'Sheet.Footer';

type CloseProps = ComponentProps<typeof DialogPrimitive.Close>;

/**
 * Closes the sheet when activated. Pass `asChild` to wrap your own button.
 *
 * @summary Closes the Sheet when activated
 */
export const Close = (props: CloseProps) => (
	<DialogPrimitive.Close data-slot="sheet-close" {...props} />
);
Close.displayName = 'Sheet.Close';
