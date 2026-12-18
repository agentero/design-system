import type { Meta, StoryObj } from '@storybook/react-vite';
import { FormProvider, useForm, useWatch } from 'react-hook-form';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { Form } from '.';
import { Button } from '../button';
import { Field } from '../field';
import { FormRadioGroup } from '../form-radio-group';
import { FormText } from '../form-text';
import { RadioGroup } from '../radio-group';

/**
 * Form is the react-hook-form binding of the design system. `Form.Root` renders
 * the `<form>` and provides the `useForm()` instance to the form fields inside
 * it — `FormText` and the other `Form<X>` components — which bind themselves by
 * `name`. The submit goes through `handleSubmit`, so `onSubmit` only runs with
 * valid, typed values, and the element is always `noValidate`: validation is
 * react-hook-form's, and the `required` a field sets is announced without the
 * browser's own bubble.
 *
 * `react-hook-form` is an optional peer dependency: install it in the app and
 * keep a single copy, since the provider and the fields share one context.
 */
const meta = {
	title: 'Components/Form',
	component: Form.Root,
	subcomponents: { 'Form.Dependent': Form.Dependent },
	tags: ['autodocs'],
	argTypes: {
		'aria-label': { control: 'text' }
	}
} satisfies Meta;

export default meta;

type Story = StoryObj;

type AgencyValues = {
	agencyName: string;
	email: string;
};

const onSubmit = fn();

/**
 * A form with two required fields and a submit button. Submitting empty shows
 * both errors, marks both inputs invalid and focuses the first one — proof that
 * react-hook-form's `ref` reached the inputs. Once filled in, `onSubmit`
 * receives the typed values.
 *
 * @summary Form.Root with FormText fields validating on submit
 */
export const Default: Story = {
	render: () => {
		const methods = useForm<AgencyValues>({ defaultValues: { agencyName: '', email: '' } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Agency profile"
				className="flex flex-col items-start gap-7">
				<Field.Group>
					<FormText
						name="agencyName"
						label="Agency name"
						required
						rules={{ required: 'Enter the agency name.' }}
					/>
					<FormText
						name="email"
						label="Email"
						required
						rules={{ required: 'Enter the agency email.' }}
						inputProps={{ type: 'email', autoComplete: 'email' }}
					/>
				</Field.Group>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const form = canvas.getByRole('form', { name: 'Agency profile' });
		const agencyName = canvas.getByRole('textbox', { name: 'Agency name' });
		const email = canvas.getByRole('textbox', { name: 'Email' });

		await expect(form).toHaveAttribute('novalidate');
		await expect(agencyName).toBeRequired();
		await expect(email).toBeRequired();

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		const alerts = await canvas.findAllByRole('alert');

		await expect(alerts).toHaveLength(2);
		await expect(alerts[0]).toHaveTextContent('Enter the agency name.');
		await expect(alerts[1]).toHaveTextContent('Enter the agency email.');
		await expect(agencyName).toHaveAttribute('aria-invalid', 'true');
		await expect(email).toHaveAttribute('aria-invalid', 'true');
		await expect(agencyName).toHaveFocus();
		await expect(onSubmit).not.toHaveBeenCalled();

		await userEvent.type(agencyName, 'Acme Insurance');
		await userEvent.type(email, 'ops@acme-insurance.com');

		await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());
		await expect(agencyName).not.toHaveAttribute('aria-invalid');

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith(
				{ agencyName: 'Acme Insurance', email: 'ops@acme-insurance.com' },
				expect.anything()
			)
		);
	}
};

type NicknameValues = {
	nickname: string;
};

/**
 * `required` on a field reaches the native attribute, so assistive technology
 * announces it, but the form renders `noValidate`: without `rules`, submitting
 * the field empty is not blocked by the browser and `onSubmit` still runs.
 * Validation is react-hook-form's alone.
 *
 * @summary Native required never triggers the browser's validation bubble
 */
export const NoValidate: Story = {
	render: () => {
		const methods = useForm<NicknameValues>({ defaultValues: { nickname: '' } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Display name"
				className="flex flex-col items-start gap-7">
				<FormText name="nickname" label="Display name" required />
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('form', { name: 'Display name' })).toHaveAttribute('novalidate');
		await expect(canvas.getByRole('textbox', { name: 'Display name' })).toBeRequired();

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({ nickname: '' }, expect.anything()));
		await expect(canvas.queryByRole('alert')).toBeNull();
	}
};

type EOReviewValues = {
	fullPolicyRequired: string;
	policyType: string;
};

/**
 * `Form.Dependent` holds the fields an answer reveals, right after the field
 * that asks. Given that field's `name`, it takes its label as the group's
 * name, so a screen reader announces the question on entering it; no id is
 * passed by hand. The app shows it while the answer calls for it, here with
 * `useWatch`.
 *
 * @summary Form fields revealed by another field's answer
 */
export const Dependent: Story = {
	render: () => {
		const methods = useForm<EOReviewValues>({
			defaultValues: { fullPolicyRequired: '', policyType: '' }
		});
		const fullPolicyRequired = useWatch({ control: methods.control, name: 'fullPolicyRequired' });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="E&O review"
				className="flex flex-col items-start gap-7">
				<Field.Group>
					<FormRadioGroup
						name="fullPolicyRequired"
						label="Do we require full declaration pages for this E&O policy?"
						radioGroupProps={{ orientation: 'horizontal' }}>
						<RadioGroup.Item value="true">Yes</RadioGroup.Item>
						<RadioGroup.Item value="false">No</RadioGroup.Item>
					</FormRadioGroup>

					{fullPolicyRequired === 'true' && (
						<Form.Dependent name="fullPolicyRequired">
							<FormRadioGroup
								name="policyType"
								label="Are the full declaration pages uploaded?"
								required
								rules={{ required: 'Pick what was uploaded.' }}>
								<RadioGroup.Item value="full">Yes, every declaration page</RadioGroup.Item>
								<RadioGroup.Item value="summary">No, only the summary page</RadioGroup.Item>
							</FormRadioGroup>
						</Form.Dependent>
					)}
				</Field.Group>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const question = 'Do we require full declaration pages for this E&O policy?';

		await expect(canvas.queryByRole('group', { name: question })).toBeNull();

		await userEvent.click(canvas.getByRole('radio', { name: 'Yes' }));

		const dependent = await canvas.findByRole('group', { name: question });

		await expect(
			within(dependent).getByRole('radiogroup', { name: /Are the full declaration pages uploaded/ })
		).toBeVisible();
		await expect(getComputedStyle(dependent).borderLeftWidth).toBe('2px');
		await expect(getComputedStyle(dependent).paddingLeft).toBe('16px');

		await userEvent.click(canvas.getByRole('radio', { name: 'No' }));

		await waitFor(() => expect(canvas.queryByRole('group', { name: question })).toBeNull());
	}
};

type CarrierStatusValues = { 'State Farm': { status: string; notes: string } };

/**
 * A `name` with whitespace still names the group: the label id swaps the
 * whitespace for `_`, so `aria-labelledby` keeps a single id.
 *
 * @summary Form.Dependent finds a label whose name has a space
 */
export const DependentNameWithSpace: Story = {
	tags: ['!dev', '!autodocs', '!manifest'],
	render: () => {
		const methods = useForm<CarrierStatusValues>({
			defaultValues: { 'State Farm': { status: '', notes: '' } }
		});

		return (
			<Form.Root methods={methods} onSubmit={onSubmit} aria-label="Carrier status">
				<Field.Group>
					<FormText name="State Farm.status" label="State Farm status" />
					<Form.Dependent name="State Farm.status">
						<FormText name="State Farm.notes" label="Notes" />
					</Form.Dependent>
				</Field.Group>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const dependent = canvas.getByRole('group', { name: 'State Farm status' });

		await expect(dependent.getAttribute('aria-labelledby')).not.toMatch(/\s/);
		await expect(within(dependent).getByRole('textbox', { name: 'Notes' })).toBeVisible();
	}
};

type ClaimsValues = { hasClaims: string; claimCount: string };

/**
 * Outside a `Form.Root`, with only react-hook-form's `FormProvider`, there is
 * no form id to find the label by: `Form.Dependent` keeps its indent and
 * renders no group.
 *
 * @summary Form.Dependent outside a Form.Root renders unnamed
 */
export const DependentOutsideRoot: Story = {
	tags: ['!dev', '!autodocs', '!manifest'],
	render: () => {
		const methods = useForm<ClaimsValues>({ defaultValues: { hasClaims: '', claimCount: '' } });

		return (
			<FormProvider {...methods}>
				<Field.Group>
					<FormText name="hasClaims" label="Any claims?" />
					<Form.Dependent name="hasClaims">
						<FormText name="claimCount" label="How many?" />
					</Form.Dependent>
				</Field.Group>
			</FormProvider>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.queryByRole('group')).toBeNull();
		await expect(canvas.getByRole('textbox', { name: 'How many?' })).toBeVisible();
	}
};
