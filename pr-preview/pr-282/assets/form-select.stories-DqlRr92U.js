import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{a as i,i as a,n as o,o as s,r as c,t as l}from"./select-y7eLJ90p.js";import{n as u,r as d}from"./merge-props-DKYA4U98.js";import{n as f,t as p}from"./button-CZEbxb5O.js";import{n as m,t as h}from"./field-CCTniyZX.js";import{a as g,r as _}from"./index.esm-LlPWd6iS.js";import{a as v,n as y,o as b,s as x,t as S}from"./form-CCwRFV71.js";var C,w;function T(){return(T=e((()=>{u(),m(),b(),s(),C=r(),w=({children:e,selectProps:t,triggerProps:n,contentProps:r,...o})=>{let{field:s,rootProps:l,shellProps:u}=x(o),f={name:s.name,value:s.value??``,onValueChange:s.onChange},p={onBlur:e=>{let t=e.relatedTarget;t instanceof Element&&t.closest(`[data-slot=select-content]`)||s.onBlur()},ref:s.ref};return C.jsx(h.Root,{...l,children:C.jsx(v,{...u,wrapContent:!0,children:C.jsxs(a,{...d(f,t??{}),children:[C.jsx(i,{...d(p,n??{})}),C.jsx(c,{...r,children:e})]})})})},w.displayName=`FormSelect`})))()}var E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q;function J(){return(J=e((()=>{n(),_(),T(),f(),m(),y(),o(),E=r(),t(),{expect:D,fn:O,screen:k,userEvent:A,waitFor:j,within:M}=__STORYBOOK_MODULE_TEST__,N={parameters:{docs:{description:{component:"FormSelect is a complete select field bound to one react-hook-form value:\nlabel, `Select`, helper text and validation error in the standard order,\nwired through `useController`. It renders inside a `Form.Root`, needs only a\n`name`, and takes the options as children (`Select.Item`, `Select.Group`).\nThe form stores the picked option's `value`; an empty value shows the\nplaceholder."}}},title:`Components/FormSelect`,component:w,tags:[`autodocs`],argTypes:{name:{control:!1},children:{control:!1},orientation:{control:!1},label:{control:`text`},description:{control:`text`},tooltip:{control:`text`},required:{control:`boolean`},optional:{control:`boolean`},disabled:{control:`boolean`}},args:{name:`plan`,label:`Plan`,required:!0,optional:!1,disabled:!1,children:null}},P=O(),F=async e=>(await A.click(e),k.findByRole(`listbox`)),I=async(e,t)=>{let n=await F(e);await A.click(M(n).getByRole(`option`,{name:t})),await j(()=>D(k.queryByRole(`listbox`)).not.toBeInTheDocument())},L=E.jsxs(E.Fragment,{children:[E.jsx(l.Item,{value:`monthly`,children:`Monthly`}),E.jsx(l.Item,{value:`yearly`,children:`Yearly`}),E.jsx(l.Item,{value:`two-years`,children:`Two years`})]}),R={render:e=>{let t=g({defaultValues:{plan:``}});return E.jsxs(S.Root,{methods:t,onSubmit:P,"aria-label":`Subscription`,className:`flex max-w-112 flex-col items-start gap-7`,children:[E.jsx(w,{rules:{required:`Pick a plan.`},triggerProps:{placeholder:`Select a plan`},...e,name:`plan`,children:L}),E.jsx(p,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{P.mockClear();let t=M(e),n=t.getByRole(`combobox`,{name:`Plan`}),r=t.getByRole(`button`,{name:`Save`});await D(n).toHaveTextContent(`Select a plan`),await D(n).toHaveAttribute(`aria-required`,`true`),await A.click(r),await D(await t.findByRole(`alert`)).toHaveTextContent(`Pick a plan.`),await D(n).toHaveAttribute(`aria-invalid`,`true`),await D(n).toHaveAccessibleDescription(`Pick a plan.`),await D(P).not.toHaveBeenCalled(),await I(n,`Yearly`),await D(n).toHaveTextContent(`Yearly`),await j(()=>D(t.queryByRole(`alert`)).not.toBeInTheDocument()),await A.click(r),await j(()=>D(P).toHaveBeenCalledWith({plan:`yearly`},D.anything()))}},z={render:()=>{let e=g({defaultValues:{timezone:``}});return E.jsxs(S.Root,{methods:e,onSubmit:P,"aria-label":`Profile`,className:`flex max-w-112 flex-col items-start gap-7`,children:[E.jsxs(w,{name:`timezone`,label:`Time zone`,optional:!0,description:`Used for the times in your quote emails.`,triggerProps:{placeholder:`Select a time zone`},children:[E.jsx(l.Item,{value:`America/New_York`,children:`Eastern`}),E.jsx(l.Item,{value:`America/Chicago`,children:`Central`}),E.jsx(l.Item,{value:`America/Los_Angeles`,children:`Pacific`})]}),E.jsx(p,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{P.mockClear();let t=M(e),n=t.getByRole(`combobox`,{name:`Time zone (optional)`});await D(n).toHaveAccessibleDescription(`Used for the times in your quote emails.`),await A.click(t.getByRole(`button`,{name:`Save`})),await j(()=>D(P).toHaveBeenCalledWith({timezone:``},D.anything()))}},B={render:()=>{let e=g({defaultValues:{plan:`monthly`}});return E.jsxs(S.Root,{methods:e,onSubmit:P,"aria-label":`Subscription`,className:`flex max-w-112 flex-col items-start gap-7`,children:[E.jsx(w,{name:`plan`,label:`Plan`,triggerProps:{placeholder:`Select a plan`},children:L}),E.jsxs(`div`,{className:`flex gap-2`,children:[E.jsx(p,{type:`button`,onClick:()=>e.reset({plan:`two-years`}),children:`Load saved plan`}),E.jsx(p,{type:`button`,variant:`secondary`,onClick:()=>e.reset({plan:``}),children:`Clear`})]})]})},play:async({canvasElement:e})=>{let t=M(e),n=t.getByRole(`combobox`,{name:`Plan`});await D(n).toHaveTextContent(`Monthly`),await A.click(t.getByRole(`button`,{name:`Load saved plan`})),await j(()=>D(n).toHaveTextContent(`Two years`)),await A.click(t.getByRole(`button`,{name:`Clear`})),await j(()=>D(n).toHaveTextContent(`Select a plan`))}},V={render:()=>{let e=g({defaultValues:{line:``}});return E.jsx(S.Root,{methods:e,onSubmit:P,"aria-label":`Line of business`,className:`flex max-w-112 flex-col items-start gap-7`,children:E.jsxs(w,{name:`line`,label:`Line of business`,triggerProps:{placeholder:`Select a line`,className:`w-64`},children:[E.jsxs(l.Group,{children:[E.jsx(l.GroupLabel,{children:`Personal`}),E.jsx(l.Item,{value:`home`,trailing:`HO3`,children:`Homeowners`}),E.jsx(l.Item,{value:`auto`,trailing:`PPA`,children:`Auto`})]}),E.jsx(l.Separator,{}),E.jsxs(l.Group,{children:[E.jsx(l.GroupLabel,{children:`Commercial`}),E.jsx(l.Item,{value:`bop`,trailing:`BOP`,children:`Business owners`})]})]})})},play:async({canvasElement:e})=>{let t=M(e).getByRole(`combobox`,{name:`Line of business`});await I(t,/^Business owners/),await D(t).toHaveTextContent(`Business owners`)}},H={render:()=>{let e=g({defaultValues:{plan:`yearly`}});return E.jsxs(S.Root,{methods:e,onSubmit:P,"aria-label":`Subscription`,className:`flex max-w-112 flex-col items-start gap-7`,children:[E.jsx(w,{name:`plan`,label:`Plan`,disabled:!0,children:L}),E.jsx(p,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{P.mockClear();let t=M(e),n=t.getByRole(`combobox`,{name:`Plan`});await D(n).toBeDisabled(),await D(n.closest(`[data-slot=field]`)).toHaveAttribute(`data-disabled`),await A.click(t.getByRole(`button`,{name:`Save`})),await j(()=>D(P).toHaveBeenCalledWith({plan:`yearly`},D.anything()))}},U=O(),W={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>{let e=g({defaultValues:{plan:``}});return E.jsxs(S.Root,{methods:e,onSubmit:P,"aria-label":`Subscription`,className:`flex max-w-112 flex-col items-start gap-7`,children:[E.jsx(`p`,{id:`plan-billing-note`,className:`text-sm`,children:`Billed on the first of each month.`}),E.jsx(w,{name:`plan`,label:`Plan`,controlId:`subscription-plan`,description:`You can change it at any time.`,selectProps:{onValueChange:t=>U(t,e.getValues(`plan`))},triggerProps:{placeholder:`Select a plan`,size:`sm`,"aria-describedby":`plan-billing-note`},contentProps:{"aria-label":`Plans`},children:L})]})},play:async({canvasElement:e})=>{U.mockClear();let t=M(e).getByRole(`combobox`,{name:`Plan`});await D(t).toHaveAttribute(`id`,`subscription-plan`),await D(t).toHaveAttribute(`data-size`,`sm`),await D(t).toHaveAccessibleDescription(`You can change it at any time. Billed on the first of each month.`);let n=await F(t);await D(n).toHaveAccessibleName(`Plans`),await A.click(M(n).getByRole(`option`,{name:`Monthly`})),await j(()=>D(k.queryByRole(`listbox`)).not.toBeInTheDocument()),await j(()=>D(U).toHaveBeenCalledWith(`monthly`,`monthly`))}},G={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>{let e=g({defaultValues:{carrier:`acme`,term:``}});return E.jsxs(S.Root,{methods:e,onSubmit:P,"aria-label":`Quote`,className:`flex max-w-112 flex-col items-start gap-7`,children:[E.jsxs(h.Group,{children:[E.jsxs(w,{name:`carrier`,label:`Carrier`,children:[E.jsx(l.Item,{value:`acme`,children:`Acme Mutual`}),E.jsx(l.Item,{value:`harbor`,children:`Harbor Insurance`})]}),E.jsxs(w,{name:`term`,label:`Term`,required:!0,rules:{required:`Pick a term.`},triggerProps:{placeholder:`Select a term`},children:[E.jsx(l.Item,{value:`6`,children:`6 months`}),E.jsx(l.Item,{value:`12`,children:`12 months`})]})]}),E.jsx(p,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{P.mockClear();let t=M(e);await A.click(t.getByRole(`button`,{name:`Save`})),await j(()=>D(t.getByRole(`combobox`,{name:`Term`})).toHaveFocus()),await D(P).not.toHaveBeenCalled()}},K={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>{let e=g({mode:`onTouched`,defaultValues:{plan:``}});return E.jsxs(S.Root,{methods:e,onSubmit:P,"aria-label":`Subscription`,className:`flex max-w-112 flex-col items-start gap-7`,children:[E.jsx(w,{name:`plan`,label:`Plan`,rules:{required:`Pick a plan.`},triggerProps:{placeholder:`Select a plan`},children:L}),E.jsx(p,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{let t=M(e),n=t.getByRole(`combobox`,{name:`Plan`}),r=()=>e.querySelector(`[data-slot=field-error]`);await F(n),await D(r()).toBeNull(),await A.keyboard(`{Escape}`),await j(()=>D(k.queryByRole(`listbox`)).not.toBeInTheDocument()),await D(r()).toBeNull(),await A.tab(),await D(await t.findByRole(`alert`)).toHaveTextContent(`Pick a plan.`),await I(n,`Monthly`),await j(()=>D(r()).toBeNull())}},q=[`Default`,`WithDescription`,`WithDefaultValue`,`WithGroups`,`Disabled`,`PropsChaining`,`FocusOnError`,`ValidatesOnLeave`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
	// The controls drive the field; the form owns the path, the control and the rules.
	render: args => {
		const methods = useForm<PlanValues>({ defaultValues: { plan: '' } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Subscription"
				className="flex max-w-112 flex-col items-start gap-7">
				<FormSelect
					rules={{ required: 'Pick a plan.' }}
					triggerProps={{ placeholder: 'Select a plan' }}
					{...args}
					name="plan">
					{planOptions}
				</FormSelect>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const trigger = canvas.getByRole('combobox', { name: 'Plan' });
		const save = canvas.getByRole('button', { name: 'Save' });

		await expect(trigger).toHaveTextContent('Select a plan');
		await expect(trigger).toHaveAttribute('aria-required', 'true');

		await userEvent.click(save);

		await expect(await canvas.findByRole('alert')).toHaveTextContent('Pick a plan.');
		await expect(trigger).toHaveAttribute('aria-invalid', 'true');
		await expect(trigger).toHaveAccessibleDescription('Pick a plan.');
		await expect(onSubmit).not.toHaveBeenCalled();

		await pick(trigger, 'Yearly');
		await expect(trigger).toHaveTextContent('Yearly');
		await waitFor(() => expect(canvas.queryByRole('alert')).not.toBeInTheDocument());

		await userEvent.click(save);

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ plan: 'yearly' }, expect.anything())
		);
	}
}`,...R.parameters?.docs?.source},description:{story:"A required select. Submitting with nothing picked shows the error, and the\nform receives the picked option's `value`, not its label.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<ProfileValues>({ defaultValues: { timezone: '' } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Profile"
				className="flex max-w-112 flex-col items-start gap-7">
				<FormSelect<ProfileValues>
					name="timezone"
					label="Time zone"
					optional
					description="Used for the times in your quote emails."
					triggerProps={{ placeholder: 'Select a time zone' }}>
					<Select.Item value="America/New_York">Eastern</Select.Item>
					<Select.Item value="America/Chicago">Central</Select.Item>
					<Select.Item value="America/Los_Angeles">Pacific</Select.Item>
				</FormSelect>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const trigger = canvas.getByRole('combobox', { name: 'Time zone (optional)' });
		await expect(trigger).toHaveAccessibleDescription('Used for the times in your quote emails.');

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({ timezone: '' }, expect.anything()));
	}
}`,...z.parameters?.docs?.source},description:{story:`An optional select with helper text under it. Submitting without a pick
sends the empty value.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<PlanValues>({ defaultValues: { plan: 'monthly' } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Subscription"
				className="flex max-w-112 flex-col items-start gap-7">
				<FormSelect<PlanValues>
					name="plan"
					label="Plan"
					triggerProps={{ placeholder: 'Select a plan' }}>
					{planOptions}
				</FormSelect>
				<div className="flex gap-2">
					<Button type="button" onClick={() => methods.reset({ plan: 'two-years' })}>
						Load saved plan
					</Button>
					<Button type="button" variant="secondary" onClick={() => methods.reset({ plan: '' })}>
						Clear
					</Button>
				</div>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const trigger = canvas.getByRole('combobox', { name: 'Plan' });

		await expect(trigger).toHaveTextContent('Monthly');

		await userEvent.click(canvas.getByRole('button', { name: 'Load saved plan' }));
		await waitFor(() => expect(trigger).toHaveTextContent('Two years'));

		await userEvent.click(canvas.getByRole('button', { name: 'Clear' }));
		await waitFor(() => expect(trigger).toHaveTextContent('Select a plan'));
	}
}`,...B.parameters?.docs?.source},description:{story:"The form owns the initial value: the select shows the option `defaultValues`\npoints at, and `reset` moves it, as any value the form writes. An empty\nvalue shows the placeholder.",...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<LineValues>({ defaultValues: { line: '' } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Line of business"
				className="flex max-w-112 flex-col items-start gap-7">
				<FormSelect<LineValues>
					name="line"
					label="Line of business"
					triggerProps={{ placeholder: 'Select a line', className: 'w-64' }}>
					<Select.Group>
						<Select.GroupLabel>Personal</Select.GroupLabel>
						<Select.Item value="home" trailing="HO3">
							Homeowners
						</Select.Item>
						<Select.Item value="auto" trailing="PPA">
							Auto
						</Select.Item>
					</Select.Group>
					<Select.Separator />
					<Select.Group>
						<Select.GroupLabel>Commercial</Select.GroupLabel>
						<Select.Item value="bop" trailing="BOP">
							Business owners
						</Select.Item>
					</Select.Group>
				</FormSelect>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const trigger = canvas.getByRole('combobox', { name: 'Line of business' });

		await pick(trigger, /^Business owners/);
		await expect(trigger).toHaveTextContent('Business owners');
	}
}`,...V.parameters?.docs?.source},description:{story:"The children are any `Select` content: groups under a heading, a separator\nbetween them, and text at the end of a row.",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<PlanValues>({ defaultValues: { plan: 'yearly' } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Subscription"
				className="flex max-w-112 flex-col items-start gap-7">
				<FormSelect<PlanValues> name="plan" label="Plan" disabled>
					{planOptions}
				</FormSelect>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const trigger = canvas.getByRole('combobox', { name: 'Plan' });

		await expect(trigger).toBeDisabled();
		await expect(trigger.closest('[data-slot=field]')).toHaveAttribute('data-disabled');

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ plan: 'yearly' }, expect.anything())
		);
	}
}`,...H.parameters?.docs?.source},description:{story:"`disabled` disables the trigger and marks the field, and the value still\nreaches `onSubmit` — unlike react-hook-form's own `disabled` option, which\ndrops it.",...H.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	render: () => {
		const methods = useForm<PlanValues>({ defaultValues: { plan: '' } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Subscription"
				className="flex max-w-112 flex-col items-start gap-7">
				<p id="plan-billing-note" className="text-sm">
					Billed on the first of each month.
				</p>
				<FormSelect<PlanValues>
					name="plan"
					label="Plan"
					controlId="subscription-plan"
					description="You can change it at any time."
					selectProps={{
						onValueChange: value => onPlanChange(value, methods.getValues('plan'))
					}}
					triggerProps={{
						placeholder: 'Select a plan',
						size: 'sm',
						'aria-describedby': 'plan-billing-note'
					}}
					contentProps={{ 'aria-label': 'Plans' }}>
					{planOptions}
				</FormSelect>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onPlanChange.mockClear();
		const canvas = within(canvasElement);
		const trigger = canvas.getByRole('combobox', { name: 'Plan' });

		await expect(trigger).toHaveAttribute('id', 'subscription-plan');
		await expect(trigger).toHaveAttribute('data-size', 'sm');
		await expect(trigger).toHaveAccessibleDescription(
			'You can change it at any time. Billed on the first of each month.'
		);

		const list = await open(trigger);
		await expect(list).toHaveAccessibleName('Plans');
		await userEvent.click(within(list).getByRole('option', { name: 'Monthly' }));
		// The list closes with an animation; until it is gone Radix hides the rest of the page.
		await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());

		await waitFor(() => expect(onPlanChange).toHaveBeenCalledWith('monthly', 'monthly'));
	}
}`,...W.parameters?.docs?.source},description:{story:"Root props such as `controlId` reach the field, and `selectProps`,\n`triggerProps` and `contentProps` reach the three parts of the select.\n`onValueChange` runs after react-hook-form's, so the form already holds the\nnew value when it runs, and an `aria-describedby` on the trigger joins the\nfield's description instead of replacing it.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	render: () => {
		const methods = useForm<QuoteValues>({ defaultValues: { carrier: 'acme', term: '' } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Quote"
				className="flex max-w-112 flex-col items-start gap-7">
				<Field.Group>
					<FormSelect<QuoteValues> name="carrier" label="Carrier">
						<Select.Item value="acme">Acme Mutual</Select.Item>
						<Select.Item value="harbor">Harbor Insurance</Select.Item>
					</FormSelect>
					<FormSelect<QuoteValues>
						name="term"
						label="Term"
						required
						rules={{ required: 'Pick a term.' }}
						triggerProps={{ placeholder: 'Select a term' }}>
						<Select.Item value="6">6 months</Select.Item>
						<Select.Item value="12">12 months</Select.Item>
					</FormSelect>
				</Field.Group>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() => expect(canvas.getByRole('combobox', { name: 'Term' })).toHaveFocus());
		await expect(onSubmit).not.toHaveBeenCalled();
	}
}`,...G.parameters?.docs?.source},description:{story:"react-hook-form's `ref` reaches the trigger, so `setFocus` and the focus on\nthe first invalid field after submit both work.",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	render: () => {
		const methods = useForm<PlanValues>({ mode: 'onTouched', defaultValues: { plan: '' } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Subscription"
				className="flex max-w-112 flex-col items-start gap-7">
				<FormSelect<PlanValues>
					name="plan"
					label="Plan"
					rules={{ required: 'Pick a plan.' }}
					triggerProps={{ placeholder: 'Select a plan' }}>
					{planOptions}
				</FormSelect>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const trigger = canvas.getByRole('combobox', { name: 'Plan' });
		// While the list is open, Radix hides the rest of the page from the accessibility tree.
		const error = () => canvasElement.querySelector('[data-slot=field-error]');

		await open(trigger);
		await expect(error()).toBeNull();

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
		await expect(error()).toBeNull();

		await userEvent.tab();
		await expect(await canvas.findByRole('alert')).toHaveTextContent('Pick a plan.');

		await pick(trigger, 'Monthly');
		await waitFor(() => expect(error()).toBeNull());
	}
}`,...K.parameters?.docs?.source},description:{story:`In a form that validates on blur, opening the list does not count as
leaving the field: the focus only moves to its options. The error shows once
the focus leaves the select with nothing picked, and a pick clears it.`,...K.parameters?.docs?.description}}}})))()}J();export{R as Default,H as Disabled,G as FocusOnError,W as PropsChaining,K as ValidatesOnLeave,B as WithDefaultValue,z as WithDescription,V as WithGroups,q as __namedExportsOrder,N as default};