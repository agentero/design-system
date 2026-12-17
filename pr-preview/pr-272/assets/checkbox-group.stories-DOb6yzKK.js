import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-29IBF4xo.js";import{n,t as r}from"./runtime-glbVCfgk.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{n as a,t as o}from"./button-BGfG3GW-.js";import{n as s,t as c}from"./field-Hi3G3k6t.js";import{a as l,r as u,t as d}from"./index.esm-CI-J8qVP.js";import{n as f,t as p}from"./checkbox-group-BNLNidPx.js";var m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{r(),m=t(),u(),f(),a(),s(),h=i(),n(),{expect:g,fn:_,userEvent:v,within:y}=__STORYBOOK_MODULE_TEST__,b={parameters:{docs:{description:{component:"`Root` owns the checked values; each `Item` is a `Checkbox` with its label."}}},title:`Components/CheckboxGroup`,component:p.Root,subcomponents:{"CheckboxGroup.Item":p.Item},tags:[`autodocs`],argTypes:{disabled:{control:`boolean`},orientation:{control:`inline-radio`,options:[`vertical`,`horizontal`]},"aria-invalid":{control:`boolean`},onValueChange:{action:`valueChange`}},args:{"aria-label":`Lines of business`,defaultValue:[`home`]},render:e=>(0,h.jsx)(p.Root,{...e,children:x.map(({value:e,label:t})=>(0,h.jsx)(p.Item,{value:e,children:t},e))})},x=[{value:`home`,label:`Home`},{value:`auto`,label:`Auto`},{value:`renters`,label:`Renters`}],S={args:{onValueChange:_()},play:async({args:e,canvasElement:t})=>{let n=y(t);await g(n.getByRole(`group`,{name:`Lines of business`})).toBeInTheDocument(),await g(n.getByRole(`checkbox`,{name:`Home`})).toBeChecked(),await v.click(n.getByRole(`checkbox`,{name:`Auto`})),await g(n.getByRole(`checkbox`,{name:`Auto`})).toBeChecked(),await g(e.onValueChange).toHaveBeenLastCalledWith([`home`,`auto`]),await v.click(n.getByText(`Home`)),await g(n.getByRole(`checkbox`,{name:`Home`})).not.toBeChecked(),await g(e.onValueChange).toHaveBeenLastCalledWith([`auto`]);let r=n.getByRole(`checkbox`,{name:`Renters`});await v.click(r.closest(`[data-slot=checkbox-group-item-control]`)),await g(r).toBeChecked()}},C={args:{defaultValue:[]},play:async({canvasElement:e})=>{let t=y(e);await v.tab(),await g(t.getByRole(`checkbox`,{name:`Home`})).toHaveFocus(),await v.tab(),await v.keyboard(` `),await g(t.getByRole(`checkbox`,{name:`Auto`})).toBeChecked(),await g(t.getByRole(`checkbox`,{name:`Home`})).not.toBeChecked()}},w={args:{"aria-label":void 0,"aria-labelledby":`lobs-heading`},render:e=>(0,h.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,h.jsx)(`span`,{id:`lobs-heading`,className:`text-sm font-semibold text-text-input-normal`,children:`Lines of business`}),(0,h.jsx)(p.Root,{...e,children:x.map(({value:e,label:t})=>(0,h.jsx)(p.Item,{value:e,children:t},e))})]}),play:async({canvasElement:e})=>{let t=y(e);await g(t.getByRole(`group`,{name:`Lines of business`})).toBeInTheDocument()}},T={render:()=>{let[e,t]=(0,m.useState)([`home`]),n=x.map(({value:e})=>e);return(0,h.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,h.jsx)(`button`,{type:`button`,className:`w-fit text-sm underline`,onClick:()=>t(e.length===n.length?[]:n),children:e.length===n.length?`Unselect all`:`Select all`}),(0,h.jsx)(p.Root,{"aria-label":`Lines of business`,value:e,onValueChange:t,children:x.map(({value:e,label:t})=>(0,h.jsx)(p.Item,{value:e,children:t},e))}),(0,h.jsx)(`output`,{className:`text-sm`,children:e.join(`, `)||`None`})]})},play:async({canvasElement:e})=>{let t=y(e);await v.click(t.getByRole(`button`,{name:`Select all`}));for(let{label:e}of x)await g(t.getByRole(`checkbox`,{name:e})).toBeChecked();await v.click(t.getByRole(`checkbox`,{name:`Auto`})),await g(t.getByRole(`status`)).toHaveTextContent(`home, renters`)}},E={args:{disabled:!0},play:async({canvasElement:e})=>{let t=y(e);for(let e of t.getAllByRole(`checkbox`))await g(e).toBeDisabled();await g(t.getByText(`Home`)).toHaveStyle({opacity:`0.5`})}},D={args:{"aria-label":void 0,onValueChange:_()},render:e=>(0,h.jsxs)(c.Root,{readOnly:!0,children:[(0,h.jsx)(c.Label,{children:`Lines of business`}),(0,h.jsx)(p.Root,{...e,children:x.map(({value:e,label:t})=>(0,h.jsx)(p.Item,{value:e,children:t},e))})]}),play:async({args:e,canvasElement:t})=>{let n=y(t),r=n.getByRole(`checkbox`,{name:`Auto`});await g(n.getByRole(`group`,{name:`Lines of business`})).toHaveAttribute(`data-readonly`),await g(r).toHaveAttribute(`aria-readonly`,`true`),await g(r).toBeEnabled(),await v.click(r),await v.click(n.getByText(`Home`)),await g(r).not.toBeChecked(),await g(n.getByRole(`checkbox`,{name:`Home`})).toBeChecked(),await g(e.onValueChange).not.toHaveBeenCalled()}},O={args:{defaultValue:[`auto`],onValueChange:_()},render:e=>(0,h.jsxs)(p.Root,{...e,children:[(0,h.jsx)(p.Item,{value:`home`,children:`Home`}),(0,h.jsx)(p.Item,{value:`auto`,disabled:!0,children:`Auto (required by your appointment)`}),(0,h.jsx)(p.Item,{value:`renters`,children:`Renters`})]}),play:async({args:e,canvasElement:t})=>{let n=y(t);await g(n.getByRole(`checkbox`,{name:/Auto/})).toBeDisabled(),await v.click(n.getByRole(`checkbox`,{name:`Home`})),await g(e.onValueChange).toHaveBeenLastCalledWith([`auto`,`home`])}},k={args:{"aria-invalid":!0,"aria-describedby":`lobs-error`,defaultValue:[]},render:e=>(0,h.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,h.jsx)(p.Root,{...e,children:x.map(({value:e,label:t})=>(0,h.jsx)(p.Item,{value:e,children:t},e))}),(0,h.jsx)(`p`,{id:`lobs-error`,className:`text-sm text-text-input-destructive`,children:`Select at least one line of business.`})]}),play:async({canvasElement:e})=>{let t=y(e),n=t.getByRole(`group`,{name:`Lines of business`});await g(n).not.toHaveAttribute(`aria-invalid`),await g(n).toHaveAccessibleDescription(`Select at least one line of business.`);for(let e of t.getAllByRole(`checkbox`))await g(e).toHaveAttribute(`aria-invalid`,`true`)}},A={render:()=>{let[e,t]=(0,m.useState)(null);return(0,h.jsxs)(`form`,{className:`flex flex-col gap-3`,onSubmit:e=>{e.preventDefault(),t(new FormData(e.currentTarget).getAll(`lobs`))},children:[(0,h.jsx)(p.Root,{"aria-label":`Lines of business`,name:`lobs`,defaultValue:[`home`],children:x.map(({value:e,label:t})=>(0,h.jsx)(p.Item,{value:e,children:t},e))}),(0,h.jsx)(`button`,{type:`submit`,className:`w-fit text-sm underline`,children:`Submit`}),e&&(0,h.jsx)(`output`,{className:`text-sm`,children:e.join(`, `)})]})},play:async({canvasElement:e})=>{let t=y(e);await v.click(t.getByRole(`checkbox`,{name:`Renters`})),await v.click(t.getByRole(`button`,{name:`Submit`})),await g(await t.findByRole(`status`)).toHaveTextContent(`home, renters`)}},j={render:e=>(0,h.jsx)(`div`,{className:`w-60`,children:(0,h.jsxs)(p.Root,{...e,children:[(0,h.jsx)(p.Item,{value:`home`,children:`Homeowners, including dwelling fire and condo unit owners policies`}),(0,h.jsx)(p.Item,{value:`auto`,children:`Auto`})]})}),play:async({canvasElement:e})=>{let t=y(e),n=t.getByRole(`checkbox`,{name:/Homeowners/}),r=t.getByText(/Homeowners/),i=n.parentElement.getBoundingClientRect(),a=n.getBoundingClientRect();await g(r.getBoundingClientRect().height).toBeGreaterThan(24),await g(i.top).toBe(r.getBoundingClientRect().top),await g(i.height).toBe(24),await g(a.top-i.top).toBe(4)}},M={args:{orientation:`horizontal`},play:async({canvasElement:e})=>{let t=y(e),[n,r]=t.getAllByRole(`checkbox`).map(e=>e.closest(`[data-slot=checkbox-group-item]`).getBoundingClientRect());await g(t.getByRole(`group`)).toHaveAttribute(`data-orientation`,`horizontal`),await g(r.top).toBe(n.top),await g(r.left-n.right).toBe(24)}},N={render:e=>(0,h.jsxs)(p.Root,{...e,children:[(0,h.jsx)(p.Item,{id:`lob-home`,value:`home`,children:`Home`}),(0,h.jsx)(p.Item,{value:`auto`,children:`Auto`})]}),play:async({canvasElement:e})=>{let t=y(e),n=t.getByRole(`checkbox`,{name:`Home`});await g(n).toHaveAttribute(`id`,`lob-home`),await g(n.closest(`[data-slot=checkbox-group-item]`)).toHaveAttribute(`data-state`,`checked`),await g(t.getByRole(`checkbox`,{name:`Auto`}).id).not.toBe(``)}},P={args:{"aria-label":void 0,defaultValue:[]},render:e=>(0,h.jsxs)(c.Root,{invalid:!0,children:[(0,h.jsxs)(c.Content,{children:[(0,h.jsx)(c.Label,{children:`Lines of business`}),(0,h.jsx)(c.Description,{children:`The lines this agency writes.`})]}),(0,h.jsx)(p.Root,{...e,children:x.map(({value:e,label:t})=>(0,h.jsx)(p.Item,{value:e,children:t},e))}),(0,h.jsx)(c.Error,{errors:[{message:`Select at least one line of business`}]})]}),play:async({canvasElement:e})=>{let t=y(e),n=t.getByRole(`group`,{name:`Lines of business`});await g(n).toHaveAccessibleDescription(/writes.*Select at least one|Select at least one.*writes/),await g(n).not.toHaveAttribute(`aria-invalid`);for(let e of t.getAllByRole(`checkbox`))await g(e).toHaveAttribute(`aria-invalid`,`true`)}},F={args:{"aria-label":`Lines written`,"aria-describedby":`lobs-note`,disabled:!1},render:e=>(0,h.jsxs)(c.Root,{disabled:!0,children:[(0,h.jsxs)(c.Content,{children:[(0,h.jsx)(c.Label,{children:`Lines of business`}),(0,h.jsx)(c.Description,{children:`The lines this agency writes.`})]}),(0,h.jsx)(`p`,{id:`lobs-note`,children:`Ask the principal before changing them.`}),(0,h.jsx)(p.Root,{...e,children:x.map(({value:e,label:t})=>(0,h.jsx)(p.Item,{value:e,children:t},e))})]}),play:async({canvasElement:e})=>{let t=y(e),n=t.getByRole(`group`,{name:`Lines written`});await g(n).not.toHaveAttribute(`aria-labelledby`),await g(n).toHaveAccessibleDescription(`The lines this agency writes. Ask the principal before changing them.`);for(let e of t.getAllByRole(`checkbox`))await g(e).toBeEnabled()}},I={render:()=>{let{control:e,handleSubmit:t}=l({mode:`onBlur`,defaultValues:{lobs:[]}}),[n,r]=(0,m.useState)(null);return(0,h.jsxs)(`form`,{className:`flex flex-col items-start gap-6`,onSubmit:t(e=>r(e.lobs.join(`, `))),children:[(0,h.jsx)(d,{name:`lobs`,control:e,rules:{validate:e=>e.length>0||`Select at least one line of business`},render:({field:e,fieldState:t})=>(0,h.jsxs)(c.Root,{invalid:t.invalid,required:!0,children:[(0,h.jsx)(c.Label,{children:`Lines of business`}),(0,h.jsx)(p.Root,{controlRef:e.ref,value:e.value,onValueChange:e.onChange,onBlur:t=>{t.currentTarget.contains(t.relatedTarget)||e.onBlur()},children:x.map(({value:e,label:t})=>(0,h.jsx)(p.Item,{value:e,children:t},e))}),(0,h.jsx)(c.Error,{errors:[t.error]})]})}),(0,h.jsx)(o,{type:`submit`,children:`Submit`}),n&&(0,h.jsxs)(`output`,{className:`text-sm`,children:[`Submitted: `,n]})]})},play:async({canvasElement:e})=>{let t=y(e),n=t.getByRole(`group`,{name:/Lines of business/});await v.tab(),await v.tab(),await g(t.getByRole(`checkbox`,{name:`Auto`})).toHaveFocus(),await g(n).not.toHaveAccessibleDescription(),await v.tab(),await v.tab(),await g(t.getByRole(`button`,{name:`Submit`})).toHaveFocus(),await g(n).toHaveAccessibleDescription(`Select at least one line of business`),await v.click(t.getByRole(`checkbox`,{name:`Auto`})),await v.click(t.getByRole(`button`,{name:`Submit`})),await g(await t.findByRole(`status`)).toHaveTextContent(`auto`)}},L=[`Default`,`Keyboard`,`LabelledByHeading`,`Controlled`,`Disabled`,`ReadOnly`,`DisabledItem`,`Invalid`,`InForm`,`LongLabel`,`Horizontal`,`ItemId`,`InsideField`,`InsideFieldOverridden`,`WithReactHookForm`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	args: { onValueChange: fn() },
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('group', { name: 'Lines of business' })).toBeInTheDocument();
		await expect(canvas.getByRole('checkbox', { name: 'Home' })).toBeChecked();

		await userEvent.click(canvas.getByRole('checkbox', { name: 'Auto' }));
		await expect(canvas.getByRole('checkbox', { name: 'Auto' })).toBeChecked();
		await expect(args.onValueChange).toHaveBeenLastCalledWith(['home', 'auto']);

		await userEvent.click(canvas.getByText('Home'));
		await expect(canvas.getByRole('checkbox', { name: 'Home' })).not.toBeChecked();
		await expect(args.onValueChange).toHaveBeenLastCalledWith(['auto']);

		// The padding around the box and the gap before the text toggle too: the label wraps them.
		const renters = canvas.getByRole('checkbox', { name: 'Renters' });
		await userEvent.click(renters.closest('[data-slot=checkbox-group-item-control]')!);
		await expect(renters).toBeChecked();
	}
}`,...S.parameters?.docs?.source},description:{story:``,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	args: { defaultValue: [] },
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await userEvent.tab();
		await expect(canvas.getByRole('checkbox', { name: 'Home' })).toHaveFocus();
		await userEvent.tab();
		await userEvent.keyboard(' ');
		await expect(canvas.getByRole('checkbox', { name: 'Auto' })).toBeChecked();
		await expect(canvas.getByRole('checkbox', { name: 'Home' })).not.toBeChecked();
	}
}`,...C.parameters?.docs?.source},description:{story:`Tab moves between items and Space toggles the focused one, as with
standalone checkboxes.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	args: { 'aria-label': undefined, 'aria-labelledby': 'lobs-heading' },
	render: args => (
		<div className="flex flex-col gap-2">
			<span id="lobs-heading" className="text-sm font-semibold text-text-input-normal">
				Lines of business
			</span>
			<CheckboxGroup.Root {...args}>
				{LOBS.map(({ value, label }) => (
					<CheckboxGroup.Item key={value} value={value}>
						{label}
					</CheckboxGroup.Item>
				))}
			</CheckboxGroup.Root>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('group', { name: 'Lines of business' })).toBeInTheDocument();
	}
}`,...w.parameters?.docs?.source},description:{story:``,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [selected, setSelected] = useState<string[]>(['home']);
		const allValues = LOBS.map(({ value }) => value);

		return (
			<div className="flex flex-col gap-3">
				<button
					type="button"
					className="w-fit text-sm underline"
					onClick={() => setSelected(selected.length === allValues.length ? [] : allValues)}>
					{selected.length === allValues.length ? 'Unselect all' : 'Select all'}
				</button>
				<CheckboxGroup.Root
					aria-label="Lines of business"
					value={selected}
					onValueChange={setSelected}>
					{LOBS.map(({ value, label }) => (
						<CheckboxGroup.Item key={value} value={value}>
							{label}
						</CheckboxGroup.Item>
					))}
				</CheckboxGroup.Root>
				<output className="text-sm">{selected.join(', ') || 'None'}</output>
			</div>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await userEvent.click(canvas.getByRole('button', { name: 'Select all' }));
		for (const { label } of LOBS) {
			await expect(canvas.getByRole('checkbox', { name: label })).toBeChecked();
		}
		await userEvent.click(canvas.getByRole('checkbox', { name: 'Auto' }));
		await expect(canvas.getByRole('status')).toHaveTextContent('home, renters');
	}
}`,...T.parameters?.docs?.source},description:{story:``,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	args: { disabled: true },
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		for (const checkbox of canvas.getAllByRole('checkbox')) {
			await expect(checkbox).toBeDisabled();
		}
		await expect(canvas.getByText('Home')).toHaveStyle({ opacity: '0.5' });
	}
}`,...E.parameters?.docs?.source},description:{story:``,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
	args: { 'aria-label': undefined, onValueChange: fn() },
	render: args => (
		<Field.Root readOnly>
			<Field.Label>Lines of business</Field.Label>
			<CheckboxGroup.Root {...args}>
				{LOBS.map(({ value, label }) => (
					<CheckboxGroup.Item key={value} value={value}>
						{label}
					</CheckboxGroup.Item>
				))}
			</CheckboxGroup.Root>
		</Field.Root>
	),
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const auto = canvas.getByRole('checkbox', { name: 'Auto' });

		await expect(canvas.getByRole('group', { name: 'Lines of business' })).toHaveAttribute(
			'data-readonly'
		);
		await expect(auto).toHaveAttribute('aria-readonly', 'true');
		await expect(auto).toBeEnabled();

		await userEvent.click(auto);
		await userEvent.click(canvas.getByText('Home'));
		await expect(auto).not.toBeChecked();
		await expect(canvas.getByRole('checkbox', { name: 'Home' })).toBeChecked();
		await expect(args.onValueChange).not.toHaveBeenCalled();
	}
}`,...D.parameters?.docs?.source},description:{story:"Inside a read-only `Field.Root`, the items stay focusable but do not toggle,\nand each checkbox announces `aria-readonly` (a `group` cannot carry it).",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
	args: { defaultValue: ['auto'], onValueChange: fn() },
	render: args => (
		<CheckboxGroup.Root {...args}>
			<CheckboxGroup.Item value="home">Home</CheckboxGroup.Item>
			<CheckboxGroup.Item value="auto" disabled>
				Auto (required by your appointment)
			</CheckboxGroup.Item>
			<CheckboxGroup.Item value="renters">Renters</CheckboxGroup.Item>
		</CheckboxGroup.Root>
	),
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('checkbox', { name: /Auto/ })).toBeDisabled();
		await userEvent.click(canvas.getByRole('checkbox', { name: 'Home' }));
		await expect(args.onValueChange).toHaveBeenLastCalledWith(['auto', 'home']);
	}
}`,...O.parameters?.docs?.source},description:{story:"`disabled` on one item leaves the rest interactive. A checked disabled item\nstays in the value.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
	args: { 'aria-invalid': true, 'aria-describedby': 'lobs-error', defaultValue: [] },
	render: args => (
		<div className="flex flex-col gap-2">
			<CheckboxGroup.Root {...args}>
				{LOBS.map(({ value, label }) => (
					<CheckboxGroup.Item key={value} value={value}>
						{label}
					</CheckboxGroup.Item>
				))}
			</CheckboxGroup.Root>
			<p id="lobs-error" className="text-sm text-text-input-destructive">
				Select at least one line of business.
			</p>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const group = canvas.getByRole('group', { name: 'Lines of business' });

		await expect(group).not.toHaveAttribute('aria-invalid');
		await expect(group).toHaveAccessibleDescription('Select at least one line of business.');
		for (const checkbox of canvas.getAllByRole('checkbox')) {
			await expect(checkbox).toHaveAttribute('aria-invalid', 'true');
		}
	}
}`,...k.parameters?.docs?.source},description:{story:"`aria-invalid` on the root reaches every checkbox, not the group element.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [submitted, setSubmitted] = useState<string[] | null>(null);

		return (
			<form
				className="flex flex-col gap-3"
				onSubmit={event => {
					event.preventDefault();
					setSubmitted(new FormData(event.currentTarget).getAll('lobs') as string[]);
				}}>
				<CheckboxGroup.Root aria-label="Lines of business" name="lobs" defaultValue={['home']}>
					{LOBS.map(({ value, label }) => (
						<CheckboxGroup.Item key={value} value={value}>
							{label}
						</CheckboxGroup.Item>
					))}
				</CheckboxGroup.Root>
				<button type="submit" className="w-fit text-sm underline">
					Submit
				</button>
				{submitted && <output className="text-sm">{submitted.join(', ')}</output>}
			</form>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await userEvent.click(canvas.getByRole('checkbox', { name: 'Renters' }));
		await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
		await expect(await canvas.findByRole('status')).toHaveTextContent('home, renters');
	}
}`,...A.parameters?.docs?.source},description:{story:"With `name`, each checked item submits `name=value`, so a native form reads\nthe selection with `FormData.getAll`.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
	render: args => (
		<div className="w-60">
			<CheckboxGroup.Root {...args}>
				<CheckboxGroup.Item value="home">
					Homeowners, including dwelling fire and condo unit owners policies
				</CheckboxGroup.Item>
				<CheckboxGroup.Item value="auto">Auto</CheckboxGroup.Item>
			</CheckboxGroup.Root>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const checkbox = canvas.getByRole('checkbox', { name: /Homeowners/ });
		const label = canvas.getByText(/Homeowners/);
		const slot = checkbox.parentElement!.getBoundingClientRect();
		const box = checkbox.getBoundingClientRect();

		await expect(label.getBoundingClientRect().height).toBeGreaterThan(24);
		await expect(slot.top).toBe(label.getBoundingClientRect().top);
		await expect(slot.height).toBe(24);
		await expect(box.top - slot.top).toBe(4);
	}
}`,...j.parameters?.docs?.source},description:{story:`A long label wraps under itself and the box stays level with its first line.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	args: { orientation: 'horizontal' },
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const [home, auto] = canvas
			.getAllByRole('checkbox')
			.map(checkbox =>
				checkbox.closest('[data-slot=checkbox-group-item]')!.getBoundingClientRect()
			) as [DOMRect, DOMRect];

		await expect(canvas.getByRole('group')).toHaveAttribute('data-orientation', 'horizontal');
		await expect(auto.top).toBe(home.top);
		await expect(auto.left - home.right).toBe(24);
	}
}`,...M.parameters?.docs?.source},description:{story:`Items laid in a row, 24px apart, wrapping when the row runs out of room.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
	render: args => (
		<CheckboxGroup.Root {...args}>
			<CheckboxGroup.Item id="lob-home" value="home">
				Home
			</CheckboxGroup.Item>
			<CheckboxGroup.Item value="auto">Auto</CheckboxGroup.Item>
		</CheckboxGroup.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const home = canvas.getByRole('checkbox', { name: 'Home' });

		await expect(home).toHaveAttribute('id', 'lob-home');
		await expect(home.closest('[data-slot=checkbox-group-item]')).toHaveAttribute(
			'data-state',
			'checked'
		);
		await expect(canvas.getByRole('checkbox', { name: 'Auto' }).id).not.toBe('');
	}
}`,...N.parameters?.docs?.source},description:{story:``,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
	args: { 'aria-label': undefined, defaultValue: [] },
	render: args => (
		<Field.Root invalid>
			<Field.Content>
				<Field.Label>Lines of business</Field.Label>
				<Field.Description>The lines this agency writes.</Field.Description>
			</Field.Content>
			<CheckboxGroup.Root {...args}>
				{LOBS.map(({ value, label }) => (
					<CheckboxGroup.Item key={value} value={value}>
						{label}
					</CheckboxGroup.Item>
				))}
			</CheckboxGroup.Root>
			<Field.Error errors={[{ message: 'Select at least one line of business' }]} />
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const group = canvas.getByRole('group', { name: 'Lines of business' });

		await expect(group).toHaveAccessibleDescription(
			/writes.*Select at least one|Select at least one.*writes/
		);
		await expect(group).not.toHaveAttribute('aria-invalid');
		for (const checkbox of canvas.getAllByRole('checkbox')) {
			await expect(checkbox).toHaveAttribute('aria-invalid', 'true');
		}
	}
}`,...P.parameters?.docs?.source},description:{story:"Inside a `Field.Root`, label, messages, `invalid` and `disabled` reach the group with nothing wired by hand.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	args: { 'aria-label': 'Lines written', 'aria-describedby': 'lobs-note', disabled: false },
	render: args => (
		<Field.Root disabled>
			<Field.Content>
				<Field.Label>Lines of business</Field.Label>
				<Field.Description>The lines this agency writes.</Field.Description>
			</Field.Content>
			<p id="lobs-note">Ask the principal before changing them.</p>
			<CheckboxGroup.Root {...args}>
				{LOBS.map(({ value, label }) => (
					<CheckboxGroup.Item key={value} value={value}>
						{label}
					</CheckboxGroup.Item>
				))}
			</CheckboxGroup.Root>
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const group = canvas.getByRole('group', { name: 'Lines written' });

		await expect(group).not.toHaveAttribute('aria-labelledby');
		await expect(group).toHaveAccessibleDescription(
			'The lines this agency writes. Ask the principal before changing them.'
		);
		for (const checkbox of canvas.getAllByRole('checkbox')) {
			await expect(checkbox).toBeEnabled();
		}
	}
}`,...F.parameters?.docs?.source},description:{story:"`aria-label` and `disabled={false}` on the group win over the field. Its own\n`aria-describedby` joins the field's messages instead of replacing them.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
	render: () => {
		const { control, handleSubmit } = useForm<{ lobs: string[] }>({
			mode: 'onBlur',
			defaultValues: { lobs: [] }
		});
		const [submitted, setSubmitted] = useState<string | null>(null);

		return (
			<form
				className="flex flex-col items-start gap-6"
				onSubmit={handleSubmit(data => setSubmitted(data.lobs.join(', ')))}>
				<Controller
					name="lobs"
					control={control}
					rules={{ validate: lobs => lobs.length > 0 || 'Select at least one line of business' }}
					render={({ field, fieldState }) => (
						<Field.Root invalid={fieldState.invalid} required>
							<Field.Label>Lines of business</Field.Label>
							<CheckboxGroup.Root
								controlRef={field.ref}
								value={field.value}
								onValueChange={field.onChange}
								onBlur={event => {
									if (event.currentTarget.contains(event.relatedTarget)) return;
									field.onBlur();
								}}>
								{LOBS.map(({ value, label }) => (
									<CheckboxGroup.Item key={value} value={value}>
										{label}
									</CheckboxGroup.Item>
								))}
							</CheckboxGroup.Root>
							<Field.Error errors={[fieldState.error]} />
						</Field.Root>
					)}
				/>
				<Button type="submit">Submit</Button>
				{submitted && <output className="text-sm">Submitted: {submitted}</output>}
			</form>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const group = canvas.getByRole('group', { name: /Lines of business/ });

		await userEvent.tab();
		await userEvent.tab();
		await expect(canvas.getByRole('checkbox', { name: 'Auto' })).toHaveFocus();
		await expect(group).not.toHaveAccessibleDescription();
		await userEvent.tab();
		await userEvent.tab();
		await expect(canvas.getByRole('button', { name: 'Submit' })).toHaveFocus();
		await expect(group).toHaveAccessibleDescription('Select at least one line of business');
		await userEvent.click(canvas.getByRole('checkbox', { name: 'Auto' }));
		await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
		await expect(await canvas.findByRole('status')).toHaveTextContent('auto');
	}
}`,...I.parameters?.docs?.source},description:{story:"Wired to react-hook-form through `Controller`. Tab moves the focus from one\ncheckbox to the next, so a plain `onBlur={field.onBlur}` would validate on\nevery step: report the blur only when the focus leaves the group, as\n`FormCheckboxGroup` does.",...I.parameters?.docs?.description}}}})))()}R();export{T as Controlled,S as Default,E as Disabled,O as DisabledItem,M as Horizontal,A as InForm,P as InsideField,F as InsideFieldOverridden,k as Invalid,N as ItemId,C as Keyboard,w as LabelledByHeading,j as LongLabel,D as ReadOnly,I as WithReactHookForm,L as __namedExportsOrder,b as default};