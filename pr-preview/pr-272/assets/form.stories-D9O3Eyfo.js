import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-glbVCfgk.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./button-BGfG3GW-.js";import{n as o,t as s}from"./field-Hi3G3k6t.js";import{a as c,o as l,r as u}from"./index.esm-CI-J8qVP.js";import{n as d,t as f}from"./form-DoJlsXe_.js";import{n as p,t as m}from"./form-text-Cy2csrR9.js";import{n as h,t as g}from"./radio-group-BKLwVj-A.js";import{n as _,t as v}from"./form-radio-group-QfSVhFTC.js";var y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{n(),u(),d(),i(),o(),_(),p(),h(),y=r(),t(),{expect:b,fn:x,userEvent:S,waitFor:C,within:w}=__STORYBOOK_MODULE_TEST__,T={parameters:{docs:{description:{component:"Form is the react-hook-form binding of the design system. `Form.Root` renders\nthe `<form>` and provides the `useForm()` instance to the form fields inside\nit — `FormText` and the other `Form<X>` components — which bind themselves by\n`name`. The submit goes through `handleSubmit`, so `onSubmit` only runs with\nvalid, typed values, and the element is always `noValidate`: validation is\nreact-hook-form's, and the `required` a field sets is announced without the\nbrowser's own bubble.\n\n`react-hook-form` is an optional peer dependency: install it in the app and\nkeep a single copy, since the provider and the fields share one context."}}},title:`Components/Form`,component:f.Root,subcomponents:{"Form.Dependent":f.Dependent},tags:[`autodocs`],argTypes:{"aria-label":{control:`text`}}},E=x(),D={render:()=>{let e=c({defaultValues:{agencyName:``,email:``}});return(0,y.jsxs)(f.Root,{methods:e,onSubmit:E,"aria-label":`Agency profile`,className:`flex flex-col items-start gap-7`,children:[(0,y.jsxs)(s.Group,{children:[(0,y.jsx)(m,{name:`agencyName`,label:`Agency name`,required:!0,rules:{required:`Enter the agency name.`}}),(0,y.jsx)(m,{name:`email`,label:`Email`,required:!0,rules:{required:`Enter the agency email.`},inputProps:{type:`email`,autoComplete:`email`}})]}),(0,y.jsx)(a,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{E.mockClear();let t=w(e),n=t.getByRole(`form`,{name:`Agency profile`}),r=t.getByRole(`textbox`,{name:`Agency name`}),i=t.getByRole(`textbox`,{name:`Email`});await b(n).toHaveAttribute(`novalidate`),await b(r).toBeRequired(),await b(i).toBeRequired(),await S.click(t.getByRole(`button`,{name:`Save`}));let a=await t.findAllByRole(`alert`);await b(a).toHaveLength(2),await b(a[0]).toHaveTextContent(`Enter the agency name.`),await b(a[1]).toHaveTextContent(`Enter the agency email.`),await b(r).toHaveAttribute(`aria-invalid`,`true`),await b(i).toHaveAttribute(`aria-invalid`,`true`),await b(r).toHaveFocus(),await b(E).not.toHaveBeenCalled(),await S.type(r,`Acme Insurance`),await S.type(i,`ops@acme-insurance.com`),await C(()=>b(t.queryByRole(`alert`)).toBeNull()),await b(r).not.toHaveAttribute(`aria-invalid`),await S.click(t.getByRole(`button`,{name:`Save`})),await C(()=>b(E).toHaveBeenCalledWith({agencyName:`Acme Insurance`,email:`ops@acme-insurance.com`},b.anything()))}},O={render:()=>{let e=c({defaultValues:{nickname:``}});return(0,y.jsxs)(f.Root,{methods:e,onSubmit:E,"aria-label":`Display name`,className:`flex flex-col items-start gap-7`,children:[(0,y.jsx)(m,{name:`nickname`,label:`Display name`,required:!0}),(0,y.jsx)(a,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{E.mockClear();let t=w(e);await b(t.getByRole(`form`,{name:`Display name`})).toHaveAttribute(`novalidate`),await b(t.getByRole(`textbox`,{name:`Display name`})).toBeRequired(),await S.click(t.getByRole(`button`,{name:`Save`})),await C(()=>b(E).toHaveBeenCalledWith({nickname:``},b.anything())),await b(t.queryByRole(`alert`)).toBeNull()}},k={render:()=>{let e=c({defaultValues:{fullPolicyRequired:``,policyType:``}}),t=l({control:e.control,name:`fullPolicyRequired`});return(0,y.jsxs)(f.Root,{methods:e,onSubmit:E,"aria-label":`E&O review`,className:`flex flex-col items-start gap-7`,children:[(0,y.jsxs)(s.Group,{children:[(0,y.jsxs)(v,{name:`fullPolicyRequired`,label:`Do we require full declaration pages for this E&O policy?`,radioGroupProps:{orientation:`horizontal`},children:[(0,y.jsx)(g.Item,{value:`true`,children:`Yes`}),(0,y.jsx)(g.Item,{value:`false`,children:`No`})]}),t===`true`&&(0,y.jsx)(f.Dependent,{name:`fullPolicyRequired`,children:(0,y.jsxs)(v,{name:`policyType`,label:`Are the full declaration pages uploaded?`,required:!0,rules:{required:`Pick what was uploaded.`},children:[(0,y.jsx)(g.Item,{value:`full`,children:`Yes, every declaration page`}),(0,y.jsx)(g.Item,{value:`summary`,children:`No, only the summary page`})]})})]}),(0,y.jsx)(a,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{let t=w(e),n=`Do we require full declaration pages for this E&O policy?`;await b(t.queryByRole(`group`,{name:n})).toBeNull(),await S.click(t.getByRole(`radio`,{name:`Yes`}));let r=await t.findByRole(`group`,{name:n});await b(w(r).getByRole(`radiogroup`,{name:/Are the full declaration pages uploaded/})).toBeVisible(),await b(getComputedStyle(r).borderLeftWidth).toBe(`2px`),await b(getComputedStyle(r).paddingLeft).toBe(`16px`),await S.click(t.getByRole(`radio`,{name:`No`})),await C(()=>b(t.queryByRole(`group`,{name:n})).toBeNull())}},A=[`Default`,`NoValidate`,`Dependent`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source},description:{story:"A form with two required fields and a submit button. Submitting empty shows\nboth errors, marks both inputs invalid and focuses the first one — proof that\nreact-hook-form's `ref` reached the inputs. Once filled in, `onSubmit`\nreceives the typed values.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source},description:{story:"`required` on a field reaches the native attribute, so assistive technology\nannounces it, but the form renders `noValidate`: without `rules`, submitting\nthe field empty is not blocked by the browser and `onSubmit` still runs.\nValidation is react-hook-form's alone.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source},description:{story:"`Form.Dependent` holds the fields an answer reveals, right after the field\nthat asks. Given that field's `name`, it takes its label as the group's\nname, so a screen reader announces the question on entering it; no id is\npassed by hand. The app shows it while the answer calls for it, here with\n`useWatch`.",...k.parameters?.docs?.description}}}})))()}j();export{D as Default,k as Dependent,O as NoValidate,A as __namedExportsOrder,T as default};