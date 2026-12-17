import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-glbVCfgk.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,r as a}from"./merge-props-B8N7PJo3.js";import{n as o,t as s}from"./button-PZFPQehm.js";import{n as c,t as l}from"./field-BJTNU7ZI.js";import{n as u,t as d}from"./field-text-Br-GrMSe.js";import{a as f,r as p}from"./index.esm-DWY6Td8I.js";import{a as m,n as h,o as g,s as _,t as v}from"./form-Cf1kHHwc.js";import{n as y,t as b}from"./input-integer-WmSymtjY.js";var x,S;function C(){return(C=e((()=>{i(),u(),g(),y(),x=r(),S=({inputProps:e,...t})=>{let{field:n,rootProps:r,shellProps:i}=_(t),o={name:n.name,value:n.value??null,onValueChange:n.onChange,onBlur:n.onBlur,ref:n.ref};return(0,x.jsx)(d,{...r,children:(0,x.jsx)(m,{...i,wrapContent:!0,children:(0,x.jsx)(b,{...a(o,e??{})})})})},S.displayName=`FormInteger`})))()}var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{n(),p(),C(),o(),c(),h(),w=r(),t(),{expect:T,fn:E,userEvent:D,waitFor:O,within:k}=__STORYBOOK_MODULE_TEST__,A={parameters:{docs:{description:{component:"FormInteger is a complete whole-number field bound to one react-hook-form\nvalue: label, `InputInteger`, helper text and validation error in the\nstandard order, wired through `useController`. It renders inside a\n`Form.Root` and needs only a `name`. The form stores a number, or `null`\nwhen the field is empty.\n\nIt is `FormText` with an `InputInteger` in place of the `Input`: same props,\nsame layout, same wiring. `maxNumber` and the formatting go in `inputProps`."}}},title:`Components/FormInteger`,component:S,tags:[`autodocs`],argTypes:{name:{control:!1},orientation:{control:`radio`,options:[`vertical`,`horizontal`,`responsive`]},label:{control:`text`},description:{control:`text`},tooltip:{control:`text`},required:{control:`boolean`},optional:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`}},args:{name:`lossRatio`,label:`Loss ratio`,description:`Losses divided by premium, as a percentage.`,orientation:`vertical`,required:!0,optional:!1,disabled:!1,readOnly:!1}},j=[`!dev`,`!autodocs`,`!manifest`],M=E(),N=({lossRatio:e=null,mode:t,resettable:n,...r})=>{let i=f({defaultValues:{lossRatio:e},mode:t});return(0,w.jsxs)(v.Root,{methods:i,onSubmit:M,"aria-label":`Top carrier`,className:`flex max-w-120 flex-col items-start gap-7`,children:[(0,w.jsx)(S,{label:`Loss ratio`,rules:{required:`Enter the loss ratio.`},inputProps:{maxNumber:100},className:`w-full`,...r,name:`lossRatio`}),(0,w.jsxs)(`div`,{className:`flex gap-2`,children:[(0,w.jsx)(s,{type:`submit`,children:`Save`}),n&&(0,w.jsx)(s,{type:`button`,variant:`secondary`,onClick:()=>i.reset({lossRatio:35}),children:`Load last year`})]})]})},P={render:e=>(0,w.jsx)(N,{...e})},F={args:{required:!1},render:e=>(0,w.jsx)(N,{...e,rules:{},lossRatio:27,resettable:!0})},I={tags:j,render:()=>(0,w.jsx)(N,{required:!0}),play:async({canvasElement:e})=>{M.mockClear();let t=k(e),n=t.getByRole(`textbox`,{name:`Loss ratio`}),r=t.getByRole(`button`,{name:`Save`});await T(n).toHaveAttribute(`name`,`lossRatio`),await T(n).toHaveAttribute(`inputmode`,`numeric`),await T(n).toBeRequired(),await D.click(r),await T(await t.findByRole(`alert`)).toHaveTextContent(`Enter the loss ratio.`),await T(n).toHaveAttribute(`aria-invalid`,`true`),await T(M).not.toHaveBeenCalled(),await D.type(n,`0`),await O(()=>T(t.queryByRole(`alert`)).toBeNull()),await D.click(r),await O(()=>T(M).toHaveBeenCalledWith({lossRatio:0},T.anything()))}},L={tags:j,render:()=>(0,w.jsx)(N,{lossRatio:27}),play:async({canvasElement:e})=>{M.mockClear();let t=k(e),n=t.getByRole(`textbox`,{name:`Loss ratio`});await T(n).toHaveValue(`27`),await D.clear(n),await D.click(t.getByRole(`button`,{name:`Save`})),await T(await t.findByRole(`alert`)).toHaveTextContent(`Enter the loss ratio.`),await T(M).not.toHaveBeenCalled()}},R={tags:j,render:()=>(0,w.jsx)(N,{lossRatio:27,resettable:!0}),play:async({canvasElement:e})=>{M.mockClear();let t=k(e),n=t.getByRole(`textbox`,{name:`Loss ratio`});await D.click(t.getByRole(`button`,{name:`Load last year`})),await T(n).toHaveValue(`35`),await D.click(t.getByRole(`button`,{name:`Save`})),await O(()=>T(M).toHaveBeenCalledWith({lossRatio:35},T.anything()))}},z=E(()=>!0),B={tags:j,render:()=>(0,w.jsx)(N,{mode:`onBlur`,rules:{validate:z}}),play:async({canvasElement:e})=>{z.mockClear();let t=k(e).getByRole(`textbox`,{name:`Loss ratio`});await D.type(t,`007`),await D.tab(),await T(t).toHaveValue(`7`),await O(()=>T(z).toHaveBeenLastCalledWith(7,T.anything()))}},V=E(),H={tags:j,render:()=>{let e=f({defaultValues:{policies:null}});return(0,w.jsx)(v.Root,{methods:e,"aria-label":`Book`,children:(0,w.jsx)(S,{name:`policies`,label:`Policies in force`,inputProps:{thousandSeparator:!0,size:`lg`,onChange:t=>V(e.getValues(`policies`),t.target.value)}})})},play:async({canvasElement:e})=>{V.mockClear();let t=k(e).getByRole(`textbox`,{name:`Policies in force`});await T(t).toHaveAttribute(`data-size`,`lg`),await D.type(t,`1234`),await T(V).toHaveBeenLastCalledWith(1234,`1,234`)}},U={tags:j,render:()=>{let e=f({defaultValues:{agentSplit:60,agencySplit:null}});return(0,w.jsxs)(v.Root,{methods:e,onSubmit:M,"aria-label":`Book split`,className:`flex flex-col items-start gap-7`,children:[(0,w.jsxs)(l.Group,{children:[(0,w.jsx)(S,{name:`agentSplit`,label:`Agent split`}),(0,w.jsx)(S,{name:`agencySplit`,label:`Agency split`,required:!0,rules:{required:`Enter the agency split.`}})]}),(0,w.jsx)(s,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{M.mockClear();let t=k(e);await D.click(t.getByRole(`button`,{name:`Save`})),await O(()=>T(t.getByRole(`textbox`,{name:`Agency split`})).toHaveFocus()),await T(M).not.toHaveBeenCalled()}},W=[`Default`,`WithDefaultValue`,`ValidatesOnSubmit`,`EmptiesToNull`,`ResetWritesANumber`,`ValidatesOnBlur`,`InputPropsChaining`,`FocusOnError`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
	// The controls drive the field; the form owns the path, the value and the rule.
	render: args => <CarrierForm {...args} />
}`,...P.parameters?.docs?.source},description:{story:"The field consumers write: a `name`, a `label`, the maximum in\n`inputProps.maxNumber` and the validation rule. The form receives a number;\nsaving with the field empty fails `rules.required`.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	args: { required: false },
	render: args => <CarrierForm {...args} rules={{}} lossRatio={27} resettable />
}`,...F.parameters?.docs?.source},description:{story:`A form editing a stored record starts the value from the number it holds.
"Load last year" resets the form to another number, which the field shows.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <CarrierForm required />,
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Loss ratio' });
		const save = canvas.getByRole('button', { name: 'Save' });

		await expect(input).toHaveAttribute('name', 'lossRatio');
		await expect(input).toHaveAttribute('inputmode', 'numeric');
		await expect(input).toBeRequired();

		await userEvent.click(save);

		await expect(await canvas.findByRole('alert')).toHaveTextContent('Enter the loss ratio.');
		await expect(input).toHaveAttribute('aria-invalid', 'true');
		await expect(onSubmit).not.toHaveBeenCalled();

		await userEvent.type(input, '0');
		await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());

		await userEvent.click(save);

		await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({ lossRatio: 0 }, expect.anything()));
	}
}`,...I.parameters?.docs?.source},description:{story:"Saving empty shows the error and marks the input; typing clears both, and\n`onSubmit` receives the number, not the text. `0` is a value: it passes\n`rules.required`.",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <CarrierForm lossRatio={27} />,
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Loss ratio' });

		await expect(input).toHaveValue('27');

		await userEvent.clear(input);
		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await expect(await canvas.findByRole('alert')).toHaveTextContent('Enter the loss ratio.');
		await expect(onSubmit).not.toHaveBeenCalled();
	}
}`,...L.parameters?.docs?.source},description:{story:"Emptying a filled field stores `null`, so `rules.required` fails again.",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <CarrierForm lossRatio={27} resettable />,
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Loss ratio' });

		await userEvent.click(canvas.getByRole('button', { name: 'Load last year' }));
		await expect(input).toHaveValue('35');

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ lossRatio: 35 }, expect.anything())
		);
	}
}`,...R.parameters?.docs?.source},description:{story:"`reset` writes a number, which the field shows, and the form keeps it.",...R.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <CarrierForm mode="onBlur" rules={{ validate: onValidate }} />,
	play: async ({ canvasElement }) => {
		onValidate.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Loss ratio' });

		await userEvent.type(input, '007');
		await userEvent.tab();

		await expect(input).toHaveValue('7');
		await waitFor(() => expect(onValidate).toHaveBeenLastCalledWith(7, expect.anything()));
	}
}`,...B.parameters?.docs?.source},description:{story:"In a form validating on blur, the rule runs when the focus leaves the field\nand reads the number: `007` is `7`.",...B.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => {
		const methods = useForm<BookValues>({ defaultValues: { policies: null } });

		return (
			<Form.Root methods={methods} aria-label="Book">
				<FormInteger
					name="policies"
					label="Policies in force"
					inputProps={{
						thousandSeparator: true,
						size: 'lg',
						onChange: event => onOwnChange(methods.getValues('policies'), event.target.value)
					}}
				/>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onOwnChange.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Policies in force' });

		await expect(input).toHaveAttribute('data-size', 'lg');

		await userEvent.type(input, '1234');

		await expect(onOwnChange).toHaveBeenLastCalledWith(1234, '1,234');
	}
}`,...H.parameters?.docs?.source},description:{story:"`inputProps` reach the input: a consumer `onChange` runs after\nreact-hook-form's, so the form already holds the number, and `size` sets\nthe input's size.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => {
		const methods = useForm<SplitValues>({ defaultValues: { agentSplit: 60, agencySplit: null } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Book split"
				className="flex flex-col items-start gap-7">
				<Field.Group>
					<FormInteger name="agentSplit" label="Agent split" />
					<FormInteger
						name="agencySplit"
						label="Agency split"
						required
						rules={{ required: 'Enter the agency split.' }}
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

		await waitFor(() =>
			expect(canvas.getByRole('textbox', { name: 'Agency split' })).toHaveFocus()
		);
		await expect(onSubmit).not.toHaveBeenCalled();
	}
}`,...U.parameters?.docs?.source},description:{story:"react-hook-form's `ref` reaches the `<input>`, so the focus moves to the\nfirst invalid field after submit.",...U.parameters?.docs?.description}}}})))()}G();export{P as Default,L as EmptiesToNull,U as FocusOnError,H as InputPropsChaining,R as ResetWritesANumber,B as ValidatesOnBlur,I as ValidatesOnSubmit,F as WithDefaultValue,W as __namedExportsOrder,A as default};