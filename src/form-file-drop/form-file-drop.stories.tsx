import type { Meta, StoryObj } from '@storybook/react-vite';
import { type UseFormProps, useForm } from 'react-hook-form';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { FormFileDrop } from '.';
import { Button } from '../button';
import { type FileDropValue } from '../file-drop';
import { Form } from '../form';

/**
 * FormFileDrop is a complete one-file upload field bound to one
 * react-hook-form value: the label, the drop zone or the file's preview,
 * helper text and validation error, laid out as in `FieldFileDrop` and wired
 * through `useController`. It renders inside a `Form.Root` and needs only a
 * `name`; `required`, `invalid` and the error reach the label, the zone and
 * the message with no ids written by hand.
 *
 * It covers the common case. For another layout, compose `useController` with
 * the `FieldFileDrop`, `FileDrop`, `Label` and `Field.*` primitives directly.
 */
const meta = {
	title: 'Components/FormFileDrop',
	component: FormFileDrop,
	tags: ['autodocs'],
	argTypes: {
		// The form the story renders owns the path: changing it would unbind the field.
		name: { control: false },
		label: { control: 'text' },
		description: { control: 'text' },
		tooltip: { control: 'text' },
		rejectMessage: { control: 'text' },
		removable: { control: 'boolean' },
		required: { control: 'boolean' },
		optional: { control: 'boolean' },
		disabled: { control: 'boolean' },
		readOnly: { control: 'boolean' }
	},
	args: {
		name: 'w9',
		label: 'W-9',
		description: 'Signed in the last 12 months.',
		rejectMessage: 'Upload the W-9 as a PDF.',
		removable: false,
		required: true,
		optional: false,
		disabled: false,
		readOnly: false
	}
} satisfies Meta<typeof FormFileDrop>;

export default meta;

type Story = StoryObj<typeof meta>;

// The stories with no play are the ones the controls and the Docs page drive;
// the hidden ones below them upload, reject and submit, and run as tests only.
const testOnly = ['!dev', '!autodocs', '!manifest'];

const onSubmit = fn();

// A one-page PDF built in place, so the preview shows a real document with no
// network: each object's byte offset goes into the cross-reference table.
const pdfBytes = (title: string) => {
	const content = `BT /F1 24 Tf 72 720 Td (${title}) Tj ET`;
	const objects = [
		'<< /Type /Catalog /Pages 2 0 R >>',
		'<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
		'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
		`<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
		'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'
	];
	let body = '%PDF-1.4\n';
	const offsets = objects.map((object, index) => {
		const offset = body.length;
		body += `${index + 1} 0 obj\n${object}\nendobj\n`;
		return offset;
	});
	const xref = body.length;
	const rows = offsets.map(offset => `${String(offset).padStart(10, '0')} 00000 n \n`).join('');

	return `${body}xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${rows}trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
};

const pdf = (name: string, title: string) =>
	new File([pdfBytes(title)], name, { type: 'application/pdf' });

// Stands in for the address of a file the app stored earlier.
const storedW9Url = URL.createObjectURL(pdf('w9.pdf', 'Form W-9, Northside Insurance'));

// A drop skips the picker's own `accept` filter, as a user dragging any file does.
const drop = (canvasElement: HTMLElement, file: File) => {
	const dataTransfer = new DataTransfer();
	dataTransfer.items.add(file);

	canvasElement
		.querySelector('[data-slot=file-drop]')!
		.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer }));
};

type ComplianceValues = {
	w9: FileDropValue | null;
};

const ComplianceForm = ({
	w9 = null,
	mode,
	cancellable,
	...args
}: Partial<Story['args']> & {
	w9?: FileDropValue | null;
	mode?: UseFormProps['mode'];
	cancellable?: boolean;
}) => {
	const methods = useForm<ComplianceValues>({ defaultValues: { w9 }, mode });

	return (
		<Form.Root
			methods={methods}
			onSubmit={onSubmit}
			aria-label="Agency compliance"
			className="flex max-w-120 flex-col items-start gap-7">
			<FormFileDrop
				label="W-9"
				rejectMessage="Upload the W-9 as a PDF."
				rules={{ required: 'Upload the signed W-9.' }}
				fileDropProps={{ accept: 'application/pdf' }}
				className="w-full"
				{...args}
				name="w9"
			/>
			<div className="flex gap-2">
				<Button type="submit">Save</Button>
				{cancellable && (
					<Button type="button" variant="secondary" onClick={() => methods.reset()}>
						Cancel
					</Button>
				)}
			</div>
		</Form.Root>
	);
};

/**
 * The field consumers write: a `name`, a `label`, the formats in
 * `fileDropProps.accept`, the message for a file they turn down and the
 * validation rule. `rules.required` fails while the zone is empty, so saving
 * with no file renders the error and marks the zone invalid.
 *
 * @summary Upload the user must provide, validating on submit
 */
export const Default: Story = {
	// The controls drive the field; the form owns the path, the value and the rule.
	render: args => <ComplianceForm {...args} />
};

/**
 * A form editing a stored record starts the value from the file's `url` and
 * `name`, and the field previews it. With `removable` a "Remove" button sits
 * next to "Replace file": it stores `null` and brings the drop zone back.
 *
 * @summary Stored file previewed, with Replace and Remove
 */
export const StoredFile: Story = {
	args: { removable: true, required: false },
	render: args => <ComplianceForm {...args} rules={{}} w9={{ url: storedW9Url, name: 'w9.pdf' }} />
};

/**
 * Saving with no file renders the error and marks the zone invalid; picking a
 * PDF clears both, offers only "Replace file" (the field is not `removable`)
 * and `{ file }` reaches `onSubmit`.
 */
export const ValidatesOnSubmit: Story = {
	tags: testOnly,
	render: () => <ComplianceForm description="Signed in the last 12 months." required />,
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByLabelText(/^W-9/);

		await expect(input).toBeRequired();
		await expect(canvas.queryByRole('alert')).toBeNull();

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await expect(await canvas.findByRole('alert')).toHaveTextContent('Upload the signed W-9.');
		await expect(input).toHaveAttribute('aria-invalid', 'true');
		await expect(input).toHaveAccessibleDescription(
			'Signed in the last 12 months. Upload the signed W-9. Accepted formats: PDF'
		);
		await expect(onSubmit).not.toHaveBeenCalled();

		const file = pdf('w9.pdf', 'Form W-9');
		await userEvent.upload(input, file);

		await expect(await canvas.findByTitle('File preview')).toBeVisible();
		await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());
		await expect(canvas.getByRole('button', { name: 'Replace file W-9' })).toBeVisible();
		await expect(canvas.queryByRole('button', { name: 'Remove W-9' })).toBeNull();

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({ w9: { file } }, expect.anything()));
	}
};

const onFileChange = fn();
const onFileReject = fn();

/**
 * A file `accept` turns down shows `rejectMessage` after the form's own error
 * and never reaches the value; the next accepted file clears both and is the
 * one submitted. The `fileDropProps` handlers run after the field's.
 */
export const RejectsThenAccepts: Story = {
	tags: testOnly,
	render: () => (
		<ComplianceForm fileDropProps={{ accept: 'application/pdf', onFileChange, onFileReject }} />
	),
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		onFileChange.mockClear();
		onFileReject.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByLabelText(/^W-9/);

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));
		await expect(await canvas.findByRole('alert')).toHaveTextContent('Upload the signed W-9.');

		const csv = new File(['agency,state\n'], 'agencies.csv', { type: 'text/csv' });
		drop(canvasElement, csv);

		await waitFor(() =>
			expect(canvas.getByRole('alert')).toHaveTextContent(
				'Upload the signed W-9.Upload the W-9 as a PDF.'
			)
		);
		await expect(onFileReject).toHaveBeenCalledWith(csv);
		await expect(input).toHaveAttribute('aria-invalid', 'true');
		await expect(canvas.queryByTitle('File preview')).toBeNull();

		const file = pdf('w9.pdf', 'Form W-9');
		drop(canvasElement, file);

		await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());
		await expect(onFileChange).toHaveBeenCalledWith(file);
		await expect(await canvas.findByTitle('File preview')).toBeVisible();
		await expect(canvas.getByRole('button', { name: 'Replace file W-9' })).not.toHaveAttribute(
			'aria-invalid'
		);

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({ w9: { file } }, expect.anything()));
	}
};

/**
 * "Remove" stores `null`, brings the drop zone back with the focus on it, and
 * clears a rejection.
 */
export const RemovesToNull: Story = {
	tags: testOnly,
	render: () => (
		<ComplianceForm
			removable
			required={false}
			rules={{}}
			w9={{ url: storedW9Url, name: 'w9.pdf' }}
		/>
	),
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		// A filled box takes no drop, so the CSV comes through the picker, past its filter.
		const user = userEvent.setup({ applyAccept: false });
		await user.upload(
			canvas.getByLabelText('W-9', { selector: 'input' }),
			new File(['agency,state\n'], 'agencies.csv', { type: 'text/csv' })
		);
		await expect(await canvas.findByRole('alert')).toHaveTextContent('Upload the W-9 as a PDF.');

		await user.click(canvas.getByRole('button', { name: 'Remove W-9' }));

		await expect(canvas.getByLabelText('W-9', { selector: 'input' })).toHaveFocus();
		await expect(canvas.queryByRole('alert')).toBeNull();

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({ w9: null }, expect.anything()));
	}
};

/**
 * A reset brings the form back without the rejection, even when the value it
 * restores is the empty one the rejection was about.
 */
export const ResetClearsRejection: Story = {
	tags: testOnly,
	render: () => <ComplianceForm cancellable />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		drop(canvasElement, new File(['agency,state\n'], 'agencies.csv', { type: 'text/csv' }));
		await expect(await canvas.findByRole('alert')).toHaveTextContent('Upload the W-9 as a PDF.');

		await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }));

		await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());
		await expect(canvas.getByLabelText(/^W-9/)).not.toHaveAttribute('aria-invalid', 'true');
	}
};

/**
 * In the `onBlur` mode the field validates when the focus leaves it, and when
 * a file is dropped, which never focuses it.
 */
export const ValidatesOnBlur: Story = {
	tags: testOnly,
	render: () => <ComplianceForm mode="onBlur" />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await userEvent.tab();
		await expect(canvas.getByLabelText(/^W-9/)).toHaveFocus();
		await userEvent.tab();

		await expect(await canvas.findByRole('alert')).toHaveTextContent('Upload the signed W-9.');

		drop(canvasElement, pdf('w9.pdf', 'Form W-9'));

		await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());
	}
};

const NoDefaultForm = () => {
	const methods = useForm<Partial<ComplianceValues>>();

	return (
		<Form.Root methods={methods} onSubmit={onSubmit} aria-label="Agency compliance">
			<FormFileDrop label="W-9" name="w9" fileDropProps={{ accept: 'application/pdf' }} />
		</Form.Root>
	);
};

/**
 * A form with no default for the path starts the value as `undefined`;
 * touching the field with no rejection behind it shows no error.
 */
export const StartsUndefined: Story = {
	tags: testOnly,
	render: () => <NoDefaultForm />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await userEvent.tab();
		await expect(canvas.getByLabelText('W-9')).toHaveFocus();
		await userEvent.tab();

		await expect(canvas.getByLabelText('W-9')).toBeVisible();
		await expect(canvas.queryByRole('alert')).toBeNull();
	}
};
