import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-YFWXnH3w.js";import{n,t as r}from"./runtime-DrI35A4S.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{n as a,t as o}from"./select-DEIwG8rM.js";import{n as s,t as c}from"./button-BVosWOWZ.js";import{n as l,t as u}from"./field-7UfU0bmQ.js";import{n as d,t as f}from"./modal-BC2LbqtJ.js";import{a as p,r as m,t as h}from"./index.esm-C5zFkWCo.js";import{n as g,t as _}from"./popover-CfidSo7B.js";var v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X;function Z(){return(Z=e((()=>{r(),v=t(),m(),a(),s(),l(),d(),g(),y=i(),n(),{expect:b,fn:x,screen:S,userEvent:C,waitFor:w,within:T}=__STORYBOOK_MODULE_TEST__,E=[{value:`AZ`,label:`Arizona`},{value:`CA`,label:`California`},{value:`FL`,label:`Florida`},{value:`GA`,label:`Georgia`},{value:`NY`,label:`New York`},{value:`TX`,label:`Texas`}],D=[{label:`North`,options:[{value:`AZ`,label:`Arizona`},{value:`MN`,label:`Minnesota`},{value:`FL`,label:`Florida`}]},{label:`West`,options:[{value:`CA`,label:`California`}]},{label:`South`,options:[{value:`TX`,label:`Texas`}]}],O={title:`Components/Select`,component:o.Root,subcomponents:{"Select.Trigger":o.Trigger,"Select.Content":o.Content,"Select.Item":o.Item,"Select.Group":o.Group,"Select.GroupLabel":o.GroupLabel,"Select.Separator":o.Separator},tags:[`autodocs`],parameters:{docs:{description:{component:"Select is a button that opens a list of options and shows the one picked.\nUse it for a pick from a short, known list, where typing would add nothing.\nFor a long list or one the user searches, use Combobox; for a handful of\noptions that should all stay visible, use RadioGroup. `Root` owns the picked\nvalue; `Trigger` is the closed field and `Content` the list of `Item`s."},story:{height:`320px`}}},decorators:[e=>y.jsx(`div`,{className:`w-148 max-w-full p-4`,children:y.jsx(e,{})})],argTypes:{size:{control:`inline-radio`,options:[`sm`,`md`,`lg`],description:"Control height of the trigger, matching `Input`. Set on `Select.Trigger`."},placeholder:{control:`text`,description:"Text the trigger shows while nothing is picked. Set on `Select.Trigger`."},disabled:{control:`boolean`,description:"Blocks the whole select. Defaults to the surrounding `Field.Root`."},required:{control:`boolean`,description:"Blocks a native form submission until something is picked. Defaults to the surrounding `Field.Root`."},onValueChange:{action:`valueChange`,description:`Called with the picked value.`}},args:{size:`md`,placeholder:`Select a state`},render:({size:e,placeholder:t,...n})=>y.jsxs(o.Root,{...n,children:[y.jsx(o.Trigger,{"aria-label":`State`,size:e,placeholder:t}),y.jsx(o.Content,{children:E.map(({value:e,label:t})=>y.jsx(o.Item,{value:e,children:t},e))})]})},k=async e=>{await C.click(e);let t=await S.findByRole(`listbox`);return await Promise.all(t.getAnimations().map(e=>e.finished)),t},A=async(e,t)=>{await C.click(T(e).getByRole(`option`,{name:t})),await w(()=>b(S.queryByRole(`listbox`)).not.toBeInTheDocument())},j=async()=>{await C.keyboard(`{Escape}`),await w(()=>b(S.queryByRole(`listbox`)).not.toBeInTheDocument())},M={args:{onValueChange:x()},play:async({args:e,canvasElement:t})=>{let n=T(t).getByRole(`combobox`,{name:`State`});await b(n).toHaveTextContent(`Select a state`);let r=await k(n),i=r.querySelector(`[data-slot=select-list]`);await b(r).toHaveAccessibleName(`Options`),await b(i.scrollHeight).toBe(i.clientHeight),await A(r,`Florida`),await w(()=>b(S.queryByRole(`listbox`)).not.toBeInTheDocument()),await b(n).toHaveTextContent(`Florida`),await b(e.onValueChange).toHaveBeenLastCalledWith(`FL`)}},N={render:()=>y.jsx(`div`,{className:`w-full`,children:y.jsxs(u.Root,{invalid:!0,required:!0,children:[y.jsx(u.Label,{children:`State`}),y.jsxs(o.Root,{children:[y.jsx(o.Trigger,{placeholder:`Select a state`}),y.jsx(o.Content,{children:E.map(({value:e,label:t})=>y.jsx(o.Item,{value:e,children:t},e))})]}),y.jsx(u.Description,{children:`Where the risk is located.`}),y.jsx(u.Error,{errors:[{message:`Choose a state`}]})]})}),play:async({canvasElement:e})=>{let t=T(e).getByRole(`combobox`,{name:/State/});await b(t).toHaveAttribute(`aria-invalid`,`true`),await b(t).toHaveAccessibleDescription(/located.*Choose a state|Choose a state.*located/),await b(t).toHaveStyle({borderColor:`rgb(217, 38, 38)`});let n=await k(t);await b(n).toHaveAccessibleName(/State/),await j()}},P={render:()=>y.jsx(`div`,{className:`w-full`,children:y.jsx(u.Root,{children:y.jsxs(o.Root,{children:[y.jsx(o.Trigger,{"aria-label":`State`,placeholder:`Select a state`}),y.jsx(o.Content,{children:E.map(({value:e,label:t})=>y.jsx(o.Item,{value:e,children:t},e))})]})})}),play:async({canvasElement:e})=>{let t=await k(T(e).getByRole(`combobox`,{name:`State`}));await b(t).toHaveAccessibleName(`Options`),await j()}},F={args:{onValueChange:x()},render:e=>y.jsxs(o.Root,{...e,children:[y.jsx(o.Trigger,{"aria-label":`State`,placeholder:`Select a state`}),y.jsx(o.Content,{children:E.map(({value:e,label:t})=>y.jsx(o.Item,{value:e,disabled:e===`FL`,children:t},e))})]}),play:async({args:e,canvasElement:t})=>{let n=await k(T(t).getByRole(`combobox`,{name:`State`}));await b(T(n).getByRole(`option`,{name:`Florida`})).toHaveAttribute(`aria-disabled`,`true`),await C.click(T(n).getByRole(`option`,{name:`Florida`})),await b(e.onValueChange).not.toHaveBeenCalled(),T(n).getByRole(`option`,{name:`California`}).focus(),await C.keyboard(`{ArrowDown}`),await b(T(n).getByRole(`option`,{name:`Georgia`})).toHaveFocus(),await j()}},I={render:()=>{let[e,t]=v.useState(`CA`);return y.jsxs(`div`,{className:`flex w-full flex-col items-start gap-6`,children:[y.jsxs(`div`,{className:`flex gap-3`,children:[y.jsx(c,{variant:`secondary`,size:`sm`,onClick:()=>t(``),children:`Clear`}),y.jsx(c,{variant:`secondary`,size:`sm`,onClick:()=>t(`NY`),children:`Choose New York`})]}),y.jsx(`div`,{className:`w-full`,children:y.jsxs(o.Root,{value:e,onValueChange:t,children:[y.jsx(o.Trigger,{"aria-label":`State`,placeholder:`Select a state`}),y.jsx(o.Content,{children:E.map(({value:e,label:t})=>y.jsx(o.Item,{value:e,children:t},e))})]})}),y.jsxs(`output`,{className:`text-sm`,children:[`Selected: `,e||`none`]})]})},play:async({canvasElement:e})=>{let t=T(e),n=t.getByRole(`combobox`,{name:`State`});await C.click(t.getByRole(`button`,{name:`Choose New York`})),await b(n).toHaveTextContent(`New York`),await C.click(t.getByRole(`button`,{name:`Clear`})),await b(n).toHaveTextContent(`Select a state`),await b(t.getByRole(`status`)).toHaveTextContent(`Selected: none`)}},L={render:()=>{let[e,t]=v.useState(null);return y.jsxs(`form`,{className:`flex w-full flex-col items-start gap-6`,onSubmit:e=>{e.preventDefault(),t(String(new FormData(e.currentTarget).get(`state`)))},children:[y.jsx(`div`,{className:`w-full`,children:y.jsxs(o.Root,{name:`state`,required:!0,children:[y.jsx(o.Trigger,{"aria-label":`State`,placeholder:`Select a state`}),y.jsx(o.Content,{children:E.map(({value:e,label:t})=>y.jsx(o.Item,{value:e,children:t},e))})]})}),y.jsx(c,{type:`submit`,children:`Submit`}),e&&y.jsxs(`output`,{className:`text-sm`,children:[`Submitted: `,e]})]})},play:async({canvasElement:e})=>{let t=T(e),n=e.querySelector(`form`);await b(n.checkValidity()).toBe(!1);let r=await k(t.getByRole(`combobox`,{name:`State`}));await A(r,`Georgia`),await b(n.checkValidity()).toBe(!0),await C.click(t.getByRole(`button`,{name:`Submit`})),await b(await t.findByRole(`status`)).toHaveTextContent(`Submitted: GA`)}},R={render:()=>{let{control:e,handleSubmit:t}=p({defaultValues:{state:``}}),[n,r]=v.useState(null);return y.jsxs(`form`,{noValidate:!0,className:`flex w-full flex-col items-start gap-6`,onSubmit:t(e=>r(e.state)),children:[y.jsx(h,{name:`state`,control:e,rules:{required:`Choose a state`},render:({field:e,fieldState:t})=>y.jsxs(u.Root,{invalid:t.invalid,required:!0,className:`w-full`,children:[y.jsx(u.Label,{children:`State`}),y.jsxs(o.Root,{value:e.value,onValueChange:e.onChange,children:[y.jsx(o.Trigger,{ref:e.ref,onBlur:e.onBlur,placeholder:`Select a state`}),y.jsx(o.Content,{children:E.map(({value:e,label:t})=>y.jsx(o.Item,{value:e,children:t},e))})]}),y.jsx(u.Error,{errors:[t.error]})]})}),y.jsx(c,{type:`submit`,children:`Submit`}),n&&y.jsxs(`output`,{className:`text-sm`,children:[`Submitted: `,n]})]})},play:async({canvasElement:e})=>{let t=T(e),n=t.getByRole(`combobox`,{name:/State/});await C.click(t.getByRole(`button`,{name:`Submit`})),await w(()=>b(n).toHaveFocus()),await w(()=>b(n).toHaveAccessibleDescription(`Choose a state`));let r=await k(n);await A(r,`Arizona`),await C.click(t.getByRole(`button`,{name:`Submit`})),await b(await t.findByRole(`status`)).toHaveTextContent(`Submitted: AZ`)}},z={render:()=>y.jsx(`div`,{className:`w-60`,children:y.jsxs(o.Root,{defaultValue:`ho3`,children:[y.jsx(o.Trigger,{"aria-label":`Policy form`}),y.jsx(o.Content,{children:[{value:`ho3`,label:`Homeowners HO-3, special form, including dwelling and contents`},{value:`ho6`,label:`Condo unit owners HO-6`}].map(({value:e,label:t})=>y.jsx(o.Item,{value:e,children:t},e))})]})}),play:async({canvasElement:e})=>{let t=T(e).getByRole(`combobox`,{name:`Policy form`}),n=t.querySelector(`[data-slot=select-value]`);await b(t.getBoundingClientRect().height).toBe(40),await w(()=>b(n.scrollWidth).toBeGreaterThan(n.clientWidth))}},B=`Alabama.Alaska.Arizona.Arkansas.California.Colorado.Connecticut.Delaware.Florida.Georgia.Hawaii.Idaho.Illinois.Indiana.Iowa.Kansas.Kentucky.Louisiana.Maine.Maryland.Massachusetts.Michigan.Minnesota.Mississippi.Missouri.Montana.Nebraska.Nevada.New Hampshire.New Jersey.New Mexico.New York.North Carolina.North Dakota.Ohio.Oklahoma.Oregon.Pennsylvania.Rhode Island.South Carolina.South Dakota.Tennessee.Texas.Utah.Vermont.Virginia.Washington.West Virginia.Wisconsin.Wyoming`.split(`.`).map(e=>({value:e,label:e})),V={args:{defaultValue:`Ohio`},parameters:{docs:{story:{height:`400px`}}},render:e=>y.jsxs(o.Root,{...e,children:[y.jsx(o.Trigger,{"aria-label":`State`,placeholder:`Select a state`}),y.jsx(o.Content,{children:B.map(({value:e,label:t})=>y.jsx(o.Item,{value:e,children:t},e))})]}),play:async({canvasElement:e})=>{let t=T(e).getByRole(`combobox`,{name:`State`}),n=await k(t),r=T(n).getByRole(`option`,{name:`Ohio`}),i=n.querySelector(`[data-slot=select-list]`),a=t.getBoundingClientRect(),o=n.getBoundingClientRect();await b(Math.round(o.width)).toBe(Math.round(a.width)),await b(Math.round(o.left)).toBe(Math.round(a.left)),await b(Math.round(o.top-a.bottom)).toBe(8),await b(i.scrollHeight).toBeGreaterThan(i.clientHeight),await b(r).toHaveAttribute(`aria-selected`,`true`),await w(()=>{b(n.querySelector(`[data-slot=select-scroll-up]`)).not.toBeNull(),b(n.querySelector(`[data-slot=select-scroll-down]`)).not.toBeNull()}),await w(()=>{let e=r.getBoundingClientRect(),t=i.getBoundingClientRect();b(e.top).toBeGreaterThanOrEqual(t.top),b(e.bottom).toBeLessThanOrEqual(t.bottom)}),await j()}},H={parameters:{docs:{story:{height:`360px`}}},render:()=>y.jsxs(`div`,{className:`grid w-full grid-cols-2 gap-6`,children:[y.jsxs(o.Root,{defaultValue:`FL`,children:[y.jsx(o.Trigger,{"aria-label":`Region`}),y.jsx(o.Content,{children:D.map((e,t)=>y.jsxs(v.Fragment,{children:[t>0&&y.jsx(o.Separator,{}),y.jsxs(o.Group,{children:[y.jsx(o.GroupLabel,{children:e.label}),e.options.map(({value:e,label:t})=>y.jsx(o.Item,{value:e,children:t},e))]})]},e.label))})]}),y.jsxs(o.Root,{defaultValue:`CA`,children:[y.jsx(o.Trigger,{"aria-label":`Recent state`}),y.jsx(o.Content,{children:y.jsxs(o.Group,{children:[y.jsx(o.GroupLabel,{children:`Recently used`}),E.slice(0,3).map(({value:e,label:t})=>y.jsx(o.Item,{value:e,children:t},e))]})})]})]}),play:async({canvasElement:e})=>{let t=await k(T(e).getByRole(`combobox`,{name:`Region`}));await b(T(t).getAllByRole(`group`)).toHaveLength(3),await b(T(T(t).getByRole(`group`,{name:`North`})).getByRole(`option`,{name:`Florida`})).toHaveAttribute(`aria-selected`,`true`),await j()}},U={render:()=>y.jsxs(o.Root,{defaultValue:`CA`,children:[y.jsx(o.Trigger,{"aria-label":`State`}),y.jsx(o.Content,{children:E.map(({value:e,label:t})=>y.jsx(o.Item,{value:e,trailing:e,children:t},e))})]}),play:async({canvasElement:e})=>{let t=T(e).getByRole(`combobox`,{name:`State`}),n=await k(t);await b(T(n).getByRole(`option`,{name:/Texas/})).toHaveTextContent(`TX`),await A(n,/Texas/),await w(()=>b(t).toHaveTextContent(/^Texas$/))}},W={parameters:{docs:{story:{height:`360px`}}},render:()=>y.jsx(`div`,{className:`pt-24`,children:y.jsxs(o.Root,{defaultValue:`FL`,children:[y.jsx(o.Trigger,{"aria-label":`State`}),y.jsx(o.Content,{position:`item-aligned`,children:E.map(({value:e,label:t})=>y.jsx(o.Item,{value:e,children:t},e))})]})}),play:async({canvasElement:e})=>{let t=T(e).getByRole(`combobox`,{name:`State`}),n=await k(t),r=t.getBoundingClientRect();await w(()=>{let e=T(n).getByRole(`option`,{name:`Florida`}).getBoundingClientRect();b(e.top).toBeLessThan(r.bottom),b(e.bottom).toBeGreaterThan(r.top)}),await j()}},G={render:()=>y.jsxs(`div`,{className:`grid w-full grid-cols-2 gap-6`,children:[[[`Placeholder`,{}],[`Filled`,{defaultValue:`TX`}],[`Disabled`,{defaultValue:`TX`,disabled:!0}]].map(([e,t])=>y.jsxs(`div`,{className:`flex flex-col gap-2`,children:[y.jsx(`span`,{className:`text-xs text-text-input-placeholder`,children:e}),y.jsxs(o.Root,{...t,children:[y.jsx(o.Trigger,{"aria-label":e,placeholder:`Select a state`}),y.jsx(o.Content,{children:E.map(({value:e,label:t})=>y.jsx(o.Item,{value:e,children:t},e))})]})]},e)),y.jsxs(`div`,{className:`flex flex-col gap-2`,children:[y.jsx(`span`,{className:`text-xs text-text-input-placeholder`,children:`Invalid`}),y.jsxs(o.Root,{children:[y.jsx(o.Trigger,{"aria-label":`Invalid`,"aria-invalid":!0,placeholder:`Select a state`}),y.jsx(o.Content,{children:E.map(({value:e,label:t})=>y.jsx(o.Item,{value:e,children:t},e))})]})]})]})},K={tags:[`!dev`,`!autodocs`,`!manifest`],args:{defaultValue:`CA`,onValueChange:x()},play:async({args:e,canvasElement:t})=>{let n=T(t).getByRole(`combobox`,{name:`State`}),r=`rgb(45, 48, 57)`;await C.tab(),await b(n).toHaveFocus(),await w(()=>b(n).toHaveStyle({borderColor:r})),await C.keyboard(`{ArrowDown}`);let i=await S.findByRole(`listbox`);await w(()=>b(T(i).getByRole(`option`,{name:`California`})).toHaveFocus()),await b(n).toHaveStyle({borderColor:r}),await C.keyboard(`{ArrowDown}{Enter}`),await w(()=>b(S.queryByRole(`listbox`)).not.toBeInTheDocument()),await b(n).toHaveTextContent(`Florida`),await b(e.onValueChange).toHaveBeenLastCalledWith(`FL`),await b(n).toHaveFocus(),await C.keyboard(`{Enter}`),await S.findByRole(`listbox`),await C.keyboard(`{Escape}`),await w(()=>b(S.queryByRole(`listbox`)).not.toBeInTheDocument()),await b(n).toHaveTextContent(`Florida`),await b(n).toHaveFocus()}},q={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>{let[e,t]=v.useState(null);return y.jsxs(`form`,{className:`flex w-full flex-col items-start gap-6`,onSubmit:e=>{e.preventDefault(),t(String(new FormData(e.currentTarget).get(`state`)))},children:[y.jsx(`div`,{className:`w-full`,children:y.jsxs(o.Root,{name:`state`,defaultValue:`CA`,children:[y.jsx(o.Trigger,{"aria-label":`State`}),y.jsx(o.Content,{children:E.map(({value:e,label:t})=>y.jsx(o.Item,{value:e,children:t},e))})]})}),y.jsxs(`div`,{className:`flex gap-3`,children:[y.jsx(c,{type:`reset`,variant:`secondary`,children:`Reset`}),y.jsx(c,{type:`submit`,children:`Submit`})]}),e&&y.jsxs(`output`,{className:`text-sm`,children:[`Submitted: `,e]})]})},play:async({canvasElement:e})=>{let t=T(e),n=t.getByRole(`combobox`,{name:`State`}),r=await k(n);await A(r,`Georgia`),await b(n).toHaveTextContent(`Georgia`),await C.click(t.getByRole(`button`,{name:`Reset`})),await w(()=>b(n).toHaveTextContent(`California`)),await C.click(t.getByRole(`button`,{name:`Submit`})),await b(await t.findByRole(`status`)).toHaveTextContent(`Submitted: CA`)}},J={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>y.jsxs(f.Root,{children:[y.jsx(f.Trigger,{asChild:!0,children:y.jsx(c,{variant:`secondary`,children:`Edit address`})}),y.jsxs(f.Content,{children:[y.jsx(f.Title,{children:`Edit address`}),y.jsx(f.Body,{children:y.jsxs(o.Root,{children:[y.jsx(o.Trigger,{"aria-label":`State`}),y.jsx(o.Content,{children:E.map(({value:e,label:t})=>y.jsx(o.Item,{value:e,children:t},e))})]})})]})]}),play:async({canvasElement:e})=>{let t=T(document.body);await C.click(T(e).getByRole(`button`,{name:`Edit address`}));let n=await t.findByRole(`dialog`,{name:`Edit address`}),r=T(n).getByRole(`combobox`,{name:`State`}),i=await k(r);await w(()=>b(i).toContainElement(document.activeElement)),await C.keyboard(`{Escape}`),await w(()=>b(t.queryByRole(`listbox`)).not.toBeInTheDocument()),await b(n).toHaveAttribute(`data-state`,`open`),await C.click(T(await k(r)).getByRole(`option`,{name:`California`})),await w(()=>b(t.queryByRole(`listbox`)).not.toBeInTheDocument()),r.focus(),await C.keyboard(`{ArrowDown}`);let a=await t.findByRole(`listbox`);await w(()=>b(T(a).getByRole(`option`,{name:`California`})).toHaveFocus()),await C.keyboard(`{ArrowDown}`),await b(T(a).getByRole(`option`,{name:`Florida`})).toHaveFocus(),await C.keyboard(`{Escape}`),await w(()=>b(t.queryByRole(`listbox`)).not.toBeInTheDocument()),await b(n).toHaveAttribute(`data-state`,`open`),await C.keyboard(`{Escape}`),await w(()=>b(n).toHaveAttribute(`data-state`,`closed`))}},Y={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>y.jsxs(_.Root,{children:[y.jsx(_.Trigger,{asChild:!0,children:y.jsx(c,{variant:`secondary`,children:`Filter`})}),y.jsx(_.Content,{className:`w-72`,children:y.jsxs(o.Root,{children:[y.jsx(o.Trigger,{"aria-label":`State`,placeholder:`Any state`}),y.jsx(o.Content,{children:E.map(({value:e,label:t})=>y.jsx(o.Item,{value:e,children:t},e))})]})})]}),play:async({canvasElement:e})=>{let t=T(document.body),n=T(e).getByRole(`button`,{name:`Filter`});await C.click(n);let r=await t.findByRole(`combobox`,{name:`State`}),i=await k(r);await w(()=>b(i).toContainElement(document.activeElement)),await C.keyboard(`{Escape}`),await w(()=>b(t.queryByRole(`listbox`)).not.toBeInTheDocument()),await b(r.closest(`[data-slot=popover-content]`)).toHaveAttribute(`data-state`,`open`),await C.keyboard(`{Escape}`),await w(()=>b(t.queryByRole(`combobox`,{name:`State`})).not.toBeInTheDocument())}},X=[`Default`,`InsideField`,`InsideFieldWithoutLabel`,`DisabledItem`,`Controlled`,`InForm`,`WithReactHookForm`,`LongLabel`,`ManyItems`,`Sections`,`TrailingText`,`OpensOnPickedOption`,`AllStates`,`Keyboard`,`FormReset`,`InsideModal`,`InsidePopover`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	args: { onValueChange: fn() },
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const trigger = canvas.getByRole('combobox', { name: 'State' });

		await expect(trigger).toHaveTextContent('Select a state');

		const list = await open(trigger);
		const viewport = list.querySelector<HTMLElement>('[data-slot=select-list]')!;
		await expect(list).toHaveAccessibleName('Options');
		await expect(viewport.scrollHeight).toBe(viewport.clientHeight);
		await pick(list, 'Florida');

		await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
		await expect(trigger).toHaveTextContent('Florida');
		await expect(args.onValueChange).toHaveBeenLastCalledWith('FL');
	}
}`,...M.parameters?.docs?.source},description:{story:``,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="w-full">
			<Field.Root invalid required>
				<Field.Label>State</Field.Label>
				<Select.Root>
					<Select.Trigger placeholder="Select a state" />
					<Select.Content>
						{STATES.map(({ value, label }) => (
							<Select.Item key={value} value={value}>
								{label}
							</Select.Item>
						))}
					</Select.Content>
				</Select.Root>
				<Field.Description>Where the risk is located.</Field.Description>
				<Field.Error errors={[{ message: 'Choose a state' }]} />
			</Field.Root>
		</div>
	),
	play: async ({ canvasElement }) => {
		const trigger = within(canvasElement).getByRole('combobox', { name: /State/ });

		await expect(trigger).toHaveAttribute('aria-invalid', 'true');
		await expect(trigger).toHaveAccessibleDescription(
			/located.*Choose a state|Choose a state.*located/
		);
		await expect(trigger).toHaveStyle({ borderColor: 'rgb(217, 38, 38)' });
		const list = await open(trigger);
		await expect(list).toHaveAccessibleName(/State/);
		await close();
	}
}`,...N.parameters?.docs?.source},description:{story:"Inside a `Field.Root`, the label, description, error, `invalid` and\n`required` reach the trigger with nothing wired by hand.",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="w-full">
			<Field.Root>
				<Select.Root>
					<Select.Trigger aria-label="State" placeholder="Select a state" />
					<Select.Content>
						{STATES.map(({ value, label }) => (
							<Select.Item key={value} value={value}>
								{label}
							</Select.Item>
						))}
					</Select.Content>
				</Select.Root>
			</Field.Root>
		</div>
	),
	play: async ({ canvasElement }) => {
		const list = await open(within(canvasElement).getByRole('combobox', { name: 'State' }));
		await expect(list).toHaveAccessibleName('Options');
		await close();
	}
}`,...P.parameters?.docs?.source},description:{story:"A `Field.Root` without a `Field.Label` still gives the list a name.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	args: { onValueChange: fn() },
	render: args => (
		<Select.Root {...args}>
			<Select.Trigger aria-label="State" placeholder="Select a state" />
			<Select.Content>
				{STATES.map(({ value, label }) => (
					<Select.Item key={value} value={value} disabled={value === 'FL'}>
						{label}
					</Select.Item>
				))}
			</Select.Content>
		</Select.Root>
	),
	play: async ({ args, canvasElement }) => {
		const list = await open(within(canvasElement).getByRole('combobox', { name: 'State' }));

		await expect(within(list).getByRole('option', { name: 'Florida' })).toHaveAttribute(
			'aria-disabled',
			'true'
		);
		await userEvent.click(within(list).getByRole('option', { name: 'Florida' }));
		await expect(args.onValueChange).not.toHaveBeenCalled();
		within(list).getByRole('option', { name: 'California' }).focus();
		await userEvent.keyboard('{ArrowDown}');
		await expect(within(list).getByRole('option', { name: 'Georgia' })).toHaveFocus();
		await close();
	}
}`,...F.parameters?.docs?.source},description:{story:"`disabled` on one item leaves the rest selectable. It is announced as\ndisabled, a press does not pick it, and the arrow keys skip it.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [state, setState] = useState('CA');

		return (
			<div className="flex w-full flex-col items-start gap-6">
				<div className="flex gap-3">
					<Button variant="secondary" size="sm" onClick={() => setState('')}>
						Clear
					</Button>
					<Button variant="secondary" size="sm" onClick={() => setState('NY')}>
						Choose New York
					</Button>
				</div>
				<div className="w-full">
					<Select.Root value={state} onValueChange={setState}>
						<Select.Trigger aria-label="State" placeholder="Select a state" />
						<Select.Content>
							{STATES.map(({ value, label }) => (
								<Select.Item key={value} value={value}>
									{label}
								</Select.Item>
							))}
						</Select.Content>
					</Select.Root>
				</div>
				<output className="text-sm">Selected: {state || 'none'}</output>
			</div>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const trigger = canvas.getByRole('combobox', { name: 'State' });

		await userEvent.click(canvas.getByRole('button', { name: 'Choose New York' }));
		await expect(trigger).toHaveTextContent('New York');
		await userEvent.click(canvas.getByRole('button', { name: 'Clear' }));
		await expect(trigger).toHaveTextContent('Select a state');
		await expect(canvas.getByRole('status')).toHaveTextContent('Selected: none');
	}
}`,...I.parameters?.docs?.source},description:{story:``,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [submitted, setSubmitted] = useState<string | null>(null);

		return (
			<form
				className="flex w-full flex-col items-start gap-6"
				onSubmit={event => {
					event.preventDefault();
					setSubmitted(String(new FormData(event.currentTarget).get('state')));
				}}>
				<div className="w-full">
					<Select.Root name="state" required>
						<Select.Trigger aria-label="State" placeholder="Select a state" />
						<Select.Content>
							{STATES.map(({ value, label }) => (
								<Select.Item key={value} value={value}>
									{label}
								</Select.Item>
							))}
						</Select.Content>
					</Select.Root>
				</div>
				<Button type="submit">Submit</Button>
				{submitted && <output className="text-sm">Submitted: {submitted}</output>}
			</form>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const form = canvasElement.querySelector('form')!;

		await expect(form.checkValidity()).toBe(false);

		const list = await open(canvas.getByRole('combobox', { name: 'State' }));
		await pick(list, 'Georgia');
		await expect(form.checkValidity()).toBe(true);
		await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
		await expect(await canvas.findByRole('status')).toHaveTextContent('Submitted: GA');
	}
}`,...L.parameters?.docs?.source},description:{story:"With `name`, the form submits `name=value`, and `required` blocks the\nsubmission until something is picked.",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
	render: () => {
		const { control, handleSubmit } = useForm<{ state: string }>({
			defaultValues: { state: '' }
		});
		const [submitted, setSubmitted] = useState<string | null>(null);

		return (
			<form
				noValidate
				className="flex w-full flex-col items-start gap-6"
				onSubmit={handleSubmit(data => setSubmitted(data.state))}>
				<Controller
					name="state"
					control={control}
					rules={{ required: 'Choose a state' }}
					render={({ field, fieldState }) => (
						<Field.Root invalid={fieldState.invalid} required className="w-full">
							<Field.Label>State</Field.Label>
							<Select.Root value={field.value} onValueChange={field.onChange}>
								<Select.Trigger
									ref={field.ref}
									onBlur={field.onBlur}
									placeholder="Select a state"
								/>
								<Select.Content>
									{STATES.map(({ value, label }) => (
										<Select.Item key={value} value={value}>
											{label}
										</Select.Item>
									))}
								</Select.Content>
							</Select.Root>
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
		const trigger = canvas.getByRole('combobox', { name: /State/ });

		await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
		await waitFor(() => expect(trigger).toHaveFocus());
		await waitFor(() => expect(trigger).toHaveAccessibleDescription('Choose a state'));

		const list = await open(trigger);
		await pick(list, 'Arizona');
		await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
		await expect(await canvas.findByRole('status')).toHaveTextContent('Submitted: AZ');
	}
}`,...R.parameters?.docs?.source},description:{story:"With react-hook-form, wire the select through `Controller` and put\n`field.ref` on the trigger, so a failed submit focuses it.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
	render: () => {
		const items = [
			{ value: 'ho3', label: 'Homeowners HO-3, special form, including dwelling and contents' },
			{ value: 'ho6', label: 'Condo unit owners HO-6' }
		];

		return (
			<div className="w-60">
				<Select.Root defaultValue="ho3">
					<Select.Trigger aria-label="Policy form" />
					<Select.Content>
						{items.map(({ value, label }) => (
							<Select.Item key={value} value={value}>
								{label}
							</Select.Item>
						))}
					</Select.Content>
				</Select.Root>
			</div>
		);
	},
	play: async ({ canvasElement }) => {
		const trigger = within(canvasElement).getByRole('combobox', { name: 'Policy form' });
		const value = trigger.querySelector('[data-slot=select-value]')!;

		await expect(trigger.getBoundingClientRect().height).toBe(40);
		await waitFor(() => expect(value.scrollWidth).toBeGreaterThan(value.clientWidth));
	}
}`,...z.parameters?.docs?.source},description:{story:`A long option label is cut with an ellipsis in the trigger and in its row,
and the chevron keeps its place.`,...z.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
	args: { defaultValue: 'Ohio' },
	parameters: { docs: { story: { height: '400px' } } },
	render: args => (
		<Select.Root {...args}>
			<Select.Trigger aria-label="State" placeholder="Select a state" />
			<Select.Content>
				{US_STATES.map(({ value, label }) => (
					<Select.Item key={value} value={value}>
						{label}
					</Select.Item>
				))}
			</Select.Content>
		</Select.Root>
	),
	play: async ({ canvasElement }) => {
		const trigger = within(canvasElement).getByRole('combobox', { name: 'State' });
		const list = await open(trigger);
		const picked = within(list).getByRole('option', { name: 'Ohio' });
		const viewport = list.querySelector<HTMLElement>('[data-slot=select-list]')!;
		const box = trigger.getBoundingClientRect();
		const panel = list.getBoundingClientRect();

		await expect(Math.round(panel.width)).toBe(Math.round(box.width));
		await expect(Math.round(panel.left)).toBe(Math.round(box.left));
		await expect(Math.round(panel.top - box.bottom)).toBe(8);
		await expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight);
		await expect(picked).toHaveAttribute('aria-selected', 'true');
		await waitFor(() => {
			expect(list.querySelector('[data-slot=select-scroll-up]')).not.toBeNull();
			expect(list.querySelector('[data-slot=select-scroll-down]')).not.toBeNull();
		});
		await waitFor(() => {
			const row = picked.getBoundingClientRect();
			const view = viewport.getBoundingClientRect();
			expect(row.top).toBeGreaterThanOrEqual(view.top);
			expect(row.bottom).toBeLessThanOrEqual(view.bottom);
		});
		await close();
	}
}`,...V.parameters?.docs?.source},description:{story:`With more options than fit, the list stops at six rows and scrolls, with an
arrow at each end while there is more to see, and it opens with the picked
option in view. It matches the trigger's width and opens 8px below it. Past
a few dozen options, or when
people know what they are looking for, a Combobox lets them type instead.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
	parameters: { docs: { story: { height: '360px' } } },
	render: () => (
		<div className="grid w-full grid-cols-2 gap-6">
			<Select.Root defaultValue="FL">
				<Select.Trigger aria-label="Region" />
				<Select.Content>
					{REGIONS.map((region, index) => (
						<Fragment key={region.label}>
							{index > 0 && <Select.Separator />}
							<Select.Group>
								<Select.GroupLabel>{region.label}</Select.GroupLabel>
								{region.options.map(({ value, label }) => (
									<Select.Item key={value} value={value}>
										{label}
									</Select.Item>
								))}
							</Select.Group>
						</Fragment>
					))}
				</Select.Content>
			</Select.Root>
			<Select.Root defaultValue="CA">
				<Select.Trigger aria-label="Recent state" />
				<Select.Content>
					<Select.Group>
						<Select.GroupLabel>Recently used</Select.GroupLabel>
						{STATES.slice(0, 3).map(({ value, label }) => (
							<Select.Item key={value} value={value}>
								{label}
							</Select.Item>
						))}
					</Select.Group>
				</Select.Content>
			</Select.Root>
		</div>
	),
	play: async ({ canvasElement }) => {
		const list = await open(within(canvasElement).getByRole('combobox', { name: 'Region' }));

		await expect(within(list).getAllByRole('group')).toHaveLength(3);
		await expect(
			within(within(list).getByRole('group', { name: 'North' })).getByRole('option', {
				name: 'Florida'
			})
		).toHaveAttribute('aria-selected', 'true');
		await close();
	}
}`,...H.parameters?.docs?.source},description:{story:"Options grouped into sections: each `Group` has a `GroupLabel` as heading,\nwith a `Separator` between groups. A single group can carry a heading too.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Select.Root defaultValue="CA">
			<Select.Trigger aria-label="State" />
			<Select.Content>
				{STATES.map(({ value, label }) => (
					<Select.Item key={value} value={value} trailing={value}>
						{label}
					</Select.Item>
				))}
			</Select.Content>
		</Select.Root>
	),
	play: async ({ canvasElement }) => {
		const trigger = within(canvasElement).getByRole('combobox', { name: 'State' });
		const list = await open(trigger);

		await expect(within(list).getByRole('option', { name: /Texas/ })).toHaveTextContent('TX');
		await pick(list, /Texas/);
		await waitFor(() => expect(trigger).toHaveTextContent(/^Texas$/));
	}
}`,...U.parameters?.docs?.source},description:{story:"`trailing` puts short text at the end of a row, such as a code. It stays in\nthe list: the trigger shows only the label.",...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
	parameters: { docs: { story: { height: '360px' } } },
	render: () => (
		<div className="pt-24">
			<Select.Root defaultValue="FL">
				<Select.Trigger aria-label="State" />
				<Select.Content position="item-aligned">
					{STATES.map(({ value, label }) => (
						<Select.Item key={value} value={value}>
							{label}
						</Select.Item>
					))}
				</Select.Content>
			</Select.Root>
		</div>
	),
	play: async ({ canvasElement }) => {
		const trigger = within(canvasElement).getByRole('combobox', { name: 'State' });
		const list = await open(trigger);
		const box = trigger.getBoundingClientRect();

		await waitFor(() => {
			const row = within(list).getByRole('option', { name: 'Florida' }).getBoundingClientRect();
			expect(row.top).toBeLessThan(box.bottom);
			expect(row.bottom).toBeGreaterThan(box.top);
		});
		await close();
	}
}`,...W.parameters?.docs?.source},description:{story:'`position="item-aligned"` on `Content` opens the list over the trigger, with\nthe picked option on top of it, instead of below.',...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="grid w-full grid-cols-2 gap-6">
			{(
				[
					['Placeholder', {}],
					['Filled', { defaultValue: 'TX' }],
					['Disabled', { defaultValue: 'TX', disabled: true }]
				] as const
			).map(([title, props]) => (
				<div key={title} className="flex flex-col gap-2">
					<span className="text-xs text-text-input-placeholder">{title}</span>
					<Select.Root {...props}>
						<Select.Trigger aria-label={title} placeholder="Select a state" />
						<Select.Content>
							{STATES.map(({ value, label }) => (
								<Select.Item key={value} value={value}>
									{label}
								</Select.Item>
							))}
						</Select.Content>
					</Select.Root>
				</div>
			))}
			<div className="flex flex-col gap-2">
				<span className="text-xs text-text-input-placeholder">Invalid</span>
				<Select.Root>
					<Select.Trigger aria-label="Invalid" aria-invalid placeholder="Select a state" />
					<Select.Content>
						{STATES.map(({ value, label }) => (
							<Select.Item key={value} value={value}>
								{label}
							</Select.Item>
						))}
					</Select.Content>
				</Select.Root>
			</div>
		</div>
	)
}`,...G.parameters?.docs?.source},description:{story:`Every state of the trigger side by side, for checking against the design.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	args: { defaultValue: 'CA', onValueChange: fn() },
	play: async ({ args, canvasElement }) => {
		const trigger = within(canvasElement).getByRole('combobox', { name: 'State' });
		const focusBorder = 'rgb(45, 48, 57)';

		await userEvent.tab();
		await expect(trigger).toHaveFocus();
		await waitFor(() => expect(trigger).toHaveStyle({ borderColor: focusBorder }));
		await userEvent.keyboard('{ArrowDown}');
		const list = await screen.findByRole('listbox');
		await waitFor(() =>
			expect(within(list).getByRole('option', { name: 'California' })).toHaveFocus()
		);
		await expect(trigger).toHaveStyle({ borderColor: focusBorder });
		await userEvent.keyboard('{ArrowDown}{Enter}');
		await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
		await expect(trigger).toHaveTextContent('Florida');
		await expect(args.onValueChange).toHaveBeenLastCalledWith('FL');
		await expect(trigger).toHaveFocus();

		await userEvent.keyboard('{Enter}');
		await screen.findByRole('listbox');
		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
		await expect(trigger).toHaveTextContent('Florida');
		await expect(trigger).toHaveFocus();
	}
}`,...K.parameters?.docs?.source},description:{story:`Enter, Space or the arrow keys open the list; the arrows move, Enter picks
and Escape closes it, handing focus back to the trigger. The trigger keeps
its focus ring while the options hold the focus.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	render: () => {
		const [submitted, setSubmitted] = useState<string | null>(null);

		return (
			<form
				className="flex w-full flex-col items-start gap-6"
				onSubmit={event => {
					event.preventDefault();
					setSubmitted(String(new FormData(event.currentTarget).get('state')));
				}}>
				<div className="w-full">
					<Select.Root name="state" defaultValue="CA">
						<Select.Trigger aria-label="State" />
						<Select.Content>
							{STATES.map(({ value, label }) => (
								<Select.Item key={value} value={value}>
									{label}
								</Select.Item>
							))}
						</Select.Content>
					</Select.Root>
				</div>
				<div className="flex gap-3">
					<Button type="reset" variant="secondary">
						Reset
					</Button>
					<Button type="submit">Submit</Button>
				</div>
				{submitted && <output className="text-sm">Submitted: {submitted}</output>}
			</form>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const trigger = canvas.getByRole('combobox', { name: 'State' });

		const list = await open(trigger);
		await pick(list, 'Georgia');
		await expect(trigger).toHaveTextContent('Georgia');
		await userEvent.click(canvas.getByRole('button', { name: 'Reset' }));
		await waitFor(() => expect(trigger).toHaveTextContent('California'));
		await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
		await expect(await canvas.findByRole('status')).toHaveTextContent('Submitted: CA');
	}
}`,...q.parameters?.docs?.source},description:{story:"A native form reset puts an uncontrolled select back on its `defaultValue`,\non screen and in what the form submits.",...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	render: () => (
		<Modal.Root>
			<Modal.Trigger asChild>
				<Button variant="secondary">Edit address</Button>
			</Modal.Trigger>
			<Modal.Content>
				<Modal.Title>Edit address</Modal.Title>
				<Modal.Body>
					<Select.Root>
						<Select.Trigger aria-label="State" />
						<Select.Content>
							{STATES.map(({ value, label }) => (
								<Select.Item key={value} value={value}>
									{label}
								</Select.Item>
							))}
						</Select.Content>
					</Select.Root>
				</Modal.Body>
			</Modal.Content>
		</Modal.Root>
	),
	play: async ({ canvasElement }) => {
		const body = within(document.body);

		await userEvent.click(within(canvasElement).getByRole('button', { name: 'Edit address' }));
		const dialog = await body.findByRole('dialog', { name: 'Edit address' });
		const trigger = within(dialog).getByRole('combobox', { name: 'State' });

		const list = await open(trigger);
		await waitFor(() => expect(list).toContainElement(document.activeElement as HTMLElement));
		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
		await expect(dialog).toHaveAttribute('data-state', 'open');

		await userEvent.click(within(await open(trigger)).getByRole('option', { name: 'California' }));
		await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
		trigger.focus();
		await userEvent.keyboard('{ArrowDown}');
		const options = await body.findByRole('listbox');
		await waitFor(() =>
			expect(within(options).getByRole('option', { name: 'California' })).toHaveFocus()
		);
		await userEvent.keyboard('{ArrowDown}');
		await expect(within(options).getByRole('option', { name: 'Florida' })).toHaveFocus();
		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
		await expect(dialog).toHaveAttribute('data-state', 'open');
		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(dialog).toHaveAttribute('data-state', 'closed'));
	}
}`,...J.parameters?.docs?.source},description:{story:`Inside a \`Modal\`, the list sits on top of the dialog in Radix's layer stack,
so focus moves to it. Escape closes the list first and the modal on the next
press.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	render: () => (
		<Popover.Root>
			<Popover.Trigger asChild>
				<Button variant="secondary">Filter</Button>
			</Popover.Trigger>
			<Popover.Content className="w-72">
				<Select.Root>
					<Select.Trigger aria-label="State" placeholder="Any state" />
					<Select.Content>
						{STATES.map(({ value, label }) => (
							<Select.Item key={value} value={value}>
								{label}
							</Select.Item>
						))}
					</Select.Content>
				</Select.Root>
			</Popover.Content>
		</Popover.Root>
	),
	play: async ({ canvasElement }) => {
		const body = within(document.body);
		const button = within(canvasElement).getByRole('button', { name: 'Filter' });

		await userEvent.click(button);
		const trigger = await body.findByRole('combobox', { name: 'State' });
		const list = await open(trigger);
		await waitFor(() => expect(list).toContainElement(document.activeElement as HTMLElement));
		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
		await expect(trigger.closest('[data-slot=popover-content]')).toHaveAttribute(
			'data-state',
			'open'
		);
		await userEvent.keyboard('{Escape}');
		await waitFor(() =>
			expect(body.queryByRole('combobox', { name: 'State' })).not.toBeInTheDocument()
		);
	}
}`,...Y.parameters?.docs?.source},description:{story:"Inside a `Popover`, Escape on the open list closes the list only; the next\none closes the popover.",...Y.parameters?.docs?.description}}}})))()}Z();export{G as AllStates,I as Controlled,M as Default,F as DisabledItem,q as FormReset,L as InForm,N as InsideField,P as InsideFieldWithoutLabel,J as InsideModal,Y as InsidePopover,K as Keyboard,z as LongLabel,V as ManyItems,W as OpensOnPickedOption,H as Sections,U as TrailingText,R as WithReactHookForm,X as __namedExportsOrder,O as default};