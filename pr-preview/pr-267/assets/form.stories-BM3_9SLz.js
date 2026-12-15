import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-Bwvn7AEw.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{n as i,t as a}from"./button-DnUyCvDN.js";import{n as o,t as s}from"./field-2lsw1gLe.js";import{a as c,r as l}from"./index.esm-eUI5YIJi.js";import{n as u,t as d}from"./form-DmvVAtUz.js";import{n as f,t as p}from"./form-text-F8cDGI8F.js";var m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{n(),l(),u(),i(),o(),f(),m=r(),t(),{expect:h,fn:g,userEvent:_,waitFor:v,within:y}=__STORYBOOK_MODULE_TEST__,b={title:`Components/Form`,component:d.Root,tags:[`autodocs`],argTypes:{"aria-label":{control:`text`}},parameters:{docs:{description:{component:"Form is the react-hook-form binding of the design system. `Form.Root` renders\nthe `<form>` and provides the `useForm()` instance to the form fields inside\nit — `FormText` and the other `Form<X>` components — which bind themselves by\n`name`. The submit goes through `handleSubmit`, so `onSubmit` only runs with\nvalid, typed values, and the element is always `noValidate`: validation is\nreact-hook-form's, and the `required` a field sets is announced without the\nbrowser's own bubble.\n\n`react-hook-form` is an optional peer dependency: install it in the app and\nkeep a single copy, since the provider and the fields share one context."}}}},x=g(),S={render:()=>{let e=c({defaultValues:{agencyName:``,email:``}});return(0,m.jsxs)(d.Root,{methods:e,onSubmit:x,"aria-label":`Agency profile`,className:`flex flex-col items-start gap-7`,children:[(0,m.jsxs)(s.Group,{children:[(0,m.jsx)(p,{name:`agencyName`,label:`Agency name`,required:!0,rules:{required:`Enter the agency name.`}}),(0,m.jsx)(p,{name:`email`,label:`Email`,required:!0,rules:{required:`Enter the agency email.`},inputProps:{type:`email`,autoComplete:`email`}})]}),(0,m.jsx)(a,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{x.mockClear();let t=y(e),n=t.getByRole(`form`,{name:`Agency profile`}),r=t.getByRole(`textbox`,{name:`Agency name`}),i=t.getByRole(`textbox`,{name:`Email`});await h(n).toHaveAttribute(`novalidate`),await h(r).toBeRequired(),await h(i).toBeRequired(),await _.click(t.getByRole(`button`,{name:`Save`}));let a=await t.findAllByRole(`alert`);await h(a).toHaveLength(2),await h(a[0]).toHaveTextContent(`Enter the agency name.`),await h(a[1]).toHaveTextContent(`Enter the agency email.`),await h(r).toHaveAttribute(`aria-invalid`,`true`),await h(i).toHaveAttribute(`aria-invalid`,`true`),await h(r).toHaveFocus(),await h(x).not.toHaveBeenCalled(),await _.type(r,`Acme Insurance`),await _.type(i,`ops@acme-insurance.com`),await v(()=>h(t.queryByRole(`alert`)).toBeNull()),await h(r).not.toHaveAttribute(`aria-invalid`),await _.click(t.getByRole(`button`,{name:`Save`})),await v(()=>h(x).toHaveBeenCalledWith({agencyName:`Acme Insurance`,email:`ops@acme-insurance.com`},h.anything()))}},C={render:()=>{let e=c({defaultValues:{nickname:``}});return(0,m.jsxs)(d.Root,{methods:e,onSubmit:x,"aria-label":`Display name`,className:`flex flex-col items-start gap-7`,children:[(0,m.jsx)(p,{name:`nickname`,label:`Display name`,required:!0}),(0,m.jsx)(a,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{x.mockClear();let t=y(e);await h(t.getByRole(`form`,{name:`Display name`})).toHaveAttribute(`novalidate`),await h(t.getByRole(`textbox`,{name:`Display name`})).toBeRequired(),await _.click(t.getByRole(`button`,{name:`Save`})),await v(()=>h(x).toHaveBeenCalledWith({nickname:``},h.anything())),await h(t.queryByRole(`alert`)).toBeNull()}},w=[`Default`,`NoValidate`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source},description:{story:"A form with two required fields and a submit button. Submitting empty shows\nboth errors, marks both inputs invalid and focuses the first one — proof that\nreact-hook-form's `ref` reached the inputs. Once filled in, `onSubmit`\nreceives the typed values.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source},description:{story:"`required` on a field reaches the native attribute, so assistive technology\nannounces it, but the form renders `noValidate`: without `rules`, submitting\nthe field empty is not blocked by the browser and `onSubmit` still runs.\nValidation is react-hook-form's alone.",...C.parameters?.docs?.description}}}})))()}T();export{S as Default,C as NoValidate,w as __namedExportsOrder,b as default};