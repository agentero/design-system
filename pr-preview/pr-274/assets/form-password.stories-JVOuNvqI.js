import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-Bwvn7AEw.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{n as i,r as a}from"./merge-props-DKh38Hl7.js";import{n as o,t as s}from"./button-CICZlm1H.js";import{n as c,t as l}from"./field-DIQ9UhW2.js";import{n as u,t as d}from"./field-text-B_ATtLiq.js";import{a as f,r as p}from"./index.esm-BmYqw3ta.js";import{a as m,n as h,o as g,s as _,t as v}from"./form-BEvm3Wa8.js";import{n as y,t as b}from"./input-password-CNeqPYfc.js";import{n as x,t as S}from"./form-text-BORrzzmJ.js";var C,w;function T(){return(T=e((()=>{i(),u(),g(),y(),C=r(),w=({inputProps:e,...t})=>{let{field:n,rootProps:r,shellProps:i}=_(t),o={name:n.name,value:n.value??``,onChange:n.onChange,onBlur:n.onBlur,ref:n.ref};return(0,C.jsx)(d,{...r,children:(0,C.jsx)(m,{...i,wrapContent:!0,children:(0,C.jsx)(b,{...a(o,e)})})})},w.displayName=`FormPassword`})))()}var E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{n(),p(),T(),o(),c(),h(),x(),E=r(),t(),{expect:D,fn:O,userEvent:k,waitFor:A,within:j}=__STORYBOOK_MODULE_TEST__,M={title:`Components/FormPassword`,component:w,tags:[`autodocs`],argTypes:{name:{control:!1},inputProps:{control:!1},orientation:{control:`radio`,options:[`vertical`,`horizontal`,`responsive`]},label:{control:`text`},description:{control:`text`},tooltip:{control:`text`},required:{control:`boolean`},optional:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`}},args:{name:`password`,label:`Password`,inputProps:{autoComplete:`current-password`},orientation:`vertical`,required:!0,optional:!1,disabled:!1,readOnly:!1},parameters:{docs:{description:{component:"FormPassword is a complete password field bound to one react-hook-form\nvalue: label, `InputPassword` with its show/hide toggle, helper text and\nvalidation error in the standard order, wired through `useController`. It\nrenders inside a `Form.Root` and needs a `name` and an\n`inputProps.autoComplete`.\n\nIt is `FormText` with an `InputPassword` in place of the `Input`: same\nprops, same layout, same wiring. Only `inputProps.type` is left out,\nbecause the toggle owns it, and `inputProps.autoComplete` is required."}}}},N=O(),P={render:e=>{let t=f({defaultValues:{email:``,password:``}});return(0,E.jsxs)(v.Root,{methods:t,onSubmit:N,"aria-label":`Sign in`,className:`flex flex-col items-start gap-7`,children:[(0,E.jsx)(w,{rules:{required:`Enter your password.`},...e,name:`password`}),(0,E.jsx)(s,{type:`submit`,children:`Sign in`})]})},play:async({canvasElement:e})=>{N.mockClear();let t=j(e),n=t.getByLabelText(/Password/),r=t.getByRole(`button`,{name:`Sign in`});await D(n).toHaveAttribute(`type`,`password`),await D(n).toHaveAttribute(`name`,`password`),await D(n).toHaveAttribute(`autocomplete`,`current-password`),await D(n).toBeRequired(),await k.click(r),await D(await t.findByRole(`alert`)).toHaveTextContent(`Enter your password.`),await D(n).toHaveAttribute(`aria-invalid`,`true`),await k.type(n,`Str0ngPassw0rd`),await k.click(t.getByRole(`button`,{name:`Show password`})),await D(n).toHaveAttribute(`type`,`text`),await D(n).toHaveValue(`Str0ngPassw0rd`),await k.click(r),await A(()=>D(N).toHaveBeenCalledWith({email:``,password:`Str0ngPassw0rd`},D.anything()))}},F={render:()=>{let e=f({defaultValues:{newPassword:``},criteriaMode:`all`});return(0,E.jsxs)(v.Root,{methods:e,onSubmit:N,"aria-label":`Change password`,className:`flex flex-col items-start gap-7`,children:[(0,E.jsx)(w,{name:`newPassword`,label:`New password`,description:`At least 10 characters, with an uppercase letter and a number.`,required:!0,inputProps:{autoComplete:`new-password`},rules:{required:`Enter a password.`,validate:{uppercase:e=>/[A-Z]/.test(e)||`At least one uppercase letter.`,number:e=>/[0-9]/.test(e)||`At least one number.`,length:e=>e.length>=10||`At least 10 characters.`}}}),(0,E.jsx)(s,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{N.mockClear();let t=j(e),n=t.getByLabelText(/New password/);await k.type(n,`short`),await k.click(t.getByRole(`button`,{name:`Save`}));let r=await t.findByRole(`alert`);await D(j(r).getAllByRole(`listitem`)).toHaveLength(3),await D(n).toHaveAccessibleDescription(D.stringContaining(`At least 10 characters, with an uppercase letter and a number.`)),await D(N).not.toHaveBeenCalled(),await k.clear(n),await k.type(n,`Str0ngPassw0rd`),await k.click(t.getByRole(`button`,{name:`Save`})),await A(()=>D(N).toHaveBeenCalledWith({newPassword:`Str0ngPassw0rd`},D.anything()))}},I=O(),L=O(),R={render:()=>{let e=f({defaultValues:{email:``,password:``}});return(0,E.jsxs)(v.Root,{methods:e,"aria-label":`Sign in`,className:`flex flex-col gap-2`,children:[(0,E.jsx)(w,{name:`password`,label:`Password`,description:`The one you set when you activated your account.`,inputProps:{placeholder:`Enter your password`,autoComplete:`current-password`,size:`lg`,"aria-describedby":`password-reset`,onChange:t=>I(e.getValues(`password`),t.target.value),onBlur:()=>L(e.getFieldState(`password`).isTouched)}}),(0,E.jsx)(`p`,{id:`password-reset`,children:`Forgot it? Ask your admin for a reset link.`})]})},play:async({canvasElement:e})=>{I.mockClear(),L.mockClear();let t=j(e).getByLabelText(`Password`);await D(t).toHaveAttribute(`placeholder`,`Enter your password`),await D(t).toHaveAttribute(`autocomplete`,`current-password`),await D(t).toHaveAttribute(`data-size`,`lg`),await D(t).toHaveAccessibleDescription(`The one you set when you activated your account. Forgot it? Ask your admin for a reset link.`),await k.type(t,`Str0ng`),await D(I).toHaveBeenCalledTimes(6),await D(I).toHaveBeenLastCalledWith(`Str0ng`,`Str0ng`),await k.tab(),await D(L).toHaveBeenCalledTimes(1),await D(L).toHaveBeenLastCalledWith(!0)}},z={render:()=>{let e=f({defaultValues:{currentPassword:``,newPassword:``}});return(0,E.jsx)(v.Root,{methods:e,"aria-label":`Change password`,className:`w-[40rem]`,children:(0,E.jsxs)(l.Group,{children:[(0,E.jsx)(w,{name:`currentPassword`,label:`Current password`,orientation:`horizontal`,inputProps:{autoComplete:`current-password`,className:`w-72`}}),(0,E.jsx)(w,{name:`newPassword`,label:`New password`,description:`At least 10 characters.`,orientation:`horizontal`,inputProps:{autoComplete:`new-password`,className:`w-72`},"data-testid":`new-password`})]})})},play:async({canvasElement:e})=>{let t=j(e),n=e=>e.getBoundingClientRect(),r=t.getByTestId(`new-password`),i=t.getByLabelText(`New password`),a=r.querySelector(`[data-slot=input-password]`),o=r.querySelector(`[data-slot=field-description]`);await D(r).toHaveAttribute(`data-orientation`,`horizontal`),await D(a).toHaveClass(`w-72`),await D(n(t.getByText(`New password`)).right).toBeLessThanOrEqual(n(a).left),await D(n(o).top).toBeGreaterThanOrEqual(n(a).bottom),await D(i).toHaveAccessibleDescription(`At least 10 characters.`)}},B={render:()=>{let e=f({defaultValues:{email:`ops@acme-insurance.com`,password:`Str0ngPassw0rd`}});return(0,E.jsxs)(v.Root,{methods:e,onSubmit:N,"aria-label":`Sign in`,className:`flex flex-col items-start gap-7`,children:[(0,E.jsx)(w,{name:`password`,label:`Password`,disabled:!0,inputProps:{autoComplete:`current-password`}}),(0,E.jsx)(s,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{N.mockClear();let t=j(e),n=t.getByLabelText(`Password`);await D(n).toBeDisabled(),await D(n.closest(`[data-slot=field]`)).toHaveAttribute(`data-disabled`),await D(t.getByRole(`button`,{name:`Show password`,hidden:!0})).not.toBeVisible(),await k.click(t.getByRole(`button`,{name:`Save`})),await A(()=>D(N).toHaveBeenCalledWith({email:`ops@acme-insurance.com`,password:`Str0ngPassw0rd`},D.anything()))}},V={render:()=>{let e=f({defaultValues:{email:`ops@acme-insurance.com`,password:``}});return(0,E.jsxs)(v.Root,{methods:e,onSubmit:N,"aria-label":`Sign in`,className:`flex flex-col items-start gap-7`,children:[(0,E.jsxs)(l.Group,{children:[(0,E.jsx)(S,{name:`email`,label:`Email`,inputProps:{type:`email`}}),(0,E.jsx)(w,{name:`password`,label:`Password`,required:!0,rules:{required:`Enter your password.`},inputProps:{autoComplete:`current-password`}})]}),(0,E.jsx)(s,{type:`submit`,children:`Sign in`})]})},play:async({canvasElement:e})=>{N.mockClear();let t=j(e);await k.click(t.getByRole(`button`,{name:`Sign in`})),await A(()=>D(t.getByLabelText(/Password/)).toHaveFocus()),await D(N).not.toHaveBeenCalled()}},H=[`Default`,`NewPassword`,`InputPropsChaining`,`Horizontal`,`Disabled`,`FocusOnError`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
	// The controls drive the field; the form owns the path, the control and the rules.
	render: args => {
		const methods = useForm<SignInValues>({ defaultValues: { email: '', password: '' } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Sign in"
				className="flex flex-col items-start gap-7">
				<FormPassword rules={{ required: 'Enter your password.' }} {...args} name="password" />
				<Button type="submit">Sign in</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByLabelText(/Password/);
		const submit = canvas.getByRole('button', { name: 'Sign in' });

		await expect(input).toHaveAttribute('type', 'password');
		await expect(input).toHaveAttribute('name', 'password');
		await expect(input).toHaveAttribute('autocomplete', 'current-password');
		await expect(input).toBeRequired();

		await userEvent.click(submit);

		await expect(await canvas.findByRole('alert')).toHaveTextContent('Enter your password.');
		await expect(input).toHaveAttribute('aria-invalid', 'true');

		await userEvent.type(input, 'Str0ngPassw0rd');
		await userEvent.click(canvas.getByRole('button', { name: 'Show password' }));

		await expect(input).toHaveAttribute('type', 'text');
		await expect(input).toHaveValue('Str0ngPassw0rd');

		await userEvent.click(submit);

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith(
				{ email: '', password: 'Str0ngPassw0rd' },
				expect.anything()
			)
		);
	}
}`,...P.parameters?.docs?.source},description:{story:`A sign-in password: required, with \`autoComplete="current-password"\` so
password managers fill it. The toggle reveals what was typed and the form
receives the text either way.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<NewPasswordValues>({
			defaultValues: { newPassword: '' },
			criteriaMode: 'all'
		});

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Change password"
				className="flex flex-col items-start gap-7">
				<FormPassword
					name="newPassword"
					label="New password"
					description="At least 10 characters, with an uppercase letter and a number."
					required
					inputProps={{ autoComplete: 'new-password' }}
					rules={{
						required: 'Enter a password.',
						validate: {
							uppercase: value => /[A-Z]/.test(value) || 'At least one uppercase letter.',
							number: value => /[0-9]/.test(value) || 'At least one number.',
							length: value => value.length >= 10 || 'At least 10 characters.'
						}
					}}
				/>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByLabelText(/New password/);

		await userEvent.type(input, 'short');
		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		const alert = await canvas.findByRole('alert');

		await expect(within(alert).getAllByRole('listitem')).toHaveLength(3);
		await expect(input).toHaveAccessibleDescription(
			expect.stringContaining('At least 10 characters, with an uppercase letter and a number.')
		);
		await expect(onSubmit).not.toHaveBeenCalled();

		await userEvent.clear(input);
		await userEvent.type(input, 'Str0ngPassw0rd');
		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ newPassword: 'Str0ngPassw0rd' }, expect.anything())
		);
	}
}`,...F.parameters?.docs?.source},description:{story:"A new password with strength rules: each rule is a `rules.validate` entry,\nand a form set to `criteriaMode: 'all'` lists every rule that failed under\nthe field, after the description.",...F.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<SignInValues>({ defaultValues: { email: '', password: '' } });

		return (
			<Form.Root methods={methods} aria-label="Sign in" className="flex flex-col gap-2">
				<FormPassword
					name="password"
					label="Password"
					description="The one you set when you activated your account."
					inputProps={{
						placeholder: 'Enter your password',
						autoComplete: 'current-password',
						size: 'lg',
						'aria-describedby': 'password-reset',
						onChange: event => onOwnChange(methods.getValues('password'), event.target.value),
						onBlur: () => onOwnBlur(methods.getFieldState('password').isTouched)
					}}
				/>
				<p id="password-reset">Forgot it? Ask your admin for a reset link.</p>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onOwnChange.mockClear();
		onOwnBlur.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByLabelText('Password');

		await expect(input).toHaveAttribute('placeholder', 'Enter your password');
		await expect(input).toHaveAttribute('autocomplete', 'current-password');
		await expect(input).toHaveAttribute('data-size', 'lg');
		await expect(input).toHaveAccessibleDescription(
			'The one you set when you activated your account. Forgot it? Ask your admin for a reset link.'
		);

		await userEvent.type(input, 'Str0ng');

		await expect(onOwnChange).toHaveBeenCalledTimes(6);
		await expect(onOwnChange).toHaveBeenLastCalledWith('Str0ng', 'Str0ng');

		await userEvent.tab();

		await expect(onOwnBlur).toHaveBeenCalledTimes(1);
		await expect(onOwnBlur).toHaveBeenLastCalledWith(true);
	}
}`,...R.parameters?.docs?.source},description:{story:"`inputProps` carries the input's own attributes — `placeholder`,\n`autoComplete`, `size`… — and its handlers. A consumer `onChange` runs after\nreact-hook-form's and reads the typed text, both from the event and from\n`getValues`; a consumer `onBlur` runs once the field is already touched. An\n`aria-describedby` of its own joins the field's description instead of\nreplacing it.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<ChangePasswordValues>({
			defaultValues: { currentPassword: '', newPassword: '' }
		});

		return (
			<Form.Root methods={methods} aria-label="Change password" className="w-[40rem]">
				<Field.Group>
					<FormPassword
						name="currentPassword"
						label="Current password"
						orientation="horizontal"
						inputProps={{ autoComplete: 'current-password', className: 'w-72' }}
					/>
					<FormPassword
						name="newPassword"
						label="New password"
						description="At least 10 characters."
						orientation="horizontal"
						inputProps={{ autoComplete: 'new-password', className: 'w-72' }}
						data-testid="new-password"
					/>
				</Field.Group>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const rect = (element: Element) => element.getBoundingClientRect();

		const field = canvas.getByTestId('new-password');
		const input = canvas.getByLabelText('New password');
		const frame = field.querySelector('[data-slot=input-password]') as HTMLElement;
		const description = field.querySelector('[data-slot=field-description]') as HTMLElement;

		await expect(field).toHaveAttribute('data-orientation', 'horizontal');
		await expect(frame).toHaveClass('w-72');
		await expect(rect(canvas.getByText('New password')).right).toBeLessThanOrEqual(
			rect(frame).left
		);
		await expect(rect(description).top).toBeGreaterThanOrEqual(rect(frame).bottom);
		await expect(input).toHaveAccessibleDescription('At least 10 characters.');
	}
}`,...z.parameters?.docs?.source},description:{story:'Root props pass through: `orientation="horizontal"` lays the label and the\npassword frame in a row, with the description under the control.',...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<SignInValues>({
			defaultValues: { email: 'ops@acme-insurance.com', password: 'Str0ngPassw0rd' }
		});

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Sign in"
				className="flex flex-col items-start gap-7">
				<FormPassword
					name="password"
					label="Password"
					disabled
					inputProps={{ autoComplete: 'current-password' }}
				/>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByLabelText('Password');

		await expect(input).toBeDisabled();
		await expect(input.closest('[data-slot=field]')).toHaveAttribute('data-disabled');
		await expect(
			canvas.getByRole('button', { name: 'Show password', hidden: true })
		).not.toBeVisible();

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith(
				{ email: 'ops@acme-insurance.com', password: 'Str0ngPassw0rd' },
				expect.anything()
			)
		);
	}
}`,...B.parameters?.docs?.source},description:{story:"`disabled` disables the input and hides the toggle, and the value still\nreaches `onSubmit` — unlike react-hook-form's own `disabled` option, which\ndrops it.",...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<SignInValues>({
			defaultValues: { email: 'ops@acme-insurance.com', password: '' }
		});

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Sign in"
				className="flex flex-col items-start gap-7">
				<Field.Group>
					<FormText name="email" label="Email" inputProps={{ type: 'email' }} />
					<FormPassword
						name="password"
						label="Password"
						required
						rules={{ required: 'Enter your password.' }}
						inputProps={{ autoComplete: 'current-password' }}
					/>
				</Field.Group>
				<Button type="submit">Sign in</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		await userEvent.click(canvas.getByRole('button', { name: 'Sign in' }));

		await waitFor(() => expect(canvas.getByLabelText(/Password/)).toHaveFocus());
		await expect(onSubmit).not.toHaveBeenCalled();
	}
}`,...V.parameters?.docs?.source},description:{story:"react-hook-form's `ref` reaches the `<input>` inside the password frame, so\n`setFocus` and the focus on the first invalid field after submit both work.",...V.parameters?.docs?.description}}}})))()}U();export{P as Default,B as Disabled,V as FocusOnError,z as Horizontal,R as InputPropsChaining,F as NewPassword,H as __namedExportsOrder,M as default};