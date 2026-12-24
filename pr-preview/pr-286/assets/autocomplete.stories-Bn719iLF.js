import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n,N as r,P as i}from"./iframe-DXtU9Eiz.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";import{n as o,t as s}from"./createLucideIcon-Cq8NSMjN.js";import{n as c,t as l}from"./search-CSQWDHzH.js";import{i as u,r as d}from"./dist-Dsw84dVk.js";import{n as f,t as p}from"./button-DbHZlhqg.js";import{_ as m,a as h,b as g,d as _,f as ee,g as te,h as ne,i as re,l as ie,m as ae,n as oe,p as se,t as ce,u as le,v as ue,x as de,y as et}from"./combobox-Bm1vsHxM.js";import{r as tt,t as v}from"./label-BHUz6pcB.js";import{n as nt,t as y}from"./field-BlgEe5ua.js";import{n as rt,r as it,t as b}from"./input-BxnYuknX.js";import{n as at,t as ot}from"./input-group-hL5s_Z4c.js";import{n as st,t as ct}from"./input-context-B-MRg7Xj.js";import{n as lt,t as ut}from"./checkbox-Bla_J65T.js";import{n as dt,t as x}from"./field-text-zpGJVCFM.js";import{n as en,t as tn}from"./loading-GiQY47X8.js";import{n as nn,t as S}from"./modal-Bk7Nlw9N.js";import{n as rn,t as an}from"./tag-Bl05i9ku.js";var on,sn;function cn(){return(cn=t((()=>{o(),(on={name:`sparkles`,size:24,node:[[`path`,{d:`M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`,key:`1s2grr`}],[`path`,{d:`M20 2v4`,key:`1rf3ol`}],[`path`,{d:`M22 4h-4`,key:`gwowj6`}],[`circle`,{cx:`4`,cy:`20`,r:`2`,key:`6kqj1y`}]],aliases:[`stars`]}).node,sn=s(on)})))()}function ln(e){let{openOnInputClick:t=!1,value:n,defaultValue:r,onValueChange:i,mode:a=`list`,itemToStringValue:o,...s}=e,c=(a===`inline`||a===`both`)&&!e.readOnly,l=a===`inline`||a===`none`,u=n!==void 0,[d,f]=C.useState(r??``),[p,m]=C.useState(``),h=C.useRef(p),g;function _(e){h.current=e,m(e)}C.useEffect(()=>{(u||!c)&&h.current!==``&&(h.current=``,m(``))},[n,u,c]),g=c&&p!==``?p:u?n??``:d;let ee=et({locale:s.locale}),ne=String((u?n:d)??``).trim(),re=l||s.filter===null?null:s.filter??ee.contains;return un.jsx(te,{...s,itemToStringLabel:o,openOnInputClick:t,selectionMode:`none`,fillInputOnItemPress:!0,filter:re,filterQuery:ne,autoComplete:a,inputValue:g,defaultInputValue:r,onInputValueChange:function(e,t){_(``),u||f(e),i?.(e,t)},onInlineHighlight:c?function(e){_(e==null?``:de(e,o))}:void 0})}var C,un;function dn(){return(dn=t((()=>{C=e(n(),1),m(),ue(),g(),un=a()})))()}var er;function tr(){return(tr=t((()=>{se(),er=ee})))()}var w,T,E,nr,rr,D,ir,ar,or,sr,cr,lr,ur,dr,O,k;function ei(){return(ei=t((()=>{w=n(),le(),dn(),tr(),ne(),u(),ie(),ct(),rt(),at(),T=a(),E=w.createContext(null),nr=({onChange:e})=>{let t=_().length>0;return w.useLayoutEffect(()=>e(t),[t,e]),null},rr=({value:e,defaultValue:t=``,onValueChange:n,children:r,...i})=>{let[a,o]=w.useState(t),s=e??a,[c,l]=w.useState(!1),[u,d]=w.useState(!1),[f,p]=w.useState(!1),m=i.items!==void 0||i.filteredItems!==void 0,h=c&&(!m||u||f),g=w.useRef(h);w.useLayoutEffect(()=>{g.current=h},[h]);let _=(t,r)=>{r.reason===`escape-key`?(r.cancel(),c?(l(!1),r.event.stopPropagation()):r.allowPropagation()):(n?.(t,r),e===void 0&&!r.isCanceled&&o(t))},ee=w.useMemo(()=>({setHasEmpty:p,dismiss:()=>{g.current||l(!1)}}),[]);return T.jsx(E,{value:ee,children:T.jsxs(ln,{...i,value:s,onValueChange:_,open:h,onOpenChange:l,children:[r,m&&T.jsx(nr,{onChange:d})]})})},rr.displayName=`Autocomplete.Root`,D=e=>e!=null&&e!==!1,ir=e=>(e instanceof HTMLButtonElement||e instanceof HTMLInputElement)&&e.type===`submit`,ar=new Set([`text`,`search`,`url`,`tel`,`email`,`password`,`date`,`month`,`week`,`time`,`datetime-local`,`number`]),or=e=>e instanceof HTMLInputElement&&ar.has(e.type)&&(e.tabIndex!==-1||e.getAttribute(`aria-hidden`)!==`true`),sr=e=>{let t=Array.from(e.elements).find(ir);t?t.click():Array.from(e.elements).filter(or).length<=1&&e.requestSubmit()},cr=e=>{let t=e.target;e.key!==`Enter`||e.defaultPrevented||e.nativeEvent.isComposing||t instanceof HTMLInputElement&&t.dataset.slot===`autocomplete-input`&&t.form&&(e.preventDefault(),sr(t.form))},lr=({before:e,after:t,...n})=>{let{className:r,size:i=`md`,onBlur:a,...o}=st(n),s=w.use(E),c=!D(e)&&!D(t);return T.jsxs(er,{render:T.jsx(ot.Root,{}),"data-slot":`autocomplete-field`,onKeyDown:cr,className:c?`px-4`:void 0,children:[D(e)&&T.jsx(ot.Addon,{"data-slot":`autocomplete-before`,children:e}),T.jsx(ae,{"data-slot":`autocomplete-input`,"data-size":i,className:d(it({size:i}),r),onBlur:e=>{a?.(e),s?.dismiss()},...o}),D(t)&&T.jsx(ot.Addon,{"data-slot":`autocomplete-after`,children:t})]})},lr.displayName=`Autocomplete.Input`,ur=e=>{let t=w.use(E)?.setHasEmpty,n=w.Children.toArray(e.children).some(e=>w.isValidElement(e)&&e.type===k);return w.useLayoutEffect(()=>(t?.(n),()=>t?.(!1)),[t,n]),T.jsx(ce,{"data-slot":`autocomplete-content`,...e})},ur.displayName=`Autocomplete.Content`,dr=e=>T.jsx(h,{"data-slot":`autocomplete-list`,...e}),dr.displayName=`Autocomplete.List`,O=e=>T.jsx(re,{"data-slot":`autocomplete-item`,...e}),O.displayName=`Autocomplete.Item`,k=e=>T.jsx(oe,{"data-slot":`autocomplete-empty`,...e}),k.displayName=`Autocomplete.Empty`})))()}var A;function ti(){return(ti=t((()=>{ei(),A={Root:rr,Input:lr,Content:ur,List:dr,Item:O,Empty:k}})))()}var j,M,N,P,ni,F,I,L,ri,R,ii,z,B,V,H,U,W,G,K,q,J,Y,ai,oi,si,X,Z,Q,$,ci;function li(){return(li=t((()=>{r(),j=n(),c(),cn(),ti(),f(),lt(),nt(),dt(),rt(),tt(),en(),nn(),rn(),M=a(),i(),{expect:N,fn:P,mocked:ni,userEvent:F,waitFor:I,within:L}=__STORYBOOK_MODULE_TEST__,ri={title:`Components/Autocomplete`,component:A.Root,subcomponents:{"Autocomplete.Input":A.Input,"Autocomplete.Content":A.Content,"Autocomplete.List":A.List,"Autocomplete.Item":A.Item,"Autocomplete.Empty":A.Empty},tags:[`autodocs`],parameters:{docs:{story:{height:`320px`}}},decorators:[e=>M.jsx(`div`,{className:`w-148 max-w-full p-4`,children:M.jsx(e,{})})]},R=[`Clearcover`,`Hippo`,`Lemonade`,`Openly`,`Progressive`,`Travelers`],ii=()=>document.body.querySelector(`[data-slot="autocomplete-content"]`),z=e=>{let t=e.querySelector(`[data-slot="autocomplete-field"]`).getBoundingClientRect(),n=ii().getBoundingClientRect();N(n.width).toBeCloseTo(t.width,0),N(n.left).toBeCloseTo(t.left,0)},B=()=>I(()=>N(L(document.body).queryByRole(`listbox`)).not.toBeInTheDocument()),V={render:()=>M.jsxs(A.Root,{items:R,children:[M.jsx(A.Input,{placeholder:`Carrier`,"aria-label":`Carrier`}),M.jsx(A.Content,{children:M.jsx(A.List,{children:e=>M.jsx(A.Item,{value:e,children:e},e)})})]}),play:async({canvasElement:e})=>{let t=L(e),n=L(document.body),r=t.getByRole(`combobox`,{name:`Carrier`});await N(r).toHaveAttribute(`data-slot`,`autocomplete-input`),await F.type(r,`o`),await I(()=>N(n.getAllByRole(`option`)).toHaveLength(5)),await I(()=>z(e)),await N(n.getByRole(`listbox`)).toHaveAccessibleName(`Suggestions`),await F.type(r,`pen`),await I(()=>N(n.getAllByRole(`option`)).toHaveLength(1)),await F.click(n.getByRole(`option`,{name:`Openly`})),await I(()=>N(r).toHaveValue(`Openly`)),await B()}},H={render:()=>M.jsxs(`div`,{className:`flex flex-col gap-4`,children:[M.jsxs(A.Root,{items:R,children:[M.jsx(A.Input,{placeholder:`Carrier`,"aria-label":`Carrier`}),M.jsx(A.Content,{children:M.jsx(A.List,{children:e=>M.jsx(A.Item,{value:e,children:e},e)})})]}),M.jsx(p,{variant:`secondary`,children:`Next`})]}),play:async({canvasElement:e})=>{let t=L(e),n=L(document.body),r=t.getByRole(`combobox`,{name:`Carrier`});await F.type(r,`Prog`),await n.findByRole(`option`,{name:`Progressive`}),await F.tab(),await B(),await N(r).toHaveValue(`Prog`),await F.click(r),await F.type(r,`ressive Direct`),await F.click(t.getByText(`Next`)),await B(),await N(r).toHaveValue(`Progressive Direct`)}},U={render:()=>M.jsxs(A.Root,{items:R,children:[M.jsx(A.Input,{placeholder:`Carrier`,"aria-label":`Carrier`}),M.jsx(A.Content,{children:M.jsx(A.List,{children:e=>M.jsx(A.Item,{value:e,children:e},e)})})]}),play:async({canvasElement:e})=>{let t=L(e),n=L(document.body),r=t.getByRole(`combobox`,{name:`Carrier`});await F.type(r,`Lem`),await n.findByRole(`option`,{name:`Lemonade`}),await F.keyboard(`{Escape}`),await B(),await N(r).toHaveValue(`Lem`),await F.keyboard(`{Escape}`),await N(r).toHaveValue(`Lem`),await N(r).toHaveFocus()}},W={args:{onValueChange:P(),onPick:P(),onSearch:P()},render:({onValueChange:e,onPick:t,onSearch:n})=>{let[r,i]=j.useState(``);return M.jsxs(`form`,{"aria-label":`Carrier search`,className:`flex flex-col gap-3`,onSubmit:e=>{e.preventDefault();let t=String(new FormData(e.currentTarget).get(`carrier`));n?.(t),i(`Searched for ${t}`)},children:[M.jsxs(A.Root,{items:R,onValueChange:e,children:[M.jsx(A.Input,{name:`carrier`,placeholder:`Carrier`,"aria-label":`Carrier`}),M.jsx(A.Content,{children:M.jsx(A.List,{children:e=>M.jsx(A.Item,{value:e,onClick:()=>{t?.(e),i(`Picked ${e}`)},children:e},e)})})]}),M.jsx(`output`,{className:`text-sm text-text-default-base-secondary`,children:r})]})},play:async({args:e,canvasElement:t})=>{let n=L(t),r=L(document.body),i=n.getByRole(`combobox`,{name:`Carrier`}),a=t=>N(e.onValueChange).toHaveBeenLastCalledWith(t,N.objectContaining({reason:`item-press`}));await F.type(i,`hip`),await F.click(await r.findByRole(`option`,{name:`Hippo`})),await I(()=>N(e.onPick).toHaveBeenCalledTimes(1)),await N(e.onPick).toHaveBeenLastCalledWith(`Hippo`),await a(`Hippo`),await N(ni(e.onPick).mock.invocationCallOrder[0]).toBeLessThan(ni(e.onValueChange).mock.invocationCallOrder.at(-1)),await N(n.getByText(`Picked Hippo`)).toBeVisible(),await N(i).toHaveValue(`Hippo`),await B(),await F.clear(i),await F.type(i,`trav`),await r.findByRole(`option`,{name:`Travelers`}),await F.keyboard(`{ArrowDown}`),await I(()=>N(r.getByRole(`option`,{name:`Travelers`})).toHaveAttribute(`data-highlighted`)),await F.keyboard(`{Enter}`),await I(()=>N(i).toHaveValue(`Travelers`)),await N(e.onPick).toHaveBeenCalledTimes(2),await N(e.onPick).toHaveBeenNthCalledWith(2,`Travelers`),await a(`Travelers`),await N(e.onSearch).not.toHaveBeenCalled(),await B(),await F.clear(i),await F.type(i,`Trav`),await r.findByRole(`option`,{name:`Travelers`}),await F.keyboard(`{Enter}`),await I(()=>N(e.onSearch).toHaveBeenCalledTimes(1)),await N(e.onSearch).toHaveBeenNthCalledWith(1,`Trav`),await N(n.getByText(`Searched for Trav`)).toBeVisible(),await B(),await N(i).toHaveValue(`Trav`),await F.keyboard(`{Enter}`),await I(()=>N(e.onSearch).toHaveBeenCalledTimes(2)),await N(e.onSearch).toHaveBeenNthCalledWith(2,`Trav`),await N(e.onPick).toHaveBeenCalledTimes(2)}},G={args:{onSearch:P(),onSubmitClick:P()},render:({onSearch:e,onSubmitClick:t})=>{let[n,r]=j.useState(!1),[i,a]=j.useState(``);return M.jsxs(`form`,{"aria-label":`Carrier search`,className:`flex flex-col gap-3`,onSubmit:t=>{t.preventDefault();let n=String(new FormData(t.currentTarget).get(`carrier`));e?.(n),a(`Searched for ${n}`)},children:[M.jsxs(`div`,{className:`flex items-start gap-3`,children:[M.jsx(`div`,{className:`min-w-0 flex-1`,children:M.jsxs(A.Root,{items:R,children:[M.jsx(A.Input,{name:`carrier`,placeholder:`Carrier`,"aria-label":`Carrier`}),M.jsx(A.Content,{children:M.jsx(A.List,{children:e=>M.jsx(A.Item,{value:e,children:e},e)})})]})}),M.jsx(p,{type:`submit`,variant:`secondary`,disabled:!n,onClick:t,children:`Search`})]}),M.jsxs(`div`,{className:`flex items-center gap-2`,children:[M.jsx(ut,{id:`personal-lines`,checked:n,onCheckedChange:e=>r(e===!0)}),M.jsx(v,{htmlFor:`personal-lines`,children:`Personal lines only`})]}),M.jsx(`output`,{className:`text-sm text-text-default-base-secondary`,children:i})]})},play:async({args:e,canvasElement:t})=>{let n=L(t),r=L(document.body),i=n.getByRole(`combobox`,{name:`Carrier`});await F.type(i,`Trav`),await r.findByRole(`option`,{name:`Travelers`}),await F.keyboard(`{Enter}`),await B(),await F.keyboard(`{Enter}`),await new Promise(e=>setTimeout(e,100)),await N(e.onSearch).not.toHaveBeenCalled(),await N(e.onSubmitClick).not.toHaveBeenCalled(),await F.click(n.getByRole(`checkbox`,{name:`Personal lines only`})),await F.click(i),await F.keyboard(`{Enter}`),await I(()=>N(e.onSearch).toHaveBeenCalledTimes(1)),await N(e.onSearch).toHaveBeenLastCalledWith(`Trav`),await N(e.onSubmitClick).toHaveBeenCalledTimes(1)}},K={tags:[`!manifest`],args:{onSearch:P()},render:({onSearch:e})=>M.jsxs(`form`,{"aria-label":`Agency search`,className:`flex flex-col gap-3`,onSubmit:t=>{t.preventDefault(),e?.(String(new FormData(t.currentTarget).get(`carrier`)))},children:[M.jsxs(A.Root,{items:R,children:[M.jsx(A.Input,{name:`carrier`,placeholder:`Carrier`,"aria-label":`Carrier`}),M.jsx(A.Content,{children:M.jsx(A.List,{children:e=>M.jsx(A.Item,{value:e,children:e},e)})})]}),M.jsx(b,{name:`agency`,placeholder:`Agency`,"aria-label":`Agency`})]}),play:async({args:e,canvasElement:t})=>{let n=L(t).getByRole(`combobox`,{name:`Carrier`});await F.type(n,`Trav`),await L(document.body).findByRole(`option`,{name:`Travelers`}),await F.keyboard(`{Enter}`),await B(),await F.keyboard(`{Enter}`),await new Promise(e=>setTimeout(e,100)),await N(e.onSearch).not.toHaveBeenCalled()}},q={render:()=>M.jsxs(A.Root,{items:R,children:[M.jsx(A.Input,{placeholder:`Carrier`,"aria-label":`Carrier`,before:M.jsx(l,{"aria-hidden":`true`}),after:M.jsx(an,{color:`informative`,children:`Beta`})}),M.jsx(A.Content,{children:M.jsx(A.List,{children:e=>M.jsx(A.Item,{value:e,children:e},e)})})]}),play:async({canvasElement:e})=>{let t=L(e).getByRole(`combobox`,{name:`Carrier`}),n=e.querySelector(`[data-slot="autocomplete-field"]`),r=n.querySelector(`[data-slot="autocomplete-before"]`),i=n.querySelector(`[data-slot="autocomplete-after"]`);await N(r).toHaveAttribute(`data-slot`,`autocomplete-before`),await N(L(i).getByText(`Beta`)).toBeInTheDocument(),await N(n.firstElementChild).toBe(r),await N(n.lastElementChild).toBe(i),await N(t.parentElement).toBe(n),await F.type(t,`l`),await L(document.body).findByRole(`option`,{name:`Clearcover`}),await I(()=>z(e))}},J={render:()=>M.jsxs(A.Root,{items:R,children:[M.jsx(A.Input,{placeholder:`Carrier`,"aria-label":`Carrier`}),M.jsxs(A.Content,{children:[M.jsx(A.Empty,{children:`No known carrier matches. Your text is kept as typed.`}),M.jsx(A.List,{children:e=>M.jsx(A.Item,{value:e,children:e},e)})]})]}),play:async({canvasElement:e})=>{let t=L(e),n=L(document.body),r=t.getByRole(`combobox`,{name:`Carrier`});await F.type(r,`Zurich`),await I(()=>N(n.getByText(/No known carrier matches/)).toBeVisible()),await N(n.queryByRole(`option`)).not.toBeInTheDocument(),await F.keyboard(`{Escape}`),await I(()=>N(ii()).not.toBeInTheDocument()),await N(r).toHaveValue(`Zurich`),await F.type(r,` Mutual`),await I(()=>N(n.getByText(/No known carrier matches/)).toBeVisible()),await N(r).toHaveValue(`Zurich Mutual`)}},Y={render:()=>M.jsxs(x,{invalid:!0,required:!0,children:[M.jsx(v,{children:`Carrier`}),M.jsxs(A.Root,{items:R,children:[M.jsx(A.Input,{placeholder:`Type a carrier`}),M.jsx(A.Content,{children:M.jsx(A.List,{children:e=>M.jsx(A.Item,{value:e,children:e},e)})})]}),M.jsx(y.Description,{children:`The carrier that wrote the policy.`}),M.jsx(y.Error,{errors:[{message:`Enter the carrier name`}]})]}),play:async({canvasElement:e})=>{let t=L(e),n=t.getByRole(`combobox`,{name:`Carrier`});await N(n).toBeRequired(),await N(n).toHaveAttribute(`aria-invalid`,`true`),await N(n).toHaveAccessibleDescription(`The carrier that wrote the policy. Enter the carrier name`);let r=t.getByText(`Carrier`).closest(`label`);await N(r).toHaveAttribute(`id`),await N(n).toHaveAttribute(`aria-labelledby`,r?.getAttribute(`id`)??``),await F.type(n,`hip`),await L(document.body).findByRole(`listbox`),await N(n).toHaveAccessibleName(`Carrier`),await F.keyboard(`{Escape}`),await B(),await N(n).toHaveValue(`hip`)}},ai={"12-3456789":`Sunrise Insurance Group`,"98-7654321":`Harbor Point Agency`},oi=e=>{let t=e.replace(/\D/g,``).slice(0,9);return t.length>2?`${t.slice(0,2)}-${t.slice(2)}`:t},si=e=>{let[t,n]=j.useState();return j.useEffect(()=>{let t=setTimeout(()=>n({fein:e,agency:ai[e]??null}),150);return()=>clearTimeout(t)},[e]),t?.fein===e?t.agency:null},X={render:()=>{let[e,t]=j.useState(``),[n,r]=j.useState(``),i=si(e);return M.jsxs(`div`,{className:`flex flex-col gap-4`,children:[M.jsxs(x,{children:[M.jsx(v,{children:`FEIN`}),M.jsxs(A.Root,{items:i?[i]:[],filter:null,autoHighlight:`always`,value:e,onValueChange:(e,n)=>{n.reason!==`item-press`&&t(e)},children:[M.jsx(A.Input,{placeholder:`XX-XXXXXXX`,render:e=>M.jsx(`input`,{...e,inputMode:`numeric`,onChange:t=>{t.target.value=oi(t.target.value),e.onChange?.(t)}})}),M.jsx(A.Content,{children:M.jsx(A.List,{children:e=>M.jsx(A.Item,{value:e,onClick:()=>r(e),children:M.jsxs(`div`,{className:`flex min-w-0 flex-col`,children:[M.jsx(`span`,{className:`truncate`,children:e}),M.jsx(`span`,{className:`truncate text-xs text-text-default-base-tertiary`,children:`Use this as agency name`})]})},e)})})]}),M.jsx(y.Description,{children:`The Federal Employer Identification Number of the agency.`})]}),M.jsxs(x,{children:[M.jsx(v,{children:`Agency name`}),M.jsx(b,{value:n,onChange:e=>r(e.target.value)})]})]})},play:async({canvasElement:e})=>{let t=L(e),n=L(document.body),r=t.getByRole(`combobox`,{name:`FEIN`}),i=t.getByRole(`textbox`,{name:`Agency name`});await N(r).toHaveAccessibleDescription(`The Federal Employer Identification Number of the agency.`),await F.type(r,`1234`),await N(r).toHaveValue(`12-34`),await new Promise(e=>setTimeout(e,250)),await N(n.queryByRole(`listbox`)).not.toBeInTheDocument(),await N(n.queryByRole(`option`)).not.toBeInTheDocument(),await F.type(r,`56789`);let a=await n.findByRole(`option`,{name:/Sunrise Insurance Group/});await I(()=>N(a).toHaveAttribute(`data-highlighted`)),await I(()=>z(e)),await F.keyboard(`{Enter}`),await I(()=>N(i).toHaveValue(`Sunrise Insurance Group`)),await N(r).toHaveValue(`12-3456789`),await B(),await F.clear(i),await F.click(r),await F.keyboard(`{ArrowDown}`),await F.click(await n.findByRole(`option`,{name:/Sunrise Insurance Group/})),await I(()=>N(i).toHaveValue(`Sunrise Insurance Group`)),await N(r).toHaveValue(`12-3456789`),await B(),await F.clear(i),await F.click(r),await F.keyboard(`{ArrowDown}`),await I(()=>N(n.getByRole(`option`,{name:/Sunrise Insurance Group/})).toHaveAttribute(`data-highlighted`)),await F.tab(),await N(i).toHaveFocus(),await B(),await N(i).toHaveValue(``),await N(r).toHaveValue(`12-3456789`),await F.clear(r),await F.type(r,`123456780`),await N(r).toHaveValue(`12-3456780`),await new Promise(e=>setTimeout(e,250)),await N(n.queryByRole(`option`)).not.toBeInTheDocument()}},Z={render:()=>M.jsxs(x,{disabled:!0,children:[M.jsx(v,{children:`FEIN`}),M.jsxs(A.Root,{items:[`Sunrise Insurance Group`],defaultValue:`12-3456789`,children:[M.jsx(A.Input,{placeholder:`XX-XXXXXXX`}),M.jsx(A.Content,{children:M.jsx(A.List,{children:e=>M.jsx(A.Item,{value:e,children:e},e)})})]})]}),play:async({canvasElement:e})=>{let t=L(e).getByRole(`combobox`,{name:`FEIN`});await N(t).toBeDisabled(),await N(t).toHaveValue(`12-3456789`),await F.click(t),await F.keyboard(`{ArrowDown}`),await N(L(document.body).queryByRole(`listbox`)).not.toBeInTheDocument()}},Q={render:()=>{let[e,t]=j.useState(``),[n,r]=j.useState(``),i=si(e);return M.jsxs(S.Root,{children:[M.jsx(S.Trigger,{asChild:!0,children:M.jsx(p,{variant:`secondary`,children:`Add agency`})}),M.jsxs(S.Content,{children:[M.jsx(S.Title,{children:`Add agency`}),M.jsxs(S.Body,{className:`flex flex-col gap-4`,children:[M.jsxs(x,{children:[M.jsx(v,{children:`FEIN`}),M.jsxs(A.Root,{items:i?[i]:[],filter:null,autoHighlight:`always`,value:e,onValueChange:(e,n)=>{n.reason!==`item-press`&&t(e)},children:[M.jsx(A.Input,{placeholder:`XX-XXXXXXX`,render:e=>M.jsx(`input`,{...e,inputMode:`numeric`,onChange:t=>{t.target.value=oi(t.target.value),e.onChange?.(t)}})}),M.jsx(A.Content,{children:M.jsx(A.List,{children:e=>M.jsx(A.Item,{value:e,onClick:()=>r(e),children:M.jsxs(`div`,{className:`flex min-w-0 flex-col`,children:[M.jsx(`span`,{className:`truncate`,children:e}),M.jsx(`span`,{className:`truncate text-xs text-text-default-base-tertiary`,children:`Use this as agency name`})]})},e)})})]}),M.jsx(y.Description,{children:`The Federal Employer Identification Number of the agency.`})]}),M.jsxs(x,{children:[M.jsx(v,{children:`Agency name`}),M.jsx(b,{value:n,onChange:e=>r(e.target.value)})]})]})]})]})},play:async({canvasElement:e})=>{let t=L(e),n=L(document.body);await F.click(t.getByRole(`button`,{name:`Add agency`}));let r=await n.findByRole(`dialog`,{name:`Add agency`}),i=L(r).getByRole(`combobox`,{name:`FEIN`}),a=L(r).getByRole(`textbox`,{name:`Agency name`});await F.type(i,`987654321`),await F.keyboard(`{Escape}`),await new Promise(e=>setTimeout(e,300)),await N(n.queryByRole(`listbox`)).not.toBeInTheDocument(),await N(r).toHaveAttribute(`data-state`,`open`),await F.keyboard(`{ArrowDown}`),await n.findByRole(`option`,{name:/Harbor Point Agency/}),await F.click(i),await N(n.getByRole(`listbox`)).toBeInTheDocument(),await F.click(n.getByRole(`option`,{name:/Harbor Point Agency/})),await I(()=>N(a).toHaveValue(`Harbor Point Agency`)),await N(i).toHaveValue(`98-7654321`),await B(),await N(r).toHaveAttribute(`data-state`,`open`),await F.click(i),await F.keyboard(`{ArrowDown}`),await n.findByRole(`option`,{name:/Harbor Point Agency/}),await F.keyboard(`{Escape}`),await B(),await N(r).toHaveAttribute(`data-state`,`open`),await N(i).toHaveValue(`98-7654321`),await F.keyboard(`{ArrowDown}`),await n.findByRole(`option`,{name:/Harbor Point Agency/}),await F.click(L(r).getByText(`Add agency`)),await B(),await N(r).toHaveAttribute(`data-state`,`open`),await N(i).toHaveValue(`98-7654321`),await F.click(i),await F.keyboard(`{Escape}`),await I(()=>N(r).toHaveAttribute(`data-state`,`closed`))}},$={args:{onSearch:P()},render:({onSearch:e})=>{let[t,n]=j.useState(``),[r,i]=j.useState([`Agencies onboarded last week`,`Expired licenses`]),[a,o]=j.useState(!1),[s,c]=j.useState(``),l=t=>{let r=t.trim();r&&!a&&(e?.(r),o(!0),setTimeout(()=>{o(!1),c(r),i(e=>[r,...e.filter(e=>e!==r)]),n(``)},200))},u=t.trim();return M.jsxs(`form`,{"aria-label":`AI filter`,className:`flex flex-col gap-3`,onSubmit:e=>{e.preventDefault(),l(t)},children:[M.jsxs(A.Root,{items:u?[u]:r,filter:null,openOnInputClick:!0,value:t,onValueChange:n,children:[M.jsx(A.Input,{"aria-label":`Describe your filters`,readOnly:a,className:`read-only:cursor-wait`,before:a?M.jsx(tn,{size:`sm`,"aria-label":`Translating filters`}):M.jsx(sn,{"aria-hidden":`true`}),after:M.jsx(an,{color:`informative`,children:`Beta`}),render:e=>M.jsxs(`span`,{className:`relative flex min-w-0 flex-1`,children:[!t&&M.jsx(`span`,{"aria-hidden":`true`,className:`pointer-events-none absolute inset-0 flex items-center truncate text-sm text-text-input-placeholder`,children:`Producers licensed in Texas with an expired E&O`}),M.jsx(`input`,{...e})]})}),M.jsx(A.Content,{children:M.jsx(A.List,{"aria-label":`AI filter suggestions`,children:e=>M.jsx(A.Item,{value:e,onClick:()=>l(e),children:M.jsxs(`span`,{className:`truncate`,children:[M.jsx(`span`,{className:`text-text-default-base-tertiary`,children:`AI Filter `}),e]})},e)})})]}),M.jsx(`output`,{className:`text-sm text-text-default-base-secondary`,children:s&&`Filtered by "${s}"`})]})},play:async({args:e,canvasElement:t})=>{let n=L(t),r=L(document.body),i=n.getByRole(`combobox`,{name:`Describe your filters`});await N(n.getByText(`Producers licensed in Texas with an expired E&O`)).toHaveAttribute(`aria-hidden`,`true`),await F.click(i),await I(()=>N(r.getAllByRole(`option`)).toHaveLength(2)),await I(()=>z(t)),await F.click(r.getByRole(`option`,{name:/Expired licenses/})),await N(e.onSearch).toHaveBeenCalledTimes(1),await N(e.onSearch).toHaveBeenNthCalledWith(1,`Expired licenses`),await N(n.getByRole(`status`,{name:`Translating filters`})).toBeInTheDocument(),await N(i).toHaveAttribute(`readonly`),await N(await n.findByText(`Filtered by "Expired licenses"`)).toBeVisible(),await N(i).toHaveValue(``),await F.type(i,`Producers in Ohio`),await r.findByRole(`option`,{name:/Producers in Ohio/}),await F.keyboard(`{Enter}`),await N(await n.findByText(`Filtered by "Producers in Ohio"`)).toBeVisible(),await N(e.onSearch).toHaveBeenCalledTimes(2),await N(e.onSearch).toHaveBeenNthCalledWith(2,`Producers in Ohio`),await F.type(i,`Agencies in Utah`),await F.click(n.getByText(`Filtered by "Producers in Ohio"`)),await B(),await N(i).toHaveValue(`Agencies in Utah`),await N(e.onSearch).toHaveBeenCalledTimes(2)}},ci=[`Default`,`KeepsTextOnBlur`,`KeepsTextOnEscape`,`PickOrSubmit`,`DisabledSubmitButton`,`SeveralFieldsWithoutButton`,`WithBeforeAndAfter`,`WithEmptyMessage`,`InsideFieldText`,`Lookup`,`LookupLocked`,`LookupInsideModal`,`Prompt`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Autocomplete.Root items={CARRIERS}>
			<Autocomplete.Input placeholder="Carrier" aria-label="Carrier" />
			<Autocomplete.Content>
				<Autocomplete.List>
					{(carrier: string) => (
						<Autocomplete.Item key={carrier} value={carrier}>
							{carrier}
						</Autocomplete.Item>
					)}
				</Autocomplete.List>
			</Autocomplete.Content>
		</Autocomplete.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const input = canvas.getByRole('combobox', { name: 'Carrier' });

		await expect(input).toHaveAttribute('data-slot', 'autocomplete-input');

		await userEvent.type(input, 'o');
		await waitFor(() => expect(body.getAllByRole('option')).toHaveLength(5));
		await waitFor(() => expectListAlignedWithField(canvasElement));
		await expect(body.getByRole('listbox')).toHaveAccessibleName('Suggestions');

		await userEvent.type(input, 'pen');
		await waitFor(() => expect(body.getAllByRole('option')).toHaveLength(1));
		await userEvent.click(body.getByRole('option', { name: 'Openly' }));
		await waitFor(() => expect(input).toHaveValue('Openly'));
		await waitForListClosed();
	}
}`,...V.parameters?.docs?.source},description:{story:`Suggestions from memory, filtered by Base UI against the text. Typing opens
the list; picking a row writes its text into the field. Any other text is
just as valid a value.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="flex flex-col gap-4">
			<Autocomplete.Root items={CARRIERS}>
				<Autocomplete.Input placeholder="Carrier" aria-label="Carrier" />
				<Autocomplete.Content>
					<Autocomplete.List>
						{(carrier: string) => (
							<Autocomplete.Item key={carrier} value={carrier}>
								{carrier}
							</Autocomplete.Item>
						)}
					</Autocomplete.List>
				</Autocomplete.Content>
			</Autocomplete.Root>
			<Button variant="secondary">Next</Button>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const input = canvas.getByRole('combobox', { name: 'Carrier' });

		await userEvent.type(input, 'Prog');
		await body.findByRole('option', { name: 'Progressive' });

		await userEvent.tab();
		await waitForListClosed();
		await expect(input).toHaveValue('Prog');

		// A click outside closes the list as well, and keeps the text too.
		await userEvent.click(input);
		await userEvent.type(input, 'ressive Direct');
		// By text: while the list is open, Base UI hides the rest of the page from the role queries.
		await userEvent.click(canvas.getByText('Next'));
		await waitForListClosed();
		await expect(input).toHaveValue('Progressive Direct');
	}
}`,...H.parameters?.docs?.source},description:{story:`Leaving the field keeps the text, whether it matches a suggestion or not.
A Combobox would empty it here, since its value must be an option.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Autocomplete.Root items={CARRIERS}>
			<Autocomplete.Input placeholder="Carrier" aria-label="Carrier" />
			<Autocomplete.Content>
				<Autocomplete.List>
					{(carrier: string) => (
						<Autocomplete.Item key={carrier} value={carrier}>
							{carrier}
						</Autocomplete.Item>
					)}
				</Autocomplete.List>
			</Autocomplete.Content>
		</Autocomplete.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const input = canvas.getByRole('combobox', { name: 'Carrier' });

		await userEvent.type(input, 'Lem');
		await body.findByRole('option', { name: 'Lemonade' });

		await userEvent.keyboard('{Escape}');
		await waitForListClosed();
		await expect(input).toHaveValue('Lem');

		await userEvent.keyboard('{Escape}');
		await expect(input).toHaveValue('Lem');
		await expect(input).toHaveFocus();
	}
}`,...U.parameters?.docs?.source},description:{story:`Escape closes the list and keeps the text. A second Escape, on a shut list,
keeps it as well: Base UI would empty the field there, as a native search
input does, and this field's text is its value.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
	args: { onValueChange: fn(), onPick: fn(), onSearch: fn() },
	render: ({ onValueChange, onPick, onSearch }) => {
		const [outcome, setOutcome] = useState('');

		return (
			<form
				aria-label="Carrier search"
				className="flex flex-col gap-3"
				onSubmit={event => {
					event.preventDefault();
					const query = String(new FormData(event.currentTarget).get('carrier'));
					onSearch?.(query);
					setOutcome(\`Searched for \${query}\`);
				}}>
				<Autocomplete.Root items={CARRIERS} onValueChange={onValueChange}>
					<Autocomplete.Input name="carrier" placeholder="Carrier" aria-label="Carrier" />
					<Autocomplete.Content>
						<Autocomplete.List>
							{(carrier: string) => (
								<Autocomplete.Item
									key={carrier}
									value={carrier}
									onClick={() => {
										onPick?.(carrier);
										setOutcome(\`Picked \${carrier}\`);
									}}>
									{carrier}
								</Autocomplete.Item>
							)}
						</Autocomplete.List>
					</Autocomplete.Content>
				</Autocomplete.Root>
				<output className="text-sm text-text-default-base-secondary">{outcome}</output>
			</form>
		);
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const input = canvas.getByRole('combobox', { name: 'Carrier' });
		const itemPress = (value: string) =>
			expect(args.onValueChange).toHaveBeenLastCalledWith(
				value,
				expect.objectContaining({ reason: 'item-press' })
			);

		// Click on a row: the row's onClick, then item-press, and no submit.
		await userEvent.type(input, 'hip');
		await userEvent.click(await body.findByRole('option', { name: 'Hippo' }));
		await waitFor(() => expect(args.onPick).toHaveBeenCalledTimes(1));
		await expect(args.onPick).toHaveBeenLastCalledWith('Hippo');
		await itemPress('Hippo');
		await expect(mocked(args.onPick!).mock.invocationCallOrder[0]).toBeLessThan(
			mocked(args.onValueChange!).mock.invocationCallOrder.at(-1)!
		);
		await expect(canvas.getByText('Picked Hippo')).toBeVisible();
		await expect(input).toHaveValue('Hippo');
		await waitForListClosed();

		// Enter on the highlighted row: the same two events, and no submit.
		await userEvent.clear(input);
		await userEvent.type(input, 'trav');
		await body.findByRole('option', { name: 'Travelers' });
		await userEvent.keyboard('{ArrowDown}');
		await waitFor(() =>
			expect(body.getByRole('option', { name: 'Travelers' })).toHaveAttribute('data-highlighted')
		);
		await userEvent.keyboard('{Enter}');
		await waitFor(() => expect(input).toHaveValue('Travelers'));
		await expect(args.onPick).toHaveBeenCalledTimes(2);
		await expect(args.onPick).toHaveBeenNthCalledWith(2, 'Travelers');
		await itemPress('Travelers');
		await expect(args.onSearch).not.toHaveBeenCalled();
		await waitForListClosed();

		// Enter with the list open and nothing highlighted: one submit with the typed text.
		await userEvent.clear(input);
		await userEvent.type(input, 'Trav');
		await body.findByRole('option', { name: 'Travelers' });
		await userEvent.keyboard('{Enter}');
		await waitFor(() => expect(args.onSearch).toHaveBeenCalledTimes(1));
		await expect(args.onSearch).toHaveBeenNthCalledWith(1, 'Trav');
		await expect(canvas.getByText('Searched for Trav')).toBeVisible();
		await waitForListClosed();
		await expect(input).toHaveValue('Trav');

		// Enter on a shut list submits too, once.
		await userEvent.keyboard('{Enter}');
		await waitFor(() => expect(args.onSearch).toHaveBeenCalledTimes(2));
		await expect(args.onSearch).toHaveBeenNthCalledWith(2, 'Trav');
		await expect(args.onPick).toHaveBeenCalledTimes(2);
	}
}`,...W.parameters?.docs?.source},description:{story:"Telling a pick from a plain Enter, with Base UI's own events. A pick, by\nclick or by Enter on the highlighted row, fires the row's `onClick`, then\n`onValueChange` with the reason `'item-press'`, and does not submit the form.\nEnter with no row highlighted submits the form with the typed text. Each\nfires once.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
	args: { onSearch: fn(), onSubmitClick: fn() },
	render: ({ onSearch, onSubmitClick }) => {
		const [confirmed, setConfirmed] = useState(false);
		const [outcome, setOutcome] = useState('');

		return (
			<form
				aria-label="Carrier search"
				className="flex flex-col gap-3"
				onSubmit={event => {
					event.preventDefault();
					const query = String(new FormData(event.currentTarget).get('carrier'));
					onSearch?.(query);
					setOutcome(\`Searched for \${query}\`);
				}}>
				<div className="flex items-start gap-3">
					<div className="min-w-0 flex-1">
						<Autocomplete.Root items={CARRIERS}>
							<Autocomplete.Input name="carrier" placeholder="Carrier" aria-label="Carrier" />
							<Autocomplete.Content>
								<Autocomplete.List>
									{(carrier: string) => (
										<Autocomplete.Item key={carrier} value={carrier}>
											{carrier}
										</Autocomplete.Item>
									)}
								</Autocomplete.List>
							</Autocomplete.Content>
						</Autocomplete.Root>
					</div>
					<Button type="submit" variant="secondary" disabled={!confirmed} onClick={onSubmitClick}>
						Search
					</Button>
				</div>
				<div className="flex items-center gap-2">
					<Checkbox
						id="personal-lines"
						checked={confirmed}
						onCheckedChange={checked => setConfirmed(checked === true)}
					/>
					<Label htmlFor="personal-lines">Personal lines only</Label>
				</div>
				<output className="text-sm text-text-default-base-secondary">{outcome}</output>
			</form>
		);
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const input = canvas.getByRole('combobox', { name: 'Carrier' });

		// Enter with nothing highlighted, on an open list and on a shut one: no submit.
		await userEvent.type(input, 'Trav');
		await body.findByRole('option', { name: 'Travelers' });
		await userEvent.keyboard('{Enter}');
		await waitForListClosed();
		await userEvent.keyboard('{Enter}');
		await new Promise(resolve => setTimeout(resolve, 100));
		await expect(args.onSearch).not.toHaveBeenCalled();
		await expect(args.onSubmitClick).not.toHaveBeenCalled();

		// Once the button is enabled, Enter clicks it: its \`onClick\` runs and the form submits.
		await userEvent.click(canvas.getByRole('checkbox', { name: 'Personal lines only' }));
		await userEvent.click(input);
		await userEvent.keyboard('{Enter}');
		await waitFor(() => expect(args.onSearch).toHaveBeenCalledTimes(1));
		await expect(args.onSearch).toHaveBeenLastCalledWith('Trav');
		await expect(args.onSubmitClick).toHaveBeenCalledTimes(1);
	}
}`,...G.parameters?.docs?.source},description:{story:"Submission follows the form's submit button, as in the browser: while it is\ndisabled, Enter submits nothing, and once enabled Enter clicks it, so its\n`onClick` runs as well as the form's `onSubmit`. Here\nthe search waits for the scope to be confirmed.",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
	tags: ['!manifest'],
	args: { onSearch: fn() },
	render: ({ onSearch }) => (
		<form
			aria-label="Agency search"
			className="flex flex-col gap-3"
			onSubmit={event => {
				event.preventDefault();
				onSearch?.(String(new FormData(event.currentTarget).get('carrier')));
			}}>
			<Autocomplete.Root items={CARRIERS}>
				<Autocomplete.Input name="carrier" placeholder="Carrier" aria-label="Carrier" />
				<Autocomplete.Content>
					<Autocomplete.List>
						{(carrier: string) => (
							<Autocomplete.Item key={carrier} value={carrier}>
								{carrier}
							</Autocomplete.Item>
						)}
					</Autocomplete.List>
				</Autocomplete.Content>
			</Autocomplete.Root>
			<Input name="agency" placeholder="Agency" aria-label="Agency" />
		</form>
	),
	play: async ({ args, canvasElement }) => {
		const input = within(canvasElement).getByRole('combobox', { name: 'Carrier' });

		// With the list open, Base UI marks the rest of the page \`aria-hidden\`; still not one field.
		await userEvent.type(input, 'Trav');
		await within(document.body).findByRole('option', { name: 'Travelers' });
		await userEvent.keyboard('{Enter}');
		await waitForListClosed();
		await userEvent.keyboard('{Enter}');
		await new Promise(resolve => setTimeout(resolve, 100));
		await expect(args.onSearch).not.toHaveBeenCalled();
	}
}`,...K.parameters?.docs?.source},description:{story:`In a form with several text fields and no submit button, Enter in the field
submits nothing, as in any other input of that form. The form submits from
its own controls.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Autocomplete.Root items={CARRIERS}>
			<Autocomplete.Input
				placeholder="Carrier"
				aria-label="Carrier"
				before={<SearchIcon aria-hidden="true" />}
				after={<Tag color="informative">Beta</Tag>}
			/>
			<Autocomplete.Content>
				<Autocomplete.List>
					{(carrier: string) => (
						<Autocomplete.Item key={carrier} value={carrier}>
							{carrier}
						</Autocomplete.Item>
					)}
				</Autocomplete.List>
			</Autocomplete.Content>
		</Autocomplete.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('combobox', { name: 'Carrier' });
		const field = canvasElement.querySelector('[data-slot="autocomplete-field"]')!;

		const before = field.querySelector('[data-slot="autocomplete-before"]');
		const after = field.querySelector('[data-slot="autocomplete-after"]');
		await expect(before).toHaveAttribute('data-slot', 'autocomplete-before');
		await expect(within(after as HTMLElement).getByText('Beta')).toBeInTheDocument();
		// Reading order inside the one frame: icon, input, tag.
		await expect(field.firstElementChild).toBe(before);
		await expect(field.lastElementChild).toBe(after);
		await expect(input.parentElement).toBe(field);

		await userEvent.type(input, 'l');
		await within(document.body).findByRole('option', { name: 'Clearcover' });
		await waitFor(() => expectListAlignedWithField(canvasElement));
	}
}`,...q.parameters?.docs?.source},description:{story:"`before` and `after` place content inside the field's frame, each wrapped in\nan `InputGroup.Addon`: an icon in front, a tag after. The list still hangs\nfrom the whole frame.",...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Autocomplete.Root items={CARRIERS}>
			<Autocomplete.Input placeholder="Carrier" aria-label="Carrier" />
			<Autocomplete.Content>
				<Autocomplete.Empty>
					No known carrier matches. Your text is kept as typed.
				</Autocomplete.Empty>
				<Autocomplete.List>
					{(carrier: string) => (
						<Autocomplete.Item key={carrier} value={carrier}>
							{carrier}
						</Autocomplete.Item>
					)}
				</Autocomplete.List>
			</Autocomplete.Content>
		</Autocomplete.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const input = canvas.getByRole('combobox', { name: 'Carrier' });

		// The first keystroke already matches nothing.
		await userEvent.type(input, 'Zurich');
		// The surface fades in, so it is visible once its first frame is past.
		await waitFor(() => expect(body.getByText(/No known carrier matches/)).toBeVisible());
		await expect(body.queryByRole('option')).not.toBeInTheDocument();
		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(surface()).not.toBeInTheDocument());
		await expect(input).toHaveValue('Zurich');

		// Typing on after Escape opens it again.
		await userEvent.type(input, ' Mutual');
		await waitFor(() => expect(body.getByText(/No known carrier matches/)).toBeVisible());
		await expect(input).toHaveValue('Zurich Mutual');
	}
}`,...J.parameters?.docs?.source},description:{story:`With an \`Empty\` message, the list opens even when nothing matches, to say
so, from the first keystroke and again after Escape. Without one, as in
every other story, a field with nothing to suggest stays shut. Either way
the text stays as typed.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
	render: () => (
		<FieldText invalid required>
			<Label>Carrier</Label>
			<Autocomplete.Root items={CARRIERS}>
				<Autocomplete.Input placeholder="Type a carrier" />
				<Autocomplete.Content>
					<Autocomplete.List>
						{(carrier: string) => (
							<Autocomplete.Item key={carrier} value={carrier}>
								{carrier}
							</Autocomplete.Item>
						)}
					</Autocomplete.List>
				</Autocomplete.Content>
			</Autocomplete.Root>
			<Field.Description>The carrier that wrote the policy.</Field.Description>
			<Field.Error errors={[{ message: 'Enter the carrier name' }]} />
		</FieldText>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('combobox', { name: 'Carrier' });

		await expect(input).toBeRequired();
		await expect(input).toHaveAttribute('aria-invalid', 'true');
		await expect(input).toHaveAccessibleDescription(
			'The carrier that wrote the policy. Enter the carrier name'
		);

		const label = canvas.getByText('Carrier').closest('label');
		await expect(label).toHaveAttribute('id');
		await expect(input).toHaveAttribute('aria-labelledby', label?.getAttribute('id') ?? '');

		await userEvent.type(input, 'hip');
		await within(document.body).findByRole('listbox');
		await expect(input).toHaveAccessibleName('Carrier');
		await userEvent.keyboard('{Escape}');
		await waitForListClosed();
		await expect(input).toHaveValue('hip');
	}
}`,...Y.parameters?.docs?.source},description:{story:"Inside a `FieldText` the input takes the label, the description and the\nerror with nothing wired by hand, and points `aria-labelledby` at the label\nso the name survives the list opening.",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [fein, setFein] = useState('');
		const [name, setName] = useState('');
		const agency = useAgencyLookup(fein);

		return (
			<div className="flex flex-col gap-4">
				<FieldText>
					<Label>FEIN</Label>
					<Autocomplete.Root
						items={agency ? [agency] : []}
						filter={null}
						autoHighlight="always"
						value={fein}
						onValueChange={(value, eventDetails) => {
							// A pick fills the agency name, not this field.
							if (eventDetails.reason === 'item-press') return;
							setFein(value);
						}}>
						<Autocomplete.Input
							placeholder="XX-XXXXXXX"
							render={inputProps => (
								<input
									{...inputProps}
									inputMode="numeric"
									onChange={event => {
										event.target.value = formatFein(event.target.value);
										inputProps.onChange?.(event);
									}}
								/>
							)}
						/>
						<Autocomplete.Content>
							<Autocomplete.List>
								{(agencyName: string) => (
									<Autocomplete.Item
										key={agencyName}
										value={agencyName}
										onClick={() => setName(agencyName)}>
										<div className="flex min-w-0 flex-col">
											<span className="truncate">{agencyName}</span>
											<span className="truncate text-xs text-text-default-base-tertiary">
												Use this as agency name
											</span>
										</div>
									</Autocomplete.Item>
								)}
							</Autocomplete.List>
						</Autocomplete.Content>
					</Autocomplete.Root>
					<Field.Description>
						The Federal Employer Identification Number of the agency.
					</Field.Description>
				</FieldText>
				<FieldText>
					<Label>Agency name</Label>
					<Input value={name} onChange={event => setName(event.target.value)} />
				</FieldText>
			</div>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const input = canvas.getByRole('combobox', { name: 'FEIN' });
		const name = canvas.getByRole('textbox', { name: 'Agency name' });

		await expect(input).toHaveAccessibleDescription(
			'The Federal Employer Identification Number of the agency.'
		);

		// No result for a partial number: nothing shows.
		await userEvent.type(input, '1234');
		await expect(input).toHaveValue('12-34');
		await new Promise(resolve => setTimeout(resolve, 250));
		await expect(body.queryByRole('listbox')).not.toBeInTheDocument();
		await expect(body.queryByRole('option')).not.toBeInTheDocument();

		// The full number finds an agency, offered highlighted.
		await userEvent.type(input, '56789');
		const option = await body.findByRole('option', { name: /Sunrise Insurance Group/ });
		await waitFor(() => expect(option).toHaveAttribute('data-highlighted'));
		await waitFor(() => expectListAlignedWithField(canvasElement));

		// Enter picks it: the name is filled, the number is untouched.
		await userEvent.keyboard('{Enter}');
		await waitFor(() => expect(name).toHaveValue('Sunrise Insurance Group'));
		await expect(input).toHaveValue('12-3456789');
		await waitForListClosed();

		// A click picks it the same way.
		await userEvent.clear(name);
		await userEvent.click(input);
		await userEvent.keyboard('{ArrowDown}');
		await userEvent.click(await body.findByRole('option', { name: /Sunrise Insurance Group/ }));
		await waitFor(() => expect(name).toHaveValue('Sunrise Insurance Group'));
		await expect(input).toHaveValue('12-3456789');
		await waitForListClosed();

		// Tab with the list open closes it and moves on to the next field, without picking.
		await userEvent.clear(name);
		await userEvent.click(input);
		await userEvent.keyboard('{ArrowDown}');
		await waitFor(() =>
			expect(body.getByRole('option', { name: /Sunrise Insurance Group/ })).toHaveAttribute(
				'data-highlighted'
			)
		);
		await userEvent.tab();
		await expect(name).toHaveFocus();
		await waitForListClosed();
		await expect(name).toHaveValue('');
		await expect(input).toHaveValue('12-3456789');

		// A number with no agency behind it: nothing shows.
		await userEvent.clear(input);
		await userEvent.type(input, '123456780');
		await expect(input).toHaveValue('12-3456780');
		await new Promise(resolve => setTimeout(resolve, 250));
		await expect(body.queryByRole('option')).not.toBeInTheDocument();
	}
}`,...X.parameters?.docs?.source},description:{story:"A lookup: the typed number is the value, and what a lookup finds for it is\noffered as a single suggestion that starts highlighted (`autoHighlight=\"always\"`).\nPicking it, by click or Enter, fills another field from the row's `onClick`;\nthe controlled `value` ignores the `'item-press'` change, so the number stays\nas typed. With no lookup result the list shows nothing. Tab closes the list\nand moves to the next field without picking. The input is a\nmasked one, swapped in through `render`.",...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
	render: () => (
		<FieldText disabled>
			<Label>FEIN</Label>
			<Autocomplete.Root items={['Sunrise Insurance Group']} defaultValue="12-3456789">
				<Autocomplete.Input placeholder="XX-XXXXXXX" />
				<Autocomplete.Content>
					<Autocomplete.List>
						{(agencyName: string) => (
							<Autocomplete.Item key={agencyName} value={agencyName}>
								{agencyName}
							</Autocomplete.Item>
						)}
					</Autocomplete.List>
				</Autocomplete.Content>
			</Autocomplete.Root>
		</FieldText>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('combobox', { name: 'FEIN' });

		await expect(input).toBeDisabled();
		await expect(input).toHaveValue('12-3456789');
		await userEvent.click(input);
		await userEvent.keyboard('{ArrowDown}');
		await expect(within(document.body).queryByRole('listbox')).not.toBeInTheDocument();
	}
}`,...Z.parameters?.docs?.source},description:{story:`A locked lookup: the field is disabled, so the list never opens, even with a
suggestion ready for the number in it.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [fein, setFein] = useState('');
		const [name, setName] = useState('');
		const agency = useAgencyLookup(fein);

		return (
			<Modal.Root>
				<Modal.Trigger asChild>
					<Button variant="secondary">Add agency</Button>
				</Modal.Trigger>
				<Modal.Content>
					<Modal.Title>Add agency</Modal.Title>
					<Modal.Body className="flex flex-col gap-4">
						<FieldText>
							<Label>FEIN</Label>
							<Autocomplete.Root
								items={agency ? [agency] : []}
								filter={null}
								autoHighlight="always"
								value={fein}
								onValueChange={(value, eventDetails) => {
									// A pick fills the agency name, not this field.
									if (eventDetails.reason === 'item-press') return;
									setFein(value);
								}}>
								<Autocomplete.Input
									placeholder="XX-XXXXXXX"
									render={inputProps => (
										<input
											{...inputProps}
											inputMode="numeric"
											onChange={event => {
												event.target.value = formatFein(event.target.value);
												inputProps.onChange?.(event);
											}}
										/>
									)}
								/>
								<Autocomplete.Content>
									<Autocomplete.List>
										{(agencyName: string) => (
											<Autocomplete.Item
												key={agencyName}
												value={agencyName}
												onClick={() => setName(agencyName)}>
												<div className="flex min-w-0 flex-col">
													<span className="truncate">{agencyName}</span>
													<span className="truncate text-xs text-text-default-base-tertiary">
														Use this as agency name
													</span>
												</div>
											</Autocomplete.Item>
										)}
									</Autocomplete.List>
								</Autocomplete.Content>
							</Autocomplete.Root>
							<Field.Description>
								The Federal Employer Identification Number of the agency.
							</Field.Description>
						</FieldText>
						<FieldText>
							<Label>Agency name</Label>
							<Input value={name} onChange={event => setName(event.target.value)} />
						</FieldText>
					</Modal.Body>
				</Modal.Content>
			</Modal.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);

		await userEvent.click(canvas.getByRole('button', { name: 'Add agency' }));
		const dialog = await body.findByRole('dialog', { name: 'Add agency' });
		const input = within(dialog).getByRole('combobox', { name: 'FEIN' });
		const name = within(dialog).getByRole('textbox', { name: 'Agency name' });

		// The lookup answers 150ms after the last keystroke. An Escape before that drops the wait.
		await userEvent.type(input, '987654321');
		await userEvent.keyboard('{Escape}');
		await new Promise(resolve => setTimeout(resolve, 300));
		await expect(body.queryByRole('listbox')).not.toBeInTheDocument();
		await expect(dialog).toHaveAttribute('data-state', 'open');

		await userEvent.keyboard('{ArrowDown}');
		await body.findByRole('option', { name: /Harbor Point Agency/ });

		// A click on the field itself keeps the list open.
		await userEvent.click(input);
		await expect(body.getByRole('listbox')).toBeInTheDocument();

		await userEvent.click(body.getByRole('option', { name: /Harbor Point Agency/ }));
		await waitFor(() => expect(name).toHaveValue('Harbor Point Agency'));
		await expect(input).toHaveValue('98-7654321');
		await waitForListClosed();
		await expect(dialog).toHaveAttribute('data-state', 'open');

		// Escape closes the list, not the dialog.
		await userEvent.click(input);
		await userEvent.keyboard('{ArrowDown}');
		await body.findByRole('option', { name: /Harbor Point Agency/ });
		await userEvent.keyboard('{Escape}');
		await waitForListClosed();
		await expect(dialog).toHaveAttribute('data-state', 'open');
		await expect(input).toHaveValue('98-7654321');

		// A click outside the field closes it too.
		await userEvent.keyboard('{ArrowDown}');
		await body.findByRole('option', { name: /Harbor Point Agency/ });
		await userEvent.click(within(dialog).getByText('Add agency'));
		await waitForListClosed();
		await expect(dialog).toHaveAttribute('data-state', 'open');
		await expect(input).toHaveValue('98-7654321');

		// With the list shut, Escape closes the dialog.
		await userEvent.click(input);
		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(dialog).toHaveAttribute('data-state', 'closed'));
	}
}`,...Q.parameters?.docs?.source},description:{story:`The lookup inside a \`Modal\`. A click on the field keeps the list open, a
pick fills the other field without closing the dialog, and Escape or a click
outside close the list, keeping the number. Escape before the lookup answers
drops the wait, so the late result does not open the list, and the dialog
stays. Escape on the shut field then closes the dialog.`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
	args: { onSearch: fn() },
	render: ({ onSearch }) => {
		const [prompt, setPrompt] = useState('');
		const [recents, setRecents] = useState(['Agencies onboarded last week', 'Expired licenses']);
		const [pending, setPending] = useState(false);
		const [applied, setApplied] = useState('');

		const run = (query: string) => {
			const trimmed = query.trim();
			if (!trimmed || pending) return;
			onSearch?.(trimmed);
			setPending(true);
			// Stands in for the request that translates the prompt into filters.
			setTimeout(() => {
				setPending(false);
				setApplied(trimmed);
				setRecents(entries => [trimmed, ...entries.filter(entry => entry !== trimmed)]);
				setPrompt('');
			}, 200);
		};

		const trimmed = prompt.trim();

		return (
			<form
				aria-label="AI filter"
				className="flex flex-col gap-3"
				onSubmit={event => {
					event.preventDefault();
					run(prompt);
				}}>
				<Autocomplete.Root
					items={trimmed ? [trimmed] : recents}
					filter={null}
					openOnInputClick
					value={prompt}
					onValueChange={setPrompt}>
					<Autocomplete.Input
						aria-label="Describe your filters"
						readOnly={pending}
						className="read-only:cursor-wait"
						before={
							pending ? (
								<Loading size="sm" aria-label="Translating filters" />
							) : (
								<SparklesIcon aria-hidden="true" />
							)
						}
						after={<Tag color="informative">Beta</Tag>}
						render={inputProps => (
							<span className="relative flex min-w-0 flex-1">
								{!prompt && (
									<span
										aria-hidden="true"
										className="pointer-events-none absolute inset-0 flex items-center truncate text-sm text-text-input-placeholder">
										Producers licensed in Texas with an expired E&O
									</span>
								)}
								<input {...inputProps} />
							</span>
						)}
					/>
					<Autocomplete.Content>
						<Autocomplete.List aria-label="AI filter suggestions">
							{(query: string) => (
								<Autocomplete.Item key={query} value={query} onClick={() => run(query)}>
									<span className="truncate">
										<span className="text-text-default-base-tertiary">AI Filter </span>
										{query}
									</span>
								</Autocomplete.Item>
							)}
						</Autocomplete.List>
					</Autocomplete.Content>
				</Autocomplete.Root>
				<output className="text-sm text-text-default-base-secondary">
					{applied && \`Filtered by "\${applied}"\`}
				</output>
			</form>
		);
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const input = canvas.getByRole('combobox', { name: 'Describe your filters' });

		await expect(
			canvas.getByText('Producers licensed in Texas with an expired E&O')
		).toHaveAttribute('aria-hidden', 'true');

		// A click opens the recent prompts; picking one runs it.
		await userEvent.click(input);
		await waitFor(() => expect(body.getAllByRole('option')).toHaveLength(2));
		await waitFor(() => expectListAlignedWithField(canvasElement));
		await userEvent.click(body.getByRole('option', { name: /Expired licenses/ }));
		await expect(args.onSearch).toHaveBeenCalledTimes(1);
		await expect(args.onSearch).toHaveBeenNthCalledWith(1, 'Expired licenses');
		await expect(canvas.getByRole('status', { name: 'Translating filters' })).toBeInTheDocument();
		await expect(input).toHaveAttribute('readonly');
		await expect(await canvas.findByText('Filtered by "Expired licenses"')).toBeVisible();
		await expect(input).toHaveValue('');

		// Typing offers to run the text; Enter with nothing highlighted runs it once, through the form.
		await userEvent.type(input, 'Producers in Ohio');
		await body.findByRole('option', { name: /Producers in Ohio/ });
		await userEvent.keyboard('{Enter}');
		await expect(await canvas.findByText('Filtered by "Producers in Ohio"')).toBeVisible();
		await expect(args.onSearch).toHaveBeenCalledTimes(2);
		await expect(args.onSearch).toHaveBeenNthCalledWith(2, 'Producers in Ohio');

		// A click outside keeps an unsent prompt.
		await userEvent.type(input, 'Agencies in Utah');
		await userEvent.click(canvas.getByText('Filtered by "Producers in Ohio"'));
		await waitForListClosed();
		await expect(input).toHaveValue('Agencies in Utah');
		await expect(args.onSearch).toHaveBeenCalledTimes(2);
	}
}`,...$.parameters?.docs?.source},description:{story:`A prompt field like the AI filter: an icon that turns into a spinner while
the prompt runs and a Beta tag, both inside the frame, and an example
overlaid on the empty input through \`render\`. The suggestion is "run what
you typed" or, with nothing typed, the recent prompts. A pick runs it from
the row's \`onClick\`; Enter with no row highlighted runs the typed text from
the form's submit.`,...$.parameters?.docs?.description}}}})))()}li();export{V as Default,G as DisabledSubmitButton,Y as InsideFieldText,H as KeepsTextOnBlur,U as KeepsTextOnEscape,X as Lookup,Q as LookupInsideModal,Z as LookupLocked,W as PickOrSubmit,$ as Prompt,K as SeveralFieldsWithoutButton,q as WithBeforeAndAfter,J as WithEmptyMessage,ci as __namedExportsOrder,ri as default};