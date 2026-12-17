import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-Bwvn7AEw.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{n as i,r as a}from"./merge-props-DKh38Hl7.js";import{n as o,t as s}from"./button-CICZlm1H.js";import{n as c,t as l}from"./field-DIQ9UhW2.js";import{a as u,r as d}from"./index.esm-BmYqw3ta.js";import{i as f,n as p,o as m,s as h,t as g}from"./form-BEvm3Wa8.js";import{i as _,n as v,r as y,t as b}from"./radio-group-BoIIsJPm.js";var x,S;function C(){return(C=e((()=>{i(),c(),m(),_(),x=r(),S=({children:e,radioGroupProps:t,...n})=>{let{field:r,rootProps:i,shellProps:o}=h(n),s={name:r.name,value:r.value??null,onValueChange:r.onChange,onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||r.onBlur()},controlRef:r.ref};return(0,x.jsx)(l.Root,{...i,children:(0,x.jsx)(f,{...o,children:(0,x.jsx)(y,{...a(s,t??{}),children:e})})})},S.displayName=`FormRadioGroup`})))()}var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{n(),d(),C(),o(),c(),p(),v(),w=r(),t(),{expect:T,fn:E,userEvent:D,waitFor:O,within:k}=__STORYBOOK_MODULE_TEST__,A={title:`Components/FormRadioGroup`,component:S,tags:[`autodocs`],argTypes:{name:{control:!1},children:{control:!1},label:{control:`text`},description:{control:`text`},tooltip:{control:`text`},required:{control:`boolean`},optional:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`}},args:{name:`plan`,label:`Payment plan`,description:`Charged on the policy start date.`,required:!0,optional:!1,disabled:!1,readOnly:!1,children:null},parameters:{docs:{description:{component:"FormRadioGroup is a complete radio group field bound to one react-hook-form\nvalue: a title, its helper text, the options and the validation error,\nwired through `useController`. It renders inside a `Form.Root`, needs only a\n`name`, and takes the options as children (`RadioGroup.Item`). The form\nstores the picked option's `value`; an empty value leaves every option\nunselected."}}}},j=[`!dev`,`!autodocs`,`!manifest`],M=E(),N=(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(b.Item,{value:`monthly`,children:`Monthly`}),(0,w.jsx)(b.Item,{value:`quarterly`,children:`Quarterly`}),(0,w.jsx)(b.Item,{value:`annual`,children:`Annual`})]}),P=({plan:e=null,mode:t,resettable:n,...r})=>{let i=u({defaultValues:{plan:e},mode:t});return(0,w.jsxs)(g.Root,{methods:i,onSubmit:M,"aria-label":`Policy`,className:`flex max-w-112 flex-col items-start gap-7`,children:[(0,w.jsx)(S,{label:`Payment plan`,rules:{required:`Choose a payment plan.`},...r,name:`plan`,children:N}),(0,w.jsxs)(`div`,{className:`flex gap-2`,children:[(0,w.jsx)(s,{type:`submit`,children:`Save`}),n&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(s,{type:`button`,variant:`secondary`,onClick:()=>i.reset({plan:`annual`}),children:`Load saved plan`}),(0,w.jsx)(s,{type:`button`,variant:`secondary`,onClick:()=>i.reset({plan:null}),children:`Clear`})]})]})]})},F={render:e=>(0,w.jsx)(P,{...e})},I={args:{required:!1,optional:!0,tooltip:`You can change it at renewal.`,radioGroupProps:{orientation:`horizontal`}},render:e=>(0,w.jsx)(P,{...e,rules:{}})},L={tags:j,render:()=>(0,w.jsx)(P,{required:!0,description:`Charged on the policy start date.`}),play:async({canvasElement:e})=>{M.mockClear();let t=k(e),n=t.getByRole(`radiogroup`,{name:`Payment plan`}),r=t.getByRole(`button`,{name:`Save`});await T(n).toHaveAttribute(`aria-required`,`true`),await T(n).toHaveAccessibleDescription(`Charged on the policy start date.`),await D.click(r),await T(await t.findByRole(`alert`)).toHaveTextContent(`Choose a payment plan.`),await T(n).toHaveAttribute(`aria-invalid`,`true`),await T(n).toHaveAccessibleDescription(`Charged on the policy start date. Choose a payment plan.`),await T(M).not.toHaveBeenCalled(),await D.click(t.getByRole(`radio`,{name:`Annual`})),await O(()=>T(t.queryByRole(`alert`)).not.toBeInTheDocument()),await D.click(r),await O(()=>T(M).toHaveBeenCalledWith({plan:`annual`},T.anything()))}},R={tags:j,render:()=>(0,w.jsx)(P,{plan:`monthly`,resettable:!0}),play:async({canvasElement:e})=>{let t=k(e);await T(t.getByRole(`radio`,{name:`Monthly`})).toBeChecked(),await D.click(t.getByRole(`button`,{name:`Load saved plan`})),await O(()=>T(t.getByRole(`radio`,{name:`Annual`})).toBeChecked()),await D.click(t.getByRole(`button`,{name:`Clear`})),await O(()=>T(t.queryByRole(`radio`,{checked:!0})).not.toBeInTheDocument())}},z={tags:j,render:()=>{let e=u({defaultValues:{plan:`annual`,term:`12`}});return(0,w.jsxs)(g.Root,{methods:e,onSubmit:M,"aria-label":`Policy`,children:[(0,w.jsxs)(l.Group,{children:[(0,w.jsx)(S,{name:`plan`,label:`Payment plan`,disabled:!0,children:N}),(0,w.jsxs)(S,{name:`term`,label:`Term`,readOnly:!0,children:[(0,w.jsx)(b.Item,{value:`6`,children:`6 months`}),(0,w.jsx)(b.Item,{value:`12`,children:`12 months`})]})]}),(0,w.jsx)(s,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{M.mockClear();let t=k(e);await T(t.getByRole(`radio`,{name:`Monthly`})).toBeDisabled(),await T(t.getByText(`Monthly`).dispatchEvent(new MouseEvent(`mousedown`,{bubbles:!0,cancelable:!0}))).toBe(!1),await T(t.getByRole(`radiogroup`,{name:`Payment plan`}).closest(`[data-slot=field]`)).toHaveAttribute(`data-disabled`),await D.click(t.getByRole(`radio`,{name:`6 months`})),await T(t.getByRole(`radio`,{name:`12 months`})).toBeChecked(),await D.click(t.getByRole(`button`,{name:`Save`})),await O(()=>T(M).toHaveBeenCalledWith({plan:`annual`,term:`12`},T.anything()))}},B={tags:j,render:()=>(0,w.jsx)(P,{required:!0,tooltip:`Charged on the policy start date.`}),play:async({canvasElement:e})=>{let t=k(e),n=t.getByRole(`radiogroup`,{name:`Payment plan`}),r=e.querySelector(`#${CSS.escape(n.getAttribute(`aria-labelledby`)??``)}`);await T(r?.tagName).toBe(`SPAN`),await T(r).toHaveTextContent(`Payment plan*`),await T(Array.from(e.querySelectorAll(`label`)).every(e=>e.closest(`[data-slot=radio-group-item]`))).toBe(!0),await T(r?.contains(t.getByRole(`button`,{name:`More information Payment plan`}))).toBe(!1)}},V=E(),H={tags:j,render:()=>{let e=u({defaultValues:{plan:null}});return(0,w.jsxs)(g.Root,{methods:e,"aria-label":`Policy`,className:`flex flex-col gap-7`,children:[(0,w.jsx)(`p`,{id:`plan-billing-note`,className:`text-sm`,children:`Billed on the policy's start date.`}),(0,w.jsx)(S,{name:`plan`,label:`Payment plan`,description:`You can change it at renewal.`,radioGroupProps:{className:`gap-x-8`,onValueChange:t=>V(t,e.getValues(`plan`)),"aria-describedby":`plan-billing-note`},children:N})]})},play:async({canvasElement:e})=>{V.mockClear();let t=k(e),n=t.getByRole(`radiogroup`,{name:`Payment plan`});await T(n).toHaveClass(`gap-x-8`),await T(n).toHaveAccessibleDescription(`You can change it at renewal. Billed on the policy's start date.`),await D.click(t.getByRole(`radio`,{name:`Quarterly`})),await O(()=>T(V).toHaveBeenCalledWith(`quarterly`,`quarterly`))}},U={tags:j,render:()=>{let e=u({defaultValues:{carrier:`acme`,term:null}});return(0,w.jsxs)(g.Root,{methods:e,onSubmit:M,"aria-label":`Quote`,children:[(0,w.jsxs)(l.Group,{children:[(0,w.jsxs)(S,{name:`carrier`,label:`Carrier`,children:[(0,w.jsx)(b.Item,{value:`acme`,children:`Acme Mutual`}),(0,w.jsx)(b.Item,{value:`harbor`,children:`Harbor Insurance`})]}),(0,w.jsxs)(S,{name:`term`,label:`Term`,required:!0,rules:{required:`Choose a term.`},children:[(0,w.jsx)(b.Item,{value:`6`,children:`6 months`}),(0,w.jsx)(b.Item,{value:`12`,children:`12 months`})]})]}),(0,w.jsx)(s,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{M.mockClear();let t=k(e);await D.click(t.getByRole(`button`,{name:`Save`})),await O(()=>T(t.getByRole(`radio`,{name:`6 months`})).toHaveFocus()),await T(M).not.toHaveBeenCalled()}},W={tags:j,render:()=>(0,w.jsx)(P,{mode:`onBlur`,rules:{validate:e=>e!==`quarterly`||`Quarterly is not offered.`}}),play:async({canvasElement:e})=>{let t=k(e),n=()=>e.querySelector(`[data-slot=field-error]`);await D.click(t.getByRole(`radio`,{name:`Quarterly`})),await D.click(t.getByText(`Annual`)),await T(t.getByRole(`radio`,{name:`Annual`})).toBeChecked(),await T(n()).toBeNull();let r=t.getByRole(`radio`,{name:`Quarterly`});await D.click(r);let i=t.getByRole(`radio`,{name:`Monthly`});i.dispatchEvent(new MouseEvent(`mousedown`,{bubbles:!0,cancelable:!0})),await T(i).toHaveFocus(),await D.click(i),await T(n()).toBeNull(),await T(t.getByText(`Annual`).dispatchEvent(new MouseEvent(`mousedown`,{bubbles:!0,cancelable:!0,button:2}))).toBe(!1),await T(i).toHaveFocus(),await D.keyboard(`{ArrowDown}`),await T(r).toBeChecked(),await T(n()).toBeNull(),await D.tab(),await T(await t.findByRole(`alert`)).toHaveTextContent(`Quarterly is not offered.`)}},G=[`Default`,`Horizontal`,`ValidatesOnSubmit`,`ResetMovesSelection`,`SubmitsDisabledAndReadOnly`,`TitleIsNotALabel`,`PropsChaining`,`FocusOnError`,`ValidatesOnLeave`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	// The controls drive the field; the form owns the path, the value and the rule.
	render: args => <PlanForm {...args} />
}`,...F.parameters?.docs?.source},description:{story:"The field consumers write: a `name`, a title, the options as children and\nthe validation rule. Saving with nothing picked shows the error under the\noptions; the form receives the picked option's `value`, not its label.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
	args: {
		required: false,
		optional: true,
		tooltip: 'You can change it at renewal.',
		radioGroupProps: { orientation: 'horizontal' }
	},
	render: args => <PlanForm {...args} rules={{}} />
}`,...I.parameters?.docs?.source},description:{story:"A few short options side by side, through `radioGroupProps.orientation`.",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source},description:{story:"Saving with nothing picked shows the error under the options and marks the\ngroup invalid; a pick clears both, and `onSubmit` receives its `value`.",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source},description:{story:"`reset` moves the selection to the value it writes, and `null` clears it.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source},description:{story:"`disabled` disables every option and `readOnly` stops the pick from\nchanging; both values still reach `onSubmit`, unlike with react-hook-form's\nown `disabled` option, which drops it.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source},description:{story:"The title is not a `<label>`: a `<label for>` names one control and a group\nholds several. The group points at the title with `aria-labelledby`, the\nonly labels on the page are the options' own, and the tooltip's button sits\noutside the title and is named after it.",...B.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
}`,...H.parameters?.docs?.source},description:{story:"`radioGroupProps` reach the group. `onValueChange` runs after\nreact-hook-form's, so the form already holds the new value when it runs, and\nan `aria-describedby` on the group joins the field's description instead of\nreplacing it.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source},description:{story:"react-hook-form's `ref` reaches the group, so a failed submit focuses the\nfirst invalid group on the radio Tab would reach.",...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source},description:{story:`In a form that validates on blur, moving between the options does not count
as leaving the field, whether by the arrow keys or by a click on an option's
text or circle. The rule runs once the focus leaves the group.`,...W.parameters?.docs?.description}}}})))()}K();export{F as Default,U as FocusOnError,I as Horizontal,H as PropsChaining,R as ResetMovesSelection,z as SubmitsDisabledAndReadOnly,B as TitleIsNotALabel,W as ValidatesOnLeave,L as ValidatesOnSubmit,G as __namedExportsOrder,A as default};