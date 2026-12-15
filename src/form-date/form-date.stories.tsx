import type { Meta, StoryObj } from '@storybook/react-vite';
import { type UseFormProps, useForm } from 'react-hook-form';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { FormDate } from '.';
import { Button } from '../button';
import { Form } from '../form';

/**
 * FormDate is a complete date field bound to one react-hook-form value: label,
 * `InputDate`, helper text and validation error in the standard order, wired
 * through `useController`. It renders inside a `Form.Root` and needs only a
 * `name`. The form stores the date as `YYYY-MM-DD`, and `''` while it is
 * unfinished.
 */
const meta = {
	title: 'Components/FormDate',
	component: FormDate,
	tags: ['autodocs'],
	argTypes: {
		// The form the story renders owns the path: changing it would unbind the field.
		name: { control: false },
		orientation: { control: false },
		label: { control: 'text' },
		description: { control: 'text' },
		tooltip: { control: 'text' },
		required: { control: 'boolean' },
		optional: { control: 'boolean' },
		disabled: { control: 'boolean' },
		readOnly: { control: 'boolean' }
	},
	args: {
		name: 'effectiveDate',
		label: 'Effective date',
		description: 'The day the policy starts.',
		required: true,
		optional: false,
		disabled: false,
		readOnly: false
	}
} satisfies Meta<typeof FormDate>;

export default meta;

type Story = StoryObj<typeof meta>;

// The story with no play is the one the controls and the Docs page drive; the
// hidden ones below it type, submit and reset, and run as tests only.
const testOnly = ['!dev', '!autodocs', '!manifest'];

const onSubmit = fn();

type PolicyValues = {
	effectiveDate: string;
};

const PolicyForm = ({
	effectiveDate = '',
	formLabel = 'Policy',
	mode,
	resettable,
	...args
}: Partial<Story['args']> & {
	effectiveDate?: string;
	formLabel?: string;
	mode?: UseFormProps['mode'];
	resettable?: boolean;
}) => {
	const methods = useForm<PolicyValues>({ defaultValues: { effectiveDate }, mode });

	return (
		<Form.Root
			methods={methods}
			onSubmit={onSubmit}
			aria-label={formLabel}
			className="flex max-w-112 flex-col items-start gap-7">
			<FormDate
				label="Effective date"
				rules={{ required: 'Enter the effective date.' }}
				{...args}
				name="effectiveDate"
			/>
			<div className="flex gap-2">
				<Button type="submit">Save</Button>
				{resettable && (
					<>
						<Button
							type="button"
							variant="secondary"
							onClick={() => methods.reset({ effectiveDate: '2026-12-01' })}>
							Load saved date
						</Button>
						<Button
							type="button"
							variant="secondary"
							onClick={() => methods.reset({ effectiveDate: '' })}>
							Start over
						</Button>
					</>
				)}
			</div>
		</Form.Root>
	);
};

const segmentsIn = (container: HTMLElement) => {
	const [month, day, year] = within(container).getAllByRole('spinbutton');
	if (!month || !day || !year) throw new Error('FormDate renders three segments');
	return [month, day, year] as const;
};

const typeDate = async (container: HTMLElement, digits: string) => {
	await userEvent.click(segmentsIn(container)[0]);
	await userEvent.keyboard(digits);
};

/**
 * The field consumers write: a `name`, a label and the validation rule. Saving
 * with no date shows the error; the form receives the date as `YYYY-MM-DD`.
 *
 * @summary Required date field submitting YYYY-MM-DD
 */
export const Default: Story = {
	// The controls drive the field; the form owns the path, the value and the rule.
	render: args => <PolicyForm {...args} />
};

/**
 * Saving with no date shows the error, marks the segments invalid and focuses
 * the month; a full date clears both, and `onSubmit` receives `YYYY-MM-DD`.
 */
export const ValidatesOnSubmit: Story = {
	tags: testOnly,
	render: () => <PolicyForm />,
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);
		const [month] = segmentsIn(canvasElement);

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));
		await expect(await canvas.findByRole('alert')).toHaveTextContent('Enter the effective date.');
		await expect(month).toHaveAttribute('aria-invalid', 'true');
		await waitFor(() => expect(month).toHaveFocus());
		await expect(onSubmit).not.toHaveBeenCalled();

		await userEvent.keyboard('01152027');
		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));
		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ effectiveDate: '2027-01-15' }, expect.anything())
		);
		await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();
	}
};

/**
 * An unfinished date is no date: with a segment cleared the form holds `''`,
 * so `rules.required` fails on it, while the other two segments keep what the
 * user typed.
 */
export const UnfinishedIsEmpty: Story = {
	tags: testOnly,
	render: () => <PolicyForm effectiveDate="2027-01-15" />,
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);
		const [month, day, year] = segmentsIn(canvasElement);

		await expect(day).toHaveTextContent('15');
		await userEvent.click(day);
		await userEvent.keyboard('{Backspace}{Backspace}');
		await expect(month).toHaveTextContent('01');
		await expect(year).toHaveTextContent('2027');

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));
		await expect(await canvas.findByRole('alert')).toHaveTextContent('Enter the effective date.');
		await expect(onSubmit).not.toHaveBeenCalled();
	}
};

/** `reset` shows the date it writes in the three segments, and `''` empties them. */
export const ResetShowsTheDate: Story = {
	tags: testOnly,
	render: () => <PolicyForm resettable />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const [month, day, year] = segmentsIn(canvasElement);

		await userEvent.click(canvas.getByRole('button', { name: 'Load saved date' }));
		await expect(month).toHaveTextContent('12');
		await expect(day).toHaveTextContent('01');
		await expect(year).toHaveTextContent('2026');

		await userEvent.click(canvas.getByRole('button', { name: 'Start over' }));
		await expect(month).toHaveTextContent('mm');
		await expect(year).toHaveTextContent('yyyy');
	}
};

/**
 * Segments typed halfway leave the form value empty, so resetting to `''`
 * changes no value; the field still starts over, as a reset untouches it.
 */
export const ResetDropsAnUnfinishedDate: Story = {
	tags: testOnly,
	render: () => <PolicyForm resettable />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await typeDate(canvasElement, '0115');
		await expect(segmentsIn(canvasElement)[1]).toHaveTextContent('15');
		await userEvent.click(canvas.getByRole('button', { name: 'Start over' }));

		await waitFor(() => expect(segmentsIn(canvasElement)[0]).toHaveTextContent('mm'));
		await expect(segmentsIn(canvasElement)[1]).toHaveTextContent('dd');
	}
};

/** A form that validates on blur validates once the focus leaves the field, not between segments. */
export const ValidatesOnLeave: Story = {
	tags: testOnly,
	render: () => <PolicyForm mode="onBlur" />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await typeDate(canvasElement, '01');
		await userEvent.tab();
		await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();

		await userEvent.tab();
		await userEvent.tab();
		await expect(await canvas.findByRole('alert')).toHaveTextContent('Enter the effective date.');
	}
};

/**
 * A `disabled` or `readOnly` field keeps its date in the submitted data and
 * skips its rules; neither can be edited.
 */
export const SubmitsDisabledAndReadOnly: Story = {
	tags: testOnly,
	render: () => (
		<div className="flex flex-col gap-10">
			<PolicyForm disabled effectiveDate="2027-01-15" formLabel="Disabled policy" />
			<PolicyForm readOnly effectiveDate="2027-03-09" formLabel="Read-only policy" />
		</div>
	),
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);
		const disabledForm = canvas.getByRole('form', { name: 'Disabled policy' });
		const readOnlyForm = canvas.getByRole('form', { name: 'Read-only policy' });

		const [disabledMonth] = segmentsIn(disabledForm);
		await expect(disabledMonth).toHaveAttribute('aria-disabled', 'true');
		await userEvent.click(within(disabledForm).getByRole('button', { name: 'Save' }));
		await waitFor(() =>
			expect(onSubmit).toHaveBeenLastCalledWith({ effectiveDate: '2027-01-15' }, expect.anything())
		);

		const [readOnlyMonth] = segmentsIn(readOnlyForm);
		await userEvent.click(readOnlyMonth);
		await userEvent.keyboard('{ArrowUp}');
		await expect(readOnlyMonth).toHaveTextContent('03');
		await userEvent.click(within(readOnlyForm).getByRole('button', { name: 'Save' }));
		await waitFor(() =>
			expect(onSubmit).toHaveBeenLastCalledWith({ effectiveDate: '2027-03-09' }, expect.anything())
		);
	}
};

const onValueChange = fn();
const onBlur = fn();

/**
 * Handlers passed through `inputProps` run after react-hook-form's, and the
 * group's `aria-describedby` ids join the ones the field wires.
 */
export const PropsChaining: Story = {
	tags: testOnly,
	render: () => (
		<>
			<p id="date-note">Dates before 2020 are not quoted.</p>
			<PolicyForm inputProps={{ onValueChange, onBlur, 'aria-describedby': 'date-note' }} />
		</>
	),
	play: async ({ canvasElement }) => {
		onValueChange.mockClear();
		onBlur.mockClear();
		const canvas = within(canvasElement);
		const group = canvas.getByRole('group', { name: 'Effective date' });

		await expect(group).toHaveAccessibleDescription(/Dates before 2020 are not quoted\./);
		await typeDate(canvasElement, '01152027');
		await expect(onValueChange).toHaveBeenLastCalledWith('2027-01-15');
		await userEvent.tab();
		await expect(onBlur).toHaveBeenCalledTimes(1);
	}
};
