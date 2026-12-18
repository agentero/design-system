import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-Bs4aE9nD.js";import{n,t as r}from"./runtime-glbVCfgk.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{n as a,t as o}from"./button-BMHkWvRM.js";import{n as s,t as c}from"./field-BLTdfy3c.js";import{a as l,r as u,t as d}from"./index.esm-B2JctnGY.js";import{n as f,t as p}from"./radio-group-DMzuos5N.js";var m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{r(),m=t(),u(),f(),a(),s(),h=i(),n(),{expect:g,fn:_,userEvent:v,waitFor:y,within:b}=__STORYBOOK_MODULE_TEST__,x={parameters:{docs:{description:{component:"`Root` owns the selected value; each `Item` is a radio with its label."}}},title:`Components/RadioGroup`,component:p.Root,subcomponents:{"RadioGroup.Item":p.Item},tags:[`autodocs`],argTypes:{disabled:{control:`boolean`},readOnly:{control:`boolean`},required:{control:`boolean`},orientation:{control:`inline-radio`,options:[`vertical`,`horizontal`]},variant:{control:`inline-radio`,options:[`default`,`chip`]},"aria-invalid":{control:`boolean`},onValueChange:{action:`valueChange`}},args:{"aria-label":`Payment plan`,defaultValue:`monthly`},render:e=>(0,h.jsx)(p.Root,{...e,children:S.map(({value:e,label:t})=>(0,h.jsx)(p.Item,{value:e,children:t},e))})},S=[{value:`monthly`,label:`Monthly`},{value:`quarterly`,label:`Quarterly`},{value:`annual`,label:`Annual`}],C={args:{onValueChange:_()},play:async({args:e,canvasElement:t})=>{let n=b(t);await g(n.getByRole(`radiogroup`,{name:`Payment plan`})).toBeInTheDocument(),await g(n.getByRole(`radio`,{name:`Monthly`})).toBeChecked(),await g(n.getByText(`Monthly`)).toHaveStyle({color:`rgb(22, 24, 29)`}),await v.click(n.getByRole(`radio`,{name:`Quarterly`})),await g(n.getByRole(`radio`,{name:`Quarterly`})).toBeChecked(),await g(n.getByRole(`radio`,{name:`Monthly`})).not.toBeChecked(),await g(e.onValueChange).toHaveBeenLastCalledWith(`quarterly`),await v.click(n.getByText(`Annual`)),await g(n.getByRole(`radio`,{name:`Annual`})).toBeChecked(),await g(e.onValueChange).toHaveBeenLastCalledWith(`annual`);let r=n.getByRole(`radio`,{name:`Monthly`});await v.click(r.closest(`[data-slot=radio-group-item-control]`)),await g(r).toBeChecked()}},w={args:{orientation:`horizontal`},play:async({canvasElement:e})=>{let t=b(e),[n,r]=t.getAllByRole(`radio`).map(e=>e.closest(`[data-slot=radio-group-item]`).getBoundingClientRect());await g(t.getByRole(`radiogroup`)).toHaveAttribute(`data-orientation`,`horizontal`),await g(t.getByRole(`radiogroup`)).toHaveAttribute(`aria-orientation`,`horizontal`),await g(r.top).toBe(n.top),await g(r.left-n.right).toBe(24)}},T={args:{variant:`chip`,orientation:`horizontal`,onValueChange:_()},play:async({args:e,canvasElement:t})=>{let n=b(t),r=e=>n.getByRole(`radio`,{name:e}).closest(`[data-slot=radio-group-item-label]`),[i,a]=[r(`Monthly`),r(`Quarterly`)].map(e=>e.getBoundingClientRect());await g(n.getByRole(`radiogroup`)).toHaveAttribute(`data-variant`,`chip`),await g(a.left-i.right).toBe(8),await g(r(`Monthly`)).toHaveStyle({backgroundColor:`rgb(227, 227, 227)`}),await g(r(`Quarterly`)).toHaveStyle({borderColor:`rgb(205, 205, 205)`}),await g(n.getByRole(`radio`,{name:`Monthly`}).closest(`[data-slot=radio-group-item-control]`)).toHaveClass(`sr-only`),await v.click(n.getByText(`Quarterly`)),await g(n.getByRole(`radio`,{name:`Quarterly`})).toBeChecked(),await g(e.onValueChange).toHaveBeenLastCalledWith(`quarterly`),await y(()=>g(r(`Quarterly`)).toHaveStyle({backgroundColor:`rgb(227, 227, 227)`})),await v.keyboard(`{ArrowRight}`),await g(n.getByRole(`radio`,{name:`Annual`})).toBeChecked(),await g(n.getByRole(`radio`,{name:`Annual`})).toHaveFocus()}},E={args:{variant:`chip`,orientation:`horizontal`,"aria-invalid":!0},play:async({canvasElement:e})=>{let t=b(e),n=t.getByRole(`radio`,{name:`Quarterly`}).closest(`[data-slot=radio-group-item-label]`);await g(n).toHaveStyle({borderColor:`rgb(217, 38, 38)`});let r=t.getByRole(`radio`,{name:`Monthly`}).closest(`[data-slot=radio-group-item-label]`);await g(t.getByRole(`radio`,{name:`Monthly`})).toBeChecked(),await g(r).toHaveStyle({borderColor:`rgb(217, 38, 38)`})}},D={args:{variant:`chip`,orientation:`horizontal`,disabled:!0},play:async({canvasElement:e})=>{let t=b(e),n=e=>t.getByRole(`radio`,{name:e}).closest(`[data-slot=radio-group-item-label]`);await g(n(`Quarterly`)).toHaveStyle({backgroundColor:`rgb(247, 248, 250)`}),await g(n(`Monthly`)).toHaveStyle({backgroundColor:`rgb(227, 227, 227)`})}},O={args:{"aria-label":void 0,defaultValue:void 0},render:e=>(0,h.jsxs)(c.Root,{invalid:!0,required:!0,children:[(0,h.jsxs)(c.Content,{children:[(0,h.jsx)(c.Label,{children:`Payment plan`}),(0,h.jsx)(c.Description,{children:`How often the insured pays the premium.`})]}),(0,h.jsx)(p.Root,{...e,children:S.map(({value:e,label:t})=>(0,h.jsx)(p.Item,{value:e,children:t},e))}),(0,h.jsx)(c.Error,{errors:[{message:`Choose a payment plan`}]})]}),play:async({canvasElement:e})=>{let t=b(e).getByRole(`radiogroup`,{name:/Payment plan/});await g(t).toHaveAccessibleDescription(/premium.*Choose a payment plan|Choose a payment plan.*premium/),await g(t).toHaveAttribute(`aria-invalid`,`true`),await g(t).toHaveAttribute(`aria-required`,`true`)}},k={args:{disabled:!0,onValueChange:_()},play:async({args:e,canvasElement:t})=>{let n=b(t);for(let e of n.getAllByRole(`radio`))await g(e).toBeDisabled();await g(n.getByText(`Monthly`)).toHaveStyle({color:`rgb(207, 210, 219)`}),await v.click(n.getByText(`Annual`)),await g(n.getByRole(`radio`,{name:`Monthly`})).toBeChecked(),await g(e.onValueChange).not.toHaveBeenCalled()}},A={args:{onValueChange:_()},render:e=>(0,h.jsxs)(p.Root,{...e,children:[(0,h.jsx)(p.Item,{value:`monthly`,children:`Monthly`}),(0,h.jsx)(p.Item,{value:`quarterly`,disabled:!0,children:`Quarterly (not offered by this carrier)`}),(0,h.jsx)(p.Item,{value:`annual`,children:`Annual`})]}),play:async({args:e,canvasElement:t})=>{let n=b(t);await g(n.getByRole(`radio`,{name:/Quarterly/})).toBeDisabled(),await v.click(n.getByRole(`radio`,{name:`Monthly`})),await v.keyboard(`{ArrowDown}`),await g(n.getByRole(`radio`,{name:`Annual`})).toBeChecked(),await g(e.onValueChange).toHaveBeenLastCalledWith(`annual`)}},j={args:{readOnly:!0,onValueChange:_()},play:async({args:e,canvasElement:t})=>{let n=b(t),r=n.getByRole(`radio`,{name:`Annual`});await g(n.getByRole(`radiogroup`)).toHaveAttribute(`aria-readonly`,`true`),await v.click(r),await v.click(n.getByText(`Quarterly`)),await g(n.getByRole(`radio`,{name:`Monthly`})).toBeChecked(),await g(r).not.toBeChecked(),await g(e.onValueChange).not.toHaveBeenCalled()}},M={args:{"aria-invalid":!0,"aria-describedby":`plan-error`,defaultValue:void 0},render:e=>(0,h.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,h.jsx)(p.Root,{...e,children:S.map(({value:e,label:t})=>(0,h.jsx)(p.Item,{value:e,children:t},e))}),(0,h.jsx)(`p`,{id:`plan-error`,className:`text-sm text-text-input-destructive`,children:`Choose a payment plan.`})]}),play:async({canvasElement:e})=>{let t=b(e),n=t.getByRole(`radiogroup`,{name:`Payment plan`});await g(n).toHaveAttribute(`aria-invalid`,`true`),await g(n).toHaveAccessibleDescription(`Choose a payment plan.`),await g(t.getByRole(`radio`,{name:`Monthly`})).toHaveStyle({borderColor:`rgb(217, 38, 38)`})}},N={render:()=>{let[e,t]=(0,m.useState)(`monthly`);return(0,h.jsxs)(`div`,{className:`flex flex-col items-start gap-6`,children:[(0,h.jsxs)(`div`,{className:`flex gap-3`,children:[(0,h.jsx)(o,{variant:`secondary`,size:`sm`,onClick:()=>t(null),children:`Clear`}),(0,h.jsx)(o,{variant:`secondary`,size:`sm`,onClick:()=>t(`annual`),children:`Choose annual`})]}),(0,h.jsx)(p.Root,{"aria-label":`Payment plan`,value:e,onValueChange:t,children:S.map(({value:e,label:t})=>(0,h.jsx)(p.Item,{value:e,children:t},e))}),(0,h.jsxs)(`output`,{className:`text-sm`,children:[`Selected: `,e??`none`]})]})},play:async({canvasElement:e})=>{let t=b(e);await v.click(t.getByRole(`button`,{name:`Choose annual`})),await g(t.getByRole(`radio`,{name:`Annual`})).toBeChecked(),await v.tab(),await g(t.getByRole(`radio`,{name:`Annual`})).toHaveFocus(),await v.click(t.getByRole(`radio`,{name:`Quarterly`})),await g(t.getByRole(`status`)).toHaveTextContent(`quarterly`),await v.click(t.getByRole(`button`,{name:`Clear`}));for(let e of t.getAllByRole(`radio`))await g(e).not.toBeChecked();await g(t.getByRole(`status`)).toHaveTextContent(`Selected: none`)}},P={render:()=>{let[e,t]=(0,m.useState)(null);return(0,h.jsxs)(`form`,{className:`flex flex-col items-start gap-6`,onSubmit:e=>{e.preventDefault(),t(String(new FormData(e.currentTarget).get(`plan`)))},children:[(0,h.jsx)(p.Root,{"aria-label":`Payment plan`,name:`plan`,required:!0,children:S.map(({value:e,label:t})=>(0,h.jsx)(p.Item,{value:e,children:t},e))}),(0,h.jsx)(o,{type:`submit`,children:`Submit`}),e&&(0,h.jsxs)(`output`,{className:`text-sm`,children:[`Submitted: `,e]})]})},play:async({canvasElement:e})=>{let t=b(e);await v.click(t.getByRole(`button`,{name:`Submit`})),await g(t.queryByRole(`status`)).not.toBeInTheDocument(),await v.click(t.getByRole(`radio`,{name:`Annual`})),await v.click(t.getByRole(`button`,{name:`Submit`})),await g(await t.findByRole(`status`)).toHaveTextContent(`annual`)}},F={render:()=>{let{control:e,handleSubmit:t}=l({defaultValues:{plan:``}}),[n,r]=(0,m.useState)(null);return(0,h.jsxs)(`form`,{className:`flex flex-col items-start gap-6`,onSubmit:t(e=>r(e.plan)),children:[(0,h.jsx)(d,{name:`plan`,control:e,rules:{required:`Choose a payment plan`},render:({field:e,fieldState:t})=>(0,h.jsxs)(c.Root,{invalid:t.invalid,required:!0,children:[(0,h.jsx)(c.Label,{children:`Payment plan`}),(0,h.jsx)(p.Root,{controlRef:e.ref,value:e.value,onValueChange:e.onChange,onBlur:e.onBlur,children:S.map(({value:e,label:t})=>(0,h.jsx)(p.Item,{value:e,children:t},e))}),(0,h.jsx)(c.Error,{errors:[t.error]})]})}),(0,h.jsx)(o,{type:`submit`,children:`Submit`}),n&&(0,h.jsxs)(`output`,{className:`text-sm`,children:[`Submitted: `,n]})]})},play:async({canvasElement:e})=>{let t=b(e);await v.click(t.getByRole(`button`,{name:`Submit`})),await g(t.getByRole(`radio`,{name:`Monthly`})).toHaveFocus();let n=t.getByRole(`radiogroup`,{name:/Payment plan/});await g(n).toHaveAccessibleDescription(`Choose a payment plan`),await g(n).toHaveAttribute(`aria-invalid`,`true`),await g(n.getBoundingClientRect().top-n.previousElementSibling.getBoundingClientRect().bottom).toBe(16),await v.keyboard(`{ArrowDown}`),await v.click(t.getByRole(`button`,{name:`Submit`})),await g(await t.findByRole(`status`)).toHaveTextContent(`quarterly`)}},I={render:e=>(0,h.jsx)(`div`,{className:`w-60`,children:(0,h.jsxs)(p.Root,{...e,children:[(0,h.jsx)(p.Item,{value:`monthly`,children:`Monthly, charged on the policy's effective day of every month`}),(0,h.jsx)(p.Item,{value:`annual`,children:`Annual`})]})}),play:async({canvasElement:e})=>{let t=b(e),n=t.getByRole(`radio`,{name:/Monthly/}),r=t.getByText(/Monthly/),i=n.parentElement.getBoundingClientRect(),a=n.getBoundingClientRect();await g(r.getBoundingClientRect().height).toBeGreaterThan(24),await g(i.top).toBe(r.getBoundingClientRect().top),await g(i.height).toBe(24),await g(a.top-i.top).toBe(4),await g(a.width).toBe(16)}},L={render:()=>(0,h.jsx)(`div`,{className:`flex flex-wrap gap-10`,children:[[`Enabled`,{}],[`Disabled`,{disabled:!0}],[`Invalid`,{"aria-invalid":!0}],[`Read-only`,{readOnly:!0}]].map(([e,t])=>(0,h.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,h.jsx)(`span`,{className:`text-xs text-text-input-placeholder`,children:e}),(0,h.jsx)(p.Root,{"aria-label":`${e} payment plan`,defaultValue:`quarterly`,...t,children:S.map(({value:e,label:t})=>(0,h.jsx)(p.Item,{value:e,children:t},e))})]},e))})},R={tags:[`!dev`,`!autodocs`,`!manifest`],args:{onValueChange:_()},render:e=>(0,h.jsxs)(`div`,{className:`flex flex-col items-start gap-6`,children:[(0,h.jsx)(p.Root,{...e,children:S.map(({value:e,label:t})=>(0,h.jsx)(p.Item,{value:e,children:t},e))}),(0,h.jsx)(o,{variant:`secondary`,children:`Continue`})]}),play:async({args:e,canvasElement:t})=>{let n=b(t);await v.tab(),await g(n.getByRole(`radio`,{name:`Monthly`})).toHaveFocus(),await v.keyboard(`{ArrowDown}`),await g(n.getByRole(`radio`,{name:`Quarterly`})).toHaveFocus(),await g(n.getByRole(`radio`,{name:`Quarterly`})).toBeChecked(),await g(e.onValueChange).toHaveBeenLastCalledWith(`quarterly`),await v.keyboard(`{ArrowUp}{ArrowUp}`),await g(n.getByRole(`radio`,{name:`Annual`})).toBeChecked(),await v.tab(),await g(n.getByRole(`button`,{name:`Continue`})).toHaveFocus()}},z={tags:[`!dev`,`!autodocs`,`!manifest`],args:{defaultValue:void 0,onValueChange:_()},play:async({args:e,canvasElement:t})=>{let n=b(t);for(let e of n.getAllByRole(`radio`))await g(e).not.toBeChecked();await v.tab(),await g(n.getByRole(`radio`,{name:`Monthly`})).toHaveFocus(),await g(n.getByRole(`radio`,{name:`Monthly`})).not.toBeChecked(),await g(e.onValueChange).not.toHaveBeenCalled()}},B={tags:[`!dev`,`!autodocs`,`!manifest`],args:{"aria-label":void 0,"aria-labelledby":`plan-heading`},render:e=>(0,h.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,h.jsx)(`span`,{id:`plan-heading`,className:`text-sm font-semibold text-text-input-normal`,children:`Payment plan`}),(0,h.jsx)(p.Root,{...e,children:S.map(({value:e,label:t})=>(0,h.jsx)(p.Item,{value:e,children:t},e))})]}),play:async({canvasElement:e})=>{let t=b(e);await g(t.getByRole(`radiogroup`,{name:`Payment plan`})).toBeInTheDocument()}},V={tags:[`!dev`,`!autodocs`,`!manifest`],render:e=>(0,h.jsxs)(p.Root,{...e,children:[(0,h.jsx)(p.Item,{value:`monthly`,disabled:!0,children:`Monthly (no longer offered)`}),(0,h.jsx)(p.Item,{value:`quarterly`,children:`Quarterly`}),(0,h.jsx)(p.Item,{value:`annual`,children:`Annual`})]}),play:async({canvasElement:e})=>{let t=b(e);await g(t.getByRole(`radio`,{name:/Monthly/})).toBeChecked(),await v.tab(),await g(t.getByRole(`radio`,{name:`Quarterly`})).toHaveFocus()}},H={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>{let[e,t]=(0,m.useState)(null);return(0,h.jsxs)(`form`,{className:`flex flex-col items-start gap-6`,onSubmit:e=>{e.preventDefault(),t(String(new FormData(e.currentTarget).get(`plan`)))},children:[(0,h.jsx)(p.Root,{"aria-label":`Payment plan`,name:`plan`,defaultValue:`monthly`,children:S.map(({value:e,label:t})=>(0,h.jsx)(p.Item,{value:e,children:t},e))}),(0,h.jsxs)(`div`,{className:`flex gap-3`,children:[(0,h.jsx)(o,{type:`reset`,variant:`secondary`,children:`Reset`}),(0,h.jsx)(o,{type:`submit`,children:`Submit`})]}),e&&(0,h.jsxs)(`output`,{className:`text-sm`,children:[`Submitted: `,e]})]})},play:async({canvasElement:e})=>{let t=b(e);await v.click(t.getByRole(`radio`,{name:`Annual`})),await v.click(t.getByRole(`button`,{name:`Reset`})),await g(t.getByRole(`radio`,{name:`Monthly`})).toBeChecked(),await g(t.getByRole(`radio`,{name:`Annual`})).not.toBeChecked(),await v.click(t.getByRole(`button`,{name:`Submit`})),await g(await t.findByRole(`status`)).toHaveTextContent(`monthly`)}},U={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>{let[e,t]=(0,m.useState)(`quarterly`),[n,r]=(0,m.useState)(null);return(0,h.jsxs)(`form`,{className:`flex flex-col items-start gap-6`,onSubmit:e=>{e.preventDefault(),r(String(new FormData(e.currentTarget).get(`plan`)))},children:[(0,h.jsx)(p.Root,{"aria-label":`Payment plan`,name:`plan`,value:e,onValueChange:t,children:S.map(({value:e,label:t})=>(0,h.jsx)(p.Item,{value:e,children:t},e))}),(0,h.jsxs)(`div`,{className:`flex gap-3`,children:[(0,h.jsx)(o,{type:`reset`,variant:`secondary`,children:`Reset`}),(0,h.jsx)(o,{type:`submit`,children:`Submit`})]}),n&&(0,h.jsxs)(`output`,{className:`text-sm`,children:[`Submitted: `,n]})]})},play:async({canvasElement:e})=>{let t=b(e);await v.click(t.getByRole(`radio`,{name:`Annual`})),await v.click(t.getByRole(`button`,{name:`Reset`})),await g(t.getByRole(`radio`,{name:`Annual`})).toBeChecked(),await v.click(t.getByRole(`button`,{name:`Submit`})),await g(await t.findByRole(`status`)).toHaveTextContent(`annual`)}},W={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>{let[e,t]=(0,m.useState)(!1);return(0,h.jsxs)(`form`,{className:`flex flex-col items-start gap-6`,onSubmit:e=>{e.preventDefault(),t(!0)},children:[(0,h.jsx)(p.Root,{"aria-label":`Payment plan`,required:!0,children:S.map(({value:e,label:t})=>(0,h.jsx)(p.Item,{value:e,children:t},e))}),(0,h.jsx)(o,{type:`submit`,children:`Submit`}),e&&(0,h.jsx)(`output`,{className:`text-sm`,children:`Sent`})]})},play:async({canvasElement:e})=>{let t=b(e);await g(t.getByRole(`radiogroup`)).toHaveAttribute(`aria-required`,`true`),await v.click(t.getByRole(`radio`,{name:`Annual`})),await g(e.querySelector(`form`).checkValidity()).toBe(!0),await v.click(t.getByRole(`button`,{name:`Submit`})),await g(await t.findByRole(`status`)).toHaveTextContent(`Sent`)}},G={tags:[`!dev`,`!autodocs`,`!manifest`],render:e=>(0,h.jsxs)(p.Root,{...e,children:[(0,h.jsx)(p.Item,{id:`plan-monthly`,value:`monthly`,children:`Monthly`}),(0,h.jsx)(p.Item,{value:`annual`,children:`Annual`})]}),play:async({canvasElement:e})=>{let t=b(e);await g(t.getByRole(`radio`,{name:`Monthly`})).toHaveAttribute(`id`,`plan-monthly`),await g(t.getByRole(`radio`,{name:`Annual`}).id).not.toBe(``)}},K={tags:[`!dev`,`!autodocs`,`!manifest`],args:{"aria-label":`Plan`,"aria-describedby":`plan-note`,disabled:!1},render:e=>(0,h.jsxs)(c.Root,{disabled:!0,children:[(0,h.jsxs)(c.Content,{children:[(0,h.jsx)(c.Label,{children:`Payment plan`}),(0,h.jsx)(c.Description,{children:`How often the insured pays the premium.`})]}),(0,h.jsx)(`p`,{id:`plan-note`,children:`Changing it starts at the next renewal.`}),(0,h.jsx)(p.Root,{...e,children:S.map(({value:e,label:t})=>(0,h.jsx)(p.Item,{value:e,children:t},e))})]}),play:async({canvasElement:e})=>{let t=b(e),n=t.getByRole(`radiogroup`,{name:`Plan`});await g(n).not.toHaveAttribute(`aria-labelledby`),await g(n).toHaveAccessibleDescription(`How often the insured pays the premium. Changing it starts at the next renewal.`);for(let e of t.getAllByRole(`radio`))await g(e).toBeEnabled()}},q={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>{let[e,t]=(0,m.useState)(``);return(0,h.jsxs)(`div`,{className:`flex flex-col items-start gap-6`,children:[(0,h.jsx)(o,{variant:`secondary`,size:`sm`,onClick:()=>t(null),children:`Clear`}),(0,h.jsxs)(p.Root,{"aria-label":`Payment plan`,value:e,onValueChange:t,children:[(0,h.jsx)(p.Item,{value:``,children:`None`}),(0,h.jsx)(p.Item,{value:`monthly`,children:`Monthly`})]})]})},play:async({canvasElement:e})=>{let t=b(e);await g(t.getByRole(`radio`,{name:`None`})).toBeChecked(),await v.click(t.getByRole(`button`,{name:`Clear`})),await g(t.getByRole(`radio`,{name:`None`})).not.toBeChecked(),await g(t.getByRole(`radio`,{name:`Monthly`})).not.toBeChecked()}},J={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>{let{control:e,reset:t}=l();return(0,h.jsxs)(`div`,{className:`flex flex-col items-start gap-6`,children:[(0,h.jsx)(d,{name:`plan`,control:e,render:({field:e})=>(0,h.jsx)(p.Root,{"aria-label":`Payment plan`,controlRef:e.ref,value:e.value,onValueChange:e.onChange,children:S.map(({value:e,label:t})=>(0,h.jsx)(p.Item,{value:e,children:t},e))})}),(0,h.jsx)(o,{variant:`secondary`,size:`sm`,onClick:()=>t(),children:`Reset form`})]})},play:async({canvasElement:e})=>{let t=b(e);await v.click(t.getByRole(`radio`,{name:`Annual`})),await g(t.getByRole(`radio`,{name:`Annual`})).toBeChecked(),await v.click(t.getByRole(`button`,{name:`Reset form`}));for(let e of t.getAllByRole(`radio`))await g(e).not.toBeChecked()}},Y={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>{let[e,t]=(0,m.useState)(null);return(0,m.useEffect)(()=>{t(`annual`)},[]),(0,h.jsx)(p.Root,{"aria-label":`Payment plan`,readOnly:!0,value:e,children:S.map(({value:e,label:t})=>(0,h.jsx)(p.Item,{value:e,children:t},e))})},play:async({canvasElement:e})=>{let t=b(e),n=()=>t.getAllByRole(`radio`).filter(e=>e.tabIndex===0);await y(()=>g(t.getByRole(`radio`,{name:`Annual`})).toBeChecked()),await g(n()).toEqual([t.getByRole(`radio`,{name:`Annual`})]),await v.click(t.getByRole(`radio`,{name:`Quarterly`})),await g(n()).toEqual([t.getByRole(`radio`,{name:`Annual`})])}},X={tags:[`!dev`,`!autodocs`,`!manifest`],play:async({canvasElement:e})=>{let t=b(e);await v.click(t.getByText(`Quarterly`)),await g(t.getByRole(`radio`,{name:`Quarterly`})).toBeChecked(),await g(t.getByRole(`radio`,{name:`Quarterly`})).toHaveFocus(),await v.keyboard(`{ArrowDown}`),await g(t.getByRole(`radio`,{name:`Annual`})).toBeChecked()}},Z=`Default.Horizontal.Chip.ChipInvalid.ChipDisabled.InsideField.Disabled.DisabledItem.ReadOnly.Invalid.Controlled.InForm.WithReactHookForm.LongLabel.AllStates.Keyboard.NoSelection.LabelledByHeading.DisabledSelectedItem.FormReset.FormResetControlled.RequiredWithoutName.ItemId.InsideFieldOverridden.EmptyStringOption.ResetToUndefined.SingleTabStop.LabelPressFocus`.split(`.`),C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	args: { onValueChange: fn() },
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('radiogroup', { name: 'Payment plan' })).toBeInTheDocument();
		await expect(canvas.getByRole('radio', { name: 'Monthly' })).toBeChecked();
		await expect(canvas.getByText('Monthly')).toHaveStyle({ color: 'rgb(22, 24, 29)' });

		await userEvent.click(canvas.getByRole('radio', { name: 'Quarterly' }));
		await expect(canvas.getByRole('radio', { name: 'Quarterly' })).toBeChecked();
		await expect(canvas.getByRole('radio', { name: 'Monthly' })).not.toBeChecked();
		await expect(args.onValueChange).toHaveBeenLastCalledWith('quarterly');

		await userEvent.click(canvas.getByText('Annual'));
		await expect(canvas.getByRole('radio', { name: 'Annual' })).toBeChecked();
		await expect(args.onValueChange).toHaveBeenLastCalledWith('annual');

		const monthly = canvas.getByRole('radio', { name: 'Monthly' });
		await userEvent.click(monthly.closest('[data-slot=radio-group-item-control]')!);
		await expect(monthly).toBeChecked();
	}
}`,...C.parameters?.docs?.source},description:{story:``,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	args: { orientation: 'horizontal' },
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const [monthly, quarterly] = canvas
			.getAllByRole('radio')
			.map(radio => radio.closest('[data-slot=radio-group-item]')!.getBoundingClientRect()) as [
			DOMRect,
			DOMRect
		];

		await expect(canvas.getByRole('radiogroup')).toHaveAttribute('data-orientation', 'horizontal');
		await expect(canvas.getByRole('radiogroup')).toHaveAttribute('aria-orientation', 'horizontal');
		await expect(quarterly.top).toBe(monthly.top);
		await expect(quarterly.left - monthly.right).toBe(24);
	}
}`,...w.parameters?.docs?.source},description:{story:`Items laid in a row, 24px apart, wrapping when the row runs out of room.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
	args: { variant: 'chip', orientation: 'horizontal', onValueChange: fn() },
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const chip = (name: string) =>
			canvas.getByRole('radio', { name }).closest('[data-slot=radio-group-item-label]')!;
		const [monthly, quarterly] = [chip('Monthly'), chip('Quarterly')].map(label =>
			label.getBoundingClientRect()
		) as [DOMRect, DOMRect];

		await expect(canvas.getByRole('radiogroup')).toHaveAttribute('data-variant', 'chip');
		await expect(quarterly.left - monthly.right).toBe(8);
		await expect(chip('Monthly')).toHaveStyle({ backgroundColor: 'rgb(227, 227, 227)' });
		await expect(chip('Quarterly')).toHaveStyle({ borderColor: 'rgb(205, 205, 205)' });
		await expect(
			canvas.getByRole('radio', { name: 'Monthly' }).closest('[data-slot=radio-group-item-control]')
		).toHaveClass('sr-only');

		await userEvent.click(canvas.getByText('Quarterly'));
		await expect(canvas.getByRole('radio', { name: 'Quarterly' })).toBeChecked();
		await expect(args.onValueChange).toHaveBeenLastCalledWith('quarterly');
		// The fill fades in over 150ms.
		await waitFor(() =>
			expect(chip('Quarterly')).toHaveStyle({ backgroundColor: 'rgb(227, 227, 227)' })
		);

		await userEvent.keyboard('{ArrowRight}');
		await expect(canvas.getByRole('radio', { name: 'Annual' })).toBeChecked();
		await expect(canvas.getByRole('radio', { name: 'Annual' })).toHaveFocus();
	}
}`,...T.parameters?.docs?.source},description:{story:`Each item drawn as a pill, 8px apart, that fills when selected. The radio stays in the pill for
the keyboard and screen readers, so the arrow keys still move the selection.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	args: { variant: 'chip', orientation: 'horizontal', 'aria-invalid': true },
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const quarterly = canvas
			.getByRole('radio', { name: 'Quarterly' })
			.closest('[data-slot=radio-group-item-label]')!;

		await expect(quarterly).toHaveStyle({ borderColor: 'rgb(217, 38, 38)' });

		const monthly = canvas
			.getByRole('radio', { name: 'Monthly' })
			.closest('[data-slot=radio-group-item-label]')!;
		await expect(canvas.getByRole('radio', { name: 'Monthly' })).toBeChecked();
		await expect(monthly).toHaveStyle({ borderColor: 'rgb(217, 38, 38)' });
	}
}`,...E.parameters?.docs?.source},description:{story:``,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
	args: { variant: 'chip', orientation: 'horizontal', disabled: true },
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const chip = (name: string) =>
			canvas.getByRole('radio', { name }).closest('[data-slot=radio-group-item-label]')!;

		await expect(chip('Quarterly')).toHaveStyle({ backgroundColor: 'rgb(247, 248, 250)' });
		await expect(chip('Monthly')).toHaveStyle({ backgroundColor: 'rgb(227, 227, 227)' });
	}
}`,...D.parameters?.docs?.source},description:{story:``,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
	args: { 'aria-label': undefined, defaultValue: undefined },
	render: args => (
		<Field.Root invalid required>
			<Field.Content>
				<Field.Label>Payment plan</Field.Label>
				<Field.Description>How often the insured pays the premium.</Field.Description>
			</Field.Content>
			<RadioGroup.Root {...args}>
				{PLANS.map(({ value, label }) => (
					<RadioGroup.Item key={value} value={value}>
						{label}
					</RadioGroup.Item>
				))}
			</RadioGroup.Root>
			<Field.Error errors={[{ message: 'Choose a payment plan' }]} />
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const group = canvas.getByRole('radiogroup', { name: /Payment plan/ });

		await expect(group).toHaveAccessibleDescription(
			/premium.*Choose a payment plan|Choose a payment plan.*premium/
		);
		await expect(group).toHaveAttribute('aria-invalid', 'true');
		await expect(group).toHaveAttribute('aria-required', 'true');
	}
}`,...O.parameters?.docs?.source},description:{story:"Inside a `Field.Root`, label, messages, `invalid`, `required` and\n`disabled` reach the group with nothing wired by hand.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
	args: { disabled: true, onValueChange: fn() },
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);

		for (const radio of canvas.getAllByRole('radio')) {
			await expect(radio).toBeDisabled();
		}
		await expect(canvas.getByText('Monthly')).toHaveStyle({ color: 'rgb(207, 210, 219)' });
		await userEvent.click(canvas.getByText('Annual'));
		await expect(canvas.getByRole('radio', { name: 'Monthly' })).toBeChecked();
		await expect(args.onValueChange).not.toHaveBeenCalled();
	}
}`,...k.parameters?.docs?.source},description:{story:``,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
	args: { onValueChange: fn() },
	render: args => (
		<RadioGroup.Root {...args}>
			<RadioGroup.Item value="monthly">Monthly</RadioGroup.Item>
			<RadioGroup.Item value="quarterly" disabled>
				Quarterly (not offered by this carrier)
			</RadioGroup.Item>
			<RadioGroup.Item value="annual">Annual</RadioGroup.Item>
		</RadioGroup.Root>
	),
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('radio', { name: /Quarterly/ })).toBeDisabled();
		await userEvent.click(canvas.getByRole('radio', { name: 'Monthly' }));
		await userEvent.keyboard('{ArrowDown}');
		await expect(canvas.getByRole('radio', { name: 'Annual' })).toBeChecked();
		await expect(args.onValueChange).toHaveBeenLastCalledWith('annual');
	}
}`,...A.parameters?.docs?.source},description:{story:"`disabled` on one item leaves the rest interactive, and the arrow keys skip\nit.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
	args: { readOnly: true, onValueChange: fn() },
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const annual = canvas.getByRole('radio', { name: 'Annual' });

		await expect(canvas.getByRole('radiogroup')).toHaveAttribute('aria-readonly', 'true');
		await userEvent.click(annual);
		await userEvent.click(canvas.getByText('Quarterly'));
		await expect(canvas.getByRole('radio', { name: 'Monthly' })).toBeChecked();
		await expect(annual).not.toBeChecked();
		await expect(args.onValueChange).not.toHaveBeenCalled();
	}
}`,...j.parameters?.docs?.source},description:{story:`The items stay focusable but the selection does not change, by pointer or
by keyboard.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	args: { 'aria-invalid': true, 'aria-describedby': 'plan-error', defaultValue: undefined },
	render: args => (
		<div className="flex flex-col gap-2">
			<RadioGroup.Root {...args}>
				{PLANS.map(({ value, label }) => (
					<RadioGroup.Item key={value} value={value}>
						{label}
					</RadioGroup.Item>
				))}
			</RadioGroup.Root>
			<p id="plan-error" className="text-sm text-text-input-destructive">
				Choose a payment plan.
			</p>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const group = canvas.getByRole('radiogroup', { name: 'Payment plan' });

		await expect(group).toHaveAttribute('aria-invalid', 'true');
		await expect(group).toHaveAccessibleDescription('Choose a payment plan.');
		await expect(canvas.getByRole('radio', { name: 'Monthly' })).toHaveStyle({
			borderColor: 'rgb(217, 38, 38)'
		});
	}
}`,...M.parameters?.docs?.source},description:{story:'`aria-invalid` sits on the group, which `role="radiogroup"` supports, and\nevery radio paints the destructive border from it.',...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [plan, setPlan] = useState<string | null>('monthly');

		return (
			<div className="flex flex-col items-start gap-6">
				<div className="flex gap-3">
					<Button variant="secondary" size="sm" onClick={() => setPlan(null)}>
						Clear
					</Button>
					<Button variant="secondary" size="sm" onClick={() => setPlan('annual')}>
						Choose annual
					</Button>
				</div>
				<RadioGroup.Root aria-label="Payment plan" value={plan} onValueChange={setPlan}>
					{PLANS.map(({ value, label }) => (
						<RadioGroup.Item key={value} value={value}>
							{label}
						</RadioGroup.Item>
					))}
				</RadioGroup.Root>
				<output className="text-sm">Selected: {plan ?? 'none'}</output>
			</div>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await userEvent.click(canvas.getByRole('button', { name: 'Choose annual' }));
		await expect(canvas.getByRole('radio', { name: 'Annual' })).toBeChecked();
		await userEvent.tab();
		await expect(canvas.getByRole('radio', { name: 'Annual' })).toHaveFocus();

		await userEvent.click(canvas.getByRole('radio', { name: 'Quarterly' }));
		await expect(canvas.getByRole('status')).toHaveTextContent('quarterly');
		await userEvent.click(canvas.getByRole('button', { name: 'Clear' }));
		for (const radio of canvas.getAllByRole('radio')) {
			await expect(radio).not.toBeChecked();
		}
		await expect(canvas.getByRole('status')).toHaveTextContent('Selected: none');
	}
}`,...N.parameters?.docs?.source},description:{story:``,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [submitted, setSubmitted] = useState<string | null>(null);

		return (
			<form
				className="flex flex-col items-start gap-6"
				onSubmit={event => {
					event.preventDefault();
					setSubmitted(String(new FormData(event.currentTarget).get('plan')));
				}}>
				<RadioGroup.Root aria-label="Payment plan" name="plan" required>
					{PLANS.map(({ value, label }) => (
						<RadioGroup.Item key={value} value={value}>
							{label}
						</RadioGroup.Item>
					))}
				</RadioGroup.Root>
				<Button type="submit">Submit</Button>
				{submitted && <output className="text-sm">Submitted: {submitted}</output>}
			</form>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
		await expect(canvas.queryByRole('status')).not.toBeInTheDocument();
		await userEvent.click(canvas.getByRole('radio', { name: 'Annual' }));
		await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
		await expect(await canvas.findByRole('status')).toHaveTextContent('annual');
	}
}`,...P.parameters?.docs?.source},description:{story:"With `name`, the form submits `name=value` for the selected item, and\n`required` blocks the submission while nothing is selected.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	render: () => {
		const { control, handleSubmit } = useForm<{ plan: string }>({ defaultValues: { plan: '' } });
		const [submitted, setSubmitted] = useState<string | null>(null);

		return (
			<form
				className="flex flex-col items-start gap-6"
				onSubmit={handleSubmit(data => setSubmitted(data.plan))}>
				<Controller
					name="plan"
					control={control}
					rules={{ required: 'Choose a payment plan' }}
					render={({ field, fieldState }) => (
						<Field.Root invalid={fieldState.invalid} required>
							<Field.Label>Payment plan</Field.Label>
							<RadioGroup.Root
								controlRef={field.ref}
								value={field.value}
								onValueChange={field.onChange}
								onBlur={field.onBlur}>
								{PLANS.map(({ value, label }) => (
									<RadioGroup.Item key={value} value={value}>
										{label}
									</RadioGroup.Item>
								))}
							</RadioGroup.Root>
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

		await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
		await expect(canvas.getByRole('radio', { name: 'Monthly' })).toHaveFocus();
		const group = canvas.getByRole('radiogroup', { name: /Payment plan/ });
		await expect(group).toHaveAccessibleDescription('Choose a payment plan');
		await expect(group).toHaveAttribute('aria-invalid', 'true');
		await expect(
			group.getBoundingClientRect().top -
				group.previousElementSibling!.getBoundingClientRect().bottom
		).toBe(16);
		await userEvent.keyboard('{ArrowDown}');
		await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
		await expect(await canvas.findByRole('status')).toHaveTextContent('quarterly');
	}
}`,...F.parameters?.docs?.source},description:{story:"With react-hook-form, wire the group through `Controller`. Its `ref` lets\nthe form focus the group on a failed submit: focus lands on the radio Tab\nwould reach.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
	render: args => (
		<div className="w-60">
			<RadioGroup.Root {...args}>
				<RadioGroup.Item value="monthly">
					Monthly, charged on the policy's effective day of every month
				</RadioGroup.Item>
				<RadioGroup.Item value="annual">Annual</RadioGroup.Item>
			</RadioGroup.Root>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const radio = canvas.getByRole('radio', { name: /Monthly/ });
		const label = canvas.getByText(/Monthly/);
		const slot = radio.parentElement!.getBoundingClientRect();
		const circle = radio.getBoundingClientRect();

		await expect(label.getBoundingClientRect().height).toBeGreaterThan(24);
		await expect(slot.top).toBe(label.getBoundingClientRect().top);
		await expect(slot.height).toBe(24);
		await expect(circle.top - slot.top).toBe(4);
		await expect(circle.width).toBe(16);
	}
}`,...I.parameters?.docs?.source},description:{story:`A long label wraps under itself and the radio stays level with its first
line.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="flex flex-wrap gap-10">
			{(
				[
					['Enabled', {}],
					['Disabled', { disabled: true }],
					['Invalid', { 'aria-invalid': true }],
					['Read-only', { readOnly: true }]
				] as const
			).map(([title, props]) => (
				<div key={title} className="flex flex-col gap-2">
					<span className="text-xs text-text-input-placeholder">{title}</span>
					<RadioGroup.Root aria-label={\`\${title} payment plan\`} defaultValue="quarterly" {...props}>
						{PLANS.map(({ value, label }) => (
							<RadioGroup.Item key={value} value={value}>
								{label}
							</RadioGroup.Item>
						))}
					</RadioGroup.Root>
				</div>
			))}
		</div>
	)
}`,...L.parameters?.docs?.source},description:{story:`Every state of an item side by side, for checking against the design:
enabled, disabled, invalid and read-only, each with one item selected.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	args: { onValueChange: fn() },
	render: args => (
		<div className="flex flex-col items-start gap-6">
			<RadioGroup.Root {...args}>
				{PLANS.map(({ value, label }) => (
					<RadioGroup.Item key={value} value={value}>
						{label}
					</RadioGroup.Item>
				))}
			</RadioGroup.Root>
			<Button variant="secondary">Continue</Button>
		</div>
	),
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);

		await userEvent.tab();
		await expect(canvas.getByRole('radio', { name: 'Monthly' })).toHaveFocus();
		await userEvent.keyboard('{ArrowDown}');
		await expect(canvas.getByRole('radio', { name: 'Quarterly' })).toHaveFocus();
		await expect(canvas.getByRole('radio', { name: 'Quarterly' })).toBeChecked();
		await expect(args.onValueChange).toHaveBeenLastCalledWith('quarterly');
		await userEvent.keyboard('{ArrowUp}{ArrowUp}');
		await expect(canvas.getByRole('radio', { name: 'Annual' })).toBeChecked();
		await userEvent.tab();
		await expect(canvas.getByRole('button', { name: 'Continue' })).toHaveFocus();
	}
}`,...R.parameters?.docs?.source},description:{story:`Tab enters the group on the selected item and leaves it on the next Tab;
the arrow keys move the selection, wrapping at the ends.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	args: { defaultValue: undefined, onValueChange: fn() },
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);

		for (const radio of canvas.getAllByRole('radio')) {
			await expect(radio).not.toBeChecked();
		}
		await userEvent.tab();
		await expect(canvas.getByRole('radio', { name: 'Monthly' })).toHaveFocus();
		await expect(canvas.getByRole('radio', { name: 'Monthly' })).not.toBeChecked();
		await expect(args.onValueChange).not.toHaveBeenCalled();
	}
}`,...z.parameters?.docs?.source},description:{story:"With no `defaultValue` nothing is selected, and Tab lands on the first item\nwithout selecting it.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	args: { 'aria-label': undefined, 'aria-labelledby': 'plan-heading' },
	render: args => (
		<div className="flex flex-col gap-2">
			<span id="plan-heading" className="text-sm font-semibold text-text-input-normal">
				Payment plan
			</span>
			<RadioGroup.Root {...args}>
				{PLANS.map(({ value, label }) => (
					<RadioGroup.Item key={value} value={value}>
						{label}
					</RadioGroup.Item>
				))}
			</RadioGroup.Root>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('radiogroup', { name: 'Payment plan' })).toBeInTheDocument();
	}
}`,...B.parameters?.docs?.source},description:{story:``,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	render: args => (
		<RadioGroup.Root {...args}>
			<RadioGroup.Item value="monthly" disabled>
				Monthly (no longer offered)
			</RadioGroup.Item>
			<RadioGroup.Item value="quarterly">Quarterly</RadioGroup.Item>
			<RadioGroup.Item value="annual">Annual</RadioGroup.Item>
		</RadioGroup.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('radio', { name: /Monthly/ })).toBeChecked();
		await userEvent.tab();
		await expect(canvas.getByRole('radio', { name: 'Quarterly' })).toHaveFocus();
	}
}`,...V.parameters?.docs?.source},description:{story:`When the selected item is disabled, Tab enters the group on the first
enabled item instead, so the group stays reachable by keyboard.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	render: () => {
		const [submitted, setSubmitted] = useState<string | null>(null);

		return (
			<form
				className="flex flex-col items-start gap-6"
				onSubmit={event => {
					event.preventDefault();
					setSubmitted(String(new FormData(event.currentTarget).get('plan')));
				}}>
				<RadioGroup.Root aria-label="Payment plan" name="plan" defaultValue="monthly">
					{PLANS.map(({ value, label }) => (
						<RadioGroup.Item key={value} value={value}>
							{label}
						</RadioGroup.Item>
					))}
				</RadioGroup.Root>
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

		await userEvent.click(canvas.getByRole('radio', { name: 'Annual' }));
		await userEvent.click(canvas.getByRole('button', { name: 'Reset' }));
		await expect(canvas.getByRole('radio', { name: 'Monthly' })).toBeChecked();
		await expect(canvas.getByRole('radio', { name: 'Annual' })).not.toBeChecked();
		await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
		await expect(await canvas.findByRole('status')).toHaveTextContent('monthly');
	}
}`,...H.parameters?.docs?.source},description:{story:"A native form reset puts an uncontrolled group back on its `defaultValue`,\non screen and in what the form submits.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	render: () => {
		const [plan, setPlan] = useState('quarterly');
		const [submitted, setSubmitted] = useState<string | null>(null);

		return (
			<form
				className="flex flex-col items-start gap-6"
				onSubmit={event => {
					event.preventDefault();
					setSubmitted(String(new FormData(event.currentTarget).get('plan')));
				}}>
				<RadioGroup.Root aria-label="Payment plan" name="plan" value={plan} onValueChange={setPlan}>
					{PLANS.map(({ value, label }) => (
						<RadioGroup.Item key={value} value={value}>
							{label}
						</RadioGroup.Item>
					))}
				</RadioGroup.Root>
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

		await userEvent.click(canvas.getByRole('radio', { name: 'Annual' }));
		await userEvent.click(canvas.getByRole('button', { name: 'Reset' }));
		await expect(canvas.getByRole('radio', { name: 'Annual' })).toBeChecked();
		await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
		await expect(await canvas.findByRole('status')).toHaveTextContent('annual');
	}
}`,...U.parameters?.docs?.source},description:{story:"A native form reset leaves a controlled group on its `value`, and the form\nsubmits that value too.",...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	render: () => {
		const [submitted, setSubmitted] = useState(false);

		return (
			<form
				className="flex flex-col items-start gap-6"
				onSubmit={event => {
					event.preventDefault();
					setSubmitted(true);
				}}>
				<RadioGroup.Root aria-label="Payment plan" required>
					{PLANS.map(({ value, label }) => (
						<RadioGroup.Item key={value} value={value}>
							{label}
						</RadioGroup.Item>
					))}
				</RadioGroup.Root>
				<Button type="submit">Submit</Button>
				{submitted && <output className="text-sm">Sent</output>}
			</form>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('radiogroup')).toHaveAttribute('aria-required', 'true');
		await userEvent.click(canvas.getByRole('radio', { name: 'Annual' }));
		await expect(canvasElement.querySelector('form')!.checkValidity()).toBe(true);
		await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
		await expect(await canvas.findByRole('status')).toHaveTextContent('Sent');
	}
}`,...W.parameters?.docs?.source},description:{story:"Without `name` the radios are not one native group, so `required` only\nmarks the group (`aria-required`) and leaves validation to the form: a\nselection never leaves the form invalid.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	render: args => (
		<RadioGroup.Root {...args}>
			<RadioGroup.Item id="plan-monthly" value="monthly">
				Monthly
			</RadioGroup.Item>
			<RadioGroup.Item value="annual">Annual</RadioGroup.Item>
		</RadioGroup.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('radio', { name: 'Monthly' })).toHaveAttribute(
			'id',
			'plan-monthly'
		);
		await expect(canvas.getByRole('radio', { name: 'Annual' }).id).not.toBe('');
	}
}`,...G.parameters?.docs?.source},description:{story:``,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	args: { 'aria-label': 'Plan', 'aria-describedby': 'plan-note', disabled: false },
	render: args => (
		<Field.Root disabled>
			<Field.Content>
				<Field.Label>Payment plan</Field.Label>
				<Field.Description>How often the insured pays the premium.</Field.Description>
			</Field.Content>
			<p id="plan-note">Changing it starts at the next renewal.</p>
			<RadioGroup.Root {...args}>
				{PLANS.map(({ value, label }) => (
					<RadioGroup.Item key={value} value={value}>
						{label}
					</RadioGroup.Item>
				))}
			</RadioGroup.Root>
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const group = canvas.getByRole('radiogroup', { name: 'Plan' });

		await expect(group).not.toHaveAttribute('aria-labelledby');
		await expect(group).toHaveAccessibleDescription(
			'How often the insured pays the premium. Changing it starts at the next renewal.'
		);
		for (const radio of canvas.getAllByRole('radio')) {
			await expect(radio).toBeEnabled();
		}
	}
}`,...K.parameters?.docs?.source},description:{story:"`aria-label` and `disabled={false}` on the group win over the field. Its own\n`aria-describedby` joins the field's messages instead of replacing them.",...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	render: () => {
		const [plan, setPlan] = useState<string | null>('');

		return (
			<div className="flex flex-col items-start gap-6">
				<Button variant="secondary" size="sm" onClick={() => setPlan(null)}>
					Clear
				</Button>
				<RadioGroup.Root aria-label="Payment plan" value={plan} onValueChange={setPlan}>
					<RadioGroup.Item value="">None</RadioGroup.Item>
					<RadioGroup.Item value="monthly">Monthly</RadioGroup.Item>
				</RadioGroup.Root>
			</div>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('radio', { name: 'None' })).toBeChecked();
		await userEvent.click(canvas.getByRole('button', { name: 'Clear' }));
		await expect(canvas.getByRole('radio', { name: 'None' })).not.toBeChecked();
		await expect(canvas.getByRole('radio', { name: 'Monthly' })).not.toBeChecked();
	}
}`,...q.parameters?.docs?.source},description:{story:"An item can carry the empty string, for a \"None\" choice: `''` selects it,\nand only `null` leaves the group without a selection.",...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	render: () => {
		const { control, reset } = useForm<{ plan?: string }>();

		return (
			<div className="flex flex-col items-start gap-6">
				<Controller
					name="plan"
					control={control}
					render={({ field }) => (
						<RadioGroup.Root
							aria-label="Payment plan"
							controlRef={field.ref}
							value={field.value}
							onValueChange={field.onChange}>
							{PLANS.map(({ value, label }) => (
								<RadioGroup.Item key={value} value={value}>
									{label}
								</RadioGroup.Item>
							))}
						</RadioGroup.Root>
					)}
				/>
				<Button variant="secondary" size="sm" onClick={() => reset()}>
					Reset form
				</Button>
			</div>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await userEvent.click(canvas.getByRole('radio', { name: 'Annual' }));
		await expect(canvas.getByRole('radio', { name: 'Annual' })).toBeChecked();
		await userEvent.click(canvas.getByRole('button', { name: 'Reset form' }));
		for (const radio of canvas.getAllByRole('radio')) {
			await expect(radio).not.toBeChecked();
		}
	}
}`,...J.parameters?.docs?.source},description:{story:"A react-hook-form reset with no default values sets the field back to\n`undefined`: the group clears instead of keeping the last pick on screen.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	render: () => {
		const [plan, setPlan] = useState<string | null>(null);

		useEffect(() => {
			setPlan('annual');
		}, []);

		return (
			<RadioGroup.Root aria-label="Payment plan" readOnly value={plan}>
				{PLANS.map(({ value, label }) => (
					<RadioGroup.Item key={value} value={value}>
						{label}
					</RadioGroup.Item>
				))}
			</RadioGroup.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const stops = () => canvas.getAllByRole('radio').filter(radio => radio.tabIndex === 0);

		await waitFor(() => expect(canvas.getByRole('radio', { name: 'Annual' })).toBeChecked());
		await expect(stops()).toEqual([canvas.getByRole('radio', { name: 'Annual' })]);
		await userEvent.click(canvas.getByRole('radio', { name: 'Quarterly' }));
		await expect(stops()).toEqual([canvas.getByRole('radio', { name: 'Annual' })]);
	}
}`,...Y.parameters?.docs?.source},description:{story:`The group is always one Tab stop, even read-only with a value that arrives
after mount and a press that moves focus to another radio.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await userEvent.click(canvas.getByText('Quarterly'));
		await expect(canvas.getByRole('radio', { name: 'Quarterly' })).toBeChecked();
		await expect(canvas.getByRole('radio', { name: 'Quarterly' })).toHaveFocus();
		await userEvent.keyboard('{ArrowDown}');
		await expect(canvas.getByRole('radio', { name: 'Annual' })).toBeChecked();
	}
}`,...X.parameters?.docs?.source},description:{story:`A press on an item's text focuses that item, so the arrow keys continue
from the one just picked.`,...X.parameters?.docs?.description}}}})))()}Q();export{L as AllStates,T as Chip,D as ChipDisabled,E as ChipInvalid,N as Controlled,C as Default,k as Disabled,A as DisabledItem,V as DisabledSelectedItem,q as EmptyStringOption,H as FormReset,U as FormResetControlled,w as Horizontal,P as InForm,O as InsideField,K as InsideFieldOverridden,M as Invalid,G as ItemId,R as Keyboard,X as LabelPressFocus,B as LabelledByHeading,I as LongLabel,z as NoSelection,j as ReadOnly,W as RequiredWithoutName,J as ResetToUndefined,Y as SingleTabStop,F as WithReactHookForm,Z as __namedExportsOrder,x as default};