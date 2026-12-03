import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t}from"./iframe-L8wKabSw.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,t as i}from"./select-SkSHviHj.js";import{n as a,t as o}from"./button-B7xmWquf.js";import{n as s,t as c}from"./field-BacWnlxD.js";import{n as l,t as u}from"./modal-B3VmeKTw.js";import{n as d,t as f}from"./popover-DSM6ZtoY.js";import{a as p,r as m,t as h}from"./index.esm-QCZ0ylT6.js";var g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q;function J(){return(J=e((()=>{g=t(),m(),r(),a(),s(),l(),d(),_=n(),{expect:v,fn:y,screen:b,userEvent:x,waitFor:S,within:C}=__STORYBOOK_MODULE_TEST__,w=[{value:`AZ`,label:`Arizona`},{value:`CA`,label:`California`},{value:`FL`,label:`Florida`},{value:`GA`,label:`Georgia`},{value:`NY`,label:`New York`},{value:`TX`,label:`Texas`}],T=[{label:`North`,options:[{value:`AZ`,label:`Arizona`},{value:`MN`,label:`Minnesota`},{value:`FL`,label:`Florida`}]},{label:`West`,options:[{value:`CA`,label:`California`}]},{label:`South`,options:[{value:`TX`,label:`Texas`}]}],E={title:`Components/Select`,component:i.Root,tags:[`autodocs`],parameters:{docs:{story:{height:`320px`},description:{component:"Select is a button that opens a list of options and shows the one picked.\nUse it for a pick from a short, known list, where typing would add nothing.\nFor a long list or one the user searches, use Combobox; for a handful of\noptions that should all stay visible, use RadioGroup. `Root` owns the picked\nvalue; `Trigger` is the closed field and `Content` the list of `Item`s."}}},decorators:[e=>(0,_.jsx)(`div`,{className:`w-148 max-w-full p-4`,children:(0,_.jsx)(e,{})})],argTypes:{size:{control:`inline-radio`,options:[`sm`,`md`,`lg`],description:"Control height of the trigger, matching `Input`. Set on `Select.Trigger`."},placeholder:{control:`text`,description:"Text the trigger shows while nothing is picked. Set on `Select.Trigger`."},disabled:{control:`boolean`,description:"Blocks the whole select. Defaults to the surrounding `Field.Root`."},required:{control:`boolean`,description:"Blocks a native form submission until something is picked. Defaults to the surrounding `Field.Root`."},onValueChange:{action:`valueChange`,description:`Called with the picked value.`}},args:{size:`md`,placeholder:`Select a state`},render:({size:e,placeholder:t,...n})=>(0,_.jsxs)(i.Root,{...n,children:[(0,_.jsx)(i.Trigger,{"aria-label":`State`,size:e,placeholder:t}),(0,_.jsx)(i.Content,{children:w.map(({value:e,label:t})=>(0,_.jsx)(i.Item,{value:e,children:t},e))})]})},D=async e=>(await x.click(e),b.findByRole(`listbox`)),O=async()=>{await x.keyboard(`{Escape}`),await S(()=>v(b.queryByRole(`listbox`)).not.toBeInTheDocument())},k={args:{onValueChange:y()},play:async({args:e,canvasElement:t})=>{let n=C(t).getByRole(`combobox`,{name:`State`});await v(n).toHaveTextContent(`Select a state`);let r=await D(n),i=r.querySelector(`[data-slot=select-list]`);await v(r).toHaveAccessibleName(`Options`),await v(i.scrollHeight).toBe(i.clientHeight),await x.click(C(r).getByRole(`option`,{name:`Florida`})),await S(()=>v(b.queryByRole(`listbox`)).not.toBeInTheDocument()),await v(n).toHaveTextContent(`Florida`),await v(e.onValueChange).toHaveBeenLastCalledWith(`FL`)}},A={render:()=>(0,_.jsx)(`div`,{className:`w-full`,children:(0,_.jsxs)(c.Root,{invalid:!0,required:!0,children:[(0,_.jsx)(c.Label,{children:`State`}),(0,_.jsxs)(i.Root,{children:[(0,_.jsx)(i.Trigger,{placeholder:`Select a state`}),(0,_.jsx)(i.Content,{children:w.map(({value:e,label:t})=>(0,_.jsx)(i.Item,{value:e,children:t},e))})]}),(0,_.jsx)(c.Description,{children:`Where the risk is located.`}),(0,_.jsx)(c.Error,{errors:[{message:`Choose a state`}]})]})}),play:async({canvasElement:e})=>{let t=C(e).getByRole(`combobox`,{name:/State/});await v(t).toHaveAttribute(`aria-invalid`,`true`),await v(t).toHaveAccessibleDescription(/located.*Choose a state|Choose a state.*located/),await v(t).toHaveStyle({borderColor:`rgb(217, 38, 38)`});let n=await D(t);await v(n).toHaveAccessibleName(/State/),await O()}},j={render:()=>(0,_.jsx)(`div`,{className:`w-full`,children:(0,_.jsx)(c.Root,{children:(0,_.jsxs)(i.Root,{children:[(0,_.jsx)(i.Trigger,{"aria-label":`State`,placeholder:`Select a state`}),(0,_.jsx)(i.Content,{children:w.map(({value:e,label:t})=>(0,_.jsx)(i.Item,{value:e,children:t},e))})]})})}),play:async({canvasElement:e})=>{let t=await D(C(e).getByRole(`combobox`,{name:`State`}));await v(t).toHaveAccessibleName(`Options`),await O()}},M={args:{onValueChange:y()},render:e=>(0,_.jsxs)(i.Root,{...e,children:[(0,_.jsx)(i.Trigger,{"aria-label":`State`,placeholder:`Select a state`}),(0,_.jsx)(i.Content,{children:w.map(({value:e,label:t})=>(0,_.jsx)(i.Item,{value:e,disabled:e===`FL`,children:t},e))})]}),play:async({args:e,canvasElement:t})=>{let n=await D(C(t).getByRole(`combobox`,{name:`State`}));await v(C(n).getByRole(`option`,{name:`Florida`})).toHaveAttribute(`aria-disabled`,`true`),await x.click(C(n).getByRole(`option`,{name:`Florida`})),await v(e.onValueChange).not.toHaveBeenCalled(),C(n).getByRole(`option`,{name:`California`}).focus(),await x.keyboard(`{ArrowDown}`),await v(C(n).getByRole(`option`,{name:`Georgia`})).toHaveFocus(),await O()}},N={render:()=>{let[e,t]=(0,g.useState)(`CA`);return(0,_.jsxs)(`div`,{className:`flex w-full flex-col items-start gap-6`,children:[(0,_.jsxs)(`div`,{className:`flex gap-3`,children:[(0,_.jsx)(o,{variant:`secondary`,size:`sm`,onClick:()=>t(``),children:`Clear`}),(0,_.jsx)(o,{variant:`secondary`,size:`sm`,onClick:()=>t(`NY`),children:`Choose New York`})]}),(0,_.jsx)(`div`,{className:`w-full`,children:(0,_.jsxs)(i.Root,{value:e,onValueChange:t,children:[(0,_.jsx)(i.Trigger,{"aria-label":`State`,placeholder:`Select a state`}),(0,_.jsx)(i.Content,{children:w.map(({value:e,label:t})=>(0,_.jsx)(i.Item,{value:e,children:t},e))})]})}),(0,_.jsxs)(`output`,{className:`text-sm`,children:[`Selected: `,e||`none`]})]})},play:async({canvasElement:e})=>{let t=C(e),n=t.getByRole(`combobox`,{name:`State`});await x.click(t.getByRole(`button`,{name:`Choose New York`})),await v(n).toHaveTextContent(`New York`),await x.click(t.getByRole(`button`,{name:`Clear`})),await v(n).toHaveTextContent(`Select a state`),await v(t.getByRole(`status`)).toHaveTextContent(`Selected: none`)}},P={render:()=>{let[e,t]=(0,g.useState)(null);return(0,_.jsxs)(`form`,{className:`flex w-full flex-col items-start gap-6`,onSubmit:e=>{e.preventDefault(),t(String(new FormData(e.currentTarget).get(`state`)))},children:[(0,_.jsx)(`div`,{className:`w-full`,children:(0,_.jsxs)(i.Root,{name:`state`,required:!0,children:[(0,_.jsx)(i.Trigger,{"aria-label":`State`,placeholder:`Select a state`}),(0,_.jsx)(i.Content,{children:w.map(({value:e,label:t})=>(0,_.jsx)(i.Item,{value:e,children:t},e))})]})}),(0,_.jsx)(o,{type:`submit`,children:`Submit`}),e&&(0,_.jsxs)(`output`,{className:`text-sm`,children:[`Submitted: `,e]})]})},play:async({canvasElement:e})=>{let t=C(e),n=e.querySelector(`form`);await v(n.checkValidity()).toBe(!1);let r=await D(t.getByRole(`combobox`,{name:`State`}));await x.click(C(r).getByRole(`option`,{name:`Georgia`})),await v(n.checkValidity()).toBe(!0),await x.click(t.getByRole(`button`,{name:`Submit`})),await v(await t.findByRole(`status`)).toHaveTextContent(`Submitted: GA`)}},F={render:()=>{let{control:e,handleSubmit:t}=p({defaultValues:{state:``}}),[n,r]=(0,g.useState)(null);return(0,_.jsxs)(`form`,{noValidate:!0,className:`flex w-full flex-col items-start gap-6`,onSubmit:t(e=>r(e.state)),children:[(0,_.jsx)(h,{name:`state`,control:e,rules:{required:`Choose a state`},render:({field:e,fieldState:t})=>(0,_.jsxs)(c.Root,{invalid:t.invalid,required:!0,className:`w-full`,children:[(0,_.jsx)(c.Label,{children:`State`}),(0,_.jsxs)(i.Root,{value:e.value,onValueChange:e.onChange,children:[(0,_.jsx)(i.Trigger,{ref:e.ref,onBlur:e.onBlur,placeholder:`Select a state`}),(0,_.jsx)(i.Content,{children:w.map(({value:e,label:t})=>(0,_.jsx)(i.Item,{value:e,children:t},e))})]}),(0,_.jsx)(c.Error,{errors:[t.error]})]})}),(0,_.jsx)(o,{type:`submit`,children:`Submit`}),n&&(0,_.jsxs)(`output`,{className:`text-sm`,children:[`Submitted: `,n]})]})},play:async({canvasElement:e})=>{let t=C(e),n=t.getByRole(`combobox`,{name:/State/});await x.click(t.getByRole(`button`,{name:`Submit`})),await S(()=>v(n).toHaveFocus()),await S(()=>v(n).toHaveAccessibleDescription(`Choose a state`));let r=await D(n);await x.click(C(r).getByRole(`option`,{name:`Arizona`})),await x.click(t.getByRole(`button`,{name:`Submit`})),await v(await t.findByRole(`status`)).toHaveTextContent(`Submitted: AZ`)}},I={render:()=>(0,_.jsx)(`div`,{className:`w-60`,children:(0,_.jsxs)(i.Root,{defaultValue:`ho3`,children:[(0,_.jsx)(i.Trigger,{"aria-label":`Policy form`}),(0,_.jsx)(i.Content,{children:[{value:`ho3`,label:`Homeowners HO-3, special form, including dwelling and contents`},{value:`ho6`,label:`Condo unit owners HO-6`}].map(({value:e,label:t})=>(0,_.jsx)(i.Item,{value:e,children:t},e))})]})}),play:async({canvasElement:e})=>{let t=C(e).getByRole(`combobox`,{name:`Policy form`}),n=t.querySelector(`[data-slot=select-value]`);await v(t.getBoundingClientRect().height).toBe(40),await S(()=>v(n.scrollWidth).toBeGreaterThan(n.clientWidth))}},L=`Alabama.Alaska.Arizona.Arkansas.California.Colorado.Connecticut.Delaware.Florida.Georgia.Hawaii.Idaho.Illinois.Indiana.Iowa.Kansas.Kentucky.Louisiana.Maine.Maryland.Massachusetts.Michigan.Minnesota.Mississippi.Missouri.Montana.Nebraska.Nevada.New Hampshire.New Jersey.New Mexico.New York.North Carolina.North Dakota.Ohio.Oklahoma.Oregon.Pennsylvania.Rhode Island.South Carolina.South Dakota.Tennessee.Texas.Utah.Vermont.Virginia.Washington.West Virginia.Wisconsin.Wyoming`.split(`.`).map(e=>({value:e,label:e})),R={args:{defaultValue:`Ohio`},parameters:{docs:{story:{height:`400px`}}},render:e=>(0,_.jsxs)(i.Root,{...e,children:[(0,_.jsx)(i.Trigger,{"aria-label":`State`,placeholder:`Select a state`}),(0,_.jsx)(i.Content,{children:L.map(({value:e,label:t})=>(0,_.jsx)(i.Item,{value:e,children:t},e))})]}),play:async({canvasElement:e})=>{let t=C(e).getByRole(`combobox`,{name:`State`}),n=await D(t),r=C(n).getByRole(`option`,{name:`Ohio`}),i=n.querySelector(`[data-slot=select-list]`),a=t.getBoundingClientRect(),o=n.getBoundingClientRect();await v(Math.round(o.width)).toBe(Math.round(a.width)),await v(Math.round(o.left)).toBe(Math.round(a.left)),await v(Math.round(o.top-a.bottom)).toBe(8),await v(i.scrollHeight).toBeGreaterThan(i.clientHeight),await v(r).toHaveAttribute(`aria-selected`,`true`),await S(()=>{v(n.querySelector(`[data-slot=select-scroll-up]`)).not.toBeNull(),v(n.querySelector(`[data-slot=select-scroll-down]`)).not.toBeNull()}),await S(()=>{let e=r.getBoundingClientRect(),t=i.getBoundingClientRect();v(e.top).toBeGreaterThanOrEqual(t.top),v(e.bottom).toBeLessThanOrEqual(t.bottom)}),await O()}},z={parameters:{docs:{story:{height:`360px`}}},render:()=>(0,_.jsxs)(`div`,{className:`grid w-full grid-cols-2 gap-6`,children:[(0,_.jsxs)(i.Root,{defaultValue:`FL`,children:[(0,_.jsx)(i.Trigger,{"aria-label":`Region`}),(0,_.jsx)(i.Content,{children:T.map((e,t)=>(0,_.jsxs)(g.Fragment,{children:[t>0&&(0,_.jsx)(i.Separator,{}),(0,_.jsxs)(i.Group,{children:[(0,_.jsx)(i.GroupLabel,{children:e.label}),e.options.map(({value:e,label:t})=>(0,_.jsx)(i.Item,{value:e,children:t},e))]})]},e.label))})]}),(0,_.jsxs)(i.Root,{defaultValue:`CA`,children:[(0,_.jsx)(i.Trigger,{"aria-label":`Recent state`}),(0,_.jsx)(i.Content,{children:(0,_.jsxs)(i.Group,{children:[(0,_.jsx)(i.GroupLabel,{children:`Recently used`}),w.slice(0,3).map(({value:e,label:t})=>(0,_.jsx)(i.Item,{value:e,children:t},e))]})})]})]}),play:async({canvasElement:e})=>{let t=await D(C(e).getByRole(`combobox`,{name:`Region`}));await v(C(t).getAllByRole(`group`)).toHaveLength(3),await v(C(C(t).getByRole(`group`,{name:`North`})).getByRole(`option`,{name:`Florida`})).toHaveAttribute(`aria-selected`,`true`),await O()}},B={render:()=>(0,_.jsxs)(i.Root,{defaultValue:`CA`,children:[(0,_.jsx)(i.Trigger,{"aria-label":`State`}),(0,_.jsx)(i.Content,{children:w.map(({value:e,label:t})=>(0,_.jsx)(i.Item,{value:e,trailing:e,children:t},e))})]}),play:async({canvasElement:e})=>{let t=C(e).getByRole(`combobox`,{name:`State`}),n=await D(t);await v(C(n).getByRole(`option`,{name:/Texas/})).toHaveTextContent(`TX`),await x.click(C(n).getByRole(`option`,{name:/Texas/})),await S(()=>v(t).toHaveTextContent(/^Texas$/))}},V={parameters:{docs:{story:{height:`360px`}}},render:()=>(0,_.jsx)(`div`,{className:`pt-24`,children:(0,_.jsxs)(i.Root,{defaultValue:`FL`,children:[(0,_.jsx)(i.Trigger,{"aria-label":`State`}),(0,_.jsx)(i.Content,{position:`item-aligned`,children:w.map(({value:e,label:t})=>(0,_.jsx)(i.Item,{value:e,children:t},e))})]})}),play:async({canvasElement:e})=>{let t=C(e).getByRole(`combobox`,{name:`State`}),n=await D(t),r=t.getBoundingClientRect();await S(()=>{let e=C(n).getByRole(`option`,{name:`Florida`}).getBoundingClientRect();v(e.top).toBeLessThan(r.bottom),v(e.bottom).toBeGreaterThan(r.top)}),await O()}},H={render:()=>(0,_.jsxs)(`div`,{className:`grid w-full grid-cols-2 gap-6`,children:[[[`Placeholder`,{}],[`Filled`,{defaultValue:`TX`}],[`Disabled`,{defaultValue:`TX`,disabled:!0}]].map(([e,t])=>(0,_.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,_.jsx)(`span`,{className:`text-xs text-text-input-placeholder`,children:e}),(0,_.jsxs)(i.Root,{...t,children:[(0,_.jsx)(i.Trigger,{"aria-label":e,placeholder:`Select a state`}),(0,_.jsx)(i.Content,{children:w.map(({value:e,label:t})=>(0,_.jsx)(i.Item,{value:e,children:t},e))})]})]},e)),(0,_.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,_.jsx)(`span`,{className:`text-xs text-text-input-placeholder`,children:`Invalid`}),(0,_.jsxs)(i.Root,{children:[(0,_.jsx)(i.Trigger,{"aria-label":`Invalid`,"aria-invalid":!0,placeholder:`Select a state`}),(0,_.jsx)(i.Content,{children:w.map(({value:e,label:t})=>(0,_.jsx)(i.Item,{value:e,children:t},e))})]})]})]})},U={tags:[`!dev`,`!autodocs`,`!manifest`],args:{defaultValue:`CA`,onValueChange:y()},play:async({args:e,canvasElement:t})=>{let n=C(t).getByRole(`combobox`,{name:`State`}),r=`rgb(45, 48, 57)`;await x.tab(),await v(n).toHaveFocus(),await S(()=>v(n).toHaveStyle({borderColor:r})),await x.keyboard(`{ArrowDown}`);let i=await b.findByRole(`listbox`);await S(()=>v(C(i).getByRole(`option`,{name:`California`})).toHaveFocus()),await v(n).toHaveStyle({borderColor:r}),await x.keyboard(`{ArrowDown}{Enter}`),await S(()=>v(b.queryByRole(`listbox`)).not.toBeInTheDocument()),await v(n).toHaveTextContent(`Florida`),await v(e.onValueChange).toHaveBeenLastCalledWith(`FL`),await v(n).toHaveFocus(),await x.keyboard(`{Enter}`),await b.findByRole(`listbox`),await x.keyboard(`{Escape}`),await S(()=>v(b.queryByRole(`listbox`)).not.toBeInTheDocument()),await v(n).toHaveTextContent(`Florida`),await v(n).toHaveFocus()}},W={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>{let[e,t]=(0,g.useState)(null);return(0,_.jsxs)(`form`,{className:`flex w-full flex-col items-start gap-6`,onSubmit:e=>{e.preventDefault(),t(String(new FormData(e.currentTarget).get(`state`)))},children:[(0,_.jsx)(`div`,{className:`w-full`,children:(0,_.jsxs)(i.Root,{name:`state`,defaultValue:`CA`,children:[(0,_.jsx)(i.Trigger,{"aria-label":`State`}),(0,_.jsx)(i.Content,{children:w.map(({value:e,label:t})=>(0,_.jsx)(i.Item,{value:e,children:t},e))})]})}),(0,_.jsxs)(`div`,{className:`flex gap-3`,children:[(0,_.jsx)(o,{type:`reset`,variant:`secondary`,children:`Reset`}),(0,_.jsx)(o,{type:`submit`,children:`Submit`})]}),e&&(0,_.jsxs)(`output`,{className:`text-sm`,children:[`Submitted: `,e]})]})},play:async({canvasElement:e})=>{let t=C(e),n=t.getByRole(`combobox`,{name:`State`}),r=await D(n);await x.click(C(r).getByRole(`option`,{name:`Georgia`})),await v(n).toHaveTextContent(`Georgia`),await x.click(t.getByRole(`button`,{name:`Reset`})),await S(()=>v(n).toHaveTextContent(`California`)),await x.click(t.getByRole(`button`,{name:`Submit`})),await v(await t.findByRole(`status`)).toHaveTextContent(`Submitted: CA`)}},G={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>(0,_.jsxs)(u.Root,{children:[(0,_.jsx)(u.Trigger,{asChild:!0,children:(0,_.jsx)(o,{variant:`secondary`,children:`Edit address`})}),(0,_.jsxs)(u.Content,{children:[(0,_.jsx)(u.Title,{children:`Edit address`}),(0,_.jsx)(u.Body,{children:(0,_.jsxs)(i.Root,{children:[(0,_.jsx)(i.Trigger,{"aria-label":`State`}),(0,_.jsx)(i.Content,{children:w.map(({value:e,label:t})=>(0,_.jsx)(i.Item,{value:e,children:t},e))})]})})]})]}),play:async({canvasElement:e})=>{let t=C(document.body);await x.click(C(e).getByRole(`button`,{name:`Edit address`}));let n=await t.findByRole(`dialog`,{name:`Edit address`}),r=C(n).getByRole(`combobox`,{name:`State`}),i=await D(r);await S(()=>v(i).toContainElement(document.activeElement)),await x.keyboard(`{Escape}`),await S(()=>v(t.queryByRole(`listbox`)).not.toBeInTheDocument()),await v(n).toHaveAttribute(`data-state`,`open`),await x.click(C(await D(r)).getByRole(`option`,{name:`California`})),await S(()=>v(t.queryByRole(`listbox`)).not.toBeInTheDocument()),r.focus(),await x.keyboard(`{ArrowDown}`);let a=await t.findByRole(`listbox`);await S(()=>v(C(a).getByRole(`option`,{name:`California`})).toHaveFocus()),await x.keyboard(`{ArrowDown}`),await v(C(a).getByRole(`option`,{name:`Florida`})).toHaveFocus(),await x.keyboard(`{Escape}`),await S(()=>v(t.queryByRole(`listbox`)).not.toBeInTheDocument()),await v(n).toHaveAttribute(`data-state`,`open`),await x.keyboard(`{Escape}`),await S(()=>v(n).toHaveAttribute(`data-state`,`closed`))}},K={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>(0,_.jsxs)(f.Root,{children:[(0,_.jsx)(f.Trigger,{asChild:!0,children:(0,_.jsx)(o,{variant:`secondary`,children:`Filter`})}),(0,_.jsx)(f.Content,{className:`w-72`,children:(0,_.jsxs)(i.Root,{children:[(0,_.jsx)(i.Trigger,{"aria-label":`State`,placeholder:`Any state`}),(0,_.jsx)(i.Content,{children:w.map(({value:e,label:t})=>(0,_.jsx)(i.Item,{value:e,children:t},e))})]})})]}),play:async({canvasElement:e})=>{let t=C(document.body),n=C(e).getByRole(`button`,{name:`Filter`});await x.click(n);let r=await t.findByRole(`combobox`,{name:`State`}),i=await D(r);await S(()=>v(i).toContainElement(document.activeElement)),await x.keyboard(`{Escape}`),await S(()=>v(t.queryByRole(`listbox`)).not.toBeInTheDocument()),await v(r.closest(`[data-slot=popover-content]`)).toHaveAttribute(`data-state`,`open`),await x.keyboard(`{Escape}`),await S(()=>v(t.queryByRole(`combobox`,{name:`State`})).not.toBeInTheDocument())}},q=[`Default`,`InsideField`,`InsideFieldWithoutLabel`,`DisabledItem`,`Controlled`,`InForm`,`WithReactHookForm`,`LongLabel`,`ManyItems`,`Sections`,`TrailingText`,`OpensOnPickedOption`,`AllStates`,`Keyboard`,`FormReset`,`InsideModal`,`InsidePopover`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    onValueChange: fn()
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('combobox', {
      name: 'State'
    });
    await expect(trigger).toHaveTextContent('Select a state');
    const list = await open(trigger);
    const viewport = list.querySelector<HTMLElement>('[data-slot=select-list]')!;
    await expect(list).toHaveAccessibleName('Options');
    await expect(viewport.scrollHeight).toBe(viewport.clientHeight);
    await userEvent.click(within(list).getByRole('option', {
      name: 'Florida'
    }));
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    await expect(trigger).toHaveTextContent('Florida');
    await expect(args.onValueChange).toHaveBeenLastCalledWith('FL');
  }
}`,...k.parameters?.docs?.source},description:{story:`@summary Pick an option from the list`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => <div className="w-full">
            <Field.Root invalid required>
                <Field.Label>State</Field.Label>
                <Select.Root>
                    <Select.Trigger placeholder="Select a state" />
                    <Select.Content>
                        {STATES.map(({
            value,
            label
          }) => <Select.Item key={value} value={value}>
                                {label}
                            </Select.Item>)}
                    </Select.Content>
                </Select.Root>
                <Field.Description>Where the risk is located.</Field.Description>
                <Field.Error errors={[{
        message: 'Choose a state'
      }]} />
            </Field.Root>
        </div>,
  play: async ({
    canvasElement
  }) => {
    const trigger = within(canvasElement).getByRole('combobox', {
      name: /State/
    });
    await expect(trigger).toHaveAttribute('aria-invalid', 'true');
    await expect(trigger).toHaveAccessibleDescription(/located.*Choose a state|Choose a state.*located/);
    await expect(trigger).toHaveStyle({
      borderColor: 'rgb(217, 38, 38)'
    });
    const list = await open(trigger);
    await expect(list).toHaveAccessibleName(/State/);
    await close();
  }
}`,...A.parameters?.docs?.source},description:{story:"Inside a `Field.Root`, the label, description, error, `invalid` and\n`required` reach the trigger with nothing wired by hand.\n\n@summary Wired to a surrounding Field",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => <div className="w-full">
            <Field.Root>
                <Select.Root>
                    <Select.Trigger aria-label="State" placeholder="Select a state" />
                    <Select.Content>
                        {STATES.map(({
            value,
            label
          }) => <Select.Item key={value} value={value}>
                                {label}
                            </Select.Item>)}
                    </Select.Content>
                </Select.Root>
            </Field.Root>
        </div>,
  play: async ({
    canvasElement
  }) => {
    const list = await open(within(canvasElement).getByRole('combobox', {
      name: 'State'
    }));
    await expect(list).toHaveAccessibleName('Options');
    await close();
  }
}`,...j.parameters?.docs?.source},description:{story:"A `Field.Root` without a `Field.Label` still gives the list a name.\n\n@summary Inside a Field with no label",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    onValueChange: fn()
  },
  render: args => <Select.Root {...args}>
            <Select.Trigger aria-label="State" placeholder="Select a state" />
            <Select.Content>
                {STATES.map(({
        value,
        label
      }) => <Select.Item key={value} value={value} disabled={value === 'FL'}>
                        {label}
                    </Select.Item>)}
            </Select.Content>
        </Select.Root>,
  play: async ({
    args,
    canvasElement
  }) => {
    const list = await open(within(canvasElement).getByRole('combobox', {
      name: 'State'
    }));
    await expect(within(list).getByRole('option', {
      name: 'Florida'
    })).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(within(list).getByRole('option', {
      name: 'Florida'
    }));
    await expect(args.onValueChange).not.toHaveBeenCalled();
    within(list).getByRole('option', {
      name: 'California'
    }).focus();
    await userEvent.keyboard('{ArrowDown}');
    await expect(within(list).getByRole('option', {
      name: 'Georgia'
    })).toHaveFocus();
    await close();
  }
}`,...M.parameters?.docs?.source},description:{story:`\`disabled\` on one item leaves the rest selectable. It is announced as
disabled, a press does not pick it, and the arrow keys skip it.

@summary One option disabled`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [state, setState] = useState('CA');
    return <div className="flex w-full flex-col items-start gap-6">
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
                            {STATES.map(({
              value,
              label
            }) => <Select.Item key={value} value={value}>
                                    {label}
                                </Select.Item>)}
                        </Select.Content>
                    </Select.Root>
                </div>
                <output className="text-sm">Selected: {state || 'none'}</output>
            </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('combobox', {
      name: 'State'
    });
    await userEvent.click(canvas.getByRole('button', {
      name: 'Choose New York'
    }));
    await expect(trigger).toHaveTextContent('New York');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Clear'
    }));
    await expect(trigger).toHaveTextContent('Select a state');
    await expect(canvas.getByRole('status')).toHaveTextContent('Selected: none');
  }
}`,...N.parameters?.docs?.source},description:{story:`@summary Controlled select whose value is set from outside`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [submitted, setSubmitted] = useState<string | null>(null);
    return <form className="flex w-full flex-col items-start gap-6" onSubmit={event => {
      event.preventDefault();
      setSubmitted(String(new FormData(event.currentTarget).get('state')));
    }}>
                <div className="w-full">
                    <Select.Root name="state" required>
                        <Select.Trigger aria-label="State" placeholder="Select a state" />
                        <Select.Content>
                            {STATES.map(({
              value,
              label
            }) => <Select.Item key={value} value={value}>
                                    {label}
                                </Select.Item>)}
                        </Select.Content>
                    </Select.Root>
                </div>
                <Button type="submit">Submit</Button>
                {submitted && <output className="text-sm">Submitted: {submitted}</output>}
            </form>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const form = canvasElement.querySelector('form')!;
    await expect(form.checkValidity()).toBe(false);
    const list = await open(canvas.getByRole('combobox', {
      name: 'State'
    }));
    await userEvent.click(within(list).getByRole('option', {
      name: 'Georgia'
    }));
    await expect(form.checkValidity()).toBe(true);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Submit'
    }));
    await expect(await canvas.findByRole('status')).toHaveTextContent('Submitted: GA');
  }
}`,...P.parameters?.docs?.source},description:{story:"With `name`, the form submits `name=value`, and `required` blocks the\nsubmission until something is picked.\n\n@summary Native form submission",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => {
    const {
      control,
      handleSubmit
    } = useForm<{
      state: string;
    }>({
      defaultValues: {
        state: ''
      }
    });
    const [submitted, setSubmitted] = useState<string | null>(null);
    return <form noValidate className="flex w-full flex-col items-start gap-6" onSubmit={handleSubmit(data => setSubmitted(data.state))}>
                <Controller name="state" control={control} rules={{
        required: 'Choose a state'
      }} render={({
        field,
        fieldState
      }) => <Field.Root invalid={fieldState.invalid} required className="w-full">
                            <Field.Label>State</Field.Label>
                            <Select.Root value={field.value} onValueChange={field.onChange}>
                                <Select.Trigger ref={field.ref} onBlur={field.onBlur} placeholder="Select a state" />
                                <Select.Content>
                                    {STATES.map(({
              value,
              label
            }) => <Select.Item key={value} value={value}>
                                            {label}
                                        </Select.Item>)}
                                </Select.Content>
                            </Select.Root>
                            <Field.Error errors={[fieldState.error]} />
                        </Field.Root>} />
                <Button type="submit">Submit</Button>
                {submitted && <output className="text-sm">Submitted: {submitted}</output>}
            </form>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('combobox', {
      name: /State/
    });
    await userEvent.click(canvas.getByRole('button', {
      name: 'Submit'
    }));
    await waitFor(() => expect(trigger).toHaveFocus());
    await waitFor(() => expect(trigger).toHaveAccessibleDescription('Choose a state'));
    const list = await open(trigger);
    await userEvent.click(within(list).getByRole('option', {
      name: 'Arizona'
    }));
    await userEvent.click(canvas.getByRole('button', {
      name: 'Submit'
    }));
    await expect(await canvas.findByRole('status')).toHaveTextContent('Submitted: AZ');
  }
}`,...F.parameters?.docs?.source},description:{story:"With react-hook-form, wire the select through `Controller` and put\n`field.ref` on the trigger, so a failed submit focuses it.\n\n@summary React Hook Form through Controller",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => {
    const items = [{
      value: 'ho3',
      label: 'Homeowners HO-3, special form, including dwelling and contents'
    }, {
      value: 'ho6',
      label: 'Condo unit owners HO-6'
    }];
    return <div className="w-60">
                <Select.Root defaultValue="ho3">
                    <Select.Trigger aria-label="Policy form" />
                    <Select.Content>
                        {items.map(({
            value,
            label
          }) => <Select.Item key={value} value={value}>
                                {label}
                            </Select.Item>)}
                    </Select.Content>
                </Select.Root>
            </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const trigger = within(canvasElement).getByRole('combobox', {
      name: 'Policy form'
    });
    const value = trigger.querySelector('[data-slot=select-value]')!;
    await expect(trigger.getBoundingClientRect().height).toBe(40);
    await waitFor(() => expect(value.scrollWidth).toBeGreaterThan(value.clientWidth));
  }
}`,...I.parameters?.docs?.source},description:{story:`A long option label is cut with an ellipsis in the trigger and in its row,
and the chevron keeps its place.

@summary Long labels truncate`,...I.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: 'Ohio'
  },
  parameters: {
    docs: {
      story: {
        height: '400px'
      }
    }
  },
  render: args => <Select.Root {...args}>
            <Select.Trigger aria-label="State" placeholder="Select a state" />
            <Select.Content>
                {US_STATES.map(({
        value,
        label
      }) => <Select.Item key={value} value={value}>
                        {label}
                    </Select.Item>)}
            </Select.Content>
        </Select.Root>,
  play: async ({
    canvasElement
  }) => {
    const trigger = within(canvasElement).getByRole('combobox', {
      name: 'State'
    });
    const list = await open(trigger);
    const picked = within(list).getByRole('option', {
      name: 'Ohio'
    });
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
}`,...R.parameters?.docs?.source},description:{story:`With more options than fit, the list stops at six rows and scrolls, with an
arrow at each end while there is more to see, and it opens with the picked
option in view. It matches the trigger's width and opens 8px below it. Past
a few dozen options, or when
people know what they are looking for, a Combobox lets them type instead.

@summary Long list that scrolls`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      story: {
        height: '360px'
      }
    }
  },
  render: () => <div className="grid w-full grid-cols-2 gap-6">
            <Select.Root defaultValue="FL">
                <Select.Trigger aria-label="Region" />
                <Select.Content>
                    {REGIONS.map((region, index) => <Fragment key={region.label}>
                            {index > 0 && <Select.Separator />}
                            <Select.Group>
                                <Select.GroupLabel>{region.label}</Select.GroupLabel>
                                {region.options.map(({
              value,
              label
            }) => <Select.Item key={value} value={value}>
                                        {label}
                                    </Select.Item>)}
                            </Select.Group>
                        </Fragment>)}
                </Select.Content>
            </Select.Root>
            <Select.Root defaultValue="CA">
                <Select.Trigger aria-label="Recent state" />
                <Select.Content>
                    <Select.Group>
                        <Select.GroupLabel>Recently used</Select.GroupLabel>
                        {STATES.slice(0, 3).map(({
            value,
            label
          }) => <Select.Item key={value} value={value}>
                                {label}
                            </Select.Item>)}
                    </Select.Group>
                </Select.Content>
            </Select.Root>
        </div>,
  play: async ({
    canvasElement
  }) => {
    const list = await open(within(canvasElement).getByRole('combobox', {
      name: 'Region'
    }));
    await expect(within(list).getAllByRole('group')).toHaveLength(3);
    await expect(within(within(list).getByRole('group', {
      name: 'North'
    })).getByRole('option', {
      name: 'Florida'
    })).toHaveAttribute('aria-selected', 'true');
    await close();
  }
}`,...z.parameters?.docs?.source},description:{story:"Options grouped into sections: each `Group` has a `GroupLabel` as heading,\nwith a `Separator` between groups. A single group can carry a heading too.\n\n@summary Options in sections",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => <Select.Root defaultValue="CA">
            <Select.Trigger aria-label="State" />
            <Select.Content>
                {STATES.map(({
        value,
        label
      }) => <Select.Item key={value} value={value} trailing={value}>
                        {label}
                    </Select.Item>)}
            </Select.Content>
        </Select.Root>,
  play: async ({
    canvasElement
  }) => {
    const trigger = within(canvasElement).getByRole('combobox', {
      name: 'State'
    });
    const list = await open(trigger);
    await expect(within(list).getByRole('option', {
      name: /Texas/
    })).toHaveTextContent('TX');
    await userEvent.click(within(list).getByRole('option', {
      name: /Texas/
    }));
    await waitFor(() => expect(trigger).toHaveTextContent(/^Texas$/));
  }
}`,...B.parameters?.docs?.source},description:{story:`\`trailing\` puts short text at the end of a row, such as a code. It stays in
the list: the trigger shows only the label.

@summary Text at the end of a row`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      story: {
        height: '360px'
      }
    }
  },
  render: () => <div className="pt-24">
            <Select.Root defaultValue="FL">
                <Select.Trigger aria-label="State" />
                <Select.Content position="item-aligned">
                    {STATES.map(({
          value,
          label
        }) => <Select.Item key={value} value={value}>
                            {label}
                        </Select.Item>)}
                </Select.Content>
            </Select.Root>
        </div>,
  play: async ({
    canvasElement
  }) => {
    const trigger = within(canvasElement).getByRole('combobox', {
      name: 'State'
    });
    const list = await open(trigger);
    const box = trigger.getBoundingClientRect();
    await waitFor(() => {
      const row = within(list).getByRole('option', {
        name: 'Florida'
      }).getBoundingClientRect();
      expect(row.top).toBeLessThan(box.bottom);
      expect(row.bottom).toBeGreaterThan(box.top);
    });
    await close();
  }
}`,...V.parameters?.docs?.source},description:{story:'`position="item-aligned"` on `Content` opens the list over the trigger, with\nthe picked option on top of it, instead of below.\n\n@summary List opening on the picked option',...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => <div className="grid w-full grid-cols-2 gap-6">
            {([['Placeholder', {}], ['Filled', {
      defaultValue: 'TX'
    }], ['Disabled', {
      defaultValue: 'TX',
      disabled: true
    }]] as const).map(([title, props]) => <div key={title} className="flex flex-col gap-2">
                    <span className="text-xs text-text-input-placeholder">{title}</span>
                    <Select.Root {...props}>
                        <Select.Trigger aria-label={title} placeholder="Select a state" />
                        <Select.Content>
                            {STATES.map(({
            value,
            label
          }) => <Select.Item key={value} value={value}>
                                    {label}
                                </Select.Item>)}
                        </Select.Content>
                    </Select.Root>
                </div>)}
            <div className="flex flex-col gap-2">
                <span className="text-xs text-text-input-placeholder">Invalid</span>
                <Select.Root>
                    <Select.Trigger aria-label="Invalid" aria-invalid placeholder="Select a state" />
                    <Select.Content>
                        {STATES.map(({
            value,
            label
          }) => <Select.Item key={value} value={value}>
                                {label}
                            </Select.Item>)}
                    </Select.Content>
                </Select.Root>
            </div>
        </div>
}`,...H.parameters?.docs?.source},description:{story:`Every state of the trigger side by side, for checking against the design.

@summary Visual comparison of the trigger states`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!manifest'],
  args: {
    defaultValue: 'CA',
    onValueChange: fn()
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const trigger = within(canvasElement).getByRole('combobox', {
      name: 'State'
    });
    const focusBorder = 'rgb(45, 48, 57)';
    await userEvent.tab();
    await expect(trigger).toHaveFocus();
    await waitFor(() => expect(trigger).toHaveStyle({
      borderColor: focusBorder
    }));
    await userEvent.keyboard('{ArrowDown}');
    const list = await screen.findByRole('listbox');
    await waitFor(() => expect(within(list).getByRole('option', {
      name: 'California'
    })).toHaveFocus());
    await expect(trigger).toHaveStyle({
      borderColor: focusBorder
    });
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
}`,...U.parameters?.docs?.source},description:{story:`Enter, Space or the arrow keys open the list; the arrows move, Enter picks
and Escape closes it, handing focus back to the trigger. The trigger keeps
its focus ring while the options hold the focus.

@summary Keyboard selection`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!manifest'],
  render: () => {
    const [submitted, setSubmitted] = useState<string | null>(null);
    return <form className="flex w-full flex-col items-start gap-6" onSubmit={event => {
      event.preventDefault();
      setSubmitted(String(new FormData(event.currentTarget).get('state')));
    }}>
                <div className="w-full">
                    <Select.Root name="state" defaultValue="CA">
                        <Select.Trigger aria-label="State" />
                        <Select.Content>
                            {STATES.map(({
              value,
              label
            }) => <Select.Item key={value} value={value}>
                                    {label}
                                </Select.Item>)}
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
            </form>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('combobox', {
      name: 'State'
    });
    const list = await open(trigger);
    await userEvent.click(within(list).getByRole('option', {
      name: 'Georgia'
    }));
    await expect(trigger).toHaveTextContent('Georgia');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Reset'
    }));
    await waitFor(() => expect(trigger).toHaveTextContent('California'));
    await userEvent.click(canvas.getByRole('button', {
      name: 'Submit'
    }));
    await expect(await canvas.findByRole('status')).toHaveTextContent('Submitted: CA');
  }
}`,...W.parameters?.docs?.source},description:{story:`A native form reset puts an uncontrolled select back on its \`defaultValue\`,
on screen and in what the form submits.

@summary Native form reset`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!manifest'],
  render: () => <Modal.Root>
            <Modal.Trigger asChild>
                <Button variant="secondary">Edit address</Button>
            </Modal.Trigger>
            <Modal.Content>
                <Modal.Title>Edit address</Modal.Title>
                <Modal.Body>
                    <Select.Root>
                        <Select.Trigger aria-label="State" />
                        <Select.Content>
                            {STATES.map(({
              value,
              label
            }) => <Select.Item key={value} value={value}>
                                    {label}
                                </Select.Item>)}
                        </Select.Content>
                    </Select.Root>
                </Modal.Body>
            </Modal.Content>
        </Modal.Root>,
  play: async ({
    canvasElement
  }) => {
    const body = within(document.body);
    await userEvent.click(within(canvasElement).getByRole('button', {
      name: 'Edit address'
    }));
    const dialog = await body.findByRole('dialog', {
      name: 'Edit address'
    });
    const trigger = within(dialog).getByRole('combobox', {
      name: 'State'
    });
    const list = await open(trigger);
    await waitFor(() => expect(list).toContainElement(document.activeElement as HTMLElement));
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
    await expect(dialog).toHaveAttribute('data-state', 'open');
    await userEvent.click(within(await open(trigger)).getByRole('option', {
      name: 'California'
    }));
    await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
    trigger.focus();
    await userEvent.keyboard('{ArrowDown}');
    const options = await body.findByRole('listbox');
    await waitFor(() => expect(within(options).getByRole('option', {
      name: 'California'
    })).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}');
    await expect(within(options).getByRole('option', {
      name: 'Florida'
    })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
    await expect(dialog).toHaveAttribute('data-state', 'open');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).toHaveAttribute('data-state', 'closed'));
  }
}`,...G.parameters?.docs?.source},description:{story:`Inside a \`Modal\`, the list sits on top of the dialog in Radix's layer stack,
so focus moves to it. Escape closes the list first and the modal on the next
press.

@summary Focus and Escape inside a Modal`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!manifest'],
  render: () => <Popover.Root>
            <Popover.Trigger asChild>
                <Button variant="secondary">Filter</Button>
            </Popover.Trigger>
            <Popover.Content className="w-72">
                <Select.Root>
                    <Select.Trigger aria-label="State" placeholder="Any state" />
                    <Select.Content>
                        {STATES.map(({
            value,
            label
          }) => <Select.Item key={value} value={value}>
                                {label}
                            </Select.Item>)}
                    </Select.Content>
                </Select.Root>
            </Popover.Content>
        </Popover.Root>,
  play: async ({
    canvasElement
  }) => {
    const body = within(document.body);
    const button = within(canvasElement).getByRole('button', {
      name: 'Filter'
    });
    await userEvent.click(button);
    const trigger = await body.findByRole('combobox', {
      name: 'State'
    });
    const list = await open(trigger);
    await waitFor(() => expect(list).toContainElement(document.activeElement as HTMLElement));
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
    await expect(trigger.closest('[data-slot=popover-content]')).toHaveAttribute('data-state', 'open');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('combobox', {
      name: 'State'
    })).not.toBeInTheDocument());
  }
}`,...K.parameters?.docs?.source},description:{story:`Inside a \`Popover\`, Escape on the open list closes the list only; the next
one closes the popover.

@summary Escape inside a Popover`,...K.parameters?.docs?.description}}}})))()}J();export{H as AllStates,N as Controlled,k as Default,M as DisabledItem,W as FormReset,P as InForm,A as InsideField,j as InsideFieldWithoutLabel,G as InsideModal,K as InsidePopover,U as Keyboard,I as LongLabel,R as ManyItems,V as OpensOnPickedOption,z as Sections,B as TrailingText,F as WithReactHookForm,q as __namedExportsOrder,E as default};