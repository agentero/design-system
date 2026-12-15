'use client';

import {
	type FocusEventHandler,
	type Ref,
	use,
	useEffect,
	useEffectEvent,
	useImperativeHandle,
	useRef,
	useState
} from 'react';

import { CalendarDate, parseDate } from '@internationalized/date';
import {
	DateField,
	DateFieldStateContext,
	DateInput,
	DateSegment,
	I18nProvider
} from 'react-aria-components';
import { tv } from 'tailwind-variants';

import { cn } from '../../lib';
import { useBaseInputContext } from '../combobox/input-context';
import type { InputSize } from '../input';

/**
 * Style recipe for InputDate. Slots: `root` (the bordered frame, drawn as an
 * `Input`) and `segment` (each editable part and separator). Focus, invalid
 * and disabled come from the data attributes react-aria sets on the frame.
 *
 * @summary tailwind-variants recipe backing the InputDate frame and segments
 */
export const inputDateRecipe = tv({
	slots: {
		root: [
			'box-border flex w-full min-w-0 cursor-text items-center rounded-md px-4 shadow-sm',
			'border border-solid border-border-input-default bg-bg-input-normal text-text-input-normal',
			'outline-0 -outline-offset-1 outline-[transparent]',
			'transition-[color,box-shadow,outline-color,outline-offset,outline-width] duration-75',
			'data-focus-within:border-border-input-focus data-focus-within:outline-border-input-focus',
			'data-focus-within:outline-[0.125rem] data-focus-within:outline-offset-[-0.0625rem]',
			'data-invalid:border-border-input-destructive',
			'data-invalid:data-focus-within:border-border-input-destructive',
			'data-invalid:data-focus-within:outline-border-input-destructive',
			'data-disabled:cursor-default data-disabled:border-border-input-disable',
			'data-disabled:bg-bg-input-disable data-disabled:text-text-input-disable data-disabled:shadow-none'
		],
		segment: [
			// The padding is taken back by the margin, so the text starts where an
			// Input's does and the focus highlight still has room around the digits.
			'-mx-0.25 rounded-xs px-0.25 tabular-nums caret-transparent outline-none',
			'data-placeholder:text-text-input-placeholder',
			'data-[type=literal]:mx-0 data-[type=literal]:px-0 data-[type=literal]:text-text-input-placeholder',
			'data-focused:bg-bg-default-base-primary-hover data-focused:text-text-input-normal',
			// Two attributes, so it outranks the placeholder and literal colours.
			'data-disabled:data-type:text-text-input-disable'
		]
	},
	variants: {
		size: {
			sm: { root: 'h-8 text-sm' },
			md: { root: 'h-10 text-sm' },
			lg: { root: 'h-12 rounded-lg text-base' }
		}
	},
	defaultVariants: {
		size: 'md'
	}
});

/** What `controlRef` receives: `focus` moves the focus to the first segment. */
export type InputDateControl = { focus: () => void };

export type InputDateProps = {
	/** Id of the frame. Inside a `FieldText` it comes from the field. */
	id?: string;
	/** Name of the hidden input that submits the date as `YYYY-MM-DD` with a native form. */
	name?: string;
	/**
	 * The date, as `YYYY-MM-DD`, for a controlled field. `null` or `''` leaves
	 * it empty; a string that is not a date does too.
	 */
	value?: string | null;
	/** The starting date, as `YYYY-MM-DD`, for an uncontrolled field. */
	defaultValue?: string | null;
	/**
	 * Called with the date as `YYYY-MM-DD` once month, day and year are filled
	 * in, and with `null` when one of them is cleared or the day does not exist
	 * in that month. The year is a date from
	 * its first digit, so typing `2027` passes through `0002`, `0020` and `0202`.
	 */
	onValueChange?: (value: string | null) => void;
	/** Earliest date, as `YYYY-MM-DD`. A date before it marks the field invalid. */
	min?: string;
	/** Latest date, as `YYYY-MM-DD`. A date after it marks the field invalid. */
	max?: string;
	/**
	 * Control height, as on `Input`. Defaults to `'md'`.
	 * - `sm` (32px) — dense layouts.
	 * - `md` (40px) — standard form density.
	 * - `lg` (48px) — low-density forms; also raises the text to `base`.
	 */
	size?: InputSize;
	disabled?: boolean;
	readOnly?: boolean;
	/** Marks every segment `aria-required`. It does not validate. */
	required?: boolean;
	/** Paints the destructive border and marks the segments invalid. */
	'aria-invalid'?: boolean | 'true' | 'false';
	'aria-describedby'?: string;
	'aria-label'?: string;
	'aria-labelledby'?: string;
	/** Runs when the focus leaves the field, not when it moves between segments. */
	onBlur?: FocusEventHandler<Element>;
	onFocus?: FocusEventHandler<Element>;
	/** Receives `{ focus }`. Pass a form library's field ref here (react-hook-form's `field.ref`). */
	controlRef?: Ref<InputDateControl>;
	/** Styles the frame. */
	className?: string;
};

const toCalendarDate = (value: string | null | undefined): CalendarDate | null => {
	if (!value) return null;
	try {
		return parseDate(value);
	} catch {
		return null;
	}
};

type ShownSegment = { type: string; value?: number | null; isPlaceholder: boolean };

// The date the segments show, or `null` while one is empty or the day does not
// exist in that month (February 30th).
const shownDate = (segments: ShownSegment[]) => {
	const part = (type: string) => segments.find(segment => segment.type === type);
	const parts = [part('year'), part('month'), part('day')];
	if (parts.some(segment => !segment || segment.isPlaceholder || segment.value == null)) {
		return null;
	}
	const [year, month, day] = parts.map(segment => segment?.value ?? 0) as [number, number, number];
	const date = new CalendarDate(year, month, day);
	return date.day === day ? date.toString() : null;
};

// react-aria emits only complete, valid dates and keeps the last one while a
// segment is cleared, so the value is read from what the segments show.
const ReportShownDate = ({ onChange }: { onChange: (shown: string | null) => void }) => {
	const state = use(DateFieldStateContext);
	const shown = state ? shownDate(state.segments) : null;
	const report = useEffectEvent(onChange);

	useEffect(() => {
		report(shown);
	}, [shown]);

	return null;
};

/**
 * InputDate is a date field the user types into, month, day and year as
 * separate segments in the US order (`MM/DD/YYYY`), drawn as an
 * [Input](?path=/docs/components-input--docs) frame. Each segment takes digits
 * or the arrow keys; the focus moves to the next segment once one is complete,
 * and Backspace clears the one in focus. It has no calendar.
 *
 * The value is a `YYYY-MM-DD` string: `value` and `defaultValue` take it, and
 * any other string shows as an empty field. `onValueChange` receives it once
 * the three segments are filled in, on every digit of the year, and `null` as
 * soon as one of them is cleared or the day does not exist in that month, so a
 * form never keeps a date the field no longer shows. `name` submits it through
 * a hidden input, left out while the field is disabled, and a native form
 * reset starts the segments over. `min` and `max` mark a date outside them
 * invalid.
 *
 * The frame is a `role="group"` of `role="spinbutton"` segments, not an
 * `<input>`, so it takes its name from `aria-label` or `aria-labelledby`; a
 * `<label>` wrapping it focuses it but does not name it. It does not go
 * inside an [InputGroup](?path=/docs/components-inputgroup--docs), which only
 * frames a native input.
 * Inside a `FieldText` it takes the field's id, description, invalid, required,
 * disabled and read-only states, and is named after the field's label, as the
 * Combobox input is. The invalid state comes from `aria-invalid`, as on
 * `Input`. `onBlur` runs when the focus leaves the field, not between
 * segments.
 *
 * @summary Typed US date field with month, day and year segments
 * @dataAttribute {string} data-slot - Always set to "input-date" on the frame
 *
 * @example
 * <FieldText>
 *   <Label>Effective date</Label>
 *   <InputDate name="effectiveDate" onValueChange={setEffectiveDate} />
 * </FieldText>
 */
export const InputDate = (props: InputDateProps) => {
	const {
		id,
		name,
		value,
		defaultValue,
		onValueChange,
		min,
		max,
		size,
		disabled,
		readOnly,
		required,
		'aria-invalid': ariaInvalid,
		'aria-describedby': ariaDescribedBy,
		'aria-label': ariaLabel,
		'aria-labelledby': ariaLabelledBy,
		onBlur,
		onFocus,
		controlRef,
		className
	} = useBaseInputContext(props);
	const rootRef = useRef<HTMLDivElement>(null);
	const styles = inputDateRecipe({ size });

	useImperativeHandle(
		controlRef,
		() => ({
			focus: () => rootRef.current?.querySelector<HTMLElement>('[role="spinbutton"]')?.focus()
		}),
		[]
	);

	// A label only focuses a native control, and the frame is a group of
	// spinbuttons: a click on the field's label focuses the month here. A label
	// wrapping the field would hand the click to react-aria's hidden date input,
	// taking the focus off the segment clicked, so that hand-off is cancelled.
	useEffect(() => {
		if (disabled) return;
		const onClick = (event: MouseEvent) => {
			const root = rootRef.current;
			if (!root || !(event.target instanceof Element)) return;
			const wrapping = event.target.closest('label');
			const isWrapping = !!wrapping?.contains(root);
			const isFor = !!id && !!event.target.closest(`label[for="${CSS.escape(id)}"]`);
			if (!isWrapping && !isFor) return;
			if (isWrapping) event.preventDefault();
			if (root.contains(event.target)) return;
			root.querySelector<HTMLElement>('[role="spinbutton"]')?.focus();
		};
		// Captured: the segments stop the click before it bubbles to the document.
		document.addEventListener('click', onClick, true);
		return () => document.removeEventListener('click', onClick, true);
	}, [id, disabled]);

	// `reported` is the last date handed to the consumer. The segments are fed
	// a new date only when the consumer's value moves away from it, so a cleared
	// segment that reports `null` leaves the other two in place. A value that is
	// not `YYYY-MM-DD` counts as empty, so the field does not report it back.
	const isControlled = value !== undefined;
	const [ownValue, setOwnValue] = useState(defaultValue || null);
	const external = toCalendarDate(isControlled ? value : ownValue)?.toString() ?? null;
	const [reported, setReported] = useState(external);
	const [segmentsDate, setSegmentsDate] = useState(() => toCalendarDate(external));
	if (external !== reported) {
		setReported(external);
		setSegmentsDate(toCalendarDate(external));
	}

	const report = (shown: string | null) => {
		if (shown === reported) return;
		setReported(shown);
		if (!isControlled) setOwnValue(shown);
		onValueChange?.(shown);
	};

	return (
		<I18nProvider locale="en-US">
			<DateField
				ref={rootRef}
				id={id}
				value={segmentsDate}
				onChange={setSegmentsDate}
				minValue={toCalendarDate(min) ?? undefined}
				maxValue={toCalendarDate(max) ?? undefined}
				isDisabled={disabled}
				isReadOnly={readOnly}
				isRequired={required}
				isInvalid={ariaInvalid === true || ariaInvalid === 'true' ? true : undefined}
				validationBehavior="aria"
				shouldForceLeadingZeros
				aria-describedby={ariaDescribedBy}
				aria-label={ariaLabel}
				aria-labelledby={ariaLabelledBy}
				onBlur={onBlur}
				onFocus={onFocus}
				// The frame takes the layout, so a `className` sizing it works in a flex row.
				className="contents">
				<DateInput data-slot="input-date" data-size={size} className={cn(styles.root(), className)}>
					{segment => <DateSegment segment={segment} className={styles.segment()} />}
				</DateInput>
				<ReportShownDate onChange={report} />
				{name && <input type="hidden" name={name} value={reported ?? ''} disabled={disabled} />}
			</DateField>
		</I18nProvider>
	);
};

InputDate.displayName = 'InputDate';
