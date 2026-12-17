import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-BjaghEDJ.js";import{n,t as r}from"./runtime-glbVCfgk.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{n as a,r as o}from"./merge-props-DXzXvB_q.js";import{n as s,t as c}from"./button-CEtWFyoL.js";import{a as l,i as ee,l as u,n as te,o as ne,r as d,t as f}from"./combobox-BNyp1hsF.js";import{c as p,n as m}from"./field-jPE5wq1M.js";import{n as h,t as re}from"./field-text-D27Bl__y.js";import{a as g,r as _}from"./index.esm-Bkm_OXZB.js";import{a as ie,n as ae,o as oe,s as se,t as v}from"./form-D977mjuf.js";var y,b,x,S,C,w,T;function E(){return(E=e((()=>{y=t(),a(),u(),m(),h(),oe(),b=i(),x=e=>(0,b.jsx)(l,{"aria-labelledby":p()?.labelId,...e}),S=e=>e.label,C=e=>e.value,w=(e,t)=>e.value===t.value,T=({items:e,emptyMessage:t=`No options found`,comboboxProps:n,inputProps:r,contentProps:i,...a})=>{let{field:s,rootProps:c,shellProps:l}=se(a),u=e.find(e=>e.value===s.value),p=u?.value,m=u?.label??``,h=(0,y.useMemo)(()=>p===void 0?null:{value:p,label:m},[p,m]),g={name:s.name,items:e,value:h,onValueChange:e=>s.onChange(e?.value??``),itemToStringLabel:S,itemToStringValue:C,isItemEqualToValue:w},_={variant:`select`,onBlur:e=>{let t=e.relatedTarget;t instanceof Element&&t.closest(`[data-slot=combobox-content]`)||s.onBlur()},ref:s.ref};return(0,b.jsx)(re,{...c,children:(0,b.jsx)(ie,{...l,wrapContent:!0,children:(0,b.jsxs)(ne,{...o(g,n??{}),children:[(0,b.jsx)(d,{...o(_,r??{})}),(0,b.jsxs)(f,{...i,children:[(0,b.jsx)(te,{children:t}),(0,b.jsx)(x,{children:e=>(0,b.jsx)(ee,{value:e,children:e.label},e.value)})]})]})})})},T.displayName=`FormCombobox`})))()}var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{r(),D=t(),_(),E(),s(),ae(),O=i(),n(),{expect:k,fn:A,screen:j,userEvent:M,waitFor:N,within:P}=__STORYBOOK_MODULE_TEST__,F={parameters:{docs:{description:{component:"FormCombobox is a complete combobox field bound to one react-hook-form\nvalue: label, `Combobox`, helper text and validation error in the standard\norder, wired through `useController`. It renders inside a `Form.Root`, needs\nonly a `name` and the `items`, and filters them as the user types. The form\nstores the picked item's `value`; the input shows its `label`."}}},title:`Components/FormCombobox`,component:T,tags:[`autodocs`],argTypes:{name:{control:!1},items:{control:!1},orientation:{control:!1},label:{control:`text`},description:{control:`text`},tooltip:{control:`text`},emptyMessage:{control:`text`},required:{control:`boolean`},optional:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`}},args:{name:`carrier`,label:`Carrier`,description:`The carrier that wrote the policy.`,required:!0,optional:!1,disabled:!1,readOnly:!1,items:[]}},I=[`!dev`,`!autodocs`,`!manifest`],L=A(),R=[{value:`acme`,label:`Acme Insurance`},{value:`anchor`,label:`Anchor Brokers`},{value:`beacon`,label:`Beacon Risk`},{value:`cardinal`,label:`Cardinal Agency`}],z=({carrier:e=``,formLabel:t=`Policy`,mode:n,resettable:r,...i})=>{let a=g({defaultValues:{carrier:e},mode:n});return(0,O.jsxs)(v.Root,{methods:a,onSubmit:L,"aria-label":t,className:`flex max-w-112 flex-col items-start gap-7`,children:[(0,O.jsx)(T,{label:`Carrier`,rules:{required:`Pick a carrier.`},inputProps:{placeholder:`Search carriers`},...i,name:`carrier`,items:R}),(0,O.jsxs)(`div`,{className:`flex gap-2`,children:[(0,O.jsx)(c,{type:`submit`,children:`Save`}),r&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(c,{type:`button`,variant:`secondary`,onClick:()=>a.reset({carrier:`cardinal`}),children:`Load saved carrier`}),(0,O.jsx)(c,{type:`button`,variant:`secondary`,onClick:()=>a.reset({carrier:``}),children:`Start over`})]})]})]})},B=async(e,t)=>{await M.click(e),await M.click(await j.findByRole(`option`,{name:t})),await N(()=>k(j.queryByRole(`listbox`)).not.toBeInTheDocument())},V={render:e=>(0,O.jsx)(z,{...e})},H={tags:I,render:()=>(0,O.jsx)(z,{required:!0,description:`The carrier that wrote the policy.`}),play:async({canvasElement:e})=>{L.mockClear();let t=P(e),n=t.getByRole(`combobox`,{name:`Carrier`}),r=t.getByRole(`button`,{name:`Save`});await k(n).toBeRequired(),await k(n).toHaveAccessibleDescription(`The carrier that wrote the policy.`),await M.click(r),await k(await t.findByRole(`alert`)).toHaveTextContent(`Pick a carrier.`),await k(n).toHaveAttribute(`aria-invalid`,`true`),await k(n).toHaveAccessibleDescription(`The carrier that wrote the policy. Pick a carrier.`),await k(n).toHaveFocus(),await k(L).not.toHaveBeenCalled(),await M.type(n,`bea`),await k(j.getAllByRole(`option`)).toHaveLength(1),await M.click(j.getByRole(`option`,{name:`Beacon Risk`})),await k(n).toHaveValue(`Beacon Risk`),await N(()=>k(t.queryByRole(`alert`)).not.toBeInTheDocument());let i=t.getByRole(`form`,{name:`Policy`});await k(new FormData(i).get(`carrier`)).toBe(`beacon`),await M.click(r),await N(()=>k(L).toHaveBeenCalledWith({carrier:`beacon`},k.anything()))}},U={tags:I,render:()=>(0,O.jsx)(z,{carrier:`anchor`,inputProps:{placeholder:`Search carriers`,showClear:!0}}),play:async({canvasElement:e})=>{L.mockClear();let t=P(e),n=t.getByRole(`combobox`,{name:`Carrier`});await k(n).toHaveValue(`Anchor Brokers`),await M.click(t.getByRole(`button`,{name:`Clear`})),await k(n).toHaveValue(``),await M.click(t.getByRole(`button`,{name:`Save`})),await k(await t.findByRole(`alert`)).toHaveTextContent(`Pick a carrier.`),await k(L).not.toHaveBeenCalled()}},W={render:()=>(0,O.jsx)(z,{resettable:!0,carrier:`acme`}),play:async({canvasElement:e})=>{let t=P(e),n=t.getByRole(`combobox`,{name:`Carrier`});await k(n).toHaveValue(`Acme Insurance`),await k(t.getByRole(`button`,{name:`Show options`})).toBeInTheDocument(),await M.click(t.getByRole(`button`,{name:`Load saved carrier`})),await k(n).toHaveValue(`Cardinal Agency`),await M.click(t.getByRole(`button`,{name:`Start over`})),await k(n).toHaveValue(``),await B(n,`Beacon Risk`),await k(n).toHaveValue(`Beacon Risk`)}},G={tags:I,render:()=>(0,O.jsx)(z,{mode:`onBlur`,rules:{validate:e=>e!==`anchor`||`Anchor Brokers is not appointed.`},inputProps:{placeholder:`Search carriers`,showClear:!0}}),play:async({canvasElement:e})=>{let t=P(e),n=t.getByRole(`combobox`,{name:`Carrier`});await B(n,`Anchor Brokers`),await k(t.queryByRole(`alert`)).not.toBeInTheDocument(),await M.click(t.getByRole(`button`,{name:`Clear`})),await k(t.queryByRole(`alert`)).not.toBeInTheDocument(),await B(n,`Anchor Brokers`),await M.type(n,`zzz`),await M.click(await j.findByText(`No options found`)),await k(t.queryByRole(`alert`)).not.toBeInTheDocument(),await M.keyboard(`{Escape}`),await M.tab(),await k(await t.findByRole(`alert`)).toHaveTextContent(`Anchor Brokers is not appointed.`)}},K=()=>{let e=g({defaultValues:{carrier:``}}),[,t]=(0,D.useState)(``);return(0,O.jsx)(v.Root,{methods:e,onSubmit:L,"aria-label":`Policy`,className:`flex max-w-112 flex-col items-start gap-7`,children:(0,O.jsx)(T,{name:`carrier`,label:`Carrier`,items:R.map(e=>({...e})),comboboxProps:{onInputValueChange:t}})})},q={tags:I,render:()=>(0,O.jsx)(K,{}),play:async({canvasElement:e})=>{let t=P(e).getByRole(`combobox`,{name:`Carrier`});await B(t,`Acme Insurance`),await k(t).toHaveValue(`Acme Insurance`),await M.tripleClick(t),await M.keyboard(`bea`),await k(t).toHaveValue(`bea`),await k(await j.findByRole(`option`,{name:`Beacon Risk`})).toBeInTheDocument()}},J={render:()=>(0,O.jsxs)(`div`,{className:`flex flex-col gap-10`,children:[(0,O.jsx)(z,{disabled:!0,carrier:`beacon`,formLabel:`Disabled policy`}),(0,O.jsx)(z,{readOnly:!0,carrier:`acme`,formLabel:`Read-only policy`})]}),play:async({canvasElement:e})=>{L.mockClear();let t=P(e),n=P(t.getByRole(`form`,{name:`Disabled policy`})),r=P(t.getByRole(`form`,{name:`Read-only policy`})),i=n.getByRole(`combobox`,{name:`Carrier`});await k(i).toBeDisabled(),await k(i).toHaveValue(`Beacon Risk`),await M.click(n.getByRole(`button`,{name:`Save`})),await N(()=>k(L).toHaveBeenLastCalledWith({carrier:`beacon`},k.anything()));let a=r.getByRole(`combobox`,{name:`Carrier`});await k(a).toHaveAttribute(`readonly`),await k(r.queryByRole(`button`,{name:`Clear`})).not.toBeInTheDocument(),await M.click(a),await M.click(await j.findByRole(`option`,{name:`Beacon Risk`})),await k(a).toHaveValue(`Acme Insurance`),await M.keyboard(`{Escape}`),await M.click(r.getByRole(`button`,{name:`Save`})),await N(()=>k(L).toHaveBeenLastCalledWith({carrier:`acme`},k.anything()))}},Y=A(),X=A(),Z={tags:I,render:()=>(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(`p`,{id:`carrier-note`,children:`Only appointed carriers are listed.`}),(0,O.jsx)(z,{label:(0,O.jsx)(`span`,{children:`Carrier`}),description:`The carrier that wrote the policy.`,comboboxProps:{onValueChange:Y},inputProps:{onBlur:X,"aria-describedby":`carrier-note`,variant:`select`}})]}),play:async({canvasElement:e})=>{Y.mockClear(),X.mockClear();let t=P(e),n=t.getByRole(`combobox`,{name:`Carrier`});await k(n).toHaveAccessibleDescription(`The carrier that wrote the policy. Only appointed carriers are listed.`),await M.click(t.getByRole(`button`,{name:`Show options`})),await k(await j.findByRole(`listbox`,{name:`Carrier`})).toBeInTheDocument(),await M.click(j.getByRole(`option`,{name:`Cardinal Agency`})),await k(Y).toHaveBeenCalledWith({value:`cardinal`,label:`Cardinal Agency`},k.anything()),await M.tab(),await k(X).toHaveBeenCalled()}},Q=[`Default`,`ValidatesOnSubmit`,`ClearsToEmpty`,`WithDefaultValue`,`ValidatesOnLeave`,`KeepsTheQueryWithRebuiltItems`,`DisabledAndReadOnly`,`PropsChaining`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
	// The controls drive the field; the form owns the path, the items and the rule.
	render: args => <PolicyForm {...args} />
}`,...V.parameters?.docs?.source},description:{story:"The field consumers write: a `name`, a label, the `items` and the\nvalidation rule. Typing filters the list; saving with nothing picked shows\nthe error, and the form receives the picked item's `value`, not its label.",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <PolicyForm required description="The carrier that wrote the policy." />,
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByRole('combobox', { name: 'Carrier' });
		const save = canvas.getByRole('button', { name: 'Save' });

		await expect(input).toBeRequired();
		await expect(input).toHaveAccessibleDescription('The carrier that wrote the policy.');

		await userEvent.click(save);

		await expect(await canvas.findByRole('alert')).toHaveTextContent('Pick a carrier.');
		await expect(input).toHaveAttribute('aria-invalid', 'true');
		await expect(input).toHaveAccessibleDescription(
			'The carrier that wrote the policy. Pick a carrier.'
		);
		await expect(input).toHaveFocus();
		await expect(onSubmit).not.toHaveBeenCalled();

		await userEvent.type(input, 'bea');
		await expect(screen.getAllByRole('option')).toHaveLength(1);
		await userEvent.click(screen.getByRole('option', { name: 'Beacon Risk' }));

		await expect(input).toHaveValue('Beacon Risk');
		await waitFor(() => expect(canvas.queryByRole('alert')).not.toBeInTheDocument());
		const form = canvas.getByRole('form', { name: 'Policy' }) as HTMLFormElement;
		await expect(new FormData(form).get('carrier')).toBe('beacon');

		await userEvent.click(save);

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ carrier: 'beacon' }, expect.anything())
		);
	}
}`,...H.parameters?.docs?.source},description:{story:"Saving with nothing picked shows the error, marks the input invalid and\nfocuses it; a pick clears both, and `onSubmit` receives the item's `value`.\nThe native form data carries the same value.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => (
		<PolicyForm carrier="anchor" inputProps={{ placeholder: 'Search carriers', showClear: true }} />
	),
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByRole('combobox', { name: 'Carrier' });
		await expect(input).toHaveValue('Anchor Brokers');

		await userEvent.click(canvas.getByRole('button', { name: 'Clear' }));
		await expect(input).toHaveValue('');

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));
		await expect(await canvas.findByRole('alert')).toHaveTextContent('Pick a carrier.');
		await expect(onSubmit).not.toHaveBeenCalled();
	}
}`,...U.parameters?.docs?.source},description:{story:"A value the form starts with shows its label. The clear button, which\n`inputProps.showClear` adds, stores `''`, which `rules.required` rejects on\nthe next submit.",...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
	render: () => <PolicyForm resettable carrier="acme" />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('combobox', { name: 'Carrier' });

		await expect(input).toHaveValue('Acme Insurance');
		await expect(canvas.getByRole('button', { name: 'Show options' })).toBeInTheDocument();
		await userEvent.click(canvas.getByRole('button', { name: 'Load saved carrier' }));
		await expect(input).toHaveValue('Cardinal Agency');

		await userEvent.click(canvas.getByRole('button', { name: 'Start over' }));
		await expect(input).toHaveValue('');

		await pick(input, 'Beacon Risk');
		await expect(input).toHaveValue('Beacon Risk');
	}
}`,...W.parameters?.docs?.source},description:{story:"A value in `useForm`'s `defaultValues` shows its label in the input.\n`reset` (and `setValue`) moves the field: the input shows the new value's\nlabel, or empties for an empty value.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => (
		<PolicyForm
			mode="onBlur"
			rules={{ validate: value => value !== 'anchor' || 'Anchor Brokers is not appointed.' }}
			inputProps={{ placeholder: 'Search carriers', showClear: true }}
		/>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('combobox', { name: 'Carrier' });

		await pick(input, 'Anchor Brokers');
		await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();

		await userEvent.click(canvas.getByRole('button', { name: 'Clear' }));
		await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();

		await pick(input, 'Anchor Brokers');
		// A press on the empty message focuses the list, which is still the field.
		await userEvent.type(input, 'zzz');
		await userEvent.click(await screen.findByText('No options found'));
		await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();

		await userEvent.keyboard('{Escape}');
		await userEvent.tab();
		await expect(await canvas.findByRole('alert')).toHaveTextContent(
			'Anchor Brokers is not appointed.'
		);
	}
}`,...G.parameters?.docs?.source},description:{story:`In a form that validates on blur, opening the list, picking from it and
pressing the clear button do not count as leaving the field. The rule runs
once the focus leaves it.`,...G.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <RebuiltItemsForm />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('combobox', { name: 'Carrier' });

		await pick(input, 'Acme Insurance');
		await expect(input).toHaveValue('Acme Insurance');

		await userEvent.tripleClick(input);
		await userEvent.keyboard('bea');
		await expect(input).toHaveValue('bea');
		await expect(await screen.findByRole('option', { name: 'Beacon Risk' })).toBeInTheDocument();
	}
}`,...q.parameters?.docs?.source},description:{story:`Items rebuilt on every render, as a \`map\` inline builds them, keep what the
user types after a pick: the input shows the query, not the picked label
written back on each keystroke.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="flex flex-col gap-10">
			<PolicyForm disabled carrier="beacon" formLabel="Disabled policy" />
			<PolicyForm readOnly carrier="acme" formLabel="Read-only policy" />
		</div>
	),
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);
		const disabledForm = within(canvas.getByRole('form', { name: 'Disabled policy' }));
		const readOnlyForm = within(canvas.getByRole('form', { name: 'Read-only policy' }));

		const disabledInput = disabledForm.getByRole('combobox', { name: 'Carrier' });
		await expect(disabledInput).toBeDisabled();
		await expect(disabledInput).toHaveValue('Beacon Risk');
		await userEvent.click(disabledForm.getByRole('button', { name: 'Save' }));
		await waitFor(() =>
			expect(onSubmit).toHaveBeenLastCalledWith({ carrier: 'beacon' }, expect.anything())
		);

		const readOnlyInput = readOnlyForm.getByRole('combobox', { name: 'Carrier' });
		await expect(readOnlyInput).toHaveAttribute('readonly');
		await expect(readOnlyForm.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument();
		await userEvent.click(readOnlyInput);
		await userEvent.click(await screen.findByRole('option', { name: 'Beacon Risk' }));
		await expect(readOnlyInput).toHaveValue('Acme Insurance');
		await userEvent.keyboard('{Escape}');
		await userEvent.click(readOnlyForm.getByRole('button', { name: 'Save' }));
		await waitFor(() =>
			expect(onSubmit).toHaveBeenLastCalledWith({ carrier: 'acme' }, expect.anything())
		);
	}
}`,...J.parameters?.docs?.source},description:{story:"A `disabled` or `readOnly` field keeps its value in the submitted data and\nskips its rules. Read-only still opens the list but keeps the value on a\npick.",...J.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => (
		<>
			<p id="carrier-note">Only appointed carriers are listed.</p>
			<PolicyForm
				label={<span>Carrier</span>}
				description="The carrier that wrote the policy."
				comboboxProps={{ onValueChange }}
				inputProps={{ onBlur, 'aria-describedby': 'carrier-note', variant: 'select' }}
			/>
		</>
	),
	play: async ({ canvasElement }) => {
		onValueChange.mockClear();
		onBlur.mockClear();
		const canvas = within(canvasElement);
		const input = canvas.getByRole('combobox', { name: 'Carrier' });

		await expect(input).toHaveAccessibleDescription(
			'The carrier that wrote the policy. Only appointed carriers are listed.'
		);

		await userEvent.click(canvas.getByRole('button', { name: 'Show options' }));
		await expect(await screen.findByRole('listbox', { name: 'Carrier' })).toBeInTheDocument();
		await userEvent.click(screen.getByRole('option', { name: 'Cardinal Agency' }));
		await expect(onValueChange).toHaveBeenCalledWith(
			{ value: 'cardinal', label: 'Cardinal Agency' },
			expect.anything()
		);

		await userEvent.tab();
		await expect(onBlur).toHaveBeenCalled();
	}
}`,...Z.parameters?.docs?.source},description:{story:"Handlers passed through `comboboxProps` and `inputProps` run after\nreact-hook-form's, and the input's `aria-describedby` ids join the ones the\nfield wires. The list is named after the label, text or not.",...Z.parameters?.docs?.description}}}})))()}$();export{U as ClearsToEmpty,V as Default,J as DisabledAndReadOnly,q as KeepsTheQueryWithRebuiltItems,Z as PropsChaining,G as ValidatesOnLeave,H as ValidatesOnSubmit,W as WithDefaultValue,Q as __namedExportsOrder,F as default};