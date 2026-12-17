import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-glbVCfgk.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./button-Dy3wLMgp.js";import{n as o,t as s}from"./field-Dl8eZ06v.js";import{a as c,n as l,o as u,r as d}from"./index.esm-9knTsIjH.js";import{n as f,t as p}from"./form-CvL1-c0p.js";import{n as m,t as h}from"./form-text-JgEcgif_.js";import{n as g,t as _}from"./radio-group-QlPNp22r.js";import{n as v,t as y}from"./form-radio-group-BR6zk-Wu.js";var b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{n(),d(),f(),i(),o(),v(),m(),g(),b=r(),t(),{expect:x,fn:S,userEvent:C,waitFor:w,within:T}=__STORYBOOK_MODULE_TEST__,E={parameters:{docs:{description:{component:"Form is the react-hook-form binding of the design system. `Form.Root` renders\nthe `<form>` and provides the `useForm()` instance to the form fields inside\nit — `FormText` and the other `Form<X>` components — which bind themselves by\n`name`. The submit goes through `handleSubmit`, so `onSubmit` only runs with\nvalid, typed values, and the element is always `noValidate`: validation is\nreact-hook-form's, and the `required` a field sets is announced without the\nbrowser's own bubble.\n\n`react-hook-form` is an optional peer dependency: install it in the app and\nkeep a single copy, since the provider and the fields share one context."}}},title:`Components/Form`,component:p.Root,subcomponents:{"Form.Dependent":p.Dependent},tags:[`autodocs`],argTypes:{"aria-label":{control:`text`}}},D=S(),O={render:()=>{let e=c({defaultValues:{agencyName:``,email:``}});return(0,b.jsxs)(p.Root,{methods:e,onSubmit:D,"aria-label":`Agency profile`,className:`flex flex-col items-start gap-7`,children:[(0,b.jsxs)(s.Group,{children:[(0,b.jsx)(h,{name:`agencyName`,label:`Agency name`,required:!0,rules:{required:`Enter the agency name.`}}),(0,b.jsx)(h,{name:`email`,label:`Email`,required:!0,rules:{required:`Enter the agency email.`},inputProps:{type:`email`,autoComplete:`email`}})]}),(0,b.jsx)(a,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{D.mockClear();let t=T(e),n=t.getByRole(`form`,{name:`Agency profile`}),r=t.getByRole(`textbox`,{name:`Agency name`}),i=t.getByRole(`textbox`,{name:`Email`});await x(n).toHaveAttribute(`novalidate`),await x(r).toBeRequired(),await x(i).toBeRequired(),await C.click(t.getByRole(`button`,{name:`Save`}));let a=await t.findAllByRole(`alert`);await x(a).toHaveLength(2),await x(a[0]).toHaveTextContent(`Enter the agency name.`),await x(a[1]).toHaveTextContent(`Enter the agency email.`),await x(r).toHaveAttribute(`aria-invalid`,`true`),await x(i).toHaveAttribute(`aria-invalid`,`true`),await x(r).toHaveFocus(),await x(D).not.toHaveBeenCalled(),await C.type(r,`Acme Insurance`),await C.type(i,`ops@acme-insurance.com`),await w(()=>x(t.queryByRole(`alert`)).toBeNull()),await x(r).not.toHaveAttribute(`aria-invalid`),await C.click(t.getByRole(`button`,{name:`Save`})),await w(()=>x(D).toHaveBeenCalledWith({agencyName:`Acme Insurance`,email:`ops@acme-insurance.com`},x.anything()))}},k={render:()=>{let e=c({defaultValues:{nickname:``}});return(0,b.jsxs)(p.Root,{methods:e,onSubmit:D,"aria-label":`Display name`,className:`flex flex-col items-start gap-7`,children:[(0,b.jsx)(h,{name:`nickname`,label:`Display name`,required:!0}),(0,b.jsx)(a,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{D.mockClear();let t=T(e);await x(t.getByRole(`form`,{name:`Display name`})).toHaveAttribute(`novalidate`),await x(t.getByRole(`textbox`,{name:`Display name`})).toBeRequired(),await C.click(t.getByRole(`button`,{name:`Save`})),await w(()=>x(D).toHaveBeenCalledWith({nickname:``},x.anything())),await x(t.queryByRole(`alert`)).toBeNull()}},A={render:()=>{let e=c({defaultValues:{fullPolicyRequired:``,policyType:``}}),t=u({control:e.control,name:`fullPolicyRequired`});return(0,b.jsxs)(p.Root,{methods:e,onSubmit:D,"aria-label":`E&O review`,className:`flex flex-col items-start gap-7`,children:[(0,b.jsxs)(s.Group,{children:[(0,b.jsxs)(y,{name:`fullPolicyRequired`,label:`Do we require full declaration pages for this E&O policy?`,radioGroupProps:{orientation:`horizontal`},children:[(0,b.jsx)(_.Item,{value:`true`,children:`Yes`}),(0,b.jsx)(_.Item,{value:`false`,children:`No`})]}),t===`true`&&(0,b.jsx)(p.Dependent,{name:`fullPolicyRequired`,children:(0,b.jsxs)(y,{name:`policyType`,label:`Are the full declaration pages uploaded?`,required:!0,rules:{required:`Pick what was uploaded.`},children:[(0,b.jsx)(_.Item,{value:`full`,children:`Yes, every declaration page`}),(0,b.jsx)(_.Item,{value:`summary`,children:`No, only the summary page`})]})})]}),(0,b.jsx)(a,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{let t=T(e),n=`Do we require full declaration pages for this E&O policy?`;await x(t.queryByRole(`group`,{name:n})).toBeNull(),await C.click(t.getByRole(`radio`,{name:`Yes`}));let r=await t.findByRole(`group`,{name:n});await x(T(r).getByRole(`radiogroup`,{name:/Are the full declaration pages uploaded/})).toBeVisible(),await x(getComputedStyle(r).borderLeftWidth).toBe(`2px`),await x(getComputedStyle(r).paddingLeft).toBe(`16px`),await C.click(t.getByRole(`radio`,{name:`No`})),await w(()=>x(t.queryByRole(`group`,{name:n})).toBeNull())}},j={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>{let e=c({defaultValues:{"State Farm":{status:``,notes:``}}});return(0,b.jsx)(p.Root,{methods:e,onSubmit:D,"aria-label":`Carrier status`,children:(0,b.jsxs)(s.Group,{children:[(0,b.jsx)(h,{name:`State Farm.status`,label:`State Farm status`}),(0,b.jsx)(p.Dependent,{name:`State Farm.status`,children:(0,b.jsx)(h,{name:`State Farm.notes`,label:`Notes`})})]})})},play:async({canvasElement:e})=>{let t=T(e).getByRole(`group`,{name:`State Farm status`});await x(t.getAttribute(`aria-labelledby`)).not.toMatch(/\s/),await x(T(t).getByRole(`textbox`,{name:`Notes`})).toBeVisible()}},M={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>{let e=c({defaultValues:{hasClaims:``,claimCount:``}});return(0,b.jsx)(l,{...e,children:(0,b.jsxs)(s.Group,{children:[(0,b.jsx)(h,{name:`hasClaims`,label:`Any claims?`}),(0,b.jsx)(p.Dependent,{name:`hasClaims`,children:(0,b.jsx)(h,{name:`claimCount`,label:`How many?`})})]})})},play:async({canvasElement:e})=>{let t=T(e);await x(t.queryByRole(`group`)).toBeNull(),await x(t.getByRole(`textbox`,{name:`How many?`})).toBeVisible()}},N=[`Default`,`NoValidate`,`Dependent`,`DependentNameWithSpace`,`DependentOutsideRoot`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source},description:{story:"A form with two required fields and a submit button. Submitting empty shows\nboth errors, marks both inputs invalid and focuses the first one — proof that\nreact-hook-form's `ref` reached the inputs. Once filled in, `onSubmit`\nreceives the typed values.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source},description:{story:"`required` on a field reaches the native attribute, so assistive technology\nannounces it, but the form renders `noValidate`: without `rules`, submitting\nthe field empty is not blocked by the browser and `onSubmit` still runs.\nValidation is react-hook-form's alone.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source},description:{story:"`Form.Dependent` holds the fields an answer reveals, right after the field\nthat asks. Given that field's `name`, it takes its label as the group's\nname, so a screen reader announces the question on entering it; no id is\npassed by hand. The app shows it while the answer calls for it, here with\n`useWatch`.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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

		await expect(dependent.getAttribute('aria-labelledby')).not.toMatch(/\\s/);
		await expect(within(dependent).getByRole('textbox', { name: 'Notes' })).toBeVisible();
	}
}`,...j.parameters?.docs?.source},description:{story:"A `name` with whitespace still names the group: the label id swaps the\nwhitespace for `_`, so `aria-labelledby` keeps a single id.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source},description:{story:"Outside a `Form.Root`, with only react-hook-form's `FormProvider`, there is\nno form id to find the label by: `Form.Dependent` keeps its indent and\nrenders no group.",...M.parameters?.docs?.description}}}})))()}P();export{O as Default,A as Dependent,j as DependentNameWithSpace,M as DependentOutsideRoot,k as NoValidate,N as __namedExportsOrder,E as default};