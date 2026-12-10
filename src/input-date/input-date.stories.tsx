import { useRef, useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { Button } from '../button';
import { Field } from '../field';
import { FieldText } from '../field-text';
import { Label } from '../label';
import { InputDate, type InputDateControl } from './input-date';

/**
 * InputDate is a typed US date field: month, day and year as separate
 * segments in an `Input` frame. Its value is a `YYYY-MM-DD` string, and
 * `onValueChange` receives it once the three segments are filled in.
 */
const meta = {
	title: 'Components/InputDate',
	component: InputDate,
	tags: ['autodocs'],
	argTypes: {
		size: { control: 'radio', options: ['sm', 'md', 'lg'] },
		disabled: { control: 'boolean' },
		readOnly: { control: 'boolean' },
		'aria-invalid': { control: 'boolean' },
		min: { control: 'text' },
		max: { control: 'text' }
	},
	args: {
		'aria-label': 'Effective date',
		onValueChange: fn()
	},
	decorators: [
		Story => (
			<div className="max-w-96">
				<Story />
			</div>
		)
	]
} satisfies Meta<typeof InputDate>;

export default meta;

type Story = StoryObj<typeof meta>;

// The visible stories are the ones the controls and the Docs page drive; the
// hidden ones below them type, clear and submit, and run as tests only.
const testOnly = ['!dev', '!autodocs', '!manifest'];

const segments = (canvasElement: HTMLElement) => {
	const [month, day, year] = within(canvasElement).getAllByRole('spinbutton');
	if (!month || !day || !year) throw new Error('InputDate renders three segments');
	return [month, day, year] as const;
};

/**
 * An empty date field. Type the digits and the focus moves from month to day
 * to year; the arrow keys step the segment in focus.
 *
 * @summary Empty date field with month, day and year segments
 */
export const Default: Story = {};

/**
 * Inside a `FieldText`, with a label and a description: the field names the
 * date group after its label and describes it with the description.
 *
 * @summary Date field with a label and a description
 */
export const InAField: Story = {
	render: ({ 'aria-label': _ariaLabel, ...args }) => (
		<FieldText>
			<Label>Effective date</Label>
			<InputDate {...args} />
			<Field.Description>The day the policy starts.</Field.Description>
		</FieldText>
	)
};

/**
 * The three heights, `sm` (32px), `md` (40px, the default) and `lg` (48px),
 * as on `Input`.
 *
 * @summary The three field heights side by side
 */
export const Sizes: Story = {
	render: ({ 'aria-label': _ariaLabel, ...args }) => (
		<div className="flex flex-col gap-4">
			<InputDate {...args} size="sm" aria-label="Small date" />
			<InputDate {...args} size="md" aria-label="Medium date" />
			<InputDate {...args} size="lg" aria-label="Large date" />
		</div>
	)
};

/**
 * Inside an invalid `FieldText`, the field takes `aria-invalid`, which draws the
 * error border, and is described by the error, as an `Input` is.
 *
 * @summary Invalid date field with its error
 */
export const Invalid: Story = {
	render: ({ 'aria-label': _ariaLabel, ...args }) => (
		<FieldText invalid>
			<Label>Effective date</Label>
			<InputDate {...args} defaultValue="2027-02-13" />
			<Field.Error errors={[{ message: 'The policy cannot start on a weekend.' }]} />
		</FieldText>
	)
};

/**
 * A disabled field shows its date dimmed, leaves the tab order and is left out
 * of a form's data.
 *
 * @summary Disabled date field
 */
export const Disabled: Story = {
	args: { disabled: true, defaultValue: '2027-01-15' }
};

/**
 * A read-only field keeps its date focusable and submitted, but the segments
 * do not change.
 *
 * @summary Read-only date field
 */
export const ReadOnly: Story = {
	args: { readOnly: true, defaultValue: '2027-01-15' }
};

/**
 * Typing the eight digits fills the three segments and calls `onValueChange`
 * with the date as `YYYY-MM-DD`. A Backspace on the year empties the value
 * again while month and day stay.
 */
export const TypesADate: Story = {
	tags: testOnly,
	play: async ({ args, canvasElement }) => {
		const [month, day, year] = segments(canvasElement);

		await userEvent.click(month);
		await userEvent.keyboard('01152027');

		await expect(month).toHaveTextContent('01');
		await expect(day).toHaveTextContent('15');
		await expect(year).toHaveTextContent('2027');
		await expect(year).toHaveFocus();
		await expect(args.onValueChange).toHaveBeenLastCalledWith('2027-01-15');

		await userEvent.keyboard('{Backspace}{Backspace}{Backspace}{Backspace}');
		await expect(args.onValueChange).toHaveBeenLastCalledWith(null);
		await expect(month).toHaveTextContent('01');
		await expect(day).toHaveTextContent('15');
	}
};

/**
 * An uncontrolled field starts from `defaultValue`; clearing a segment calls
 * `onValueChange` with `null` and keeps the other two.
 */
export const StartsFromADefaultValue: Story = {
	tags: testOnly,
	args: { defaultValue: '2027-01-15' },
	play: async ({ args, canvasElement }) => {
		const [month, day, year] = segments(canvasElement);
		await expect(month).toHaveTextContent('01');
		await expect(day).toHaveTextContent('15');
		await expect(year).toHaveTextContent('2027');
		await expect(args.onValueChange).not.toHaveBeenCalled();

		await userEvent.click(year);
		await userEvent.keyboard('{Backspace}{Backspace}{Backspace}{Backspace}');
		await expect(args.onValueChange).toHaveBeenLastCalledWith(null);
		await expect(month).toHaveTextContent('01');
		await expect(day).toHaveTextContent('15');
	}
};

/**
 * A value that is not `YYYY-MM-DD` shows as empty and is not reported back, so
 * a form holding one is not marked as changed.
 */
export const IgnoresAValueThatIsNotADate: Story = {
	tags: testOnly,
	args: { value: '01/15/2027' },
	play: async ({ args, canvasElement }) => {
		const [month] = segments(canvasElement);
		await expect(month).toHaveTextContent('mm');
		await new Promise(resolve => setTimeout(resolve, 50));
		await expect(args.onValueChange).not.toHaveBeenCalled();
	}
};

/**
 * A controlled field shows the date it is given. Clearing a segment calls
 * `onValueChange` with `null` and leaves the other two segments as they were;
 * a new value from outside (a reset) fills all three.
 */
export const Controlled: Story = {
	tags: testOnly,
	render: function Render(args) {
		const [date, setDate] = useState<string | null>('2027-03-09');

		return (
			<div className="flex flex-col gap-2">
				<InputDate
					{...args}
					value={date}
					onValueChange={next => {
						setDate(next);
						args.onValueChange?.(next);
					}}
				/>
				<output>{date ?? 'empty'}</output>
				<Button type="button" onClick={() => setDate('2026-12-01')}>
					Load saved date
				</Button>
			</div>
		);
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const [month, day] = segments(canvasElement);

		await expect(month).toHaveTextContent('03');
		await expect(day).toHaveTextContent('09');

		await userEvent.click(day);
		await userEvent.keyboard('{Backspace}{Backspace}');

		await expect(args.onValueChange).toHaveBeenLastCalledWith(null);
		await expect(canvas.getByText('empty')).toBeInTheDocument();
		await expect(month).toHaveTextContent('03');
		await expect(segments(canvasElement)[2]).toHaveTextContent('2027');

		await userEvent.click(canvas.getByRole('button', { name: 'Load saved date' }));
		await expect(month).toHaveTextContent('12');
		await expect(day).toHaveTextContent('01');
		await expect(segments(canvasElement)[2]).toHaveTextContent('2026');
	}
};

/** A day the month does not have (February 30th) is not a date: `onValueChange` gets `null`. */
export const RejectsAMissingDay: Story = {
	tags: testOnly,
	play: async ({ args, canvasElement }) => {
		const [month] = segments(canvasElement);

		await userEvent.click(month);
		await userEvent.keyboard('02282027');
		await expect(args.onValueChange).toHaveBeenLastCalledWith('2027-02-28');

		await userEvent.click(segments(canvasElement)[1]);
		await userEvent.keyboard('30');
		await expect(args.onValueChange).toHaveBeenLastCalledWith(null);
	}
};

/** A date outside `min` and `max` marks the segments invalid and paints the frame. */
export const OutsideTheBounds: Story = {
	tags: testOnly,
	args: { min: '2027-01-01', max: '2027-12-31' },
	play: async ({ canvasElement }) => {
		const [month] = segments(canvasElement);
		const frame = canvasElement.querySelector('[data-slot=input-date]');

		await userEvent.click(month);
		await userEvent.keyboard('06152027');
		await expect(frame).not.toHaveAttribute('data-invalid');

		await userEvent.click(month);
		await userEvent.keyboard('06152028');
		await expect(frame).toHaveAttribute('data-invalid');
		await expect(month).toHaveAttribute('aria-invalid', 'true');
	}
};

/**
 * Inside a `FieldText` the group takes its name from the label, its
 * description and states from the field, and a click on the label focuses the
 * month.
 */
export const TakesTheFieldWiring: Story = {
	tags: testOnly,
	render: ({ 'aria-label': _ariaLabel, ...args }) => (
		<FieldText invalid required>
			<Label>Effective date</Label>
			<InputDate {...args} />
			<Field.Description>The day the policy starts.</Field.Description>
			<Field.Error>Enter the effective date.</Field.Error>
		</FieldText>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const group = canvas.getByRole('group', { name: 'Effective date' });
		const [month] = segments(canvasElement);

		await expect(group).toHaveAccessibleDescription(/The day the policy starts\./);

		await userEvent.click(canvas.getByText('Effective date'));
		await expect(month).toHaveFocus();
		await expect(month).toHaveAttribute('aria-invalid', 'true');
		await expect(month).toHaveAttribute('aria-required', 'true');
		await expect(canvasElement.querySelector('[data-slot=input-date]')).toHaveAttribute(
			'data-invalid'
		);
	}
};

/** `onBlur` runs once the focus leaves the field, not while it moves between segments. */
export const BlursOnLeave: Story = {
	tags: testOnly,
	args: { onBlur: fn() },
	render: args => (
		<div className="flex flex-col gap-2">
			<InputDate {...args} />
			<Button type="button">Next</Button>
		</div>
	),
	play: async ({ args, canvasElement }) => {
		const [month] = segments(canvasElement);

		await userEvent.click(month);
		await userEvent.tab();
		await userEvent.tab();
		await expect(args.onBlur).not.toHaveBeenCalled();

		await userEvent.tab();
		await expect(args.onBlur).toHaveBeenCalledTimes(1);
	}
};

/** A native form submits the date as `YYYY-MM-DD` under `name`, and nothing while it is incomplete. */
export const SubmitsWithANativeForm: Story = {
	tags: testOnly,
	render: args => {
		const onSubmit = args.onValueChange;

		return (
			<form
				aria-label="Policy"
				onSubmit={event => {
					event.preventDefault();
					onSubmit?.(new FormData(event.currentTarget).get('effectiveDate') as string);
				}}>
				<InputDate {...args} onValueChange={undefined} name="effectiveDate" />
				<Button type="submit">Save</Button>
			</form>
		);
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const [month] = segments(canvasElement);

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));
		await expect(args.onValueChange).toHaveBeenLastCalledWith('');

		await userEvent.click(month);
		await userEvent.keyboard('01152027');
		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));
		await expect(args.onValueChange).toHaveBeenLastCalledWith('2027-01-15');

		await userEvent.click(segments(canvasElement)[2]);
		await userEvent.keyboard('{Backspace}{Backspace}{Backspace}{Backspace}');
		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));
		await expect(args.onValueChange).toHaveBeenLastCalledWith('');
	}
};

/** A disabled field is left out of the form's data, as a disabled `Input` is. */
export const LeavesADisabledDateOut: Story = {
	tags: testOnly,
	render: args => (
		<form
			aria-label="Policy"
			onSubmit={event => {
				event.preventDefault();
				args.onValueChange?.(new FormData(event.currentTarget).get('effectiveDate') as string);
			}}>
			<InputDate {...args} onValueChange={undefined} name="effectiveDate" disabled />
			<Button type="submit">Save</Button>
		</form>
	),
	args: { defaultValue: '2027-01-15' },
	play: async ({ args, canvasElement }) => {
		await userEvent.click(within(canvasElement).getByRole('button', { name: 'Save' }));
		await expect(args.onValueChange).toHaveBeenLastCalledWith(null);
	}
};

/**
 * A native form reset starts the segments over, also when only some were
 * typed, and an uncontrolled field goes back to its `defaultValue`.
 */
export const StartsOverOnAFormReset: Story = {
	tags: testOnly,
	render: args => (
		<form aria-label="Policy" className="flex flex-col gap-2">
			<InputDate {...args} aria-label="Effective date" name="effectiveDate" />
			<InputDate {...args} aria-label="Renewal date" defaultValue="2028-01-15" />
			<Button type="reset">Reset</Button>
		</form>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const effective = () => within(canvas.getByRole('group', { name: 'Effective date' }));
		const renewal = () => within(canvas.getByRole('group', { name: 'Renewal date' }));

		await userEvent.click(effective().getAllByRole('spinbutton')[0]!);
		await userEvent.keyboard('0115');
		await userEvent.click(renewal().getAllByRole('spinbutton')[2]!);
		await userEvent.keyboard('{Backspace}');
		await userEvent.click(canvas.getByRole('button', { name: 'Reset' }));

		await waitFor(() => expect(effective().getAllByRole('spinbutton')[0]).toHaveTextContent('mm'));
		await expect(effective().getAllByRole('spinbutton')[1]).toHaveTextContent('dd');
		await expect(renewal().getAllByRole('spinbutton')[2]).toHaveTextContent('2028');
	}
};

/** `controlRef` receives `{ focus }`, which focuses the month segment. */
export const FocusesThroughControlRef: Story = {
	tags: testOnly,
	render: function Render(args) {
		const control = useRef<InputDateControl>(null);

		return (
			<div className="flex flex-col gap-2">
				<InputDate {...args} controlRef={control} />
				<Button type="button" onClick={() => control.current?.focus()}>
					Focus the date
				</Button>
			</div>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await userEvent.click(canvas.getByRole('button', { name: 'Focus the date' }));
		await waitFor(() => expect(segments(canvasElement)[0]).toHaveFocus());
	}
};

/**
 * Inside a wrapping `<label>`, a click on a segment keeps the focus there and
 * a click on the label text focuses the month. A `className` sizes the frame,
 * also in a flex row.
 */
export const InsideALabelAndARow: Story = {
	tags: testOnly,
	render: args => (
		<div className="flex flex-col gap-6">
			{/* oxlint-disable-next-line jsx-a11y/label-has-associated-control -- the case under test: a label wrapping a field that is not a native control */}
			<label className="flex flex-col gap-2 text-sm">
				Wrapped date
				<InputDate {...args} />
			</label>
			<div data-testid="row" className="flex items-center gap-2">
				<InputDate aria-label="Row date" className="w-40" />
				<Button>Go</Button>
			</div>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const [month, , year] = segments(canvas.getByRole('group', { name: 'Effective date' }));

		await userEvent.click(year);
		await expect(year).toHaveFocus();
		await userEvent.click(canvas.getByText('Wrapped date'));
		await expect(month).toHaveFocus();
		await userEvent.keyboard('01');
		await expect(month).toHaveTextContent('01');

		const frame = canvas.getByRole('group', { name: 'Row date' }).getBoundingClientRect();
		const go = canvas.getByRole('button', { name: 'Go' }).getBoundingClientRect();
		await expect(frame.width).toBe(160);
		await expect(go.left - frame.right).toBe(8);
	}
};
