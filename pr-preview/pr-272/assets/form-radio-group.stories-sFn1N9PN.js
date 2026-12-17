import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-glbVCfgk.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./button-Dy3wLMgp.js";import{n as o,t as s}from"./field-Dl8eZ06v.js";import{a as c,r as l}from"./index.esm-9knTsIjH.js";import{n as u,t as d}from"./form-CvL1-c0p.js";import{n as f,t as p}from"./radio-group-QlPNp22r.js";import{n as m,t as h}from"./form-radio-group-BR6zk-Wu.js";var g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{n(),l(),m(),i(),o(),u(),f(),g=r(),t(),{expect:_,fn:v,userEvent:y,waitFor:b,within:x}=__STORYBOOK_MODULE_TEST__,S={parameters:{docs:{description:{component:"FormRadioGroup is a complete radio group field bound to one react-hook-form\nvalue: a title, its helper text, the options and the validation error,\nwired through `useController`. It renders inside a `Form.Root`, needs only a\n`name`, and takes the options as children (`RadioGroup.Item`). The form\nstores the picked option's `value`; an empty value leaves every option\nunselected."}}},title:`Components/FormRadioGroup`,component:h,tags:[`autodocs`],argTypes:{name:{control:!1},children:{control:!1},label:{control:`text`},description:{control:`text`},tooltip:{control:`text`},required:{control:`boolean`},optional:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`}},args:{name:`plan`,label:`Payment plan`,description:`Charged on the policy start date.`,required:!0,optional:!1,disabled:!1,readOnly:!1,children:null}},C=[`!dev`,`!autodocs`,`!manifest`],w=v(),T=(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(p.Item,{value:`monthly`,children:`Monthly`}),(0,g.jsx)(p.Item,{value:`quarterly`,children:`Quarterly`}),(0,g.jsx)(p.Item,{value:`annual`,children:`Annual`})]}),E=({plan:e=null,mode:t,resettable:n,...r})=>{let i=c({defaultValues:{plan:e},mode:t});return(0,g.jsxs)(d.Root,{methods:i,onSubmit:w,"aria-label":`Policy`,className:`flex max-w-112 flex-col items-start gap-7`,children:[(0,g.jsx)(h,{label:`Payment plan`,rules:{required:`Choose a payment plan.`},...r,name:`plan`,children:T}),(0,g.jsxs)(`div`,{className:`flex gap-2`,children:[(0,g.jsx)(a,{type:`submit`,children:`Save`}),n&&(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(a,{type:`button`,variant:`secondary`,onClick:()=>i.reset({plan:`annual`}),children:`Load saved plan`}),(0,g.jsx)(a,{type:`button`,variant:`secondary`,onClick:()=>i.reset({plan:null}),children:`Clear`})]})]})]})},D={render:e=>(0,g.jsx)(E,{...e})},O={args:{required:!1,optional:!0,tooltip:`You can change it at renewal.`,radioGroupProps:{orientation:`horizontal`}},render:e=>(0,g.jsx)(E,{...e,rules:{}})},k={tags:C,render:()=>(0,g.jsx)(E,{required:!0,description:`Charged on the policy start date.`}),play:async({canvasElement:e})=>{w.mockClear();let t=x(e),n=t.getByRole(`radiogroup`,{name:`Payment plan`}),r=t.getByRole(`button`,{name:`Save`});await _(n).toHaveAttribute(`aria-required`,`true`),await _(n).toHaveAccessibleDescription(`Charged on the policy start date.`),await y.click(r),await _(await t.findByRole(`alert`)).toHaveTextContent(`Choose a payment plan.`),await _(n).toHaveAttribute(`aria-invalid`,`true`),await _(n).toHaveAccessibleDescription(`Charged on the policy start date. Choose a payment plan.`),await _(w).not.toHaveBeenCalled(),await y.click(t.getByRole(`radio`,{name:`Annual`})),await b(()=>_(t.queryByRole(`alert`)).not.toBeInTheDocument()),await y.click(r),await b(()=>_(w).toHaveBeenCalledWith({plan:`annual`},_.anything()))}},A={tags:C,render:()=>(0,g.jsx)(E,{plan:`monthly`,resettable:!0}),play:async({canvasElement:e})=>{let t=x(e);await _(t.getByRole(`radio`,{name:`Monthly`})).toBeChecked(),await y.click(t.getByRole(`button`,{name:`Load saved plan`})),await b(()=>_(t.getByRole(`radio`,{name:`Annual`})).toBeChecked()),await y.click(t.getByRole(`button`,{name:`Clear`})),await b(()=>_(t.queryByRole(`radio`,{checked:!0})).not.toBeInTheDocument())}},j={tags:C,render:()=>{let e=c({defaultValues:{plan:`annual`,term:`12`}});return(0,g.jsxs)(d.Root,{methods:e,onSubmit:w,"aria-label":`Policy`,children:[(0,g.jsxs)(s.Group,{children:[(0,g.jsx)(h,{name:`plan`,label:`Payment plan`,disabled:!0,children:T}),(0,g.jsxs)(h,{name:`term`,label:`Term`,readOnly:!0,children:[(0,g.jsx)(p.Item,{value:`6`,children:`6 months`}),(0,g.jsx)(p.Item,{value:`12`,children:`12 months`})]})]}),(0,g.jsx)(a,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{w.mockClear();let t=x(e);await _(t.getByRole(`radio`,{name:`Monthly`})).toBeDisabled(),await _(t.getByText(`Monthly`).dispatchEvent(new MouseEvent(`mousedown`,{bubbles:!0,cancelable:!0}))).toBe(!1),await _(t.getByRole(`radiogroup`,{name:`Payment plan`}).closest(`[data-slot=field]`)).toHaveAttribute(`data-disabled`),await y.click(t.getByRole(`radio`,{name:`6 months`})),await _(t.getByRole(`radio`,{name:`12 months`})).toBeChecked(),await y.click(t.getByRole(`button`,{name:`Save`})),await b(()=>_(w).toHaveBeenCalledWith({plan:`annual`,term:`12`},_.anything()))}},M={tags:C,render:()=>(0,g.jsx)(E,{required:!0,tooltip:`Charged on the policy start date.`}),play:async({canvasElement:e})=>{let t=x(e),n=t.getByRole(`radiogroup`,{name:`Payment plan`}),r=e.querySelector(`#${CSS.escape(n.getAttribute(`aria-labelledby`)??``)}`);await _(r?.tagName).toBe(`SPAN`),await _(r).toHaveTextContent(`Payment plan*`),await _(Array.from(e.querySelectorAll(`label`)).every(e=>e.closest(`[data-slot=radio-group-item]`))).toBe(!0),await _(r?.contains(t.getByRole(`button`,{name:`More information Payment plan`}))).toBe(!1)}},N=v(),P={tags:C,render:()=>{let e=c({defaultValues:{plan:null}});return(0,g.jsxs)(d.Root,{methods:e,"aria-label":`Policy`,className:`flex flex-col gap-7`,children:[(0,g.jsx)(`p`,{id:`plan-billing-note`,className:`text-sm`,children:`Billed on the policy's start date.`}),(0,g.jsx)(h,{name:`plan`,label:`Payment plan`,description:`You can change it at renewal.`,radioGroupProps:{className:`gap-x-8`,onValueChange:t=>N(t,e.getValues(`plan`)),"aria-describedby":`plan-billing-note`},children:T})]})},play:async({canvasElement:e})=>{N.mockClear();let t=x(e),n=t.getByRole(`radiogroup`,{name:`Payment plan`});await _(n).toHaveClass(`gap-x-8`),await _(n).toHaveAccessibleDescription(`You can change it at renewal. Billed on the policy's start date.`),await y.click(t.getByRole(`radio`,{name:`Quarterly`})),await b(()=>_(N).toHaveBeenCalledWith(`quarterly`,`quarterly`))}},F={tags:C,render:()=>{let e=c({defaultValues:{carrier:`acme`,term:null}});return(0,g.jsxs)(d.Root,{methods:e,onSubmit:w,"aria-label":`Quote`,children:[(0,g.jsxs)(s.Group,{children:[(0,g.jsxs)(h,{name:`carrier`,label:`Carrier`,children:[(0,g.jsx)(p.Item,{value:`acme`,children:`Acme Mutual`}),(0,g.jsx)(p.Item,{value:`harbor`,children:`Harbor Insurance`})]}),(0,g.jsxs)(h,{name:`term`,label:`Term`,required:!0,rules:{required:`Choose a term.`},children:[(0,g.jsx)(p.Item,{value:`6`,children:`6 months`}),(0,g.jsx)(p.Item,{value:`12`,children:`12 months`})]})]}),(0,g.jsx)(a,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{w.mockClear();let t=x(e);await y.click(t.getByRole(`button`,{name:`Save`})),await b(()=>_(t.getByRole(`radio`,{name:`6 months`})).toHaveFocus()),await _(w).not.toHaveBeenCalled()}},I={tags:C,render:()=>(0,g.jsx)(E,{mode:`onBlur`,rules:{validate:e=>e!==`quarterly`||`Quarterly is not offered.`}}),play:async({canvasElement:e})=>{let t=x(e),n=()=>e.querySelector(`[data-slot=field-error]`);await y.click(t.getByRole(`radio`,{name:`Quarterly`})),await y.click(t.getByText(`Annual`)),await _(t.getByRole(`radio`,{name:`Annual`})).toBeChecked(),await _(n()).toBeNull();let r=t.getByRole(`radio`,{name:`Quarterly`});await y.click(r);let i=t.getByRole(`radio`,{name:`Monthly`});i.dispatchEvent(new MouseEvent(`mousedown`,{bubbles:!0,cancelable:!0})),await _(i).toHaveFocus(),await y.click(i),await _(n()).toBeNull(),await _(t.getByText(`Annual`).dispatchEvent(new MouseEvent(`mousedown`,{bubbles:!0,cancelable:!0,button:2}))).toBe(!1),await _(i).toHaveFocus(),await y.keyboard(`{ArrowDown}`),await _(r).toBeChecked(),await _(n()).toBeNull(),await y.tab(),await _(await t.findByRole(`alert`)).toHaveTextContent(`Quarterly is not offered.`)}},L=[`Default`,`Horizontal`,`ValidatesOnSubmit`,`ResetMovesSelection`,`SubmitsDisabledAndReadOnly`,`TitleIsNotALabel`,`PropsChaining`,`FocusOnError`,`ValidatesOnLeave`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
	// The controls drive the field; the form owns the path, the value and the rule.
	render: args => <PlanForm {...args} />
}`,...D.parameters?.docs?.source},description:{story:"The field consumers write: a `name`, a title, the options as children and\nthe validation rule. Saving with nothing picked shows the error under the\noptions; the form receives the picked option's `value`, not its label.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
	args: {
		required: false,
		optional: true,
		tooltip: 'You can change it at renewal.',
		radioGroupProps: { orientation: 'horizontal' }
	},
	render: args => <PlanForm {...args} rules={{}} />
}`,...O.parameters?.docs?.source},description:{story:"A few short options side by side, through `radioGroupProps.orientation`.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <PlanForm required description="Charged on the policy start date." />,
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const group = canvas.getByRole('radiogroup', { name: 'Payment plan' });
		const save = canvas.getByRole('button', { name: 'Save' });

		await expect(group).toHaveAttribute('aria-required', 'true');
		await expect(group).toHaveAccessibleDescription('Charged on the policy start date.');

		await userEvent.click(save);

		await expect(await canvas.findByRole('alert')).toHaveTextContent('Choose a payment plan.');
		await expect(group).toHaveAttribute('aria-invalid', 'true');
		await expect(group).toHaveAccessibleDescription(
			'Charged on the policy start date. Choose a payment plan.'
		);
		await expect(onSubmit).not.toHaveBeenCalled();

		await userEvent.click(canvas.getByRole('radio', { name: 'Annual' }));
		await waitFor(() => expect(canvas.queryByRole('alert')).not.toBeInTheDocument());

		await userEvent.click(save);

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ plan: 'annual' }, expect.anything())
		);
	}
}`,...k.parameters?.docs?.source},description:{story:"Saving with nothing picked shows the error under the options and marks the\ngroup invalid; a pick clears both, and `onSubmit` receives its `value`.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <PlanForm plan="monthly" resettable />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('radio', { name: 'Monthly' })).toBeChecked();

		await userEvent.click(canvas.getByRole('button', { name: 'Load saved plan' }));
		await waitFor(() => expect(canvas.getByRole('radio', { name: 'Annual' })).toBeChecked());

		await userEvent.click(canvas.getByRole('button', { name: 'Clear' }));
		await waitFor(() =>
			expect(canvas.queryByRole('radio', { checked: true })).not.toBeInTheDocument()
		);
	}
}`,...A.parameters?.docs?.source},description:{story:"`reset` moves the selection to the value it writes, and `null` clears it.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => {
		const methods = useForm<{ plan: string; term: string }>({
			defaultValues: { plan: 'annual', term: '12' }
		});

		return (
			<Form.Root methods={methods} onSubmit={onSubmit} aria-label="Policy">
				<Field.Group>
					<FormRadioGroup name="plan" label="Payment plan" disabled>
						{planOptions}
					</FormRadioGroup>
					<FormRadioGroup name="term" label="Term" readOnly>
						<RadioGroup.Item value="6">6 months</RadioGroup.Item>
						<RadioGroup.Item value="12">12 months</RadioGroup.Item>
					</FormRadioGroup>
				</Field.Group>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('radio', { name: 'Monthly' })).toBeDisabled();
		// A press on a disabled option keeps the focus where it was instead of
		// dropping it on <body>.
		await expect(
			canvas
				.getByText('Monthly')
				.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }))
		).toBe(false);
		await expect(
			canvas.getByRole('radiogroup', { name: 'Payment plan' }).closest('[data-slot=field]')
		).toHaveAttribute('data-disabled');

		await userEvent.click(canvas.getByRole('radio', { name: '6 months' }));
		await expect(canvas.getByRole('radio', { name: '12 months' })).toBeChecked();

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ plan: 'annual', term: '12' }, expect.anything())
		);
	}
}`,...j.parameters?.docs?.source},description:{story:"`disabled` disables every option and `readOnly` stops the pick from\nchanging; both values still reach `onSubmit`, unlike with react-hook-form's\nown `disabled` option, which drops it.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <PlanForm required tooltip="Charged on the policy start date." />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const group = canvas.getByRole('radiogroup', { name: 'Payment plan' });
		const title = canvasElement.querySelector(
			\`#\${CSS.escape(group.getAttribute('aria-labelledby') ?? '')}\`
		);

		await expect(title?.tagName).toBe('SPAN');
		await expect(title).toHaveTextContent('Payment plan*');
		await expect(
			Array.from(canvasElement.querySelectorAll('label')).every(label =>
				label.closest('[data-slot=radio-group-item]')
			)
		).toBe(true);
		await expect(
			title?.contains(canvas.getByRole('button', { name: 'More information Payment plan' }))
		).toBe(false);
	}
}`,...M.parameters?.docs?.source},description:{story:"The title is not a `<label>`: a `<label for>` names one control and a group\nholds several. The group points at the title with `aria-labelledby`, the\nonly labels on the page are the options' own, and the tooltip's button sits\noutside the title and is named after it.",...M.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => {
		const methods = useForm<PlanValues>({ defaultValues: { plan: null } });

		return (
			<Form.Root methods={methods} aria-label="Policy" className="flex flex-col gap-7">
				<p id="plan-billing-note" className="text-sm">
					Billed on the policy&apos;s start date.
				</p>
				<FormRadioGroup<PlanValues>
					name="plan"
					label="Payment plan"
					description="You can change it at renewal."
					radioGroupProps={{
						className: 'gap-x-8',
						onValueChange: value => onPlanChange(value, methods.getValues('plan')),
						'aria-describedby': 'plan-billing-note'
					}}>
					{planOptions}
				</FormRadioGroup>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onPlanChange.mockClear();
		const canvas = within(canvasElement);
		const group = canvas.getByRole('radiogroup', { name: 'Payment plan' });

		await expect(group).toHaveClass('gap-x-8');
		await expect(group).toHaveAccessibleDescription(
			"You can change it at renewal. Billed on the policy's start date."
		);

		await userEvent.click(canvas.getByRole('radio', { name: 'Quarterly' }));

		await waitFor(() => expect(onPlanChange).toHaveBeenCalledWith('quarterly', 'quarterly'));
	}
}`,...P.parameters?.docs?.source},description:{story:"`radioGroupProps` reach the group. `onValueChange` runs after\nreact-hook-form's, so the form already holds the new value when it runs, and\nan `aria-describedby` on the group joins the field's description instead of\nreplacing it.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => {
		const methods = useForm<QuoteValues>({ defaultValues: { carrier: 'acme', term: null } });

		return (
			<Form.Root methods={methods} onSubmit={onSubmit} aria-label="Quote">
				<Field.Group>
					<FormRadioGroup<QuoteValues> name="carrier" label="Carrier">
						<RadioGroup.Item value="acme">Acme Mutual</RadioGroup.Item>
						<RadioGroup.Item value="harbor">Harbor Insurance</RadioGroup.Item>
					</FormRadioGroup>
					<FormRadioGroup<QuoteValues>
						name="term"
						label="Term"
						required
						rules={{ required: 'Choose a term.' }}>
						<RadioGroup.Item value="6">6 months</RadioGroup.Item>
						<RadioGroup.Item value="12">12 months</RadioGroup.Item>
					</FormRadioGroup>
				</Field.Group>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() => expect(canvas.getByRole('radio', { name: '6 months' })).toHaveFocus());
		await expect(onSubmit).not.toHaveBeenCalled();
	}
}`,...F.parameters?.docs?.source},description:{story:"react-hook-form's `ref` reaches the group, so a failed submit focuses the\nfirst invalid group on the radio Tab would reach.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => (
		<PlanForm
			mode="onBlur"
			rules={{ validate: value => value !== 'quarterly' || 'Quarterly is not offered.' }}
		/>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const error = () => canvasElement.querySelector('[data-slot=field-error]');

		// Quarterly fails the rule, so a blur while it is picked would show the error.
		await userEvent.click(canvas.getByRole('radio', { name: 'Quarterly' }));
		await userEvent.click(canvas.getByText('Annual'));
		await expect(canvas.getByRole('radio', { name: 'Annual' })).toBeChecked();
		await expect(error()).toBeNull();

		// Chromium focuses a pressed button itself; Safari does not, so the press
		// handler focuses the radio.
		const quarterly = canvas.getByRole('radio', { name: 'Quarterly' });
		await userEvent.click(quarterly);
		const monthly = canvas.getByRole('radio', { name: 'Monthly' });
		monthly.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
		await expect(monthly).toHaveFocus();
		await userEvent.click(monthly);
		await expect(error()).toBeNull();

		// A right press keeps the focus too.
		await expect(
			canvas
				.getByText('Annual')
				.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true, button: 2 }))
		).toBe(false);
		await expect(monthly).toHaveFocus();

		await userEvent.keyboard('{ArrowDown}');
		await expect(quarterly).toBeChecked();
		await expect(error()).toBeNull();

		await userEvent.tab();
		await expect(await canvas.findByRole('alert')).toHaveTextContent('Quarterly is not offered.');
	}
}`,...I.parameters?.docs?.source},description:{story:`In a form that validates on blur, moving between the options does not count
as leaving the field, whether by the arrow keys or by a click on an option's
text or circle. The rule runs once the focus leaves the group.`,...I.parameters?.docs?.description}}}})))()}R();export{D as Default,F as FocusOnError,O as Horizontal,P as PropsChaining,A as ResetMovesSelection,j as SubmitsDisabledAndReadOnly,M as TitleIsNotALabel,I as ValidatesOnLeave,k as ValidatesOnSubmit,L as __namedExportsOrder,S as default};