import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t}from"./iframe-BtACavXp.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,t as i}from"./button-n6DdBK5F.js";import{n as a,t as o}from"./field-kYmNw3GR.js";import{a as s,r as c,t as l}from"./index.esm-DvzvIafR.js";import{n as u,t as d}from"./radio-group-Cg6ms9wr.js";var f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K;function q(){return(q=e((()=>{f=t(),c(),u(),r(),a(),p=n(),{expect:m,fn:h,userEvent:g,waitFor:_,within:v}=__STORYBOOK_MODULE_TEST__,y={title:`Components/RadioGroup`,component:d.Root,tags:[`autodocs`],argTypes:{disabled:{control:`boolean`},readOnly:{control:`boolean`},required:{control:`boolean`},orientation:{control:`inline-radio`,options:[`vertical`,`horizontal`]},"aria-invalid":{control:`boolean`},onValueChange:{action:`valueChange`}},args:{"aria-label":`Payment plan`,defaultValue:`monthly`},render:e=>(0,p.jsx)(d.Root,{...e,children:b.map(({value:e,label:t})=>(0,p.jsx)(d.Item,{value:e,children:t},e))}),parameters:{docs:{description:{component:"`Root` owns the selected value; each `Item` is a radio with its label."}}}},b=[{value:`monthly`,label:`Monthly`},{value:`quarterly`,label:`Quarterly`},{value:`annual`,label:`Annual`}],x={args:{onValueChange:h()},play:async({args:e,canvasElement:t})=>{let n=v(t);await m(n.getByRole(`radiogroup`,{name:`Payment plan`})).toBeInTheDocument(),await m(n.getByRole(`radio`,{name:`Monthly`})).toBeChecked(),await m(n.getByText(`Monthly`)).toHaveStyle({color:`rgb(22, 24, 29)`}),await g.click(n.getByRole(`radio`,{name:`Quarterly`})),await m(n.getByRole(`radio`,{name:`Quarterly`})).toBeChecked(),await m(n.getByRole(`radio`,{name:`Monthly`})).not.toBeChecked(),await m(e.onValueChange).toHaveBeenLastCalledWith(`quarterly`),await g.click(n.getByText(`Annual`)),await m(n.getByRole(`radio`,{name:`Annual`})).toBeChecked(),await m(e.onValueChange).toHaveBeenLastCalledWith(`annual`);let r=n.getByRole(`radio`,{name:`Monthly`});await g.click(r.closest(`[data-slot=radio-group-item-control]`)),await m(r).toBeChecked()}},S={args:{orientation:`horizontal`},play:async({canvasElement:e})=>{let t=v(e),[n,r]=t.getAllByRole(`radio`).map(e=>e.closest(`[data-slot=radio-group-item]`).getBoundingClientRect());await m(t.getByRole(`radiogroup`)).toHaveAttribute(`data-orientation`,`horizontal`),await m(t.getByRole(`radiogroup`)).toHaveAttribute(`aria-orientation`,`horizontal`),await m(r.top).toBe(n.top),await m(r.left-n.right).toBe(24)}},C={args:{"aria-label":void 0,defaultValue:void 0},render:e=>(0,p.jsxs)(o.Root,{invalid:!0,required:!0,children:[(0,p.jsxs)(o.Content,{children:[(0,p.jsx)(o.Label,{children:`Payment plan`}),(0,p.jsx)(o.Description,{children:`How often the insured pays the premium.`})]}),(0,p.jsx)(d.Root,{...e,children:b.map(({value:e,label:t})=>(0,p.jsx)(d.Item,{value:e,children:t},e))}),(0,p.jsx)(o.Error,{errors:[{message:`Choose a payment plan`}]})]}),play:async({canvasElement:e})=>{let t=v(e).getByRole(`radiogroup`,{name:/Payment plan/});await m(t).toHaveAccessibleDescription(/premium.*Choose a payment plan|Choose a payment plan.*premium/),await m(t).toHaveAttribute(`aria-invalid`,`true`),await m(t).toHaveAttribute(`aria-required`,`true`)}},w={args:{disabled:!0,onValueChange:h()},play:async({args:e,canvasElement:t})=>{let n=v(t);for(let e of n.getAllByRole(`radio`))await m(e).toBeDisabled();await m(n.getByText(`Monthly`)).toHaveStyle({color:`rgb(207, 210, 219)`}),await g.click(n.getByText(`Annual`)),await m(n.getByRole(`radio`,{name:`Monthly`})).toBeChecked(),await m(e.onValueChange).not.toHaveBeenCalled()}},T={args:{onValueChange:h()},render:e=>(0,p.jsxs)(d.Root,{...e,children:[(0,p.jsx)(d.Item,{value:`monthly`,children:`Monthly`}),(0,p.jsx)(d.Item,{value:`quarterly`,disabled:!0,children:`Quarterly (not offered by this carrier)`}),(0,p.jsx)(d.Item,{value:`annual`,children:`Annual`})]}),play:async({args:e,canvasElement:t})=>{let n=v(t);await m(n.getByRole(`radio`,{name:/Quarterly/})).toBeDisabled(),await g.click(n.getByRole(`radio`,{name:`Monthly`})),await g.keyboard(`{ArrowDown}`),await m(n.getByRole(`radio`,{name:`Annual`})).toBeChecked(),await m(e.onValueChange).toHaveBeenLastCalledWith(`annual`)}},E={args:{readOnly:!0,onValueChange:h()},play:async({args:e,canvasElement:t})=>{let n=v(t),r=n.getByRole(`radio`,{name:`Annual`});await m(n.getByRole(`radiogroup`)).toHaveAttribute(`aria-readonly`,`true`),await g.click(r),await g.click(n.getByText(`Quarterly`)),await m(n.getByRole(`radio`,{name:`Monthly`})).toBeChecked(),await m(r).not.toBeChecked(),await m(e.onValueChange).not.toHaveBeenCalled()}},D={args:{"aria-invalid":!0,"aria-describedby":`plan-error`,defaultValue:void 0},render:e=>(0,p.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,p.jsx)(d.Root,{...e,children:b.map(({value:e,label:t})=>(0,p.jsx)(d.Item,{value:e,children:t},e))}),(0,p.jsx)(`p`,{id:`plan-error`,className:`text-sm text-text-input-destructive`,children:`Choose a payment plan.`})]}),play:async({canvasElement:e})=>{let t=v(e),n=t.getByRole(`radiogroup`,{name:`Payment plan`});await m(n).toHaveAttribute(`aria-invalid`,`true`),await m(n).toHaveAccessibleDescription(`Choose a payment plan.`),await m(t.getByRole(`radio`,{name:`Monthly`})).toHaveStyle({borderColor:`rgb(217, 38, 38)`})}},O={render:()=>{let[e,t]=(0,f.useState)(`monthly`);return(0,p.jsxs)(`div`,{className:`flex flex-col items-start gap-6`,children:[(0,p.jsxs)(`div`,{className:`flex gap-3`,children:[(0,p.jsx)(i,{variant:`secondary`,size:`sm`,onClick:()=>t(null),children:`Clear`}),(0,p.jsx)(i,{variant:`secondary`,size:`sm`,onClick:()=>t(`annual`),children:`Choose annual`})]}),(0,p.jsx)(d.Root,{"aria-label":`Payment plan`,value:e,onValueChange:t,children:b.map(({value:e,label:t})=>(0,p.jsx)(d.Item,{value:e,children:t},e))}),(0,p.jsxs)(`output`,{className:`text-sm`,children:[`Selected: `,e??`none`]})]})},play:async({canvasElement:e})=>{let t=v(e);await g.click(t.getByRole(`button`,{name:`Choose annual`})),await m(t.getByRole(`radio`,{name:`Annual`})).toBeChecked(),await g.tab(),await m(t.getByRole(`radio`,{name:`Annual`})).toHaveFocus(),await g.click(t.getByRole(`radio`,{name:`Quarterly`})),await m(t.getByRole(`status`)).toHaveTextContent(`quarterly`),await g.click(t.getByRole(`button`,{name:`Clear`}));for(let e of t.getAllByRole(`radio`))await m(e).not.toBeChecked();await m(t.getByRole(`status`)).toHaveTextContent(`Selected: none`)}},k={render:()=>{let[e,t]=(0,f.useState)(null);return(0,p.jsxs)(`form`,{className:`flex flex-col items-start gap-6`,onSubmit:e=>{e.preventDefault(),t(String(new FormData(e.currentTarget).get(`plan`)))},children:[(0,p.jsx)(d.Root,{"aria-label":`Payment plan`,name:`plan`,required:!0,children:b.map(({value:e,label:t})=>(0,p.jsx)(d.Item,{value:e,children:t},e))}),(0,p.jsx)(i,{type:`submit`,children:`Submit`}),e&&(0,p.jsxs)(`output`,{className:`text-sm`,children:[`Submitted: `,e]})]})},play:async({canvasElement:e})=>{let t=v(e);await g.click(t.getByRole(`button`,{name:`Submit`})),await m(t.queryByRole(`status`)).not.toBeInTheDocument(),await g.click(t.getByRole(`radio`,{name:`Annual`})),await g.click(t.getByRole(`button`,{name:`Submit`})),await m(await t.findByRole(`status`)).toHaveTextContent(`annual`)}},A={render:()=>{let{control:e,handleSubmit:t}=s({defaultValues:{plan:``}}),[n,r]=(0,f.useState)(null);return(0,p.jsxs)(`form`,{className:`flex flex-col items-start gap-6`,onSubmit:t(e=>r(e.plan)),children:[(0,p.jsx)(l,{name:`plan`,control:e,rules:{required:`Choose a payment plan`},render:({field:e,fieldState:t})=>(0,p.jsxs)(o.Root,{invalid:t.invalid,required:!0,children:[(0,p.jsx)(o.Label,{children:`Payment plan`}),(0,p.jsx)(d.Root,{controlRef:e.ref,value:e.value,onValueChange:e.onChange,onBlur:e.onBlur,children:b.map(({value:e,label:t})=>(0,p.jsx)(d.Item,{value:e,children:t},e))}),(0,p.jsx)(o.Error,{errors:[t.error]})]})}),(0,p.jsx)(i,{type:`submit`,children:`Submit`}),n&&(0,p.jsxs)(`output`,{className:`text-sm`,children:[`Submitted: `,n]})]})},play:async({canvasElement:e})=>{let t=v(e);await g.click(t.getByRole(`button`,{name:`Submit`})),await m(t.getByRole(`radio`,{name:`Monthly`})).toHaveFocus();let n=t.getByRole(`radiogroup`,{name:/Payment plan/});await m(n).toHaveAccessibleDescription(`Choose a payment plan`),await m(n).toHaveAttribute(`aria-invalid`,`true`),await m(n.getBoundingClientRect().top-n.previousElementSibling.getBoundingClientRect().bottom).toBe(16),await g.keyboard(`{ArrowDown}`),await g.click(t.getByRole(`button`,{name:`Submit`})),await m(await t.findByRole(`status`)).toHaveTextContent(`quarterly`)}},j={render:e=>(0,p.jsx)(`div`,{className:`w-60`,children:(0,p.jsxs)(d.Root,{...e,children:[(0,p.jsx)(d.Item,{value:`monthly`,children:`Monthly, charged on the policy's effective day of every month`}),(0,p.jsx)(d.Item,{value:`annual`,children:`Annual`})]})}),play:async({canvasElement:e})=>{let t=v(e),n=t.getByRole(`radio`,{name:/Monthly/}),r=t.getByText(/Monthly/),i=n.parentElement.getBoundingClientRect(),a=n.getBoundingClientRect();await m(r.getBoundingClientRect().height).toBeGreaterThan(24),await m(i.top).toBe(r.getBoundingClientRect().top),await m(i.height).toBe(24),await m(a.top-i.top).toBe(4),await m(a.width).toBe(16)}},M={render:()=>(0,p.jsx)(`div`,{className:`flex flex-wrap gap-10`,children:[[`Enabled`,{}],[`Disabled`,{disabled:!0}],[`Invalid`,{"aria-invalid":!0}],[`Read-only`,{readOnly:!0}]].map(([e,t])=>(0,p.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,p.jsx)(`span`,{className:`text-xs text-text-input-placeholder`,children:e}),(0,p.jsx)(d.Root,{"aria-label":`${e} payment plan`,defaultValue:`quarterly`,...t,children:b.map(({value:e,label:t})=>(0,p.jsx)(d.Item,{value:e,children:t},e))})]},e))})},N={tags:[`!dev`,`!autodocs`,`!manifest`],args:{onValueChange:h()},render:e=>(0,p.jsxs)(`div`,{className:`flex flex-col items-start gap-6`,children:[(0,p.jsx)(d.Root,{...e,children:b.map(({value:e,label:t})=>(0,p.jsx)(d.Item,{value:e,children:t},e))}),(0,p.jsx)(i,{variant:`secondary`,children:`Continue`})]}),play:async({args:e,canvasElement:t})=>{let n=v(t);await g.tab(),await m(n.getByRole(`radio`,{name:`Monthly`})).toHaveFocus(),await g.keyboard(`{ArrowDown}`),await m(n.getByRole(`radio`,{name:`Quarterly`})).toHaveFocus(),await m(n.getByRole(`radio`,{name:`Quarterly`})).toBeChecked(),await m(e.onValueChange).toHaveBeenLastCalledWith(`quarterly`),await g.keyboard(`{ArrowUp}{ArrowUp}`),await m(n.getByRole(`radio`,{name:`Annual`})).toBeChecked(),await g.tab(),await m(n.getByRole(`button`,{name:`Continue`})).toHaveFocus()}},P={tags:[`!dev`,`!autodocs`,`!manifest`],args:{defaultValue:void 0,onValueChange:h()},play:async({args:e,canvasElement:t})=>{let n=v(t);for(let e of n.getAllByRole(`radio`))await m(e).not.toBeChecked();await g.tab(),await m(n.getByRole(`radio`,{name:`Monthly`})).toHaveFocus(),await m(n.getByRole(`radio`,{name:`Monthly`})).not.toBeChecked(),await m(e.onValueChange).not.toHaveBeenCalled()}},F={tags:[`!dev`,`!autodocs`,`!manifest`],args:{"aria-label":void 0,"aria-labelledby":`plan-heading`},render:e=>(0,p.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,p.jsx)(`span`,{id:`plan-heading`,className:`text-sm font-semibold text-text-input-normal`,children:`Payment plan`}),(0,p.jsx)(d.Root,{...e,children:b.map(({value:e,label:t})=>(0,p.jsx)(d.Item,{value:e,children:t},e))})]}),play:async({canvasElement:e})=>{let t=v(e);await m(t.getByRole(`radiogroup`,{name:`Payment plan`})).toBeInTheDocument()}},I={tags:[`!dev`,`!autodocs`,`!manifest`],render:e=>(0,p.jsxs)(d.Root,{...e,children:[(0,p.jsx)(d.Item,{value:`monthly`,disabled:!0,children:`Monthly (no longer offered)`}),(0,p.jsx)(d.Item,{value:`quarterly`,children:`Quarterly`}),(0,p.jsx)(d.Item,{value:`annual`,children:`Annual`})]}),play:async({canvasElement:e})=>{let t=v(e);await m(t.getByRole(`radio`,{name:/Monthly/})).toBeChecked(),await g.tab(),await m(t.getByRole(`radio`,{name:`Quarterly`})).toHaveFocus()}},L={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>{let[e,t]=(0,f.useState)(null);return(0,p.jsxs)(`form`,{className:`flex flex-col items-start gap-6`,onSubmit:e=>{e.preventDefault(),t(String(new FormData(e.currentTarget).get(`plan`)))},children:[(0,p.jsx)(d.Root,{"aria-label":`Payment plan`,name:`plan`,defaultValue:`monthly`,children:b.map(({value:e,label:t})=>(0,p.jsx)(d.Item,{value:e,children:t},e))}),(0,p.jsxs)(`div`,{className:`flex gap-3`,children:[(0,p.jsx)(i,{type:`reset`,variant:`secondary`,children:`Reset`}),(0,p.jsx)(i,{type:`submit`,children:`Submit`})]}),e&&(0,p.jsxs)(`output`,{className:`text-sm`,children:[`Submitted: `,e]})]})},play:async({canvasElement:e})=>{let t=v(e);await g.click(t.getByRole(`radio`,{name:`Annual`})),await g.click(t.getByRole(`button`,{name:`Reset`})),await m(t.getByRole(`radio`,{name:`Monthly`})).toBeChecked(),await m(t.getByRole(`radio`,{name:`Annual`})).not.toBeChecked(),await g.click(t.getByRole(`button`,{name:`Submit`})),await m(await t.findByRole(`status`)).toHaveTextContent(`monthly`)}},R={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>{let[e,t]=(0,f.useState)(`quarterly`),[n,r]=(0,f.useState)(null);return(0,p.jsxs)(`form`,{className:`flex flex-col items-start gap-6`,onSubmit:e=>{e.preventDefault(),r(String(new FormData(e.currentTarget).get(`plan`)))},children:[(0,p.jsx)(d.Root,{"aria-label":`Payment plan`,name:`plan`,value:e,onValueChange:t,children:b.map(({value:e,label:t})=>(0,p.jsx)(d.Item,{value:e,children:t},e))}),(0,p.jsxs)(`div`,{className:`flex gap-3`,children:[(0,p.jsx)(i,{type:`reset`,variant:`secondary`,children:`Reset`}),(0,p.jsx)(i,{type:`submit`,children:`Submit`})]}),n&&(0,p.jsxs)(`output`,{className:`text-sm`,children:[`Submitted: `,n]})]})},play:async({canvasElement:e})=>{let t=v(e);await g.click(t.getByRole(`radio`,{name:`Annual`})),await g.click(t.getByRole(`button`,{name:`Reset`})),await m(t.getByRole(`radio`,{name:`Annual`})).toBeChecked(),await g.click(t.getByRole(`button`,{name:`Submit`})),await m(await t.findByRole(`status`)).toHaveTextContent(`annual`)}},z={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>{let[e,t]=(0,f.useState)(!1);return(0,p.jsxs)(`form`,{className:`flex flex-col items-start gap-6`,onSubmit:e=>{e.preventDefault(),t(!0)},children:[(0,p.jsx)(d.Root,{"aria-label":`Payment plan`,required:!0,children:b.map(({value:e,label:t})=>(0,p.jsx)(d.Item,{value:e,children:t},e))}),(0,p.jsx)(i,{type:`submit`,children:`Submit`}),e&&(0,p.jsx)(`output`,{className:`text-sm`,children:`Sent`})]})},play:async({canvasElement:e})=>{let t=v(e);await m(t.getByRole(`radiogroup`)).toHaveAttribute(`aria-required`,`true`),await g.click(t.getByRole(`radio`,{name:`Annual`})),await m(e.querySelector(`form`).checkValidity()).toBe(!0),await g.click(t.getByRole(`button`,{name:`Submit`})),await m(await t.findByRole(`status`)).toHaveTextContent(`Sent`)}},B={tags:[`!dev`,`!autodocs`,`!manifest`],render:e=>(0,p.jsxs)(d.Root,{...e,children:[(0,p.jsx)(d.Item,{id:`plan-monthly`,value:`monthly`,children:`Monthly`}),(0,p.jsx)(d.Item,{value:`annual`,children:`Annual`})]}),play:async({canvasElement:e})=>{let t=v(e);await m(t.getByRole(`radio`,{name:`Monthly`})).toHaveAttribute(`id`,`plan-monthly`),await m(t.getByRole(`radio`,{name:`Annual`}).id).not.toBe(``)}},V={tags:[`!dev`,`!autodocs`,`!manifest`],args:{"aria-label":`Plan`,"aria-describedby":`plan-note`,disabled:!1},render:e=>(0,p.jsxs)(o.Root,{disabled:!0,children:[(0,p.jsxs)(o.Content,{children:[(0,p.jsx)(o.Label,{children:`Payment plan`}),(0,p.jsx)(o.Description,{children:`How often the insured pays the premium.`})]}),(0,p.jsx)(`p`,{id:`plan-note`,children:`Changing it starts at the next renewal.`}),(0,p.jsx)(d.Root,{...e,children:b.map(({value:e,label:t})=>(0,p.jsx)(d.Item,{value:e,children:t},e))})]}),play:async({canvasElement:e})=>{let t=v(e),n=t.getByRole(`radiogroup`,{name:`Plan`});await m(n).not.toHaveAttribute(`aria-labelledby`),await m(n).toHaveAccessibleDescription(`How often the insured pays the premium. Changing it starts at the next renewal.`);for(let e of t.getAllByRole(`radio`))await m(e).toBeEnabled()}},H={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>{let[e,t]=(0,f.useState)(``);return(0,p.jsxs)(`div`,{className:`flex flex-col items-start gap-6`,children:[(0,p.jsx)(i,{variant:`secondary`,size:`sm`,onClick:()=>t(null),children:`Clear`}),(0,p.jsxs)(d.Root,{"aria-label":`Payment plan`,value:e,onValueChange:t,children:[(0,p.jsx)(d.Item,{value:``,children:`None`}),(0,p.jsx)(d.Item,{value:`monthly`,children:`Monthly`})]})]})},play:async({canvasElement:e})=>{let t=v(e);await m(t.getByRole(`radio`,{name:`None`})).toBeChecked(),await g.click(t.getByRole(`button`,{name:`Clear`})),await m(t.getByRole(`radio`,{name:`None`})).not.toBeChecked(),await m(t.getByRole(`radio`,{name:`Monthly`})).not.toBeChecked()}},U={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>{let{control:e,reset:t}=s();return(0,p.jsxs)(`div`,{className:`flex flex-col items-start gap-6`,children:[(0,p.jsx)(l,{name:`plan`,control:e,render:({field:e})=>(0,p.jsx)(d.Root,{"aria-label":`Payment plan`,controlRef:e.ref,value:e.value,onValueChange:e.onChange,children:b.map(({value:e,label:t})=>(0,p.jsx)(d.Item,{value:e,children:t},e))})}),(0,p.jsx)(i,{variant:`secondary`,size:`sm`,onClick:()=>t(),children:`Reset form`})]})},play:async({canvasElement:e})=>{let t=v(e);await g.click(t.getByRole(`radio`,{name:`Annual`})),await m(t.getByRole(`radio`,{name:`Annual`})).toBeChecked(),await g.click(t.getByRole(`button`,{name:`Reset form`}));for(let e of t.getAllByRole(`radio`))await m(e).not.toBeChecked()}},W={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>{let[e,t]=(0,f.useState)(null);return(0,f.useEffect)(()=>{t(`annual`)},[]),(0,p.jsx)(d.Root,{"aria-label":`Payment plan`,readOnly:!0,value:e,children:b.map(({value:e,label:t})=>(0,p.jsx)(d.Item,{value:e,children:t},e))})},play:async({canvasElement:e})=>{let t=v(e),n=()=>t.getAllByRole(`radio`).filter(e=>e.tabIndex===0);await _(()=>m(t.getByRole(`radio`,{name:`Annual`})).toBeChecked()),await m(n()).toEqual([t.getByRole(`radio`,{name:`Annual`})]),await g.click(t.getByRole(`radio`,{name:`Quarterly`})),await m(n()).toEqual([t.getByRole(`radio`,{name:`Annual`})])}},G={tags:[`!dev`,`!autodocs`,`!manifest`],play:async({canvasElement:e})=>{let t=v(e);await g.click(t.getByText(`Quarterly`)),await m(t.getByRole(`radio`,{name:`Quarterly`})).toBeChecked(),await m(t.getByRole(`radio`,{name:`Quarterly`})).toHaveFocus(),await g.keyboard(`{ArrowDown}`),await m(t.getByRole(`radio`,{name:`Annual`})).toBeChecked()}},K=[`Default`,`Horizontal`,`InsideField`,`Disabled`,`DisabledItem`,`ReadOnly`,`Invalid`,`Controlled`,`InForm`,`WithReactHookForm`,`LongLabel`,`AllStates`,`Keyboard`,`NoSelection`,`LabelledByHeading`,`DisabledSelectedItem`,`FormReset`,`FormResetControlled`,`RequiredWithoutName`,`ItemId`,`InsideFieldOverridden`,`EmptyStringOption`,`ResetToUndefined`,`SingleTabStop`,`LabelPressFocus`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    onValueChange: fn()
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('radiogroup', {
      name: 'Payment plan'
    })).toBeInTheDocument();
    await expect(canvas.getByRole('radio', {
      name: 'Monthly'
    })).toBeChecked();
    await expect(canvas.getByText('Monthly')).toHaveStyle({
      color: 'rgb(22, 24, 29)'
    });
    await userEvent.click(canvas.getByRole('radio', {
      name: 'Quarterly'
    }));
    await expect(canvas.getByRole('radio', {
      name: 'Quarterly'
    })).toBeChecked();
    await expect(canvas.getByRole('radio', {
      name: 'Monthly'
    })).not.toBeChecked();
    await expect(args.onValueChange).toHaveBeenLastCalledWith('quarterly');
    await userEvent.click(canvas.getByText('Annual'));
    await expect(canvas.getByRole('radio', {
      name: 'Annual'
    })).toBeChecked();
    await expect(args.onValueChange).toHaveBeenLastCalledWith('annual');
    const monthly = canvas.getByRole('radio', {
      name: 'Monthly'
    });
    await userEvent.click(monthly.closest('[data-slot=radio-group-item-control]')!);
    await expect(monthly).toBeChecked();
  }
}`,...x.parameters?.docs?.source},description:{story:`@summary Uncontrolled group with one item selected`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'horizontal'
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const [monthly, quarterly] = canvas.getAllByRole('radio').map(radio => radio.closest('[data-slot=radio-group-item]')!.getBoundingClientRect()) as [DOMRect, DOMRect];
    await expect(canvas.getByRole('radiogroup')).toHaveAttribute('data-orientation', 'horizontal');
    await expect(canvas.getByRole('radiogroup')).toHaveAttribute('aria-orientation', 'horizontal');
    await expect(quarterly.top).toBe(monthly.top);
    await expect(quarterly.left - monthly.right).toBe(24);
  }
}`,...S.parameters?.docs?.source},description:{story:`Items laid in a row, 24px apart, wrapping when the row runs out of room.

@summary Items in a row`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': undefined,
    defaultValue: undefined
  },
  render: args => <Field.Root invalid required>
            <Field.Content>
                <Field.Label>Payment plan</Field.Label>
                <Field.Description>How often the insured pays the premium.</Field.Description>
            </Field.Content>
            <RadioGroup.Root {...args}>
                {PLANS.map(({
        value,
        label
      }) => <RadioGroup.Item key={value} value={value}>
                        {label}
                    </RadioGroup.Item>)}
            </RadioGroup.Root>
            <Field.Error errors={[{
      message: 'Choose a payment plan'
    }]} />
        </Field.Root>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('radiogroup', {
      name: /Payment plan/
    });
    await expect(group).toHaveAccessibleDescription(/premium.*Choose a payment plan|Choose a payment plan.*premium/);
    await expect(group).toHaveAttribute('aria-invalid', 'true');
    await expect(group).toHaveAttribute('aria-required', 'true');
  }
}`,...C.parameters?.docs?.source},description:{story:"Inside a `Field.Root`, label, messages, `invalid`, `required` and\n`disabled` reach the group with nothing wired by hand.\n\n@summary Wired to a surrounding Field",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    onValueChange: fn()
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    for (const radio of canvas.getAllByRole('radio')) {
      await expect(radio).toBeDisabled();
    }
    await expect(canvas.getByText('Monthly')).toHaveStyle({
      color: 'rgb(207, 210, 219)'
    });
    await userEvent.click(canvas.getByText('Annual'));
    await expect(canvas.getByRole('radio', {
      name: 'Monthly'
    })).toBeChecked();
    await expect(args.onValueChange).not.toHaveBeenCalled();
  }
}`,...w.parameters?.docs?.source},description:{story:`@summary Whole group disabled`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    onValueChange: fn()
  },
  render: args => <RadioGroup.Root {...args}>
            <RadioGroup.Item value="monthly">Monthly</RadioGroup.Item>
            <RadioGroup.Item value="quarterly" disabled>
                Quarterly (not offered by this carrier)
            </RadioGroup.Item>
            <RadioGroup.Item value="annual">Annual</RadioGroup.Item>
        </RadioGroup.Root>,
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('radio', {
      name: /Quarterly/
    })).toBeDisabled();
    await userEvent.click(canvas.getByRole('radio', {
      name: 'Monthly'
    }));
    await userEvent.keyboard('{ArrowDown}');
    await expect(canvas.getByRole('radio', {
      name: 'Annual'
    })).toBeChecked();
    await expect(args.onValueChange).toHaveBeenLastCalledWith('annual');
  }
}`,...T.parameters?.docs?.source},description:{story:`\`disabled\` on one item leaves the rest interactive, and the arrow keys skip
it.

@summary One item disabled`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    readOnly: true,
    onValueChange: fn()
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const annual = canvas.getByRole('radio', {
      name: 'Annual'
    });
    await expect(canvas.getByRole('radiogroup')).toHaveAttribute('aria-readonly', 'true');
    await userEvent.click(annual);
    await userEvent.click(canvas.getByText('Quarterly'));
    await expect(canvas.getByRole('radio', {
      name: 'Monthly'
    })).toBeChecked();
    await expect(annual).not.toBeChecked();
    await expect(args.onValueChange).not.toHaveBeenCalled();
  }
}`,...E.parameters?.docs?.source},description:{story:`The items stay focusable but the selection does not change, by pointer or
by keyboard.

@summary Read-only group`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-invalid': true,
    'aria-describedby': 'plan-error',
    defaultValue: undefined
  },
  render: args => <div className="flex flex-col gap-2">
            <RadioGroup.Root {...args}>
                {PLANS.map(({
        value,
        label
      }) => <RadioGroup.Item key={value} value={value}>
                        {label}
                    </RadioGroup.Item>)}
            </RadioGroup.Root>
            <p id="plan-error" className="text-sm text-text-input-destructive">
                Choose a payment plan.
            </p>
        </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('radiogroup', {
      name: 'Payment plan'
    });
    await expect(group).toHaveAttribute('aria-invalid', 'true');
    await expect(group).toHaveAccessibleDescription('Choose a payment plan.');
    await expect(canvas.getByRole('radio', {
      name: 'Monthly'
    })).toHaveStyle({
      borderColor: 'rgb(217, 38, 38)'
    });
  }
}`,...D.parameters?.docs?.source},description:{story:'`aria-invalid` sits on the group, which `role="radiogroup"` supports, and\nevery radio paints the destructive border from it.\n\n@summary Failed validation on the group',...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [plan, setPlan] = useState<string | null>('monthly');
    return <div className="flex flex-col items-start gap-6">
                <div className="flex gap-3">
                    <Button variant="secondary" size="sm" onClick={() => setPlan(null)}>
                        Clear
                    </Button>
                    <Button variant="secondary" size="sm" onClick={() => setPlan('annual')}>
                        Choose annual
                    </Button>
                </div>
                <RadioGroup.Root aria-label="Payment plan" value={plan} onValueChange={setPlan}>
                    {PLANS.map(({
          value,
          label
        }) => <RadioGroup.Item key={value} value={value}>
                            {label}
                        </RadioGroup.Item>)}
                </RadioGroup.Root>
                <output className="text-sm">Selected: {plan ?? 'none'}</output>
            </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Choose annual'
    }));
    await expect(canvas.getByRole('radio', {
      name: 'Annual'
    })).toBeChecked();
    await userEvent.tab();
    await expect(canvas.getByRole('radio', {
      name: 'Annual'
    })).toHaveFocus();
    await userEvent.click(canvas.getByRole('radio', {
      name: 'Quarterly'
    }));
    await expect(canvas.getByRole('status')).toHaveTextContent('quarterly');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Clear'
    }));
    for (const radio of canvas.getAllByRole('radio')) {
      await expect(radio).not.toBeChecked();
    }
    await expect(canvas.getByRole('status')).toHaveTextContent('Selected: none');
  }
}`,...O.parameters?.docs?.source},description:{story:`@summary Controlled group whose value is set from outside`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [submitted, setSubmitted] = useState<string | null>(null);
    return <form className="flex flex-col items-start gap-6" onSubmit={event => {
      event.preventDefault();
      setSubmitted(String(new FormData(event.currentTarget).get('plan')));
    }}>
                <RadioGroup.Root aria-label="Payment plan" name="plan" required>
                    {PLANS.map(({
          value,
          label
        }) => <RadioGroup.Item key={value} value={value}>
                            {label}
                        </RadioGroup.Item>)}
                </RadioGroup.Root>
                <Button type="submit">Submit</Button>
                {submitted && <output className="text-sm">Submitted: {submitted}</output>}
            </form>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Submit'
    }));
    await expect(canvas.queryByRole('status')).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole('radio', {
      name: 'Annual'
    }));
    await userEvent.click(canvas.getByRole('button', {
      name: 'Submit'
    }));
    await expect(await canvas.findByRole('status')).toHaveTextContent('annual');
  }
}`,...k.parameters?.docs?.source},description:{story:"With `name`, the form submits `name=value` for the selected item, and\n`required` blocks the submission while nothing is selected.\n\n@summary Native form submission",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => {
    const {
      control,
      handleSubmit
    } = useForm<{
      plan: string;
    }>({
      defaultValues: {
        plan: ''
      }
    });
    const [submitted, setSubmitted] = useState<string | null>(null);
    return <form className="flex flex-col items-start gap-6" onSubmit={handleSubmit(data => setSubmitted(data.plan))}>
                <Controller name="plan" control={control} rules={{
        required: 'Choose a payment plan'
      }} render={({
        field,
        fieldState
      }) => <Field.Root invalid={fieldState.invalid} required>
                            <Field.Label>Payment plan</Field.Label>
                            <RadioGroup.Root controlRef={field.ref} value={field.value} onValueChange={field.onChange} onBlur={field.onBlur}>
                                {PLANS.map(({
            value,
            label
          }) => <RadioGroup.Item key={value} value={value}>
                                        {label}
                                    </RadioGroup.Item>)}
                            </RadioGroup.Root>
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
    await userEvent.click(canvas.getByRole('button', {
      name: 'Submit'
    }));
    await expect(canvas.getByRole('radio', {
      name: 'Monthly'
    })).toHaveFocus();
    const group = canvas.getByRole('radiogroup', {
      name: /Payment plan/
    });
    await expect(group).toHaveAccessibleDescription('Choose a payment plan');
    await expect(group).toHaveAttribute('aria-invalid', 'true');
    await expect(group.getBoundingClientRect().top - group.previousElementSibling!.getBoundingClientRect().bottom).toBe(16);
    await userEvent.keyboard('{ArrowDown}');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Submit'
    }));
    await expect(await canvas.findByRole('status')).toHaveTextContent('quarterly');
  }
}`,...A.parameters?.docs?.source},description:{story:`With react-hook-form, wire the group through \`Controller\`. Its \`ref\` lets
the form focus the group on a failed submit: focus lands on the radio Tab
would reach.

@summary React Hook Form through Controller`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: args => <div className="w-60">
            <RadioGroup.Root {...args}>
                <RadioGroup.Item value="monthly">
                    Monthly, charged on the policy's effective day of every month
                </RadioGroup.Item>
                <RadioGroup.Item value="annual">Annual</RadioGroup.Item>
            </RadioGroup.Root>
        </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const radio = canvas.getByRole('radio', {
      name: /Monthly/
    });
    const label = canvas.getByText(/Monthly/);
    const slot = radio.parentElement!.getBoundingClientRect();
    const circle = radio.getBoundingClientRect();
    await expect(label.getBoundingClientRect().height).toBeGreaterThan(24);
    await expect(slot.top).toBe(label.getBoundingClientRect().top);
    await expect(slot.height).toBe(24);
    await expect(circle.top - slot.top).toBe(4);
    await expect(circle.width).toBe(16);
  }
}`,...j.parameters?.docs?.source},description:{story:`A long label wraps under itself and the radio stays level with its first
line.

@summary Wrapping label keeps the radio on the first line`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap gap-10">
            {([['Enabled', {}], ['Disabled', {
      disabled: true
    }], ['Invalid', {
      'aria-invalid': true
    }], ['Read-only', {
      readOnly: true
    }]] as const).map(([title, props]) => <div key={title} className="flex flex-col gap-2">
                    <span className="text-xs text-text-input-placeholder">{title}</span>
                    <RadioGroup.Root aria-label={\`\${title} payment plan\`} defaultValue="quarterly" {...props}>
                        {PLANS.map(({
          value,
          label
        }) => <RadioGroup.Item key={value} value={value}>
                                {label}
                            </RadioGroup.Item>)}
                    </RadioGroup.Root>
                </div>)}
        </div>
}`,...M.parameters?.docs?.source},description:{story:`Every state of an item side by side, for checking against the design:
enabled, disabled, invalid and read-only, each with one item selected.

@summary Visual comparison of the item states`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!manifest'],
  args: {
    onValueChange: fn()
  },
  render: args => <div className="flex flex-col items-start gap-6">
            <RadioGroup.Root {...args}>
                {PLANS.map(({
        value,
        label
      }) => <RadioGroup.Item key={value} value={value}>
                        {label}
                    </RadioGroup.Item>)}
            </RadioGroup.Root>
            <Button variant="secondary">Continue</Button>
        </div>,
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.tab();
    await expect(canvas.getByRole('radio', {
      name: 'Monthly'
    })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await expect(canvas.getByRole('radio', {
      name: 'Quarterly'
    })).toHaveFocus();
    await expect(canvas.getByRole('radio', {
      name: 'Quarterly'
    })).toBeChecked();
    await expect(args.onValueChange).toHaveBeenLastCalledWith('quarterly');
    await userEvent.keyboard('{ArrowUp}{ArrowUp}');
    await expect(canvas.getByRole('radio', {
      name: 'Annual'
    })).toBeChecked();
    await userEvent.tab();
    await expect(canvas.getByRole('button', {
      name: 'Continue'
    })).toHaveFocus();
  }
}`,...N.parameters?.docs?.source},description:{story:`Tab enters the group on the selected item and leaves it on the next Tab;
the arrow keys move the selection, wrapping at the ends.

@summary Keyboard navigation and selection`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!manifest'],
  args: {
    defaultValue: undefined,
    onValueChange: fn()
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    for (const radio of canvas.getAllByRole('radio')) {
      await expect(radio).not.toBeChecked();
    }
    await userEvent.tab();
    await expect(canvas.getByRole('radio', {
      name: 'Monthly'
    })).toHaveFocus();
    await expect(canvas.getByRole('radio', {
      name: 'Monthly'
    })).not.toBeChecked();
    await expect(args.onValueChange).not.toHaveBeenCalled();
  }
}`,...P.parameters?.docs?.source},description:{story:`With no \`defaultValue\` nothing is selected, and Tab lands on the first item
without selecting it.

@summary Group that starts with nothing selected`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!manifest'],
  args: {
    'aria-label': undefined,
    'aria-labelledby': 'plan-heading'
  },
  render: args => <div className="flex flex-col gap-2">
            <span id="plan-heading" className="text-sm font-semibold text-text-input-normal">
                Payment plan
            </span>
            <RadioGroup.Root {...args}>
                {PLANS.map(({
        value,
        label
      }) => <RadioGroup.Item key={value} value={value}>
                        {label}
                    </RadioGroup.Item>)}
            </RadioGroup.Root>
        </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('radiogroup', {
      name: 'Payment plan'
    })).toBeInTheDocument();
  }
}`,...F.parameters?.docs?.source},description:{story:`@summary Group named by a visible heading`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!manifest'],
  render: args => <RadioGroup.Root {...args}>
            <RadioGroup.Item value="monthly" disabled>
                Monthly (no longer offered)
            </RadioGroup.Item>
            <RadioGroup.Item value="quarterly">Quarterly</RadioGroup.Item>
            <RadioGroup.Item value="annual">Annual</RadioGroup.Item>
        </RadioGroup.Root>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('radio', {
      name: /Monthly/
    })).toBeChecked();
    await userEvent.tab();
    await expect(canvas.getByRole('radio', {
      name: 'Quarterly'
    })).toHaveFocus();
  }
}`,...I.parameters?.docs?.source},description:{story:`When the selected item is disabled, Tab enters the group on the first
enabled item instead, so the group stays reachable by keyboard.

@summary Selected item disabled`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!manifest'],
  render: () => {
    const [submitted, setSubmitted] = useState<string | null>(null);
    return <form className="flex flex-col items-start gap-6" onSubmit={event => {
      event.preventDefault();
      setSubmitted(String(new FormData(event.currentTarget).get('plan')));
    }}>
                <RadioGroup.Root aria-label="Payment plan" name="plan" defaultValue="monthly">
                    {PLANS.map(({
          value,
          label
        }) => <RadioGroup.Item key={value} value={value}>
                            {label}
                        </RadioGroup.Item>)}
                </RadioGroup.Root>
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
    await userEvent.click(canvas.getByRole('radio', {
      name: 'Annual'
    }));
    await userEvent.click(canvas.getByRole('button', {
      name: 'Reset'
    }));
    await expect(canvas.getByRole('radio', {
      name: 'Monthly'
    })).toBeChecked();
    await expect(canvas.getByRole('radio', {
      name: 'Annual'
    })).not.toBeChecked();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Submit'
    }));
    await expect(await canvas.findByRole('status')).toHaveTextContent('monthly');
  }
}`,...L.parameters?.docs?.source},description:{story:`A native form reset puts an uncontrolled group back on its \`defaultValue\`,
on screen and in what the form submits.

@summary Native form reset`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!manifest'],
  render: () => {
    const [plan, setPlan] = useState('quarterly');
    const [submitted, setSubmitted] = useState<string | null>(null);
    return <form className="flex flex-col items-start gap-6" onSubmit={event => {
      event.preventDefault();
      setSubmitted(String(new FormData(event.currentTarget).get('plan')));
    }}>
                <RadioGroup.Root aria-label="Payment plan" name="plan" value={plan} onValueChange={setPlan}>
                    {PLANS.map(({
          value,
          label
        }) => <RadioGroup.Item key={value} value={value}>
                            {label}
                        </RadioGroup.Item>)}
                </RadioGroup.Root>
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
    await userEvent.click(canvas.getByRole('radio', {
      name: 'Annual'
    }));
    await userEvent.click(canvas.getByRole('button', {
      name: 'Reset'
    }));
    await expect(canvas.getByRole('radio', {
      name: 'Annual'
    })).toBeChecked();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Submit'
    }));
    await expect(await canvas.findByRole('status')).toHaveTextContent('annual');
  }
}`,...R.parameters?.docs?.source},description:{story:`A native form reset leaves a controlled group on its \`value\`, and the form
submits that value too.

@summary Native form reset on a controlled group`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!manifest'],
  render: () => {
    const [submitted, setSubmitted] = useState(false);
    return <form className="flex flex-col items-start gap-6" onSubmit={event => {
      event.preventDefault();
      setSubmitted(true);
    }}>
                <RadioGroup.Root aria-label="Payment plan" required>
                    {PLANS.map(({
          value,
          label
        }) => <RadioGroup.Item key={value} value={value}>
                            {label}
                        </RadioGroup.Item>)}
                </RadioGroup.Root>
                <Button type="submit">Submit</Button>
                {submitted && <output className="text-sm">Sent</output>}
            </form>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('radiogroup')).toHaveAttribute('aria-required', 'true');
    await userEvent.click(canvas.getByRole('radio', {
      name: 'Annual'
    }));
    await expect(canvasElement.querySelector('form')!.checkValidity()).toBe(true);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Submit'
    }));
    await expect(await canvas.findByRole('status')).toHaveTextContent('Sent');
  }
}`,...z.parameters?.docs?.source},description:{story:"Without `name` the radios are not one native group, so `required` only\nmarks the group (`aria-required`) and leaves validation to the form: a\nselection never leaves the form invalid.\n\n@summary Required without a name",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!manifest'],
  render: args => <RadioGroup.Root {...args}>
            <RadioGroup.Item id="plan-monthly" value="monthly">
                Monthly
            </RadioGroup.Item>
            <RadioGroup.Item value="annual">Annual</RadioGroup.Item>
        </RadioGroup.Root>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('radio', {
      name: 'Monthly'
    })).toHaveAttribute('id', 'plan-monthly');
    await expect(canvas.getByRole('radio', {
      name: 'Annual'
    }).id).not.toBe('');
  }
}`,...B.parameters?.docs?.source},description:{story:`@summary Item id reaches the radio`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!manifest'],
  args: {
    'aria-label': 'Plan',
    'aria-describedby': 'plan-note',
    disabled: false
  },
  render: args => <Field.Root disabled>
            <Field.Content>
                <Field.Label>Payment plan</Field.Label>
                <Field.Description>How often the insured pays the premium.</Field.Description>
            </Field.Content>
            <p id="plan-note">Changing it starts at the next renewal.</p>
            <RadioGroup.Root {...args}>
                {PLANS.map(({
        value,
        label
      }) => <RadioGroup.Item key={value} value={value}>
                        {label}
                    </RadioGroup.Item>)}
            </RadioGroup.Root>
        </Field.Root>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('radiogroup', {
      name: 'Plan'
    });
    await expect(group).not.toHaveAttribute('aria-labelledby');
    await expect(group).toHaveAccessibleDescription('How often the insured pays the premium. Changing it starts at the next renewal.');
    for (const radio of canvas.getAllByRole('radio')) {
      await expect(radio).toBeEnabled();
    }
  }
}`,...V.parameters?.docs?.source},description:{story:"`aria-label` and `disabled={false}` on the group win over the field. Its own\n`aria-describedby` joins the field's messages instead of replacing them.\n\n@summary Own props override the Field wiring",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!manifest'],
  render: () => {
    const [plan, setPlan] = useState<string | null>('');
    return <div className="flex flex-col items-start gap-6">
                <Button variant="secondary" size="sm" onClick={() => setPlan(null)}>
                    Clear
                </Button>
                <RadioGroup.Root aria-label="Payment plan" value={plan} onValueChange={setPlan}>
                    <RadioGroup.Item value="">None</RadioGroup.Item>
                    <RadioGroup.Item value="monthly">Monthly</RadioGroup.Item>
                </RadioGroup.Root>
            </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('radio', {
      name: 'None'
    })).toBeChecked();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Clear'
    }));
    await expect(canvas.getByRole('radio', {
      name: 'None'
    })).not.toBeChecked();
    await expect(canvas.getByRole('radio', {
      name: 'Monthly'
    })).not.toBeChecked();
  }
}`,...H.parameters?.docs?.source},description:{story:`An item can carry the empty string, for a "None" choice: \`''\` selects it,
and only \`null\` leaves the group without a selection.

@summary Empty-string value for a None option`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!manifest'],
  render: () => {
    const {
      control,
      reset
    } = useForm<{
      plan?: string;
    }>();
    return <div className="flex flex-col items-start gap-6">
                <Controller name="plan" control={control} render={({
        field
      }) => <RadioGroup.Root aria-label="Payment plan" controlRef={field.ref} value={field.value} onValueChange={field.onChange}>
                            {PLANS.map(({
          value,
          label
        }) => <RadioGroup.Item key={value} value={value}>
                                    {label}
                                </RadioGroup.Item>)}
                        </RadioGroup.Root>} />
                <Button variant="secondary" size="sm" onClick={() => reset()}>
                    Reset form
                </Button>
            </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('radio', {
      name: 'Annual'
    }));
    await expect(canvas.getByRole('radio', {
      name: 'Annual'
    })).toBeChecked();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Reset form'
    }));
    for (const radio of canvas.getAllByRole('radio')) {
      await expect(radio).not.toBeChecked();
    }
  }
}`,...U.parameters?.docs?.source},description:{story:`A react-hook-form reset with no default values sets the field back to
\`undefined\`: the group clears instead of keeping the last pick on screen.

@summary Form reset to undefined clears the selection`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!manifest'],
  render: () => {
    const [plan, setPlan] = useState<string | null>(null);
    useEffect(() => {
      setPlan('annual');
    }, []);
    return <RadioGroup.Root aria-label="Payment plan" readOnly value={plan}>
                {PLANS.map(({
        value,
        label
      }) => <RadioGroup.Item key={value} value={value}>
                        {label}
                    </RadioGroup.Item>)}
            </RadioGroup.Root>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const stops = () => canvas.getAllByRole('radio').filter(radio => radio.tabIndex === 0);
    await waitFor(() => expect(canvas.getByRole('radio', {
      name: 'Annual'
    })).toBeChecked());
    await expect(stops()).toEqual([canvas.getByRole('radio', {
      name: 'Annual'
    })]);
    await userEvent.click(canvas.getByRole('radio', {
      name: 'Quarterly'
    }));
    await expect(stops()).toEqual([canvas.getByRole('radio', {
      name: 'Annual'
    })]);
  }
}`,...W.parameters?.docs?.source},description:{story:`The group is always one Tab stop, even read-only with a value that arrives
after mount and a press that moves focus to another radio.

@summary Single tab stop when read-only`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByText('Quarterly'));
    await expect(canvas.getByRole('radio', {
      name: 'Quarterly'
    })).toBeChecked();
    await expect(canvas.getByRole('radio', {
      name: 'Quarterly'
    })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await expect(canvas.getByRole('radio', {
      name: 'Annual'
    })).toBeChecked();
  }
}`,...G.parameters?.docs?.source},description:{story:`A press on an item's text focuses that item, so the arrow keys continue
from the one just picked.

@summary Pressing a label focuses its radio`,...G.parameters?.docs?.description}}}})))()}q();export{M as AllStates,O as Controlled,x as Default,w as Disabled,T as DisabledItem,I as DisabledSelectedItem,H as EmptyStringOption,L as FormReset,R as FormResetControlled,S as Horizontal,k as InForm,C as InsideField,V as InsideFieldOverridden,D as Invalid,B as ItemId,N as Keyboard,G as LabelPressFocus,F as LabelledByHeading,j as LongLabel,P as NoSelection,E as ReadOnly,z as RequiredWithoutName,U as ResetToUndefined,W as SingleTabStop,A as WithReactHookForm,K as __namedExportsOrder,y as default};