'use client';

import { ComponentPropsWithRef, ReactNode } from 'react';

import * as LabelPrimitive from '@radix-ui/react-label';
import { tv, VariantProps } from 'tailwind-variants';

import { cn } from '../../lib';
import { useLabelContext } from './context';

/** Style recipe for Label. Slots: `root`, `text`, `optional`, `required`. */
export const labelRecipe = tv({
	slots: {
		root: 'flex flex-wrap gap-1 py-0.25 text-sm font-semibold text-text-input-normal',
		text: 'align-middle',
		// `text-input-optional` does not exist in the theme; this reuses the
		// muted token Field.Description already uses, so the two stay in step.
		optional: 'font-normal text-text-input-placeholder',
		required: 'align-middle text-text-input-destructive'
	}
});

export type LabelVariants = VariantProps<typeof labelRecipe>;

export type LabelProps = ComponentPropsWithRef<typeof LabelPrimitive.Root> &
	LabelVariants & {
		/** Appends a muted " (optional)" suffix. Ignored when `required` is set. */
		optional?: boolean;
		/** Appends a decorative asterisk. Mark the control itself `required` too — the asterisk is `aria-hidden`. */
		required?: boolean;
	};

type LabelTextProps = Pick<LabelProps, 'optional' | 'required'> & { children?: ReactNode };

/**
 * What a label shows: the caption, its muted " (optional)" and its asterisk.
 * Internal: `Label` renders it inside a `<label>`, and a group field renders it
 * inside the title that names its group through `aria-labelledby`, where a
 * `<label for>` has no single control to point at.
 */
export const LabelText = ({ children, optional = false, required = false }: LabelTextProps) => {
	// `required` wins over `optional` rather than throwing: a published component
	// should not crash the page over contradictory props.
	const showOptional = optional && !required;
	const styles = labelRecipe();

	return (
		<>
			<span className={styles.text()}>
				{children}
				{showOptional && (
					<>
						{' '}
						<span className={styles.optional()}>(optional)</span>
					</>
				)}
			</span>

			{required && (
				<span aria-hidden className={styles.required()}>
					*
				</span>
			)}
		</>
	);
};

/**
 * Accessible caption for a form control, built on Radix's Label primitive so it
 * associates with the control via `htmlFor` and does not select text on
 * double-click.
 *
 * Keep it text-only. Nesting an interactive element (a help tooltip trigger, a
 * button) inside a `<label>` gives that element the label's accessible name and
 * makes a click focus the control — render it as a sibling instead.
 *
 * When a container provides `LabelContext`, the label takes `htmlFor` and
 * `required` from it and associates itself with the control without an explicit
 * `htmlFor`; `Field.Root` is one such container. Standalone it behaves as a
 * plain label. Its own props always win over the context.
 *
 * @summary Accessible caption for a form control
 *
 * @example
 * <Label htmlFor="phone" optional>Phone number</Label>
 * <Input id="phone" type="tel" />
 */
export const Label = (props: LabelProps) => {
	// A surrounding container may supply `htmlFor` and `required` through
	// `LabelContext`; the label's own props always win over it.
	const { className, children, optional, required, ...rest } = useLabelContext(props);

	return (
		<LabelPrimitive.Root
			data-slot="label"
			className={cn(labelRecipe().root(), className)}
			{...rest}>
			<LabelText optional={optional} required={required}>
				{children}
			</LabelText>
		</LabelPrimitive.Root>
	);
};

Label.displayName = 'Label';
