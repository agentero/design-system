import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-Bwvn7AEw.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{n as i,r as a}from"./merge-props-CqelCZDn.js";import{n as o,t as s}from"./button-BIMrC4dg.js";import{n as c,t as l}from"./field-ChK2rl4l.js";import{a as u,r as d}from"./index.esm-BFLvAZlB.js";import{i as f,n as p,r as m,t as h}from"./checkbox-group-DNlPc06o.js";import{i as g,n as _,o as v,s as y,t as b}from"./form-DQ5kuzwH.js";var x,S;function C(){return(C=e((()=>{i(),f(),c(),v(),x=r(),S=({children:e,checkboxGroupProps:t,...n})=>{let{field:r,rootProps:i,shellProps:o}=y(n),s={name:r.name,value:r.value??[],onValueChange:r.onChange,onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||r.onBlur()},controlRef:r.ref};return(0,x.jsx)(l.Root,{...i,children:(0,x.jsx)(g,{...o,children:(0,x.jsx)(m,{...a(s,t??{}),children:e})})})},S.displayName=`FormCheckboxGroup`})))()}var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{n(),d(),C(),o(),p(),c(),_(),w=r(),t(),{expect:T,fn:E,userEvent:D,waitFor:O,within:k}=__STORYBOOK_MODULE_TEST__,A={title:`Components/FormCheckboxGroup`,component:S,tags:[`autodocs`],argTypes:{name:{control:!1},children:{control:!1},label:{control:`text`},description:{control:`text`},tooltip:{control:`text`},required:{control:`boolean`},optional:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`}},args:{name:`lines`,label:`Lines of business`,description:`The lines the agency writes.`,required:!0,optional:!1,disabled:!1,readOnly:!1,children:null},parameters:{docs:{description:{component:"FormCheckboxGroup is a complete checkbox group field bound to one\nreact-hook-form value: a title, its helper text, the options and the\nvalidation error, wired through `useController`. It renders inside a\n`Form.Root`, needs only a `name`, and takes the options as children\n(`CheckboxGroup.Item`). The form stores the checked options' `value`s."}}}},j=[`!dev`,`!autodocs`,`!manifest`],M=E(),N=(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(h.Item,{value:`home`,children:`Home`}),(0,w.jsx)(h.Item,{value:`auto`,children:`Auto`}),(0,w.jsx)(h.Item,{value:`umbrella`,children:`Umbrella`})]}),P=({lines:e=[],mode:t,resettable:n,...r})=>{let i=u({defaultValues:{lines:e},mode:t});return(0,w.jsxs)(b.Root,{methods:i,onSubmit:M,"aria-label":`Agency`,className:`flex max-w-112 flex-col items-start gap-7`,children:[(0,w.jsx)(S,{label:`Lines of business`,rules:{required:`Choose at least one line.`},...r,name:`lines`,children:N}),(0,w.jsxs)(`div`,{className:`flex gap-2`,children:[(0,w.jsx)(s,{type:`submit`,children:`Save`}),n&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(s,{type:`button`,variant:`secondary`,onClick:()=>i.reset({lines:[`home`,`umbrella`]}),children:`Load saved lines`}),(0,w.jsx)(s,{type:`button`,variant:`secondary`,onClick:()=>i.reset({lines:[]}),children:`Clear`})]})]})]})},F={render:e=>(0,w.jsx)(P,{...e})},I={args:{required:!1,optional:!0,tooltip:`You can add lines later.`,checkboxGroupProps:{orientation:`horizontal`}},render:e=>(0,w.jsx)(P,{...e,rules:{}})},L={tags:j,render:()=>(0,w.jsx)(P,{required:!0,description:`The lines the agency writes.`}),play:async({canvasElement:e})=>{M.mockClear();let t=k(e),n=t.getByRole(`group`,{name:`Lines of business`}),r=t.getByRole(`button`,{name:`Save`});await T(n).toHaveAccessibleDescription(`The lines the agency writes.`),await D.click(r),await T(await t.findByRole(`alert`)).toHaveTextContent(`Choose at least one line.`),await T(t.getByRole(`checkbox`,{name:`Home`})).toHaveAttribute(`aria-invalid`,`true`),await T(n).toHaveAccessibleDescription(`The lines the agency writes. Choose at least one line.`),await T(M).not.toHaveBeenCalled(),await D.click(t.getByRole(`checkbox`,{name:`Umbrella`})),await D.click(t.getByRole(`checkbox`,{name:`Home`})),await O(()=>T(t.queryByRole(`alert`)).not.toBeInTheDocument()),await D.click(r),await O(()=>T(M).toHaveBeenCalledWith({lines:[`umbrella`,`home`]},T.anything()))}},R={tags:j,render:()=>(0,w.jsx)(P,{lines:[`auto`],resettable:!0}),play:async({canvasElement:e})=>{let t=k(e);await T(t.getByRole(`checkbox`,{name:`Auto`})).toBeChecked(),await D.click(t.getByRole(`button`,{name:`Load saved lines`})),await O(()=>T(t.getByRole(`checkbox`,{name:`Umbrella`})).toBeChecked()),await T(t.getByRole(`checkbox`,{name:`Home`})).toBeChecked(),await T(t.getByRole(`checkbox`,{name:`Auto`})).not.toBeChecked(),await D.click(t.getByRole(`button`,{name:`Clear`})),await O(()=>T(t.queryByRole(`checkbox`,{checked:!0})).not.toBeInTheDocument())}},z={tags:j,render:()=>{let e=u();return(0,w.jsxs)(b.Root,{methods:e,onSubmit:M,"aria-label":`Agency`,className:`flex max-w-112 flex-col items-start gap-7`,children:[(0,w.jsx)(S,{name:`lines`,label:`Lines of business`,children:N}),(0,w.jsx)(s,{type:`button`,variant:`secondary`,onClick:()=>e.reset(),children:`Start over`})]})},play:async({canvasElement:e})=>{let t=k(e);await T(t.queryByRole(`checkbox`,{checked:!0})).not.toBeInTheDocument(),await D.click(t.getByRole(`checkbox`,{name:`Auto`})),await T(t.getByRole(`checkbox`,{name:`Auto`})).toBeChecked(),await D.click(t.getByRole(`button`,{name:`Start over`})),await O(()=>T(t.queryByRole(`checkbox`,{checked:!0})).not.toBeInTheDocument())}},B={tags:j,render:()=>{let e=u({defaultValues:{lines:[`home`],states:[`ca`]}});return(0,w.jsxs)(b.Root,{methods:e,onSubmit:M,"aria-label":`Agency`,children:[(0,w.jsxs)(l.Group,{children:[(0,w.jsx)(S,{name:`lines`,label:`Lines of business`,disabled:!0,children:N}),(0,w.jsxs)(S,{name:`states`,label:`States`,readOnly:!0,children:[(0,w.jsx)(h.Item,{value:`ca`,children:`California`}),(0,w.jsx)(h.Item,{value:`tx`,children:`Texas`})]})]}),(0,w.jsx)(s,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{M.mockClear();let t=k(e);await T(t.getByRole(`checkbox`,{name:`Auto`})).toBeDisabled(),await T(t.getByText(`Auto`).dispatchEvent(new MouseEvent(`mousedown`,{bubbles:!0,cancelable:!0}))).toBe(!1),await T(t.getByRole(`group`,{name:`Lines of business`}).closest(`[data-slot=field]`)).toHaveAttribute(`data-disabled`),await D.click(t.getByRole(`checkbox`,{name:`Texas`})),await T(t.getByRole(`checkbox`,{name:`Texas`})).not.toBeChecked(),await D.click(t.getByRole(`button`,{name:`Save`})),await O(()=>T(M).toHaveBeenCalledWith({lines:[`home`],states:[`ca`]},T.anything()))}},V=E(),H={tags:j,render:()=>{let e=u({defaultValues:{lines:[]}});return(0,w.jsxs)(b.Root,{methods:e,"aria-label":`Agency`,className:`flex flex-col gap-7`,children:[(0,w.jsx)(`p`,{id:`lines-appointments-note`,className:`text-sm`,children:`Each line needs its own appointment.`}),(0,w.jsx)(S,{name:`lines`,label:`Lines of business`,description:`The lines the agency writes.`,checkboxGroupProps:{orientation:`horizontal`,onValueChange:t=>V(t,e.getValues(`lines`)),"aria-describedby":`lines-appointments-note`},children:N})]})},play:async({canvasElement:e})=>{V.mockClear();let t=k(e),n=t.getByRole(`group`,{name:`Lines of business`});await T(n).toHaveAttribute(`data-orientation`,`horizontal`),await T(n).toHaveAccessibleDescription(`The lines the agency writes. Each line needs its own appointment.`),await D.click(t.getByRole(`checkbox`,{name:`Auto`})),await O(()=>T(V).toHaveBeenCalledWith([`auto`],[`auto`]))}},U={tags:j,render:()=>{let e=u({defaultValues:{carrier:[`acme`],lines:[]}});return(0,w.jsxs)(b.Root,{methods:e,onSubmit:M,"aria-label":`Appointment`,children:[(0,w.jsxs)(l.Group,{children:[(0,w.jsxs)(S,{name:`carrier`,label:`Carriers`,children:[(0,w.jsx)(h.Item,{value:`acme`,children:`Acme Mutual`}),(0,w.jsx)(h.Item,{value:`harbor`,children:`Harbor Insurance`})]}),(0,w.jsxs)(S,{name:`lines`,label:`Lines of business`,required:!0,rules:{required:`Choose at least one line.`},children:[(0,w.jsx)(h.Item,{value:`home`,disabled:!0,children:`Home`}),(0,w.jsx)(h.Item,{value:`auto`,children:`Auto`})]})]}),(0,w.jsx)(s,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{M.mockClear();let t=k(e);await D.click(t.getByRole(`button`,{name:`Save`})),await O(()=>T(t.getByRole(`checkbox`,{name:`Auto`})).toHaveFocus()),await T(M).not.toHaveBeenCalled()}},W={tags:j,render:()=>(0,w.jsx)(P,{mode:`onBlur`,rules:{validate:e=>!e.includes(`umbrella`)||`Umbrella is not offered.`}}),play:async({canvasElement:e})=>{let t=k(e),n=()=>e.querySelector(`[data-slot=field-error]`);await D.click(t.getByRole(`checkbox`,{name:`Umbrella`})),await D.click(t.getByText(`Home`)),await T(t.getByRole(`checkbox`,{name:`Home`})).toBeChecked(),await T(n()).toBeNull();let r=t.getByRole(`checkbox`,{name:`Auto`});r.dispatchEvent(new MouseEvent(`mousedown`,{bubbles:!0,cancelable:!0})),await T(r).toHaveFocus(),await D.click(r),await T(n()).toBeNull(),await T(t.getByText(`Home`).dispatchEvent(new MouseEvent(`mousedown`,{bubbles:!0,cancelable:!0,button:2}))).toBe(!1),await T(r).toHaveFocus(),await D.tab(),await T(n()).toBeNull(),await D.tab(),await T(await t.findByRole(`alert`)).toHaveTextContent(`Umbrella is not offered.`)}},G=[`Default`,`Horizontal`,`ValidatesOnSubmit`,`ResetMovesSelection`,`ResetToNoValue`,`SubmitsDisabledAndReadOnly`,`PropsChaining`,`FocusOnError`,`ValidatesOnLeave`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	// The controls drive the field; the form owns the path, the value and the rule.
	render: args => <LinesForm {...args} />
}`,...F.parameters?.docs?.source},description:{story:"The field consumers write: a `name`, a title, the options as children and\nthe validation rule. Saving with nothing checked shows the error under the\noptions; the form receives the checked options' `value`s, not their labels.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
	args: {
		required: false,
		optional: true,
		tooltip: 'You can add lines later.',
		checkboxGroupProps: { orientation: 'horizontal' }
	},
	render: args => <LinesForm {...args} rules={{}} />
}`,...I.parameters?.docs?.source},description:{story:"A few short options side by side, through `checkboxGroupProps.orientation`.",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <LinesForm required description="The lines the agency writes." />,
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const group = canvas.getByRole('group', { name: 'Lines of business' });
		const save = canvas.getByRole('button', { name: 'Save' });

		await expect(group).toHaveAccessibleDescription('The lines the agency writes.');

		await userEvent.click(save);

		await expect(await canvas.findByRole('alert')).toHaveTextContent('Choose at least one line.');
		await expect(canvas.getByRole('checkbox', { name: 'Home' })).toHaveAttribute(
			'aria-invalid',
			'true'
		);
		await expect(group).toHaveAccessibleDescription(
			'The lines the agency writes. Choose at least one line.'
		);
		await expect(onSubmit).not.toHaveBeenCalled();

		await userEvent.click(canvas.getByRole('checkbox', { name: 'Umbrella' }));
		await userEvent.click(canvas.getByRole('checkbox', { name: 'Home' }));
		await waitFor(() => expect(canvas.queryByRole('alert')).not.toBeInTheDocument());

		await userEvent.click(save);

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ lines: ['umbrella', 'home'] }, expect.anything())
		);
	}
}`,...L.parameters?.docs?.source},description:{story:`Saving with nothing checked shows the error under the options and marks
every checkbox invalid; a check clears both, and \`onSubmit\` receives the
checked values.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <LinesForm lines={['auto']} resettable />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('checkbox', { name: 'Auto' })).toBeChecked();

		await userEvent.click(canvas.getByRole('button', { name: 'Load saved lines' }));
		await waitFor(() => expect(canvas.getByRole('checkbox', { name: 'Umbrella' })).toBeChecked());
		await expect(canvas.getByRole('checkbox', { name: 'Home' })).toBeChecked();
		await expect(canvas.getByRole('checkbox', { name: 'Auto' })).not.toBeChecked();

		await userEvent.click(canvas.getByRole('button', { name: 'Clear' }));
		await waitFor(() =>
			expect(canvas.queryByRole('checkbox', { checked: true })).not.toBeInTheDocument()
		);
	}
}`,...R.parameters?.docs?.source},description:{story:"`reset` checks the values it writes, and `[]` clears them.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => {
		const methods = useForm<LinesValues>();

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Agency"
				className="flex max-w-112 flex-col items-start gap-7">
				<FormCheckboxGroup name="lines" label="Lines of business">
					{lineOptions}
				</FormCheckboxGroup>
				<Button type="button" variant="secondary" onClick={() => methods.reset()}>
					Start over
				</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.queryByRole('checkbox', { checked: true })).not.toBeInTheDocument();
		await userEvent.click(canvas.getByRole('checkbox', { name: 'Auto' }));
		await expect(canvas.getByRole('checkbox', { name: 'Auto' })).toBeChecked();

		await userEvent.click(canvas.getByRole('button', { name: 'Start over' }));
		await waitFor(() =>
			expect(canvas.queryByRole('checkbox', { checked: true })).not.toBeInTheDocument()
		);
	}
}`,...z.parameters?.docs?.source},description:{story:"A form with no value for the group yet leaves every option unchecked, and a\n`reset()` back to it unchecks them again.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => {
		const methods = useForm<{ lines: string[]; states: string[] }>({
			defaultValues: { lines: ['home'], states: ['ca'] }
		});

		return (
			<Form.Root methods={methods} onSubmit={onSubmit} aria-label="Agency">
				<Field.Group>
					<FormCheckboxGroup name="lines" label="Lines of business" disabled>
						{lineOptions}
					</FormCheckboxGroup>
					<FormCheckboxGroup name="states" label="States" readOnly>
						<CheckboxGroup.Item value="ca">California</CheckboxGroup.Item>
						<CheckboxGroup.Item value="tx">Texas</CheckboxGroup.Item>
					</FormCheckboxGroup>
				</Field.Group>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('checkbox', { name: 'Auto' })).toBeDisabled();
		// A press on a disabled option keeps the focus where it was instead of
		// dropping it on <body>.
		await expect(
			canvas
				.getByText('Auto')
				.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }))
		).toBe(false);
		await expect(
			canvas.getByRole('group', { name: 'Lines of business' }).closest('[data-slot=field]')
		).toHaveAttribute('data-disabled');

		await userEvent.click(canvas.getByRole('checkbox', { name: 'Texas' }));
		await expect(canvas.getByRole('checkbox', { name: 'Texas' })).not.toBeChecked();

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ lines: ['home'], states: ['ca'] }, expect.anything())
		);
	}
}`,...B.parameters?.docs?.source},description:{story:"`disabled` disables every option and `readOnly` stops the checks from\nchanging; both values still reach `onSubmit`, unlike with react-hook-form's\nown `disabled` option, which drops it.",...B.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => {
		const methods = useForm<LinesValues>({ defaultValues: { lines: [] } });

		return (
			<Form.Root methods={methods} aria-label="Agency" className="flex flex-col gap-7">
				<p id="lines-appointments-note" className="text-sm">
					Each line needs its own appointment.
				</p>
				<FormCheckboxGroup<LinesValues>
					name="lines"
					label="Lines of business"
					description="The lines the agency writes."
					checkboxGroupProps={{
						orientation: 'horizontal',
						onValueChange: value => onLinesChange(value, methods.getValues('lines')),
						'aria-describedby': 'lines-appointments-note'
					}}>
					{lineOptions}
				</FormCheckboxGroup>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onLinesChange.mockClear();
		const canvas = within(canvasElement);
		const group = canvas.getByRole('group', { name: 'Lines of business' });

		await expect(group).toHaveAttribute('data-orientation', 'horizontal');
		await expect(group).toHaveAccessibleDescription(
			'The lines the agency writes. Each line needs its own appointment.'
		);

		await userEvent.click(canvas.getByRole('checkbox', { name: 'Auto' }));

		await waitFor(() => expect(onLinesChange).toHaveBeenCalledWith(['auto'], ['auto']));
	}
}`,...H.parameters?.docs?.source},description:{story:"`checkboxGroupProps` reach the group. `onValueChange` runs after\nreact-hook-form's, so the form already holds the new value when it runs, and\nan `aria-describedby` on the group joins the field's description instead of\nreplacing it.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => {
		const methods = useForm<AppointmentValues>({
			defaultValues: { carrier: ['acme'], lines: [] }
		});

		return (
			<Form.Root methods={methods} onSubmit={onSubmit} aria-label="Appointment">
				<Field.Group>
					<FormCheckboxGroup<AppointmentValues> name="carrier" label="Carriers">
						<CheckboxGroup.Item value="acme">Acme Mutual</CheckboxGroup.Item>
						<CheckboxGroup.Item value="harbor">Harbor Insurance</CheckboxGroup.Item>
					</FormCheckboxGroup>
					<FormCheckboxGroup<AppointmentValues>
						name="lines"
						label="Lines of business"
						required
						rules={{ required: 'Choose at least one line.' }}>
						<CheckboxGroup.Item value="home" disabled>
							Home
						</CheckboxGroup.Item>
						<CheckboxGroup.Item value="auto">Auto</CheckboxGroup.Item>
					</FormCheckboxGroup>
				</Field.Group>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() => expect(canvas.getByRole('checkbox', { name: 'Auto' })).toHaveFocus());
		await expect(onSubmit).not.toHaveBeenCalled();
	}
}`,...U.parameters?.docs?.source},description:{story:"react-hook-form's `ref` reaches the group, so a failed submit focuses the\nfirst enabled checkbox of the first invalid group.",...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => (
		<LinesForm
			mode="onBlur"
			rules={{ validate: value => !value.includes('umbrella') || 'Umbrella is not offered.' }}
		/>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const error = () => canvasElement.querySelector('[data-slot=field-error]');

		// Umbrella fails the rule, so a blur while it is checked would show the error.
		await userEvent.click(canvas.getByRole('checkbox', { name: 'Umbrella' }));
		await userEvent.click(canvas.getByText('Home'));
		await expect(canvas.getByRole('checkbox', { name: 'Home' })).toBeChecked();
		await expect(error()).toBeNull();

		// Chromium focuses a pressed button itself; Safari does not, so the press
		// handler focuses the checkbox.
		const auto = canvas.getByRole('checkbox', { name: 'Auto' });
		auto.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
		await expect(auto).toHaveFocus();
		await userEvent.click(auto);
		await expect(error()).toBeNull();

		// A right press keeps the focus too.
		await expect(
			canvas
				.getByText('Home')
				.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true, button: 2 }))
		).toBe(false);
		await expect(auto).toHaveFocus();

		await userEvent.tab();
		await expect(error()).toBeNull();

		await userEvent.tab();
		await expect(await canvas.findByRole('alert')).toHaveTextContent('Umbrella is not offered.');
	}
}`,...W.parameters?.docs?.source},description:{story:`In a form that validates on blur, moving between the options does not count
as leaving the field, whether by Tab or by a press on an option's text or
box. The rule runs once the focus leaves the group.`,...W.parameters?.docs?.description}}}})))()}K();export{F as Default,U as FocusOnError,I as Horizontal,H as PropsChaining,R as ResetMovesSelection,z as ResetToNoValue,B as SubmitsDisabledAndReadOnly,W as ValidatesOnLeave,L as ValidatesOnSubmit,G as __namedExportsOrder,A as default};