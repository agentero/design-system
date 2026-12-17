import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-glbVCfgk.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,r as a}from"./merge-props-CVVO7U34.js";import{n as o,t as s}from"./button-CpuR0fvY.js";import{n as c,t as l}from"./field-DjKgdWac.js";import{n as u,t as d}from"./field-text-CZ_ZKoKt.js";import{a as f,r as p}from"./index.esm-IUEix0r-.js";import{a as m,n as h,o as g,s as _,t as v}from"./form--y55q06c.js";import{n as y,t as b}from"./input-number-D3OKGKg8.js";var x,S;function C(){return(C=e((()=>{i(),u(),g(),y(),x=r(),S=({inputProps:e,...t})=>{let{field:n,rootProps:r,shellProps:i}=_(t),o={name:n.name,value:n.value??``,onChange:n.onChange,onBlur:n.onBlur,ref:n.ref};return(0,x.jsx)(d,{...r,children:(0,x.jsx)(m,{...i,wrapContent:!0,children:(0,x.jsx)(b,{...a(o,e??{})})})})},S.displayName=`FormNumber`})))()}var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{n(),p(),C(),o(),c(),h(),w=r(),t(),{expect:T,fn:E,userEvent:D,waitFor:O,within:k}=__STORYBOOK_MODULE_TEST__,A={parameters:{docs:{description:{component:'FormNumber is a complete numeric field bound to one react-hook-form value:\nlabel, `InputNumber`, helper text and validation error in the standard\norder, wired through `useController`. It renders inside a `Form.Root` and\nneeds only a `name`. The form stores the text the field shows (`"1,234"`),\nnot a number; parse it where the number is used.\n\nIt is `FormText` with an `InputNumber` in place of the `Input`: same props,\nsame layout, same wiring. The formatting goes in `inputProps`.'}}},title:`Components/FormNumber`,component:S,tags:[`autodocs`],argTypes:{name:{control:!1},orientation:{control:`radio`,options:[`vertical`,`horizontal`,`responsive`]},label:{control:`text`},description:{control:`text`},tooltip:{control:`text`},required:{control:`boolean`},optional:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`}},args:{name:`annualPremium`,label:`Annual premium`,orientation:`vertical`,required:!0,optional:!1,disabled:!1,readOnly:!1}},j=E(),M={render:e=>{let t=f({defaultValues:{annualPremium:``}});return(0,w.jsxs)(v.Root,{methods:t,onSubmit:j,"aria-label":`Policy`,className:`flex flex-col items-start gap-7`,children:[(0,w.jsx)(S,{rules:{required:`Enter the annual premium.`},inputProps:{thousandSeparator:!0,placeholder:`0`},...e,name:`annualPremium`}),(0,w.jsx)(s,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{j.mockClear();let t=k(e),n=t.getByRole(`textbox`,{name:`Annual premium`}),r=t.getByRole(`button`,{name:`Save`});await T(n).toHaveAttribute(`name`,`annualPremium`),await T(n).toHaveAttribute(`inputmode`,`decimal`),await T(n).toBeRequired(),await D.click(r),await T(await t.findByRole(`alert`)).toHaveTextContent(`Enter the annual premium.`),await T(n).toHaveAttribute(`aria-invalid`,`true`),await T(j).not.toHaveBeenCalled(),await D.type(n,`1234567`),await T(n).toHaveValue(`1,234,567`),await O(()=>T(t.queryByRole(`alert`)).toBeNull()),await D.click(r),await O(()=>T(j).toHaveBeenCalledWith({annualPremium:`1,234,567`},T.anything()))}},N={render:()=>{let e=f({defaultValues:{agency:{npn:``}}});return(0,w.jsxs)(v.Root,{methods:e,onSubmit:j,"aria-label":`License`,className:`flex flex-col items-start gap-7`,children:[(0,w.jsx)(S,{name:`agency.npn`,label:`NPN`,description:`6 to 10 digits, as on your license.`,rules:{required:`Enter your NPN.`,pattern:{value:/^\d{6,10}$/,message:`An NPN is 6 to 10 digits.`}},inputProps:{inputMode:`numeric`,autoComplete:`off`}}),(0,w.jsx)(s,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{j.mockClear();let t=k(e),n=t.getByRole(`textbox`,{name:`NPN`}),r=t.getByRole(`button`,{name:`Save`});await T(n).toHaveAttribute(`inputmode`,`numeric`),await D.type(n,`0012`),await D.click(r),await T(await t.findByRole(`alert`)).toHaveTextContent(`An NPN is 6 to 10 digits.`),await D.type(n,`345`),await D.click(r),await O(()=>T(j).toHaveBeenCalledWith({agency:{npn:`0012345`}},T.anything())),await T(n).toHaveValue(`0012345`)}},P={render:()=>{let e=f({defaultValues:{coveragePercentage:``}});return(0,w.jsx)(v.Root,{methods:e,"aria-label":`Coverage`,children:(0,w.jsx)(S,{name:`coveragePercentage`,label:`Coverage percentage`,description:`Up to 100.`,inputProps:{maxNumber:100}})})},play:async({canvasElement:e})=>{let t=k(e).getByRole(`textbox`,{name:`Coverage percentage`});await D.type(t,`150`),await T(t).toHaveValue(`15`)}},F=E(()=>!0),I={render:()=>{let e=f({mode:`onBlur`,defaultValues:{annualPremium:``}});return(0,w.jsxs)(v.Root,{methods:e,onSubmit:j,"aria-label":`Policy`,className:`flex flex-col items-start gap-7`,children:[(0,w.jsx)(S,{name:`annualPremium`,label:`Annual premium`,rules:{validate:F},inputProps:{thousandSeparator:!0}}),(0,w.jsx)(s,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{j.mockClear(),F.mockClear();let t=k(e),n=t.getByRole(`textbox`,{name:`Annual premium`});await D.type(n,`0001234`),await D.tab(),await T(n).toHaveValue(`1,234`),await O(()=>T(F).toHaveBeenLastCalledWith(`1,234`,T.anything())),await D.click(t.getByRole(`button`,{name:`Save`})),await O(()=>T(j).toHaveBeenCalledWith({annualPremium:`1,234`},T.anything()))}},L={render:()=>{let e=f({defaultValues:{annualPremium:`12,500`}});return(0,w.jsxs)(v.Root,{methods:e,"aria-label":`Policy`,className:`flex flex-col items-start gap-7`,children:[(0,w.jsx)(S,{name:`annualPremium`,label:`Annual premium`,inputProps:{thousandSeparator:!0}}),(0,w.jsx)(s,{type:`button`,variant:`secondary`,onClick:()=>e.reset({annualPremium:`8,250`}),children:`Load last year`})]})},play:async({canvasElement:e})=>{let t=k(e),n=t.getByRole(`textbox`,{name:`Annual premium`});await T(n).toHaveValue(`12,500`),await D.click(t.getByRole(`button`,{name:`Load last year`})),await T(n).toHaveValue(`8,250`)}},R=E(),z={render:()=>{let e=f({defaultValues:{annualPremium:``}});return(0,w.jsx)(v.Root,{methods:e,"aria-label":`Policy`,children:(0,w.jsx)(S,{name:`annualPremium`,label:`Annual premium`,inputProps:{thousandSeparator:!0,size:`lg`,onChange:t=>R(e.getValues(`annualPremium`),t.target.value)}})})},play:async({canvasElement:e})=>{R.mockClear();let t=k(e).getByRole(`textbox`,{name:`Annual premium`});await T(t).toHaveAttribute(`data-size`,`lg`),await D.type(t,`1234`),await T(R).toHaveBeenLastCalledWith(`1,234`,`1,234`)}},B={render:()=>{let e=f({defaultValues:{annualPremium:``,deductible:``}});return(0,w.jsx)(v.Root,{methods:e,"aria-label":`Policy amounts`,className:`w-[40rem]`,children:(0,w.jsxs)(l.Group,{children:[(0,w.jsx)(S,{name:`annualPremium`,label:`Annual premium`,orientation:`horizontal`,inputProps:{thousandSeparator:!0,className:`w-72`}}),(0,w.jsx)(S,{name:`deductible`,label:`Deductible`,description:`Paid by the insured before coverage starts.`,orientation:`horizontal`,inputProps:{thousandSeparator:!0,className:`w-72`},"data-testid":`deductible`})]})})},play:async({canvasElement:e})=>{let t=k(e),n=e=>e.getBoundingClientRect(),r=t.getByTestId(`deductible`),i=t.getByRole(`textbox`,{name:`Deductible`}),a=r.querySelector(`[data-slot=field-description]`);await T(r).toHaveAttribute(`data-orientation`,`horizontal`),await T(i).toHaveClass(`w-72`),await T(n(t.getByText(`Deductible`)).right).toBeLessThanOrEqual(n(i).left),await T(n(a).top).toBeGreaterThanOrEqual(n(i).bottom),await T(i).toHaveAccessibleDescription(`Paid by the insured before coverage starts.`)}},V={render:()=>{let e=f({defaultValues:{annualPremium:`12,500`}});return(0,w.jsxs)(v.Root,{methods:e,onSubmit:j,"aria-label":`Policy`,className:`flex flex-col items-start gap-7`,children:[(0,w.jsx)(S,{name:`annualPremium`,label:`Annual premium`,disabled:!0,inputProps:{thousandSeparator:!0}}),(0,w.jsx)(s,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{j.mockClear();let t=k(e),n=t.getByRole(`textbox`,{name:`Annual premium`});await T(n).toBeDisabled(),await T(n.closest(`[data-slot=field]`)).toHaveAttribute(`data-disabled`),await D.click(t.getByRole(`button`,{name:`Save`})),await O(()=>T(j).toHaveBeenCalledWith({annualPremium:`12,500`},T.anything()))}},H={render:()=>{let e=f({defaultValues:{annualPremium:`12,500`,deductible:``}});return(0,w.jsxs)(v.Root,{methods:e,onSubmit:j,"aria-label":`Quote`,className:`flex flex-col items-start gap-7`,children:[(0,w.jsxs)(l.Group,{children:[(0,w.jsx)(S,{name:`annualPremium`,label:`Annual premium`,inputProps:{thousandSeparator:!0}}),(0,w.jsx)(S,{name:`deductible`,label:`Deductible`,required:!0,rules:{required:`Enter the deductible.`},inputProps:{thousandSeparator:!0}})]}),(0,w.jsx)(s,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{j.mockClear();let t=k(e);await D.click(t.getByRole(`button`,{name:`Save`})),await O(()=>T(t.getByRole(`textbox`,{name:`Deductible`})).toHaveFocus()),await T(j).not.toHaveBeenCalled()}},U=[`Default`,`Identifier`,`MaxNumber`,`LeadingZerosOnBlur`,`WithDefaultValue`,`InputPropsChaining`,`Horizontal`,`Disabled`,`FocusOnError`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	// The controls drive the field; the form owns the path, the control and the rules.
	render: args => {
		const methods = useForm<PolicyValues>({ defaultValues: { annualPremium: '' } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Policy"
				className="flex flex-col items-start gap-7">
				<FormNumber
					rules={{ required: 'Enter the annual premium.' }}
					inputProps={{ thousandSeparator: true, placeholder: '0' }}
					{...args}
					name="annualPremium"
				/>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Annual premium' });
		const save = canvas.getByRole('button', { name: 'Save' });

		await expect(input).toHaveAttribute('name', 'annualPremium');
		await expect(input).toHaveAttribute('inputmode', 'decimal');
		await expect(input).toBeRequired();

		await userEvent.click(save);

		await expect(await canvas.findByRole('alert')).toHaveTextContent('Enter the annual premium.');
		await expect(input).toHaveAttribute('aria-invalid', 'true');
		await expect(onSubmit).not.toHaveBeenCalled();

		await userEvent.type(input, '1234567');

		await expect(input).toHaveValue('1,234,567');
		await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());

		await userEvent.click(save);

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ annualPremium: '1,234,567' }, expect.anything())
		);
	}
}`,...M.parameters?.docs?.source},description:{story:'An amount: `thousandSeparator` groups the digits as they are typed and the\nform receives the formatted text, `"1,234,567"`. Submitting empty fails the\nrequired rule.',...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<LicenseValues>({ defaultValues: { agency: { npn: '' } } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="License"
				className="flex flex-col items-start gap-7">
				<FormNumber<LicenseValues>
					name="agency.npn"
					label="NPN"
					description="6 to 10 digits, as on your license."
					rules={{
						required: 'Enter your NPN.',
						pattern: { value: /^\\d{6,10}$/, message: 'An NPN is 6 to 10 digits.' }
					}}
					inputProps={{ inputMode: 'numeric', autoComplete: 'off' }}
				/>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'NPN' });
		const save = canvas.getByRole('button', { name: 'Save' });

		await expect(input).toHaveAttribute('inputmode', 'numeric');

		await userEvent.type(input, '0012');
		await userEvent.click(save);

		await expect(await canvas.findByRole('alert')).toHaveTextContent('An NPN is 6 to 10 digits.');

		await userEvent.type(input, '345');
		await userEvent.click(save);

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ agency: { npn: '0012345' } }, expect.anything())
		);
		await expect(input).toHaveValue('0012345');
	}
}`,...N.parameters?.docs?.source},description:{story:'An identifier: with no separator the field keeps the zeros typed in front,\nso `0012345` reaches the form as typed. `inputMode="numeric"` brings up a\ndigits-only keypad on mobile, and the rules validate the text.',...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<CoverageValues>({ defaultValues: { coveragePercentage: '' } });

		return (
			<Form.Root methods={methods} aria-label="Coverage">
				<FormNumber
					name="coveragePercentage"
					label="Coverage percentage"
					description="Up to 100."
					inputProps={{ maxNumber: 100 }}
				/>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Coverage percentage' });

		await userEvent.type(input, '150');

		await expect(input).toHaveValue('15');
	}
}`,...P.parameters?.docs?.source},description:{story:"`maxNumber` drops a keystroke that would take the number above it, before\nit reaches the form: typing `150` with a maximum of 100 leaves `15`.",...P.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<PolicyValues>({
			mode: 'onBlur',
			defaultValues: { annualPremium: '' }
		});

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Policy"
				className="flex flex-col items-start gap-7">
				<FormNumber
					name="annualPremium"
					label="Annual premium"
					rules={{ validate: onValidate }}
					inputProps={{ thousandSeparator: true }}
				/>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		onValidate.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Annual premium' });

		await userEvent.type(input, '0001234');
		await userEvent.tab();

		await expect(input).toHaveValue('1,234');
		await waitFor(() => expect(onValidate).toHaveBeenLastCalledWith('1,234', expect.anything()));

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ annualPremium: '1,234' }, expect.anything())
		);
	}
}`,...I.parameters?.docs?.source},description:{story:"With `thousandSeparator` the zeros typed in front are dropped once the field\nloses focus: `0001234` becomes `1,234`, in the field and in the form. The\ntrimmed value reaches react-hook-form before its blur, so a rule run on\nblur (`mode: 'onBlur'`) already reads `\"1,234\"`.",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<PolicyValues>({ defaultValues: { annualPremium: '12,500' } });

		return (
			<Form.Root methods={methods} aria-label="Policy" className="flex flex-col items-start gap-7">
				<FormNumber
					name="annualPremium"
					label="Annual premium"
					inputProps={{ thousandSeparator: true }}
				/>
				<Button
					type="button"
					variant="secondary"
					onClick={() => methods.reset({ annualPremium: '8,250' })}>
					Load last year
				</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Annual premium' });

		await expect(input).toHaveValue('12,500');

		await userEvent.click(canvas.getByRole('button', { name: 'Load last year' }));

		await expect(input).toHaveValue('8,250');
	}
}`,...L.parameters?.docs?.source},description:{story:"A value the form writes — `defaultValues`, `reset`, `setValue` — is shown\nformatted. Write it in the shape the field stores, the formatted text, so\nthe form holds the same value before and after the user edits it.",...L.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<PolicyValues>({ defaultValues: { annualPremium: '' } });

		return (
			<Form.Root methods={methods} aria-label="Policy">
				<FormNumber
					name="annualPremium"
					label="Annual premium"
					inputProps={{
						thousandSeparator: true,
						size: 'lg',
						onChange: event => onOwnChange(methods.getValues('annualPremium'), event.target.value)
					}}
				/>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onOwnChange.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Annual premium' });

		await expect(input).toHaveAttribute('data-size', 'lg');

		await userEvent.type(input, '1234');

		await expect(onOwnChange).toHaveBeenLastCalledWith('1,234', '1,234');
	}
}`,...z.parameters?.docs?.source},description:{story:"A consumer `onChange` in `inputProps` runs after react-hook-form's and reads\nthe formatted text, both from the event and from `getValues`.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<PolicyAmountsValues>({
			defaultValues: { annualPremium: '', deductible: '' }
		});

		return (
			<Form.Root methods={methods} aria-label="Policy amounts" className="w-[40rem]">
				<Field.Group>
					<FormNumber
						name="annualPremium"
						label="Annual premium"
						orientation="horizontal"
						inputProps={{ thousandSeparator: true, className: 'w-72' }}
					/>
					<FormNumber
						name="deductible"
						label="Deductible"
						description="Paid by the insured before coverage starts."
						orientation="horizontal"
						inputProps={{ thousandSeparator: true, className: 'w-72' }}
						data-testid="deductible"
					/>
				</Field.Group>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const rect = (element: Element) => element.getBoundingClientRect();

		const field = canvas.getByTestId('deductible');
		const input = canvas.getByRole('textbox', { name: 'Deductible' });
		const description = field.querySelector('[data-slot=field-description]') as HTMLElement;

		await expect(field).toHaveAttribute('data-orientation', 'horizontal');
		await expect(input).toHaveClass('w-72');
		await expect(rect(canvas.getByText('Deductible')).right).toBeLessThanOrEqual(rect(input).left);
		await expect(rect(description).top).toBeGreaterThanOrEqual(rect(input).bottom);
		await expect(input).toHaveAccessibleDescription('Paid by the insured before coverage starts.');
	}
}`,...B.parameters?.docs?.source},description:{story:'Root props pass through: `orientation="horizontal"` lays the label and the\ninput in a row, with the description under the control.',...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<PolicyValues>({ defaultValues: { annualPremium: '12,500' } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Policy"
				className="flex flex-col items-start gap-7">
				<FormNumber
					name="annualPremium"
					label="Annual premium"
					disabled
					inputProps={{ thousandSeparator: true }}
				/>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Annual premium' });

		await expect(input).toBeDisabled();
		await expect(input.closest('[data-slot=field]')).toHaveAttribute('data-disabled');

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ annualPremium: '12,500' }, expect.anything())
		);
	}
}`,...V.parameters?.docs?.source},description:{story:"`disabled` disables the input and marks the field, and the value still\nreaches `onSubmit` — unlike react-hook-form's own `disabled` option, which\ndrops it.",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<QuoteValues>({
			defaultValues: { annualPremium: '12,500', deductible: '' }
		});

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Quote"
				className="flex flex-col items-start gap-7">
				<Field.Group>
					<FormNumber
						name="annualPremium"
						label="Annual premium"
						inputProps={{ thousandSeparator: true }}
					/>
					<FormNumber
						name="deductible"
						label="Deductible"
						required
						rules={{ required: 'Enter the deductible.' }}
						inputProps={{ thousandSeparator: true }}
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

		await waitFor(() => expect(canvas.getByRole('textbox', { name: 'Deductible' })).toHaveFocus());
		await expect(onSubmit).not.toHaveBeenCalled();
	}
}`,...H.parameters?.docs?.source},description:{story:"react-hook-form's `ref` reaches the `<input>` that `InputNumber` renders, so\n`setFocus` and the focus on the first invalid field after submit both work.",...H.parameters?.docs?.description}}}})))()}W();export{M as Default,V as Disabled,H as FocusOnError,B as Horizontal,N as Identifier,z as InputPropsChaining,I as LeadingZerosOnBlur,P as MaxNumber,L as WithDefaultValue,U as __namedExportsOrder,A as default};