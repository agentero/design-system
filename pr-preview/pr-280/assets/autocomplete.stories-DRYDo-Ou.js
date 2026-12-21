import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{h as n}from"./iframe-DKv-fS-U.js";import{n as r,t as i}from"./runtime-DrI35A4S.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";import{n as o,t as s}from"./createLucideIcon-DibRtEWS.js";import{n as c,t as l}from"./search-0ZsBhrNE.js";import{i as u,r as d}from"./dist-Dsw84dVk.js";import{n as ee,t as f}from"./button-B6Js5nvf.js";import{dt as p}from"./useCompositeListItem-iRAzl4-Q.js";import{_ as m,a as h,b as te,d as ne,f as re,g as ie,h as ae,i as oe,l as se,m as ce,n as le,p as ue,t as de,u as et,v as tt,x as nt,y as rt}from"./combobox-Bw5t3wi4.js";import{r as it,t as g}from"./label-D5ImYHNP.js";import{n as at,t as _}from"./field-CPcfhMLi.js";import{n as ot,r as st,t as ct}from"./input-LyG1UOw3.js";import{n as lt,t as ut}from"./input-group-hL5s_Z4c.js";import{n as dt,t as en}from"./input-context-D_0z0DcV.js";import{n as tn,t as nn}from"./checkbox-QJJvt3bD.js";import{n as rn,t as v}from"./field-text-C3sc8uvP.js";import{n as an,t as on}from"./loading-GiQY47X8.js";import{n as sn,t as y}from"./modal-CvHL7FzA.js";import{n as cn,t as ln}from"./tag-DCzWZbsr.js";var un,dn;function er(){return(er=t((()=>{o(),(un={name:`sparkles`,size:24,node:[[`path`,{d:`M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`,key:`1s2grr`}],[`path`,{d:`M20 2v4`,key:`1rf3ol`}],[`path`,{d:`M22 4h-4`,key:`gwowj6`}],[`circle`,{cx:`4`,cy:`20`,r:`2`,key:`6kqj1y`}]],aliases:[`stars`]}).node,dn=s(un)})))()}function tr(e){let{openOnInputClick:t=!1,value:n,defaultValue:r,onValueChange:i,mode:a=`list`,itemToStringValue:o,...s}=e,c=(a===`inline`||a===`both`)&&!e.readOnly,l=a===`inline`||a===`none`,u=n!==void 0,[d,ee]=b.useState(r??``),[f,p]=b.useState(``),m;b.useEffect(()=>{(u||!c)&&p(``)},[n,u,c]),m=c&&f!==``?f:u?n??``:d;let h=rt({locale:s.locale}),te=String((u?n:d)??``).trim(),ne=l||s.filter===null?null:s.filter??h.contains;return nr.jsx(ie,{...s,itemToStringLabel:o,openOnInputClick:t,selectionMode:`none`,fillInputOnItemPress:!0,filter:ne,filterQuery:a===`both`?te:void 0,autoComplete:a,inputValue:m,defaultInputValue:r,onInputValueChange:function(e,t){p(``),u||ee(e),i?.(e,t)},onItemHighlighted:function(t,n){e.onItemHighlighted?.(t,n),n.reason!==`pointer`&&p(c&&t!=null?nt(t,o):``)}})}var b,nr;function rr(){return(rr=t((()=>{b=e(n(),1),m(),tt(),te(),p(),nr=a()})))()}var ir;function ar(){return(ar=t((()=>{ue(),ir=re})))()}var x,S,C,or,w,T,sr,cr,lr,ur,dr,E,D,ei,ti,O;function ni(){return(ni=t((()=>{x=n(),et(),rr(),ar(),ae(),u(),se(),en(),ot(),lt(),S=a(),C=x.createContext(null),or=({onChange:e})=>{let t=ne().length>0;return x.useLayoutEffect(()=>e(t),[t,e]),null},w=({value:e,defaultValue:t=``,onValueChange:n,children:r,...i})=>{let[a,o]=x.useState(t),s=e??a,[c,l]=x.useState(!1),[u,d]=x.useState(!1),[ee,f]=x.useState(!1),p=i.items!==void 0||i.filteredItems!==void 0,m=c&&(!p||u||ee),h=x.useRef(m);x.useLayoutEffect(()=>{h.current=m},[m]);let te=(t,r)=>{r.reason===`escape-key`?(r.cancel(),c?(l(!1),r.event.stopPropagation()):r.allowPropagation()):(n?.(t,r),e===void 0&&!r.isCanceled&&o(t))},ne=x.useMemo(()=>({setHasEmpty:f,dismiss:()=>{h.current||l(!1)}}),[]);return S.jsx(C,{value:ne,children:S.jsxs(tr,{...i,value:s,onValueChange:te,open:m,onOpenChange:l,children:[r,p&&S.jsx(or,{onChange:d})]})})},w.displayName=`Autocomplete.Root`,T=e=>e!=null&&e!==!1,sr=e=>(e instanceof HTMLButtonElement||e instanceof HTMLInputElement)&&e.type===`submit`,cr=new Set([`text`,`search`,`url`,`tel`,`email`,`password`,`date`,`month`,`week`,`time`,`datetime-local`,`number`]),lr=e=>e instanceof HTMLInputElement&&cr.has(e.type)&&(e.tabIndex!==-1||e.getAttribute(`aria-hidden`)!==`true`),ur=e=>{let t=Array.from(e.elements).find(sr);t?t.click():Array.from(e.elements).filter(lr).length<=1&&e.requestSubmit()},dr=e=>{let t=e.target;e.key!==`Enter`||e.defaultPrevented||e.nativeEvent.isComposing||t instanceof HTMLInputElement&&t.dataset.slot===`autocomplete-input`&&t.form&&(e.preventDefault(),ur(t.form))},E=({before:e,after:t,...n})=>{let{className:r,size:i=`md`,onBlur:a,...o}=dt(n),s=x.use(C),c=!T(e)&&!T(t);return S.jsxs(ir,{render:S.jsx(ut.Root,{}),"data-slot":`autocomplete-field`,onKeyDown:dr,className:c?`px-4`:void 0,children:[T(e)&&S.jsx(ut.Addon,{"data-slot":`autocomplete-before`,children:e}),S.jsx(ce,{"data-slot":`autocomplete-input`,"data-size":i,className:d(st({size:i}),r),onBlur:e=>{a?.(e),s?.dismiss()},...o}),T(t)&&S.jsx(ut.Addon,{"data-slot":`autocomplete-after`,children:t})]})},E.displayName=`Autocomplete.Input`,D=e=>{let t=x.use(C)?.setHasEmpty,n=x.Children.toArray(e.children).some(e=>x.isValidElement(e)&&e.type===O);return x.useLayoutEffect(()=>(t?.(n),()=>t?.(!1)),[t,n]),S.jsx(de,{"data-slot":`autocomplete-content`,...e})},D.displayName=`Autocomplete.Content`,ei=e=>S.jsx(h,{"data-slot":`autocomplete-list`,...e}),ei.displayName=`Autocomplete.List`,ti=e=>S.jsx(oe,{"data-slot":`autocomplete-item`,...e}),ti.displayName=`Autocomplete.Item`,O=e=>S.jsx(le,{"data-slot":`autocomplete-empty`,...e}),O.displayName=`Autocomplete.Empty`})))()}var k;function ri(){return(ri=t((()=>{ni(),k={Root:w,Input:E,Content:D,List:ei,Item:ti,Empty:O}})))()}var A,j,M,N,ii,P,F,I,ai,L,oi,R,z,B,V,H,U,W,G,K,q,J,si,ci,Y,X,Z,Q,$,li;function ui(){return(ui=t((()=>{i(),A=n(),c(),er(),ri(),ee(),tn(),at(),rn(),ot(),it(),an(),sn(),cn(),j=a(),r(),{expect:M,fn:N,mocked:ii,userEvent:P,waitFor:F,within:I}=__STORYBOOK_MODULE_TEST__,ai={title:`Components/Autocomplete`,component:k.Root,subcomponents:{"Autocomplete.Input":k.Input,"Autocomplete.Content":k.Content,"Autocomplete.List":k.List,"Autocomplete.Item":k.Item,"Autocomplete.Empty":k.Empty},tags:[`autodocs`],parameters:{docs:{story:{height:`320px`}}},decorators:[e=>j.jsx(`div`,{className:`w-148 max-w-full p-4`,children:j.jsx(e,{})})]},L=[`Clearcover`,`Hippo`,`Lemonade`,`Openly`,`Progressive`,`Travelers`],oi=()=>document.body.querySelector(`[data-slot="autocomplete-content"]`),R=e=>{let t=e.querySelector(`[data-slot="autocomplete-field"]`).getBoundingClientRect(),n=oi().getBoundingClientRect();M(n.width).toBeCloseTo(t.width,0),M(n.left).toBeCloseTo(t.left,0)},z=()=>F(()=>M(I(document.body).queryByRole(`listbox`)).not.toBeInTheDocument()),B={render:()=>j.jsxs(k.Root,{items:L,children:[j.jsx(k.Input,{placeholder:`Carrier`,"aria-label":`Carrier`}),j.jsx(k.Content,{children:j.jsx(k.List,{children:e=>j.jsx(k.Item,{value:e,children:e},e)})})]}),play:async({canvasElement:e})=>{let t=I(e),n=I(document.body),r=t.getByRole(`combobox`,{name:`Carrier`});await M(r).toHaveAttribute(`data-slot`,`autocomplete-input`),await P.type(r,`o`),await F(()=>M(n.getAllByRole(`option`)).toHaveLength(5)),await F(()=>R(e)),await M(n.getByRole(`listbox`)).toHaveAccessibleName(`Suggestions`),await P.type(r,`pen`),await F(()=>M(n.getAllByRole(`option`)).toHaveLength(1)),await P.click(n.getByRole(`option`,{name:`Openly`})),await F(()=>M(r).toHaveValue(`Openly`)),await z()}},V={render:()=>j.jsxs(`div`,{className:`flex flex-col gap-4`,children:[j.jsxs(k.Root,{items:L,children:[j.jsx(k.Input,{placeholder:`Carrier`,"aria-label":`Carrier`}),j.jsx(k.Content,{children:j.jsx(k.List,{children:e=>j.jsx(k.Item,{value:e,children:e},e)})})]}),j.jsx(f,{variant:`secondary`,children:`Next`})]}),play:async({canvasElement:e})=>{let t=I(e),n=I(document.body),r=t.getByRole(`combobox`,{name:`Carrier`});await P.type(r,`Prog`),await n.findByRole(`option`,{name:`Progressive`}),await P.tab(),await z(),await M(r).toHaveValue(`Prog`),await P.click(r),await P.type(r,`ressive Direct`),await P.click(t.getByText(`Next`)),await z(),await M(r).toHaveValue(`Progressive Direct`)}},H={render:()=>j.jsxs(k.Root,{items:L,children:[j.jsx(k.Input,{placeholder:`Carrier`,"aria-label":`Carrier`}),j.jsx(k.Content,{children:j.jsx(k.List,{children:e=>j.jsx(k.Item,{value:e,children:e},e)})})]}),play:async({canvasElement:e})=>{let t=I(e),n=I(document.body),r=t.getByRole(`combobox`,{name:`Carrier`});await P.type(r,`Lem`),await n.findByRole(`option`,{name:`Lemonade`}),await P.keyboard(`{Escape}`),await z(),await M(r).toHaveValue(`Lem`),await P.keyboard(`{Escape}`),await M(r).toHaveValue(`Lem`),await M(r).toHaveFocus()}},U={args:{onValueChange:N(),onPick:N(),onSearch:N()},render:({onValueChange:e,onPick:t,onSearch:n})=>{let[r,i]=A.useState(``);return j.jsxs(`form`,{"aria-label":`Carrier search`,className:`flex flex-col gap-3`,onSubmit:e=>{e.preventDefault();let t=String(new FormData(e.currentTarget).get(`carrier`));n?.(t),i(`Searched for ${t}`)},children:[j.jsxs(k.Root,{items:L,onValueChange:e,children:[j.jsx(k.Input,{name:`carrier`,placeholder:`Carrier`,"aria-label":`Carrier`}),j.jsx(k.Content,{children:j.jsx(k.List,{children:e=>j.jsx(k.Item,{value:e,onClick:()=>{t?.(e),i(`Picked ${e}`)},children:e},e)})})]}),j.jsx(`output`,{className:`text-sm text-text-default-base-secondary`,children:r})]})},play:async({args:e,canvasElement:t})=>{let n=I(t),r=I(document.body),i=n.getByRole(`combobox`,{name:`Carrier`}),a=t=>M(e.onValueChange).toHaveBeenLastCalledWith(t,M.objectContaining({reason:`item-press`}));await P.type(i,`hip`),await P.click(await r.findByRole(`option`,{name:`Hippo`})),await F(()=>M(e.onPick).toHaveBeenCalledTimes(1)),await M(e.onPick).toHaveBeenLastCalledWith(`Hippo`),await a(`Hippo`),await M(ii(e.onPick).mock.invocationCallOrder[0]).toBeLessThan(ii(e.onValueChange).mock.invocationCallOrder.at(-1)),await M(n.getByText(`Picked Hippo`)).toBeVisible(),await M(i).toHaveValue(`Hippo`),await z(),await P.clear(i),await P.type(i,`trav`),await r.findByRole(`option`,{name:`Travelers`}),await P.keyboard(`{ArrowDown}`),await F(()=>M(r.getByRole(`option`,{name:`Travelers`})).toHaveAttribute(`data-highlighted`)),await P.keyboard(`{Enter}`),await F(()=>M(i).toHaveValue(`Travelers`)),await M(e.onPick).toHaveBeenCalledTimes(2),await M(e.onPick).toHaveBeenNthCalledWith(2,`Travelers`),await a(`Travelers`),await M(e.onSearch).not.toHaveBeenCalled(),await z(),await P.clear(i),await P.type(i,`Trav`),await r.findByRole(`option`,{name:`Travelers`}),await P.keyboard(`{Enter}`),await F(()=>M(e.onSearch).toHaveBeenCalledTimes(1)),await M(e.onSearch).toHaveBeenNthCalledWith(1,`Trav`),await M(n.getByText(`Searched for Trav`)).toBeVisible(),await z(),await M(i).toHaveValue(`Trav`),await P.keyboard(`{Enter}`),await F(()=>M(e.onSearch).toHaveBeenCalledTimes(2)),await M(e.onSearch).toHaveBeenNthCalledWith(2,`Trav`),await M(e.onPick).toHaveBeenCalledTimes(2)}},W={args:{onSearch:N(),onSubmitClick:N()},render:({onSearch:e,onSubmitClick:t})=>{let[n,r]=A.useState(!1),[i,a]=A.useState(``);return j.jsxs(`form`,{"aria-label":`Carrier search`,className:`flex flex-col gap-3`,onSubmit:t=>{t.preventDefault();let n=String(new FormData(t.currentTarget).get(`carrier`));e?.(n),a(`Searched for ${n}`)},children:[j.jsxs(`div`,{className:`flex items-start gap-3`,children:[j.jsx(`div`,{className:`min-w-0 flex-1`,children:j.jsxs(k.Root,{items:L,children:[j.jsx(k.Input,{name:`carrier`,placeholder:`Carrier`,"aria-label":`Carrier`}),j.jsx(k.Content,{children:j.jsx(k.List,{children:e=>j.jsx(k.Item,{value:e,children:e},e)})})]})}),j.jsx(f,{type:`submit`,variant:`secondary`,disabled:!n,onClick:t,children:`Search`})]}),j.jsxs(`div`,{className:`flex items-center gap-2`,children:[j.jsx(nn,{id:`personal-lines`,checked:n,onCheckedChange:e=>r(e===!0)}),j.jsx(g,{htmlFor:`personal-lines`,children:`Personal lines only`})]}),j.jsx(`output`,{className:`text-sm text-text-default-base-secondary`,children:i})]})},play:async({args:e,canvasElement:t})=>{let n=I(t),r=I(document.body),i=n.getByRole(`combobox`,{name:`Carrier`});await P.type(i,`Trav`),await r.findByRole(`option`,{name:`Travelers`}),await P.keyboard(`{Enter}`),await z(),await P.keyboard(`{Enter}`),await new Promise(e=>setTimeout(e,100)),await M(e.onSearch).not.toHaveBeenCalled(),await M(e.onSubmitClick).not.toHaveBeenCalled(),await P.click(n.getByRole(`checkbox`,{name:`Personal lines only`})),await P.click(i),await P.keyboard(`{Enter}`),await F(()=>M(e.onSearch).toHaveBeenCalledTimes(1)),await M(e.onSearch).toHaveBeenLastCalledWith(`Trav`),await M(e.onSubmitClick).toHaveBeenCalledTimes(1)}},G={tags:[`!manifest`],args:{onSearch:N()},render:({onSearch:e})=>j.jsxs(`form`,{"aria-label":`Agency search`,className:`flex flex-col gap-3`,onSubmit:t=>{t.preventDefault(),e?.(String(new FormData(t.currentTarget).get(`carrier`)))},children:[j.jsxs(k.Root,{items:L,children:[j.jsx(k.Input,{name:`carrier`,placeholder:`Carrier`,"aria-label":`Carrier`}),j.jsx(k.Content,{children:j.jsx(k.List,{children:e=>j.jsx(k.Item,{value:e,children:e},e)})})]}),j.jsx(ct,{name:`agency`,placeholder:`Agency`,"aria-label":`Agency`})]}),play:async({args:e,canvasElement:t})=>{let n=I(t).getByRole(`combobox`,{name:`Carrier`});await P.type(n,`Trav`),await I(document.body).findByRole(`option`,{name:`Travelers`}),await P.keyboard(`{Enter}`),await z(),await P.keyboard(`{Enter}`),await new Promise(e=>setTimeout(e,100)),await M(e.onSearch).not.toHaveBeenCalled()}},K={render:()=>j.jsxs(k.Root,{items:L,children:[j.jsx(k.Input,{placeholder:`Carrier`,"aria-label":`Carrier`,before:j.jsx(l,{"aria-hidden":`true`}),after:j.jsx(ln,{color:`informative`,children:`Beta`})}),j.jsx(k.Content,{children:j.jsx(k.List,{children:e=>j.jsx(k.Item,{value:e,children:e},e)})})]}),play:async({canvasElement:e})=>{let t=I(e).getByRole(`combobox`,{name:`Carrier`}),n=e.querySelector(`[data-slot="autocomplete-field"]`),r=n.querySelector(`[data-slot="autocomplete-before"]`),i=n.querySelector(`[data-slot="autocomplete-after"]`);await M(r).toHaveAttribute(`data-slot`,`autocomplete-before`),await M(I(i).getByText(`Beta`)).toBeInTheDocument(),await M(n.firstElementChild).toBe(r),await M(n.lastElementChild).toBe(i),await M(t.parentElement).toBe(n),await P.type(t,`l`),await I(document.body).findByRole(`option`,{name:`Clearcover`}),await F(()=>R(e))}},q={render:()=>j.jsxs(k.Root,{items:L,children:[j.jsx(k.Input,{placeholder:`Carrier`,"aria-label":`Carrier`}),j.jsxs(k.Content,{children:[j.jsx(k.Empty,{children:`No known carrier matches. Your text is kept as typed.`}),j.jsx(k.List,{children:e=>j.jsx(k.Item,{value:e,children:e},e)})]})]}),play:async({canvasElement:e})=>{let t=I(e),n=I(document.body),r=t.getByRole(`combobox`,{name:`Carrier`});await P.type(r,`Zurich`),await F(()=>M(n.getByText(/No known carrier matches/)).toBeVisible()),await M(n.queryByRole(`option`)).not.toBeInTheDocument(),await P.keyboard(`{Escape}`),await F(()=>M(oi()).not.toBeInTheDocument()),await M(r).toHaveValue(`Zurich`),await P.type(r,` Mutual`),await F(()=>M(n.getByText(/No known carrier matches/)).toBeVisible()),await M(r).toHaveValue(`Zurich Mutual`)}},J={render:()=>j.jsxs(v,{invalid:!0,required:!0,children:[j.jsx(g,{children:`Carrier`}),j.jsxs(k.Root,{items:L,children:[j.jsx(k.Input,{placeholder:`Type a carrier`}),j.jsx(k.Content,{children:j.jsx(k.List,{children:e=>j.jsx(k.Item,{value:e,children:e},e)})})]}),j.jsx(_.Description,{children:`The carrier that wrote the policy.`}),j.jsx(_.Error,{errors:[{message:`Enter the carrier name`}]})]}),play:async({canvasElement:e})=>{let t=I(e),n=t.getByRole(`combobox`,{name:`Carrier`});await M(n).toBeRequired(),await M(n).toHaveAttribute(`aria-invalid`,`true`),await M(n).toHaveAccessibleDescription(`The carrier that wrote the policy. Enter the carrier name`);let r=t.getByText(`Carrier`).closest(`label`);await M(r).toHaveAttribute(`id`),await M(n).toHaveAttribute(`aria-labelledby`,r?.getAttribute(`id`)??``),await P.type(n,`hip`),await I(document.body).findByRole(`listbox`),await M(n).toHaveAccessibleName(`Carrier`),await P.keyboard(`{Escape}`),await z(),await M(n).toHaveValue(`hip`)}},si={"12-3456789":`Sunrise Insurance Group`,"98-7654321":`Harbor Point Agency`},ci=e=>{let t=e.replace(/\D/g,``).slice(0,9);return t.length>2?`${t.slice(0,2)}-${t.slice(2)}`:t},Y=e=>{let[t,n]=A.useState();return A.useEffect(()=>{let t=setTimeout(()=>n({fein:e,agency:si[e]??null}),150);return()=>clearTimeout(t)},[e]),t?.fein===e?t.agency:null},X={render:()=>{let[e,t]=A.useState(``),[n,r]=A.useState(``),i=Y(e);return j.jsxs(`div`,{className:`flex flex-col gap-4`,children:[j.jsxs(v,{children:[j.jsx(g,{children:`FEIN`}),j.jsxs(k.Root,{items:i?[i]:[],filter:null,autoHighlight:`always`,value:e,onValueChange:(e,n)=>{n.reason!==`item-press`&&t(e)},children:[j.jsx(k.Input,{placeholder:`XX-XXXXXXX`,render:e=>j.jsx(`input`,{...e,inputMode:`numeric`,onChange:t=>{t.target.value=ci(t.target.value),e.onChange?.(t)}})}),j.jsx(k.Content,{children:j.jsx(k.List,{children:e=>j.jsx(k.Item,{value:e,onClick:()=>r(e),children:j.jsxs(`div`,{className:`flex min-w-0 flex-col`,children:[j.jsx(`span`,{className:`truncate`,children:e}),j.jsx(`span`,{className:`truncate text-xs text-text-default-base-tertiary`,children:`Use this as agency name`})]})},e)})})]}),j.jsx(_.Description,{children:`The Federal Employer Identification Number of the agency.`})]}),j.jsxs(v,{children:[j.jsx(g,{children:`Agency name`}),j.jsx(ct,{value:n,onChange:e=>r(e.target.value)})]})]})},play:async({canvasElement:e})=>{let t=I(e),n=I(document.body),r=t.getByRole(`combobox`,{name:`FEIN`}),i=t.getByRole(`textbox`,{name:`Agency name`});await M(r).toHaveAccessibleDescription(`The Federal Employer Identification Number of the agency.`),await P.type(r,`1234`),await M(r).toHaveValue(`12-34`),await new Promise(e=>setTimeout(e,250)),await M(n.queryByRole(`listbox`)).not.toBeInTheDocument(),await M(n.queryByRole(`option`)).not.toBeInTheDocument(),await P.type(r,`56789`);let a=await n.findByRole(`option`,{name:/Sunrise Insurance Group/});await F(()=>M(a).toHaveAttribute(`data-highlighted`)),await F(()=>R(e)),await P.keyboard(`{Enter}`),await F(()=>M(i).toHaveValue(`Sunrise Insurance Group`)),await M(r).toHaveValue(`12-3456789`),await z(),await P.clear(i),await P.click(r),await P.keyboard(`{ArrowDown}`),await P.click(await n.findByRole(`option`,{name:/Sunrise Insurance Group/})),await F(()=>M(i).toHaveValue(`Sunrise Insurance Group`)),await M(r).toHaveValue(`12-3456789`),await z(),await P.clear(i),await P.click(r),await P.keyboard(`{ArrowDown}`),await F(()=>M(n.getByRole(`option`,{name:/Sunrise Insurance Group/})).toHaveAttribute(`data-highlighted`)),await P.tab(),await M(i).toHaveFocus(),await z(),await M(i).toHaveValue(``),await M(r).toHaveValue(`12-3456789`),await P.clear(r),await P.type(r,`123456780`),await M(r).toHaveValue(`12-3456780`),await new Promise(e=>setTimeout(e,250)),await M(n.queryByRole(`option`)).not.toBeInTheDocument()}},Z={render:()=>j.jsxs(v,{disabled:!0,children:[j.jsx(g,{children:`FEIN`}),j.jsxs(k.Root,{items:[`Sunrise Insurance Group`],defaultValue:`12-3456789`,children:[j.jsx(k.Input,{placeholder:`XX-XXXXXXX`}),j.jsx(k.Content,{children:j.jsx(k.List,{children:e=>j.jsx(k.Item,{value:e,children:e},e)})})]})]}),play:async({canvasElement:e})=>{let t=I(e).getByRole(`combobox`,{name:`FEIN`});await M(t).toBeDisabled(),await M(t).toHaveValue(`12-3456789`),await P.click(t),await P.keyboard(`{ArrowDown}`),await M(I(document.body).queryByRole(`listbox`)).not.toBeInTheDocument()}},Q={render:()=>{let[e,t]=A.useState(``),[n,r]=A.useState(``),i=Y(e);return j.jsxs(y.Root,{children:[j.jsx(y.Trigger,{asChild:!0,children:j.jsx(f,{variant:`secondary`,children:`Add agency`})}),j.jsxs(y.Content,{children:[j.jsx(y.Title,{children:`Add agency`}),j.jsxs(y.Body,{className:`flex flex-col gap-4`,children:[j.jsxs(v,{children:[j.jsx(g,{children:`FEIN`}),j.jsxs(k.Root,{items:i?[i]:[],filter:null,autoHighlight:`always`,value:e,onValueChange:(e,n)=>{n.reason!==`item-press`&&t(e)},children:[j.jsx(k.Input,{placeholder:`XX-XXXXXXX`,render:e=>j.jsx(`input`,{...e,inputMode:`numeric`,onChange:t=>{t.target.value=ci(t.target.value),e.onChange?.(t)}})}),j.jsx(k.Content,{children:j.jsx(k.List,{children:e=>j.jsx(k.Item,{value:e,onClick:()=>r(e),children:j.jsxs(`div`,{className:`flex min-w-0 flex-col`,children:[j.jsx(`span`,{className:`truncate`,children:e}),j.jsx(`span`,{className:`truncate text-xs text-text-default-base-tertiary`,children:`Use this as agency name`})]})},e)})})]}),j.jsx(_.Description,{children:`The Federal Employer Identification Number of the agency.`})]}),j.jsxs(v,{children:[j.jsx(g,{children:`Agency name`}),j.jsx(ct,{value:n,onChange:e=>r(e.target.value)})]})]})]})]})},play:async({canvasElement:e})=>{let t=I(e),n=I(document.body);await P.click(t.getByRole(`button`,{name:`Add agency`}));let r=await n.findByRole(`dialog`,{name:`Add agency`}),i=I(r).getByRole(`combobox`,{name:`FEIN`}),a=I(r).getByRole(`textbox`,{name:`Agency name`});await P.type(i,`987654321`),await P.keyboard(`{Escape}`),await new Promise(e=>setTimeout(e,300)),await M(n.queryByRole(`listbox`)).not.toBeInTheDocument(),await M(r).toHaveAttribute(`data-state`,`open`),await P.keyboard(`{ArrowDown}`),await n.findByRole(`option`,{name:/Harbor Point Agency/}),await P.click(i),await M(n.getByRole(`listbox`)).toBeInTheDocument(),await P.click(n.getByRole(`option`,{name:/Harbor Point Agency/})),await F(()=>M(a).toHaveValue(`Harbor Point Agency`)),await M(i).toHaveValue(`98-7654321`),await z(),await M(r).toHaveAttribute(`data-state`,`open`),await P.click(i),await P.keyboard(`{ArrowDown}`),await n.findByRole(`option`,{name:/Harbor Point Agency/}),await P.keyboard(`{Escape}`),await z(),await M(r).toHaveAttribute(`data-state`,`open`),await M(i).toHaveValue(`98-7654321`),await P.keyboard(`{ArrowDown}`),await n.findByRole(`option`,{name:/Harbor Point Agency/}),await P.click(I(r).getByText(`Add agency`)),await z(),await M(r).toHaveAttribute(`data-state`,`open`),await M(i).toHaveValue(`98-7654321`),await P.click(i),await P.keyboard(`{Escape}`),await F(()=>M(r).toHaveAttribute(`data-state`,`closed`))}},$={args:{onSearch:N()},render:({onSearch:e})=>{let[t,n]=A.useState(``),[r,i]=A.useState([`Agencies onboarded last week`,`Expired licenses`]),[a,o]=A.useState(!1),[s,c]=A.useState(``),l=t=>{let r=t.trim();r&&!a&&(e?.(r),o(!0),setTimeout(()=>{o(!1),c(r),i(e=>[r,...e.filter(e=>e!==r)]),n(``)},200))},u=t.trim();return j.jsxs(`form`,{"aria-label":`AI filter`,className:`flex flex-col gap-3`,onSubmit:e=>{e.preventDefault(),l(t)},children:[j.jsxs(k.Root,{items:u?[u]:r,filter:null,openOnInputClick:!0,value:t,onValueChange:n,children:[j.jsx(k.Input,{"aria-label":`Describe your filters`,readOnly:a,className:`read-only:cursor-wait`,before:a?j.jsx(on,{size:`sm`,"aria-label":`Translating filters`}):j.jsx(dn,{"aria-hidden":`true`}),after:j.jsx(ln,{color:`informative`,children:`Beta`}),render:e=>j.jsxs(`span`,{className:`relative flex min-w-0 flex-1`,children:[!t&&j.jsx(`span`,{"aria-hidden":`true`,className:`pointer-events-none absolute inset-0 flex items-center truncate text-sm text-text-input-placeholder`,children:`Producers licensed in Texas with an expired E&O`}),j.jsx(`input`,{...e})]})}),j.jsx(k.Content,{children:j.jsx(k.List,{"aria-label":`AI filter suggestions`,children:e=>j.jsx(k.Item,{value:e,onClick:()=>l(e),children:j.jsxs(`span`,{className:`truncate`,children:[j.jsx(`span`,{className:`text-text-default-base-tertiary`,children:`AI Filter `}),e]})},e)})})]}),j.jsx(`output`,{className:`text-sm text-text-default-base-secondary`,children:s&&`Filtered by "${s}"`})]})},play:async({args:e,canvasElement:t})=>{let n=I(t),r=I(document.body),i=n.getByRole(`combobox`,{name:`Describe your filters`});await M(n.getByText(`Producers licensed in Texas with an expired E&O`)).toHaveAttribute(`aria-hidden`,`true`),await P.click(i),await F(()=>M(r.getAllByRole(`option`)).toHaveLength(2)),await F(()=>R(t)),await P.click(r.getByRole(`option`,{name:/Expired licenses/})),await M(e.onSearch).toHaveBeenCalledTimes(1),await M(e.onSearch).toHaveBeenNthCalledWith(1,`Expired licenses`),await M(n.getByRole(`status`,{name:`Translating filters`})).toBeInTheDocument(),await M(i).toHaveAttribute(`readonly`),await M(await n.findByText(`Filtered by "Expired licenses"`)).toBeVisible(),await M(i).toHaveValue(``),await P.type(i,`Producers in Ohio`),await r.findByRole(`option`,{name:/Producers in Ohio/}),await P.keyboard(`{Enter}`),await M(await n.findByText(`Filtered by "Producers in Ohio"`)).toBeVisible(),await M(e.onSearch).toHaveBeenCalledTimes(2),await M(e.onSearch).toHaveBeenNthCalledWith(2,`Producers in Ohio`),await P.type(i,`Agencies in Utah`),await P.click(n.getByText(`Filtered by "Producers in Ohio"`)),await z(),await M(i).toHaveValue(`Agencies in Utah`),await M(e.onSearch).toHaveBeenCalledTimes(2)}},li=[`Default`,`KeepsTextOnBlur`,`KeepsTextOnEscape`,`PickOrSubmit`,`DisabledSubmitButton`,`SeveralFieldsWithoutButton`,`WithBeforeAndAfter`,`WithEmptyMessage`,`InsideFieldText`,`Lookup`,`LookupLocked`,`LookupInsideModal`,`Prompt`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source},description:{story:`Suggestions from memory, filtered by Base UI against the text. Typing opens
the list; picking a row writes its text into the field. Any other text is
just as valid a value.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
}`,...V.parameters?.docs?.source},description:{story:`Leaving the field keeps the text, whether it matches a suggestion or not.
A Combobox would empty it here, since its value must be an option.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
}`,...H.parameters?.docs?.source},description:{story:`Escape closes the list and keeps the text. A second Escape, on a shut list,
keeps it as well: Base UI would empty the field there, as a native search
input does, and this field's text is its value.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source},description:{story:"Telling a pick from a plain Enter, with Base UI's own events. A pick, by\nclick or by Enter on the highlighted row, fires the row's `onClick`, then\n`onValueChange` with the reason `'item-press'`, and does not submit the form.\nEnter with no row highlighted submits the form with the typed text. Each\nfires once.",...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source},description:{story:"Submission follows the form's submit button, as in the browser: while it is\ndisabled, Enter submits nothing, and once enabled Enter clicks it, so its\n`onClick` runs as well as the form's `onSubmit`. Here\nthe search waits for the scope to be confirmed.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source},description:{story:`In a form with several text fields and no submit button, Enter in the field
submits nothing, as in any other input of that form. The form submits from
its own controls.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source},description:{story:"`before` and `after` place content inside the field's frame, each wrapped in\nan `InputGroup.Addon`: an icon in front, a tag after. The list still hangs\nfrom the whole frame.",...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source},description:{story:`With an \`Empty\` message, the list opens even when nothing matches, to say
so, from the first keystroke and again after Escape. Without one, as in
every other story, a field with nothing to suggest stays shut. Either way
the text stays as typed.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source},description:{story:"Inside a `FieldText` the input takes the label, the description and the\nerror with nothing wired by hand, and points `aria-labelledby` at the label\nso the name survives the list opening.",...J.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
the form's submit.`,...$.parameters?.docs?.description}}}})))()}ui();export{B as Default,W as DisabledSubmitButton,J as InsideFieldText,V as KeepsTextOnBlur,H as KeepsTextOnEscape,X as Lookup,Q as LookupInsideModal,Z as LookupLocked,U as PickOrSubmit,$ as Prompt,G as SeveralFieldsWithoutButton,K as WithBeforeAndAfter,q as WithEmptyMessage,li as __namedExportsOrder,ai as default};