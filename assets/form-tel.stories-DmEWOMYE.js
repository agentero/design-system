import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-glbVCfgk.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,r as a}from"./merge-props-B8N7PJo3.js";import{n as o,t as s}from"./button-PZFPQehm.js";import{n as c,t as l}from"./field-BJTNU7ZI.js";import{n as u,t as d}from"./field-text-Br-GrMSe.js";import{a as f,r as p}from"./index.esm-DWY6Td8I.js";import{a as m,n as h,o as g,s as _,t as v}from"./form-Cf1kHHwc.js";import{n as y,t as b}from"./input-tel-Ck9yHKq-.js";var x,S;function C(){return(C=e((()=>{i(),u(),g(),y(),x=r(),S=({inputProps:e,...t})=>{let{field:n,rootProps:r,shellProps:i}=_(t),o={name:n.name,value:n.value??``,onChange:n.onChange,onBlur:n.onBlur,ref:n.ref};return(0,x.jsx)(d,{...r,children:(0,x.jsx)(m,{...i,wrapContent:!0,children:(0,x.jsx)(b,{...a(o,e??{})})})})},S.displayName=`FormTel`})))()}var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{n(),p(),C(),o(),c(),h(),w=r(),t(),{expect:T,fn:E,userEvent:D,waitFor:O,within:k}=__STORYBOOK_MODULE_TEST__,A={parameters:{docs:{description:{component:"FormTel is a complete US phone number field bound to one react-hook-form\nvalue: label, `InputTel`, helper text and validation error in the standard\norder, wired through `useController`. It renders inside a `Form.Root` and\nneeds only a `name`. The form stores the number masked, as the user sees\nit: `(555) 123-4567`.\n\nIt is `FormText` with an `InputTel` in place of the `Input`: same props,\nsame layout, same wiring."}}},title:`Components/FormTel`,component:S,tags:[`autodocs`],argTypes:{name:{control:!1},orientation:{control:`radio`,options:[`vertical`,`horizontal`,`responsive`]},label:{control:`text`},description:{control:`text`},tooltip:{control:`text`},required:{control:`boolean`},optional:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`}},args:{name:`phone`,label:`Phone number`,orientation:`vertical`,required:!0,optional:!1,disabled:!1,readOnly:!1}},j=E(),M=/^\(\d{3}\) \d{3}-\d{4}$/,N={render:e=>{let t=f({defaultValues:{phone:``}});return(0,w.jsxs)(v.Root,{methods:t,onSubmit:j,"aria-label":`Contact`,className:`flex flex-col items-start gap-7`,children:[(0,w.jsx)(S,{rules:{required:`Enter a phone number.`,pattern:{value:M,message:`Enter a 10-digit phone number.`}},inputProps:{placeholder:`(555) 000-0000`,autoComplete:`tel-national`},...e,name:`phone`}),(0,w.jsx)(s,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{j.mockClear();let t=k(e),n=t.getByRole(`textbox`,{name:`Phone number`}),r=t.getByRole(`button`,{name:`Save`});await T(n).toHaveAttribute(`type`,`tel`),await T(n).toHaveAttribute(`name`,`phone`),await T(n).toBeRequired(),await D.click(r),await T(await t.findByRole(`alert`)).toHaveTextContent(`Enter a phone number.`),await T(n).toHaveAttribute(`aria-invalid`,`true`),await D.type(n,`555123`),await T(n).toHaveValue(`(555) 123-`),await D.click(r),await T(await t.findByRole(`alert`)).toHaveTextContent(`Enter a 10-digit phone number.`),await T(j).not.toHaveBeenCalled(),await D.type(n,`4567`),await O(()=>T(t.queryByRole(`alert`)).toBeNull()),await T(n).toHaveValue(`(555) 123-4567`),await D.click(r),await O(()=>T(j).toHaveBeenCalledWith({phone:`(555) 123-4567`},T.anything()))}},P={render:()=>{let e=f({defaultValues:{mobile:``}});return(0,w.jsx)(v.Root,{methods:e,"aria-label":`Agent contact`,children:(0,w.jsx)(S,{name:`mobile`,label:`Mobile number`,optional:!0,description:`We text a code here when you sign in.`})})},play:async({canvasElement:e})=>{let t=k(e).getByRole(`textbox`,{name:`Mobile number (optional)`});await T(t).not.toBeRequired(),await T(t).toHaveAccessibleDescription(`We text a code here when you sign in.`)}},F={render:()=>{let e=f({defaultValues:{phone:`(555) 123-4567`}});return(0,w.jsxs)(v.Root,{methods:e,"aria-label":`Contact`,className:`flex flex-col items-start gap-7`,children:[(0,w.jsx)(S,{name:`phone`,label:`Phone number`}),(0,w.jsx)(s,{type:`button`,variant:`secondary`,onClick:()=>e.reset({phone:`(555) 987-6543`}),children:`Load saved number`})]})},play:async({canvasElement:e})=>{let t=k(e),n=t.getByRole(`textbox`,{name:`Phone number`});await T(n).toHaveValue(`(555) 123-4567`),await D.click(t.getByRole(`button`,{name:`Load saved number`})),await T(n).toHaveValue(`(555) 987-6543`),await D.clear(n),await D.type(n,`5550001111`),await T(n).toHaveValue(`(555) 000-1111`)}},I=E(),L=E(),R={render:()=>{let e=f({defaultValues:{phone:``}});return(0,w.jsxs)(v.Root,{methods:e,"aria-label":`Contact`,className:`flex flex-col gap-2`,children:[(0,w.jsx)(S,{name:`phone`,label:`Phone number`,description:`We call this number about your policy.`,inputProps:{placeholder:`(555) 000-0000`,autoComplete:`tel-national`,size:`lg`,"aria-describedby":`phone-hours`,onChange:t=>I(e.getValues(`phone`),t.target.value),onBlur:()=>L(e.getFieldState(`phone`).isTouched)}}),(0,w.jsx)(`p`,{id:`phone-hours`,children:`Calls go out on weekdays, 9am to 5pm.`})]})},play:async({canvasElement:e})=>{I.mockClear(),L.mockClear();let t=k(e).getByRole(`textbox`,{name:`Phone number`});await T(t).toHaveAttribute(`placeholder`,`(555) 000-0000`),await T(t).toHaveAttribute(`autocomplete`,`tel-national`),await T(t).toHaveAttribute(`data-size`,`lg`),await T(t).toHaveAccessibleDescription(`We call this number about your policy. Calls go out on weekdays, 9am to 5pm.`),await D.type(t,`5551`),await T(I).toHaveBeenCalledTimes(4),await T(I).toHaveBeenLastCalledWith(`(555) 1`,`(555) 1`),await D.tab(),await T(L).toHaveBeenCalledTimes(1),await T(L).toHaveBeenLastCalledWith(!0)}},z={render:()=>{let e=f({defaultValues:{phone:``,mobile:``}});return(0,w.jsx)(v.Root,{methods:e,"aria-label":`Agent contact`,className:`w-[40rem]`,children:(0,w.jsxs)(l.Group,{children:[(0,w.jsx)(S,{name:`phone`,label:`Office phone`,orientation:`horizontal`,inputProps:{className:`w-72`}}),(0,w.jsx)(S,{name:`mobile`,label:`Mobile`,description:`Used for sign-in codes only.`,orientation:`horizontal`,inputProps:{className:`w-72`},"data-testid":`mobile`})]})})},play:async({canvasElement:e})=>{let t=k(e),n=e=>e.getBoundingClientRect(),r=t.getByTestId(`mobile`),i=t.getByRole(`textbox`,{name:`Mobile`}),a=r.querySelector(`[data-slot=input-tel]`),o=r.querySelector(`[data-slot=field-description]`);await T(r).toHaveAttribute(`data-orientation`,`horizontal`),await T(a).toHaveClass(`w-72`),await T(n(t.getByText(`Mobile`)).right).toBeLessThanOrEqual(n(a).left),await T(n(o).top).toBeGreaterThanOrEqual(n(a).bottom),await T(i).toHaveAccessibleDescription(`Used for sign-in codes only.`)}},B={render:()=>{let e=f({defaultValues:{phone:`(555) 123-4567`}});return(0,w.jsxs)(v.Root,{methods:e,onSubmit:j,"aria-label":`Contact`,className:`flex flex-col items-start gap-7`,children:[(0,w.jsx)(S,{name:`phone`,label:`Phone number`,disabled:!0}),(0,w.jsx)(s,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{j.mockClear();let t=k(e),n=t.getByRole(`textbox`,{name:`Phone number`});await T(n).toBeDisabled(),await T(n.closest(`[data-slot=field]`)).toHaveAttribute(`data-disabled`),await D.click(t.getByRole(`button`,{name:`Save`})),await O(()=>T(j).toHaveBeenCalledWith({phone:`(555) 123-4567`},T.anything()))}},V={render:()=>{let e=f({defaultValues:{phone:``,mobile:``}});return(0,w.jsxs)(v.Root,{methods:e,onSubmit:j,"aria-label":`Agent contact`,className:`flex flex-col items-start gap-7`,children:[(0,w.jsxs)(l.Group,{children:[(0,w.jsx)(S,{name:`phone`,label:`Office phone`}),(0,w.jsx)(S,{name:`mobile`,label:`Mobile`,required:!0,rules:{required:`Enter a mobile number.`}})]}),(0,w.jsx)(s,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{j.mockClear();let t=k(e);await D.click(t.getByRole(`button`,{name:`Save`})),await O(()=>T(t.getByRole(`textbox`,{name:`Mobile`})).toHaveFocus()),await T(j).not.toHaveBeenCalled()}},H=[`Default`,`OptionalWithDescription`,`WithDefaultValue`,`InputPropsChaining`,`Horizontal`,`Disabled`,`FocusOnError`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
	// The controls drive the field; the form owns the path, the control and the rules.
	render: args => {
		const methods = useForm<ContactValues>({ defaultValues: { phone: '' } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Contact"
				className="flex flex-col items-start gap-7">
				<FormTel
					rules={{
						required: 'Enter a phone number.',
						pattern: { value: US_PHONE, message: 'Enter a 10-digit phone number.' }
					}}
					inputProps={{ placeholder: '(555) 000-0000', autoComplete: 'tel-national' }}
					{...args}
					name="phone"
				/>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Phone number' });
		const save = canvas.getByRole('button', { name: 'Save' });

		await expect(input).toHaveAttribute('type', 'tel');
		await expect(input).toHaveAttribute('name', 'phone');
		await expect(input).toBeRequired();

		await userEvent.click(save);

		await expect(await canvas.findByRole('alert')).toHaveTextContent('Enter a phone number.');
		await expect(input).toHaveAttribute('aria-invalid', 'true');

		await userEvent.type(input, '555123');
		await expect(input).toHaveValue('(555) 123-');

		await userEvent.click(save);

		await expect(await canvas.findByRole('alert')).toHaveTextContent(
			'Enter a 10-digit phone number.'
		);
		await expect(onSubmit).not.toHaveBeenCalled();

		await userEvent.type(input, '4567');

		await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());
		await expect(input).toHaveValue('(555) 123-4567');

		await userEvent.click(save);

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ phone: '(555) 123-4567' }, expect.anything())
		);
	}
}`,...N.parameters?.docs?.source},description:{story:`A required phone field validating the full format. The digits are masked as
they are typed, a partial number fails the \`pattern\` rule, and the form
receives the masked text, never the bare digits.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<{ mobile: string }>({ defaultValues: { mobile: '' } });

		return (
			<Form.Root methods={methods} aria-label="Agent contact">
				<FormTel
					name="mobile"
					label="Mobile number"
					optional
					description="We text a code here when you sign in."
				/>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Mobile number (optional)' });

		await expect(input).not.toBeRequired();
		await expect(input).toHaveAccessibleDescription('We text a code here when you sign in.');
	}
}`,...P.parameters?.docs?.source},description:{story:"`optional` appends a muted suffix to the label and leaves the input without\nthe `required` attribute. `description` is announced with the input.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<ContactValues>({ defaultValues: { phone: '(555) 123-4567' } });

		return (
			<Form.Root methods={methods} aria-label="Contact" className="flex flex-col items-start gap-7">
				<FormTel name="phone" label="Phone number" />
				<Button
					type="button"
					variant="secondary"
					onClick={() => methods.reset({ phone: '(555) 987-6543' })}>
					Load saved number
				</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Phone number' });

		await expect(input).toHaveValue('(555) 123-4567');

		await userEvent.click(canvas.getByRole('button', { name: 'Load saved number' }));

		await expect(input).toHaveValue('(555) 987-6543');

		await userEvent.clear(input);
		await userEvent.type(input, '5550001111');

		await expect(input).toHaveValue('(555) 000-1111');
	}
}`,...F.parameters?.docs?.source},description:{story:"A value the form writes itself — `defaultValues`, `reset`, `setValue` — is\nshown as given, so it is written masked, in the same shape the field stores.\nEditing it masks the result as usual.",...F.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<ContactValues>({ defaultValues: { phone: '' } });

		return (
			<Form.Root methods={methods} aria-label="Contact" className="flex flex-col gap-2">
				<FormTel
					name="phone"
					label="Phone number"
					description="We call this number about your policy."
					inputProps={{
						placeholder: '(555) 000-0000',
						autoComplete: 'tel-national',
						size: 'lg',
						'aria-describedby': 'phone-hours',
						onChange: event => onOwnChange(methods.getValues('phone'), event.target.value),
						onBlur: () => onOwnBlur(methods.getFieldState('phone').isTouched)
					}}
				/>
				<p id="phone-hours">Calls go out on weekdays, 9am to 5pm.</p>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onOwnChange.mockClear();
		onOwnBlur.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Phone number' });

		await expect(input).toHaveAttribute('placeholder', '(555) 000-0000');
		await expect(input).toHaveAttribute('autocomplete', 'tel-national');
		await expect(input).toHaveAttribute('data-size', 'lg');
		await expect(input).toHaveAccessibleDescription(
			'We call this number about your policy. Calls go out on weekdays, 9am to 5pm.'
		);

		await userEvent.type(input, '5551');

		await expect(onOwnChange).toHaveBeenCalledTimes(4);
		await expect(onOwnChange).toHaveBeenLastCalledWith('(555) 1', '(555) 1');

		await userEvent.tab();

		await expect(onOwnBlur).toHaveBeenCalledTimes(1);
		await expect(onOwnBlur).toHaveBeenLastCalledWith(true);
	}
}`,...R.parameters?.docs?.source},description:{story:"`inputProps` carries the input's own attributes — `placeholder`,\n`autoComplete`, `size`… — and its handlers. A consumer `onChange` runs after\nreact-hook-form's and reads the masked value, both from the event and from\n`getValues`; a consumer `onBlur` runs once the field is already touched. An\n`aria-describedby` of its own joins the field's description instead of\nreplacing it.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<AgentValues>({ defaultValues: { phone: '', mobile: '' } });

		return (
			<Form.Root methods={methods} aria-label="Agent contact" className="w-[40rem]">
				<Field.Group>
					<FormTel
						name="phone"
						label="Office phone"
						orientation="horizontal"
						inputProps={{ className: 'w-72' }}
					/>
					<FormTel
						name="mobile"
						label="Mobile"
						description="Used for sign-in codes only."
						orientation="horizontal"
						inputProps={{ className: 'w-72' }}
						data-testid="mobile"
					/>
				</Field.Group>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const rect = (element: Element) => element.getBoundingClientRect();

		const field = canvas.getByTestId('mobile');
		const input = canvas.getByRole('textbox', { name: 'Mobile' });
		const frame = field.querySelector('[data-slot=input-tel]') as HTMLElement;
		const description = field.querySelector('[data-slot=field-description]') as HTMLElement;

		await expect(field).toHaveAttribute('data-orientation', 'horizontal');
		await expect(frame).toHaveClass('w-72');
		await expect(rect(canvas.getByText('Mobile')).right).toBeLessThanOrEqual(rect(frame).left);
		await expect(rect(description).top).toBeGreaterThanOrEqual(rect(frame).bottom);
		await expect(input).toHaveAccessibleDescription('Used for sign-in codes only.');
	}
}`,...z.parameters?.docs?.source},description:{story:'Root props pass through: `orientation="horizontal"` lays the label and the\nphone frame in a row, with the description under the control.',...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<ContactValues>({ defaultValues: { phone: '(555) 123-4567' } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Contact"
				className="flex flex-col items-start gap-7">
				<FormTel name="phone" label="Phone number" disabled />
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Phone number' });

		await expect(input).toBeDisabled();
		await expect(input.closest('[data-slot=field]')).toHaveAttribute('data-disabled');

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ phone: '(555) 123-4567' }, expect.anything())
		);
	}
}`,...B.parameters?.docs?.source},description:{story:"`disabled` disables the input and marks the field, and the value still\nreaches `onSubmit` — unlike react-hook-form's own `disabled` option, which\ndrops it.",...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<AgentValues>({ defaultValues: { phone: '', mobile: '' } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Agent contact"
				className="flex flex-col items-start gap-7">
				<Field.Group>
					<FormTel name="phone" label="Office phone" />
					<FormTel
						name="mobile"
						label="Mobile"
						required
						rules={{ required: 'Enter a mobile number.' }}
					/>
				</Field.Group>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() => expect(canvas.getByRole('textbox', { name: 'Mobile' })).toHaveFocus());
		await expect(onSubmit).not.toHaveBeenCalled();
	}
}`,...V.parameters?.docs?.source},description:{story:"react-hook-form's `ref` reaches the `<input>` inside the phone frame, so\n`setFocus` and the focus on the first invalid field after submit both work.",...V.parameters?.docs?.description}}}})))()}U();export{N as Default,B as Disabled,V as FocusOnError,z as Horizontal,R as InputPropsChaining,P as OptionalWithDescription,F as WithDefaultValue,H as __namedExportsOrder,A as default};