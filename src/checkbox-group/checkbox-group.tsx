'use client';

import {
	ComponentPropsWithRef,
	createContext,
	ReactNode,
	Ref,
	use,
	useId,
	useImperativeHandle,
	useMemo,
	useRef,
	useState
} from 'react';

import { tv, VariantProps } from 'tailwind-variants';

import { cn, mergeProps, mergeRefs } from '../../lib';
import { Checkbox } from '../checkbox';
import { useFieldContext } from '../field';

/**
 * Style recipe for CheckboxGroup. Slots: `root`, `item`, `label` (the clickable row), `control` (24px
 * slot for the box), `checkbox` (classes for the box itself), `text`. The `chip` variant paints the
 * label as a pill with a small round check.
 */
export const checkboxGroupRecipe = tv({
	slots: {
		// Figma leaves 16px between the label block and the options, where the field's gap is 8;
		// an error below gets the same 16px.
		root: [
			'flex [:is([data-slot=field-content],[data-slot=field-label],[data-slot=label],[data-slot=field-description])+&]:mt-2',
			'[&:has(+[data-slot=field-error])]:mb-2'
		],
		item: 'group/checkbox-group-item flex',
		label: [
			'flex cursor-pointer items-start gap-3 text-sm text-text-input-normal select-none',
			'group-data-disabled/checkbox-group-item:cursor-not-allowed',
			'in-data-readonly:cursor-default'
		],
		control: 'flex size-6 shrink-0 items-center justify-center',
		checkbox: '',
		// The checkbox dims itself when disabled; only the text needs it here.
		text: 'flex min-h-6 items-center group-data-disabled/checkbox-group-item:opacity-50'
	},
	variants: {
		orientation: {
			vertical: { root: 'flex-col gap-2' },
			horizontal: { root: 'flex-row flex-wrap gap-x-6 gap-y-2' }
		},
		variant: {
			default: {},
			chip: {
				root: 'items-start gap-2',
				label: [
					'min-h-8 min-w-18 items-center justify-center gap-1.5 rounded-2xl border border-border-default-neutral-secondary pr-3 pl-2.5',
					'transition-colors duration-150',
					'group-data-[state=unchecked]/checkbox-group-item:not-in-data-readonly:group-not-data-disabled/checkbox-group-item:hover:bg-bg-default-neutral-secondary',
					'group-data-[state=checked]/checkbox-group-item:border-icon-default-brand-tertiary group-data-[state=checked]/checkbox-group-item:bg-bg-default-brand-tertiary group-data-[state=checked]/checkbox-group-item:text-text-default-brand-tertiary',
					'group-data-[state=checked]/checkbox-group-item:not-in-data-readonly:group-not-data-disabled/checkbox-group-item:hover:bg-bg-default-brand-tertiary-hover',
					'outline-solid outline-2 outline-offset-2 outline-transparent has-focus-visible:outline-focus-ring-button-primary',
					'has-aria-invalid:border-border-input-destructive has-aria-invalid:has-focus-visible:outline-focus-ring-button-destructive',
					// A disabled chip takes the disabled input fill; a checked one keeps its checked fill.
					'group-data-[state=unchecked]/checkbox-group-item:group-data-disabled/checkbox-group-item:border-border-checkbox-disabled group-data-[state=unchecked]/checkbox-group-item:group-data-disabled/checkbox-group-item:bg-bg-input-disable',
					// The chip carries the focus ring and the invalid border, so the check inside keeps neither.
					// Scoped from the label so it outranks the Checkbox's own aria-invalid and focus classes.
					'[&_[data-slot=checkbox]]:outline-0 [&_[data-slot=checkbox]]:aria-invalid:border-border-default-neutral-secondary'
				],
				control: 'size-3',
				// The chip carries the focus ring, so the box drops its own.
				checkbox: [
					'size-3 rounded-full border border-border-default-neutral-secondary',
					'enabled:data-[state=unchecked]:shadow-none',
					'data-[state=checked]:border-icon-default-brand-tertiary data-[state=checked]:bg-icon-default-brand-tertiary',
					'*:-inset-px [&_svg]:size-2.5'
				]
			}
		}
	},
	defaultVariants: {
		orientation: 'vertical',
		variant: 'default'
	}
});

export type CheckboxGroupVariants = VariantProps<typeof checkboxGroupRecipe>;

type CheckboxGroupContextValue = {
	value: string[];
	toggle: (itemValue: string, checked: boolean) => void;
	styles: ReturnType<typeof checkboxGroupRecipe>;
	name?: string;
	disabled?: boolean;
	readOnly?: boolean;
	invalid?: ComponentPropsWithRef<'button'>['aria-invalid'];
};

const CheckboxGroupContext = createContext<CheckboxGroupContextValue | null>(null);

/** What `controlRef` receives: a handle a form library can focus. */
export type CheckboxGroupControl = { focus: () => void };

export type CheckboxGroupRootProps = Omit<
	ComponentPropsWithRef<'div'>,
	'defaultValue' | 'onChange'
> & {
	/** Controlled list of checked item values. */
	value?: string[];
	/** Initial list of checked item values for an uncontrolled group. */
	defaultValue?: string[];
	/** Fires with the next list of checked values, in the order the items were checked. */
	onValueChange?: (value: string[]) => void;
	/** Disables every item in the group. */
	disabled?: boolean;
	/** Keeps every item focusable but stops it from toggling; each checkbox gets `aria-readonly`. */
	readOnly?: boolean;
	/** `vertical` (default) stacks the items; `horizontal` lays them in a row that wraps. */
	orientation?: CheckboxGroupVariants['orientation'];
	/**
	 * `default` draws a checkbox beside each label; `chip` draws each item as a pill with a small
	 * round check, for short answers. Pair `chip` with `orientation="horizontal"`.
	 */
	variant?: CheckboxGroupVariants['variant'];
	/** Form field name shared by every item; each checked item submits `name=value`. */
	name?: string;
	/**
	 * Receives `{ focus }`, which moves focus to the first enabled checkbox.
	 * Pass a form library's field ref here (react-hook-form's `field.ref`) so it
	 * can focus the group on a failed submit.
	 */
	controlRef?: Ref<CheckboxGroupControl>;
};

/**
 * Multi-select list of checkboxes that holds its checked values as a
 * `string[]`. Renders `role="group"`: name it with `aria-labelledby` or
 * `aria-label`, or put it inside a `Field.Root`, which names, describes,
 * invalidates, disables and makes it read-only (the group's own props win).
 *
 * Not for options inside a `Command` or `Combobox` list, where a focusable
 * checkbox would nest inside the option: use the Combobox's multiple
 * selection. There is no `required`: "at least one" belongs to the form layer.
 *
 * Every native `<div>` attribute is forwarded to the group except
 * `aria-invalid`, which goes to the checkboxes (`role="group"` does not
 * support it). With react-hook-form, wire it through `Controller` (`value`,
 * `onValueChange`, `field.ref` as `controlRef`, and an `onBlur` that calls
 * `field.onBlur` only when the focus leaves the group, as the `WithReactHookForm`
 * story does), or use `FormCheckboxGroup`.
 * A press on an item's text or box keeps the focus in the group, so a form
 * validating on blur does not see it left mid-pick.
 *
 * @summary Multi-select checkbox list holding its checked values as a string array
 *
 * @example
 * <span id="lobs">Lines of business</span>
 * <CheckboxGroup.Root aria-labelledby="lobs" defaultValue={['home']} onValueChange={setLobs}>
 *   <CheckboxGroup.Item value="home">Home</CheckboxGroup.Item>
 *   <CheckboxGroup.Item value="auto">Auto</CheckboxGroup.Item>
 * </CheckboxGroup.Root>
 *
 * @dataAttribute {string} data-orientation - "vertical" | "horizontal"
 * @dataAttribute {string} data-variant - "default" | "chip"
 * @dataAttribute {string} data-disabled - Present when the whole group is disabled
 * @dataAttribute {string} data-readonly - Present when the group is read-only
 */
export const Root = ({
	value: valueProp,
	defaultValue = [],
	onValueChange,
	disabled: disabledProp,
	readOnly: readOnlyProp,
	orientation = 'vertical',
	variant = 'default',
	name,
	'aria-invalid': invalidProp,
	'aria-labelledby': labelledByProp,
	'aria-describedby': describedByProp,
	ref,
	controlRef,
	className,
	children,
	...props
}: CheckboxGroupRootProps) => {
	const field = useFieldContext();
	const styles = checkboxGroupRecipe({ orientation, variant });
	const labelledBy =
		labelledByProp ?? (props['aria-label'] !== undefined ? undefined : field?.labelId);
	const disabled = disabledProp ?? (field?.disabled || undefined);
	const readOnly = readOnlyProp ?? (field?.readOnly || undefined);
	const invalid = invalidProp ?? (field?.invalid || undefined);
	const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
	const value = valueProp ?? uncontrolledValue;
	// Own ids join the field's error and description instead of replacing them.
	const describedBy = mergeProps(
		{ 'aria-describedby': field?.describedBy },
		{ 'aria-describedby': describedByProp }
	)['aria-describedby'];

	const rootRef = useRef<HTMLDivElement>(null);
	const mergedRef = useMemo(() => mergeRefs(rootRef, ref), [ref]);

	useImperativeHandle(
		controlRef,
		() => ({
			focus: () =>
				rootRef.current?.querySelector<HTMLElement>('[role="checkbox"]:not([disabled])')?.focus()
		}),
		[]
	);

	const toggle = (itemValue: string, checked: boolean) => {
		if (readOnly) return;

		const next = checked
			? [...value.filter(v => v !== itemValue), itemValue]
			: value.filter(v => v !== itemValue);

		if (valueProp === undefined) setUncontrolledValue(next);
		onValueChange?.(next);
	};

	return (
		<CheckboxGroupContext value={{ value, toggle, styles, name, disabled, readOnly, invalid }}>
			<div
				{...props}
				ref={mergedRef}
				// oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- a <fieldset> would need a <legend>; aria-labelledby names the group
				role="group"
				data-slot="checkbox-group"
				data-orientation={orientation}
				data-variant={variant}
				data-disabled={disabled || undefined}
				data-readonly={readOnly || undefined}
				aria-labelledby={labelledBy}
				aria-describedby={describedBy}
				className={cn(styles.root(), className)}>
				{children}
			</div>
		</CheckboxGroupContext>
	);
};
Root.displayName = 'CheckboxGroup.Root';

export type CheckboxGroupItemProps = Omit<ComponentPropsWithRef<'div'>, 'children'> & {
	/** Value added to the group's list when this item is checked. */
	value: string;
	/** Disables this item only. The group's `disabled` wins over `false`. */
	disabled?: boolean;
	/** The item's label. Keep it free of interactive elements: it is rendered inside a `<label>`. */
	children: ReactNode;
};

/**
 * One option of a [CheckboxGroup](?path=/docs/components-checkboxgroup--docs):
 * a `Checkbox` and its `<label>`, inside `CheckboxGroup.Root`. Native `<div>`
 * attributes go to the row, except `id`, which goes to the checkbox.
 *
 * @summary Checkbox and label for one value of the group
 *
 * @dataAttribute {string} data-state - "checked" | "unchecked"
 * @dataAttribute {string} data-disabled - Present when the item or its group is disabled
 */
export const Item = ({
	id: idProp,
	value,
	disabled,
	className,
	children,
	...props
}: CheckboxGroupItemProps) => {
	const context = use(CheckboxGroupContext);
	const generatedId = useId();
	const checkboxRef = useRef<HTMLButtonElement>(null);

	if (!context) throw new Error('CheckboxGroup.Item must be rendered inside CheckboxGroup.Root.');

	const { styles } = context;
	const id = idProp ?? generatedId;
	const checked = context.value.includes(value);
	const isDisabled = context.disabled || disabled;

	return (
		<div
			{...props}
			data-slot="checkbox-group-item"
			data-state={checked ? 'checked' : 'unchecked'}
			data-disabled={isDisabled || undefined}
			className={cn(styles.item(), className)}>
			{/* The label wraps the box's slot and the gap too, so the whole row toggles. */}
			{/* oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- it only moves the focus; the click still goes through the label */}
			<label
				htmlFor={id}
				data-slot="checkbox-group-item-label"
				className={styles.label()}
				// A press on the item would blur the focused checkbox before its click
				// lands, with the focus on <body> in between (Safari does not focus a
				// clicked button at all), so a form validating on blur would see the
				// group left. Keep the focus and move it straight to this checkbox.
				onMouseDown={event => {
					event.preventDefault();
					if (event.button === 0 && !isDisabled)
						checkboxRef.current?.focus({ focusVisible: false });
				}}>
				<span data-slot="checkbox-group-item-control" className={styles.control()}>
					<Checkbox
						ref={checkboxRef}
						id={id}
						name={context.name}
						value={value}
						checked={checked}
						onCheckedChange={checked => context.toggle(value, checked === true)}
						disabled={isDisabled}
						aria-readonly={context.readOnly}
						aria-invalid={context.invalid}
						className={styles.checkbox()}
					/>
				</span>
				<span data-slot="checkbox-group-item-text" className={styles.text()}>
					{children}
				</span>
			</label>
		</div>
	);
};
Item.displayName = 'CheckboxGroup.Item';
