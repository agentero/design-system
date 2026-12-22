import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-YFWXnH3w.js";import{n,t as r}from"./runtime-DrI35A4S.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{n as a,t as o}from"./createLucideIcon-BjJBWbFX.js";import{n as s,t as c}from"./select-DEIwG8rM.js";import{i as l,n as u,r as ee,t as te}from"./dist-Dsw84dVk.js";import{n as ne,t as d}from"./button-BVosWOWZ.js";import{n as re,t as ie}from"./skeleton-CH2twe0c.js";import{n as ae,t as f}from"./modal-BC2LbqtJ.js";import{n as oe,t as se}from"./checkbox-group-Cw8vxZcz.js";import{n as ce,t as le}from"./input-search-CpsnNXuX.js";var ue,de;function et(){return(et=e((()=>{a(),(ue={name:`list-filter`,size:24,node:[[`path`,{d:`M2 5h20`,key:`1fs1ex`}],[`path`,{d:`M6 12h12`,key:`8npq4p`}],[`path`,{d:`M9 19h6`,key:`456am0`}]]}).node,de=o(ue)})))()}var p,m,tt,h,g,nt,rt,it,at,ot,st,ct,lt,ut,dt,en,tn,nn,_,rn,an,on,v,sn,cn,ln,y,un;function dn(){return(dn=e((()=>{p=t(),et(),te(),l(),ne(),oe(),ce(),ae(),s(),re(),m=i(),tt=u({slots:{trigger:[`data-count:not-data-[count=0]:relative`,`data-count:not-data-[count=0]:border-2`,`data-count:not-data-[count=0]:border-border-default-base-inverse-secondary`,`data-count:not-data-[count=0]:before:absolute`,`data-count:not-data-[count=0]:before:-top-2`,`data-count:not-data-[count=0]:before:-right-2`,`data-count:not-data-[count=0]:before:flex`,`data-count:not-data-[count=0]:before:h-5`,`data-count:not-data-[count=0]:before:min-w-5`,`data-count:not-data-[count=0]:before:items-center`,`data-count:not-data-[count=0]:before:justify-center`,`data-count:not-data-[count=0]:before:rounded-full`,`data-count:not-data-[count=0]:before:border-2`,`data-count:not-data-[count=0]:before:border-bg-default-base-primary`,`data-count:not-data-[count=0]:before:bg-bg-default-base-inverse-tertiary`,`data-count:not-data-[count=0]:before:px-1`,`data-count:not-data-[count=0]:before:text-2xs`,`data-count:not-data-[count=0]:before:font-semibold`,`data-count:not-data-[count=0]:before:text-text-default-base-inverse-primary`,`data-count:not-data-[count=0]:before:content-[attr(data-count)]`],content:`gap-0 py-0`,form:`contents`,title:`grid grid-cols-[1fr_auto] gap-3 border-b border-border-default-base-primary p-3 pl-14 text-center text-sm leading-5.5`,body:`my-0 flex min-h-0 flex-1 flex-col gap-6 px-6 py-8`,footer:`justify-between border-t border-border-default-base-primary px-6 py-4`,group:`flex flex-col gap-3`,controls:`flex w-full flex-col items-start gap-4`,label:`text-sm font-semibold text-text-default-base-primary`,options:`w-full`,select:`w-full`,searchList:`h-33 w-full overflow-y-auto rounded-md border border-border-default-neutral-primary p-2`,empty:`text-sm text-text-default-base-secondary`,loading:`flex w-full flex-col gap-2`,loadingRow:`flex h-6 items-center gap-3`,loadingControl:`flex size-6 items-center justify-center`}}),h=tt(),g=new Set([`searchText`,`searchTerm`,`offset`,`limit`,`page`,`pageSize`,`field`,`direction`]),nt=e=>Array.isArray(e)&&e.length===3&&e[2]===`range`,rt=e=>e!=null&&e!==``,it=e=>typeof e==`object`&&!!e&&`start`in e&&`end`in e&&(rt(e.start)||rt(e.end)),at=e=>nt(e)||it(e)?1:Array.isArray(e)?e.length:typeof e==`string`?e===``?0:1:+(e===!0||typeof e==`number`),ot=e=>Object.entries(e).reduce((e,[t,n])=>g.has(t)?e:e+at(n),0),st=e=>typeof e==`string`?``:Array.isArray(e)&&!nt(e)?[]:null,ct=e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e,g.has(e)?t:st(t)])),lt=e=>Object.fromEntries(Object.entries(e).filter(([e])=>!g.has(e))),ut=p.createContext(null),dt=e=>{let t=p.use(ut);if(!t)throw Error(`${e} must be rendered inside a Filters.Root`);return t},en=({filters:e,onFiltersChange:t,topSlot:n,children:r})=>{let[i,a]=p.useState(!1),o=ot(e);return m.jsxs(f.Root,{open:i,onOpenChange:a,children:[m.jsx(f.Trigger,{asChild:!0,children:m.jsxs(d,{variant:`ghost`,size:`sm`,"data-slot":`filters-trigger`,"data-count":o,"aria-label":o>0?`Filters, ${o} applied`:void 0,className:h.trigger(),children:[m.jsx(de,{}),`Filters`]})}),m.jsxs(f.Content,{className:h.content(),onEscapeKeyDown:e=>{tn(e.target)&&e.preventDefault()},children:[m.jsx(f.Title,{className:h.title(),children:`Filters`}),m.jsx(nn,{filters:e,topSlot:n,onApply:e=>{t(e),a(!1)},children:r})]})]})},en.displayName=`Filters.Root`,tn=e=>e instanceof HTMLInputElement&&e.type===`search`&&e.value!==``,nn=({filters:e,topSlot:t,onApply:n,children:r})=>{let[i,a]=p.useState(e),o=p.useRef(e),s=e=>{o.current=e(o.current),a(o.current)},c=()=>s(e=>ct(e)),l=ot(i);return m.jsx(ut,{value:{values:i,setValue:(e,t)=>s(n=>({...n,[e]:t}))},children:m.jsxs(`form`,{noValidate:!0,className:h.form(),onSubmit:e=>{e.preventDefault(),e.stopPropagation(),n(lt(i))},children:[m.jsxs(f.Body,{"data-slot":`filters-body`,className:h.body(),children:[t?.({getFilters:()=>o.current,setFilters:e=>s(t=>({...t,...e})),clearFilters:c}),r]}),m.jsxs(f.Footer,{"data-slot":`filters-footer`,className:h.footer(),children:[m.jsx(d,{type:`button`,variant:`ghost`,size:`md`,onClick:c,children:`Clear all`}),m.jsx(d,{type:`submit`,size:`md`,children:l>0?`Apply filters (${l})`:`Apply filters`})]})]})})},_=({label:e,labelId:t,onClear:n,children:r})=>m.jsxs(`div`,{"data-slot":`filters-group`,className:h.group(),children:[m.jsx(`h3`,{id:t,className:h.label(),children:e}),m.jsxs(`div`,{className:h.controls(),children:[r,n&&m.jsx(d,{type:`button`,variant:`link`,onClick:n,children:`Clear filter`})]})]}),rn=class extends p.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}render(){return this.state.failed?m.jsx(`p`,{className:h.empty(),children:`The options could not be loaded`}):this.props.children}},an=[`w-28`,`w-36`,`w-24`,`w-32`,`w-28`],on=({rows:e})=>m.jsx(`div`,{"data-slot":`filters-loading`,className:h.loading(),children:an.slice(0,e).map((e,t)=>m.jsxs(`div`,{className:h.loadingRow(),children:[m.jsx(`span`,{className:h.loadingControl(),children:m.jsx(ie,{className:`size-4`})}),m.jsx(ie,{className:ee(`h-4`,e)})]},t))}),v=({options:e,query:t,filter:n,labelId:r,value:i,onValueChange:a})=>{let o=e instanceof Promise?p.use(e):e,s=new Map([...i,...o.map(e=>e.value)].map(e=>[String(e),e])),c=t===void 0?o:n?n(t):o.filter(e=>e.label.toLowerCase().includes(t.toLowerCase()));return c.length===0?m.jsx(`p`,{className:h.empty(),children:`No results`}):m.jsx(se.Root,{"aria-labelledby":r,value:i.map(String),onValueChange:e=>a(e.map(e=>s.get(e)??e)),className:h.options(),children:c.map(e=>m.jsx(se.Item,{value:String(e.value),children:e.label},e.value))})},sn=(e,t)=>{let{values:n,setValue:r}=dt(t),i=n[e];return{value:Array.isArray(i)?i:[],setValue:t=>r(e,t)}},cn=({name:e,label:t,options:n,isClearable:r=!1})=>{let i=p.useId(),{value:a,setValue:o}=sn(e,`Filters.MultipleCheckbox`);return m.jsx(_,{label:t,labelId:i,onClear:r?()=>o([]):void 0,children:m.jsx(rn,{children:m.jsx(p.Suspense,{fallback:m.jsx(on,{rows:3}),children:m.jsx(v,{options:n,labelId:i,value:a,onValueChange:o})})})})},cn.displayName=`Filters.MultipleCheckbox`,ln=({name:e,label:t,options:n,isClearable:r=!1,onSearch:i})=>{let a=p.useId(),[o,s]=p.useState(``),c=p.useRef(null),{value:l,setValue:u}=sn(e,`Filters.MultipleCheckboxSyncSearch`);return m.jsxs(_,{label:t,labelId:a,onClear:r?()=>u([]):void 0,children:[m.jsx(le,{"aria-label":`Search ${t}`,clearLabel:`Clear ${t} search`,size:`sm`,value:o,onChange:e=>{s(e.target.value),c.current?.scrollTo(0,0)},onKeyDown:e=>{e.key===`Escape`&&s(``)},className:`w-full`}),m.jsx(`div`,{ref:c,"data-slot":`filters-search-list`,className:h.searchList(),children:m.jsx(rn,{children:m.jsx(p.Suspense,{fallback:m.jsx(on,{rows:5}),children:m.jsx(v,{options:n,query:o,filter:i,labelId:a,value:l,onValueChange:u})})})})]})},ln.displayName=`Filters.MultipleCheckboxSyncSearch`,y=`__filters-empty__`,un=({name:e,label:t,options:n,emptyOption:r,placeholder:i,isClearable:a=!1})=>{let o=p.useId(),{values:s,setValue:l}=dt(`Filters.Select`),u=s[e],ee=typeof u==`string`&&u!==``?u:r?y:``;return m.jsx(_,{label:t,labelId:o,onClear:a?()=>l(e,``):void 0,children:m.jsxs(c.Root,{value:ee,onValueChange:t=>l(e,t===y?``:t),children:[m.jsx(c.Trigger,{"aria-labelledby":o,placeholder:i,className:h.select()}),m.jsxs(c.Content,{children:[r&&m.jsx(c.Item,{value:y,children:r}),n.map(e=>m.jsx(c.Item,{value:String(e.value),children:e.label},e.value))]})]})})},un.displayName=`Filters.Select`})))()}var b;function er(){return(er=e((()=>{dn(),b={Root:en,MultipleCheckbox:cn,MultipleCheckboxSyncSearch:ln,Select:un}})))()}var tr,x,S,C,w,T,E,D,nr,O,rr,k,ir,A,j,M,N,P,ar,F,or,I,L,R,z,B,sr,V,cr,H,U,W,G,lr,K,q,J,Y,X,Z,Q,$,ur;function dr(){return(dr=e((()=>{r(),tr=t(),er(),ne(),x=i(),n(),{expect:S,fn:C,screen:w,userEvent:T,waitFor:E,within:D}=__STORYBOOK_MODULE_TEST__,nr={parameters:{docs:{description:{component:`Filters is the "Filters" button of a list page and the modal it opens. The
modal edits a draft of the page's filters; "Apply filters" hands the draft's
filters back, and the button counts what is applied in a badge.`}}},title:`Components/Filters`,component:b.Root,subcomponents:{"Filters.MultipleCheckbox":b.MultipleCheckbox,"Filters.MultipleCheckboxSyncSearch":b.MultipleCheckboxSyncSearch,"Filters.Select":b.Select},tags:[`autodocs`],argTypes:{filters:{control:!1},topSlot:{control:!1},children:{control:!1}},args:{filters:{},onFiltersChange:C(),children:null}},O=[`!dev`,`!autodocs`,`!manifest`],rr=[{value:`home`,label:`Home`},{value:`auto`,label:`Auto`},{value:`umbrella`,label:`Umbrella`}],k=[{value:`AZ`,label:`Arizona`},{value:`CA`,label:`California`},{value:`CO`,label:`Colorado`},{value:`FL`,label:`Florida`},{value:`NV`,label:`Nevada`},{value:`TX`,label:`Texas`},{value:`WA`,label:`Washington`}],ir=[{value:`7`,label:`Last 7 days`},{value:`30`,label:`Last 30 days`},{value:`90`,label:`Last 90 days`}],A=C(),j=({initial:e={lobs:[],states:[]},isClearable:t,stateOptions:n=k,onSearch:r,topSlot:i})=>{let[a,o]=tr.useState(e);return x.jsx(`div`,{className:`p-4`,children:x.jsxs(b.Root,{filters:a,topSlot:i,onFiltersChange:e=>{A(e),o(t=>({...t,...e}))},children:[x.jsx(b.MultipleCheckbox,{name:`lobs`,label:`Line of business`,options:rr,isClearable:t}),x.jsx(b.MultipleCheckboxSyncSearch,{name:`states`,label:`State`,options:n,onSearch:r}),x.jsx(b.Select,{name:`requested`,label:`Requested`,options:ir,emptyOption:`Any time`})]})})},M=async e=>(await T.click(D(e).getByRole(`button`,{name:/^Filters/})),D(await w.findByRole(`dialog`,{name:`Filters`}))),N={render:()=>x.jsx(j,{})},P={render:()=>x.jsx(j,{isClearable:!0,initial:{lobs:[`home`,`auto`],states:[`CA`]}})},ar=new Promise(()=>{}),F={render:()=>x.jsx(j,{stateOptions:ar})},or=e=>x.jsxs(`div`,{className:`flex flex-wrap gap-2`,children:[x.jsx(d,{type:`button`,variant:`secondary`,size:`sm`,onClick:()=>{e.clearFilters(),e.setFilters({lobs:[`umbrella`],states:[`WA`]})},children:`Northwest umbrella`}),x.jsx(d,{type:`button`,variant:`secondary`,size:`sm`,onClick:e.clearFilters,children:`Reset`})]}),I={render:()=>x.jsx(j,{topSlot:or})},L={tags:O,render:()=>x.jsx(j,{initial:{lobs:[],states:[],searchText:`acme`,page:2}}),play:async({canvasElement:e})=>{A.mockClear();let t=D(e).getByRole(`button`,{name:/^Filters/});await S(t).toHaveAttribute(`data-count`,`0`);let n=await M(e);await S(n.getByRole(`group`,{name:`Line of business`})).toBeInTheDocument(),await T.click(n.getByRole(`checkbox`,{name:`Home`})),await T.click(n.getByRole(`checkbox`,{name:`Texas`})),await S(t).toHaveAttribute(`data-count`,`0`),await S(A).not.toHaveBeenCalled(),await T.click(n.getByRole(`button`,{name:`Apply filters (2)`})),await S(A).toHaveBeenCalledWith({lobs:[`home`],states:[`TX`]}),await E(()=>S(w.queryByRole(`dialog`)).not.toBeInTheDocument()),await S(t).toHaveAttribute(`data-count`,`2`),await S(t).toHaveAccessibleName(`Filters, 2 applied`),await S(t).toHaveFocus()}},R={tags:O,render:()=>x.jsx(j,{initial:{lobs:[`auto`],states:[]}}),play:async({canvasElement:e})=>{A.mockClear();let t=await M(e);await S(t.getByRole(`checkbox`,{name:`Auto`})).toBeChecked(),await T.click(t.getByRole(`checkbox`,{name:`Auto`})),await T.click(t.getByRole(`checkbox`,{name:`Home`})),await T.click(t.getByRole(`button`,{name:`Close`})),await E(()=>S(w.queryByRole(`dialog`)).not.toBeInTheDocument()),t=await M(e),await S(t.getByRole(`checkbox`,{name:`Auto`})).toBeChecked(),await S(t.getByRole(`checkbox`,{name:`Home`})).not.toBeChecked(),await S(A).not.toHaveBeenCalled()}},z={tags:O,render:()=>x.jsx(j,{isClearable:!0,initial:{lobs:[`home`,`auto`],states:[`CA`],requested:`30`,appointed:!0,searchText:`acme`}}),play:async({canvasElement:e})=>{A.mockClear();let t=D(e).getByRole(`button`,{name:/^Filters/});await S(t).toHaveAttribute(`data-count`,`5`);let n=await M(e);await T.click(n.getByRole(`button`,{name:`Clear filter`})),await S(n.getByRole(`checkbox`,{name:`Home`})).not.toBeChecked(),await S(n.getByRole(`checkbox`,{name:`California`})).toBeChecked(),await S(n.getByRole(`button`,{name:`Apply filters (3)`})).toBeInTheDocument(),await T.click(n.getByRole(`button`,{name:`Clear all`})),await S(n.getByRole(`checkbox`,{name:`California`})).not.toBeChecked(),await T.click(n.getByRole(`button`,{name:`Apply filters`})),await S(A).toHaveBeenCalledWith({lobs:[],states:[],requested:``,appointed:null}),await S(t).toHaveAttribute(`data-count`,`0`)}},B={tags:O,render:()=>x.jsx(j,{}),play:async({canvasElement:e})=>{A.mockClear();let t=await M(e),n=t.getByRole(`searchbox`,{name:`Search State`});await T.click(t.getByRole(`checkbox`,{name:`Arizona`}));let r=document.querySelector(`[data-slot="filters-search-list"]`);r.scrollTop=r.scrollHeight,await S(r.scrollTop).toBeGreaterThan(0),await T.type(n,`a`),await S(r.scrollTop).toBe(0),await T.clear(n),await T.type(n,`co`),await S(t.getByRole(`checkbox`,{name:`Colorado`})).toBeInTheDocument(),await S(t.queryByRole(`checkbox`,{name:`Arizona`})).not.toBeInTheDocument(),await T.click(t.getByRole(`checkbox`,{name:`Colorado`})),await T.type(n,`x`),await S(t.getByText(`No results`)).toBeInTheDocument(),await T.click(t.getByRole(`button`,{name:`Clear State search`})),await S(t.getByRole(`checkbox`,{name:`Arizona`})).toBeChecked(),await T.click(t.getByRole(`button`,{name:`Apply filters (2)`})),await S(A).toHaveBeenCalledWith({lobs:[],states:[`AZ`,`CO`]})}},sr=()=>{},V={tags:O,render:()=>x.jsx(j,{stateOptions:new Promise(e=>{sr=e})}),play:async({canvasElement:e})=>{await M(e);let t=D(w.getByRole(`dialog`));await S(t.getByRole(`checkbox`,{name:`Home`})).toBeInTheDocument(),await S(w.getByRole(`dialog`).querySelector(`[data-slot=filters-loading]`)).not.toBeNull(),sr(k),await S(await t.findByRole(`checkbox`,{name:`Texas`})).toBeInTheDocument()}},(cr=Promise.reject(Error(`Network error`))).catch(()=>{}),H={tags:O,render:()=>x.jsx(j,{stateOptions:cr}),play:async({canvasElement:e})=>{let t=await M(e);await S(await t.findByText(`The options could not be loaded`)).toBeInTheDocument(),await T.click(t.getByRole(`checkbox`,{name:`Home`})),await S(t.getByRole(`button`,{name:`Apply filters (1)`})).toBeInTheDocument()}},U={tags:O,render:()=>x.jsx(j,{onSearch:e=>k.filter(t=>String(t.value).toLowerCase()===e.toLowerCase())}),play:async({canvasElement:e})=>{let t=await M(e);await T.type(t.getByRole(`searchbox`,{name:`Search State`}),`nv`),await S(t.getByRole(`checkbox`,{name:`Nevada`})).toBeInTheDocument(),await S(t.queryByRole(`checkbox`,{name:`Arizona`})).not.toBeInTheDocument()}},W={tags:O,render:()=>x.jsx(j,{}),play:async({canvasElement:e})=>{A.mockClear();let t=await M(e);await T.click(t.getByRole(`checkbox`,{name:`Home`}));let n=t.getByRole(`searchbox`,{name:`Search State`});await T.type(n,`ca`),await T.keyboard(`{Escape}`),await S(n).toHaveValue(``),await S(w.getByRole(`dialog`,{name:`Filters`})).toHaveAttribute(`data-state`,`open`),await S(t.getByRole(`checkbox`,{name:`Home`})).toBeChecked(),await T.keyboard(`{Escape}`),await E(()=>S(w.queryByRole(`dialog`)).not.toBeInTheDocument()),await S(A).not.toHaveBeenCalled()}},G={tags:O,render:()=>x.jsx(j,{topSlot:or,initial:{lobs:[`auto`],states:[`CA`]}}),play:async({canvasElement:e})=>{A.mockClear();let t=await M(e);await T.click(t.getByRole(`button`,{name:`Northwest umbrella`})),await S(t.getByRole(`checkbox`,{name:`Auto`})).not.toBeChecked(),await S(t.getByRole(`checkbox`,{name:`California`})).not.toBeChecked(),await S(t.getByRole(`checkbox`,{name:`Umbrella`})).toBeChecked(),await S(t.getByRole(`checkbox`,{name:`Washington`})).toBeChecked(),await T.click(t.getByRole(`button`,{name:`Reset`})),await S(t.getByRole(`checkbox`,{name:`Umbrella`})).not.toBeChecked(),await T.click(t.getByRole(`checkbox`,{name:`Auto`})),await T.click(t.getByRole(`button`,{name:`Apply filters (1)`})),await S(A).toHaveBeenCalledWith({lobs:[`auto`],states:[]})}},lr=e=>x.jsx(d,{type:`button`,variant:`secondary`,size:`sm`,onClick:()=>{e.clearFilters(),e.setFilters({...e.getFilters(),states:[`WA`]})},children:`Only Washington`}),K={tags:O,render:()=>x.jsx(j,{topSlot:lr,initial:{lobs:[`auto`],states:[`CA`]}}),play:async({canvasElement:e})=>{A.mockClear();let t=await M(e);await T.click(t.getByRole(`button`,{name:`Only Washington`})),await S(t.getByRole(`checkbox`,{name:`Auto`})).not.toBeChecked(),await S(t.getByRole(`checkbox`,{name:`California`})).not.toBeChecked(),await S(t.getByRole(`checkbox`,{name:`Washington`})).toBeChecked(),await T.click(t.getByRole(`button`,{name:`Apply filters (1)`})),await S(A).toHaveBeenCalledWith({lobs:[],states:[`WA`]})}},q={tags:O,render:()=>x.jsx(j,{}),play:async({canvasElement:e})=>{A.mockClear();let t=await M(e),n=()=>t.getByRole(`combobox`,{name:`Requested`});await S(n()).toHaveTextContent(`Any time`),await T.click(n()),await T.click(await w.findByRole(`option`,{name:`Last 30 days`})),await E(()=>S(w.queryByRole(`listbox`)).not.toBeInTheDocument()),await S(n()).toHaveTextContent(`Last 30 days`),await T.click(t.getByRole(`button`,{name:`Apply filters (1)`})),await S(A).toHaveBeenLastCalledWith({lobs:[],states:[],requested:`30`}),await E(()=>S(w.queryByRole(`dialog`)).not.toBeInTheDocument()),t=await M(e),await T.click(n()),await T.click(await w.findByRole(`option`,{name:`Any time`})),await E(()=>S(w.queryByRole(`listbox`)).not.toBeInTheDocument()),await T.click(t.getByRole(`button`,{name:`Apply filters`})),await S(A).toHaveBeenLastCalledWith({lobs:[],states:[],requested:``})}},J=C(),Y={tags:O,render:()=>x.jsx(`form`,{onSubmit:e=>{e.preventDefault(),J()},children:x.jsx(j,{})}),play:async({canvasElement:e})=>{A.mockClear(),J.mockClear();let t=await M(e);await T.click(t.getByRole(`checkbox`,{name:`Home`})),await T.type(t.getByRole(`searchbox`,{name:`Search State`}),`tex{Enter}`),await S(A).toHaveBeenCalledWith({lobs:[`home`],states:[]}),await E(()=>S(w.queryByRole(`dialog`)).not.toBeInTheDocument()),await S(J).not.toHaveBeenCalled()}},X=C(),Z={tags:O,render:()=>x.jsx(b.Root,{filters:{statuses:[1]},onFiltersChange:X,children:x.jsx(b.MultipleCheckbox,{name:`statuses`,label:`Onboarding status`,options:[{value:1,label:`Approved`},{value:2,label:`Ready to quote`},{value:3,label:`Terminated`}]})}),play:async({canvasElement:e})=>{X.mockClear();let t=await M(e);await S(t.getByRole(`checkbox`,{name:`Approved`})).toBeChecked(),await T.click(t.getByRole(`checkbox`,{name:`Terminated`})),await T.click(t.getByRole(`button`,{name:`Apply filters (2)`})),await S(X).toHaveBeenCalledWith({statuses:[1,3]})}},Q=C(),$={tags:O,render:()=>x.jsx(b.Root,{filters:{requested:`7`},onFiltersChange:Q,children:x.jsx(b.Select,{name:`requested`,label:`Requested`,options:ir,placeholder:`Pick a period`,isClearable:!0})}),play:async({canvasElement:e})=>{Q.mockClear();let t=await M(e),n=t.getByRole(`combobox`,{name:`Requested`});await S(n).toHaveTextContent(`Last 7 days`),await T.click(t.getByRole(`button`,{name:`Clear filter`})),await S(n).toHaveTextContent(`Pick a period`),await T.click(t.getByRole(`button`,{name:`Apply filters`})),await S(Q).toHaveBeenCalledWith({requested:``})}},ur=[`Default`,`WithAppliedFilters`,`LoadingOptions`,`WithTopSlot`,`AppliesTheDraft`,`DropsTheDraftOnClose`,`Clears`,`SearchesTheOptions`,`LoadsTheOptions`,`FailsToLoadTheOptions`,`SearchesWithOnSearch`,`EscapeEmptiesTheSearchFirst`,`TopSlotEditsTheDraft`,`TopSlotReadsTheLatestDraft`,`SelectsAnOption`,`EnterApplies`,`NumberValues`,`ClearsASelect`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
	render: () => <CarrierList />
}`,...N.parameters?.docs?.source},description:{story:`A list page's filters: a checkbox filter, a searchable one for a long list
and a select. Open the modal, pick some options and apply them.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
	render: () => <CarrierList isClearable initial={{ lobs: ['home', 'auto'], states: ['CA'] }} />
}`,...P.parameters?.docs?.source},description:{story:'With values applied, the trigger counts them in a badge and the modal opens\non them. `isClearable` adds a "Clear filter" link under a filter.',...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	render: () => <CarrierList stateOptions={pendingStates} />
}`,...F.parameters?.docs?.source},description:{story:`Options passed as a promise show rows of skeleton until it resolves.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
	render: () => <CarrierList topSlot={presets} />
}`,...I.parameters?.docs?.source},description:{story:"`topSlot` renders above the filters and reads and writes the draft, here as\ntwo presets: what one sets shows in the filters at once. A preset that\nreplaces the draft calls `clearFilters` and then `setFilters`.",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <CarrierList initial={{ lobs: [], states: [], searchText: 'acme', page: 2 }} />,
	play: async ({ canvasElement }) => {
		onFiltersChange.mockClear();
		const canvas = within(canvasElement);
		const trigger = canvas.getByRole('button', { name: /^Filters/ });
		await expect(trigger).toHaveAttribute('data-count', '0');

		const dialog = await openFilters(canvasElement);
		await expect(dialog.getByRole('group', { name: 'Line of business' })).toBeInTheDocument();
		await userEvent.click(dialog.getByRole('checkbox', { name: 'Home' }));
		await userEvent.click(dialog.getByRole('checkbox', { name: 'Texas' }));
		await expect(trigger).toHaveAttribute('data-count', '0');
		await expect(onFiltersChange).not.toHaveBeenCalled();

		await userEvent.click(dialog.getByRole('button', { name: 'Apply filters (2)' }));
		await expect(onFiltersChange).toHaveBeenCalledWith({ lobs: ['home'], states: ['TX'] });
		await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
		await expect(trigger).toHaveAttribute('data-count', '2');
		await expect(trigger).toHaveAccessibleName('Filters, 2 applied');
		await expect(trigger).toHaveFocus();
	}
}`,...L.parameters?.docs?.source},description:{story:`Nothing reaches the page until "Apply filters", which sends the draft's
filters without the page's own keys, closes the modal and puts the count on
the trigger.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <CarrierList initial={{ lobs: ['auto'], states: [] }} />,
	play: async ({ canvasElement }) => {
		onFiltersChange.mockClear();
		let dialog = await openFilters(canvasElement);
		await expect(dialog.getByRole('checkbox', { name: 'Auto' })).toBeChecked();
		await userEvent.click(dialog.getByRole('checkbox', { name: 'Auto' }));
		await userEvent.click(dialog.getByRole('checkbox', { name: 'Home' }));
		await userEvent.click(dialog.getByRole('button', { name: 'Close' }));
		await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());

		dialog = await openFilters(canvasElement);
		await expect(dialog.getByRole('checkbox', { name: 'Auto' })).toBeChecked();
		await expect(dialog.getByRole('checkbox', { name: 'Home' })).not.toBeChecked();
		await expect(onFiltersChange).not.toHaveBeenCalled();
	}
}`,...R.parameters?.docs?.source},description:{story:`Closing the modal without applying drops the draft: it opens again on the applied values.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => (
		<CarrierList
			isClearable
			initial={{
				lobs: ['home', 'auto'],
				states: ['CA'],
				requested: '30',
				appointed: true,
				searchText: 'acme'
			}}
		/>
	),
	play: async ({ canvasElement }) => {
		onFiltersChange.mockClear();
		const trigger = within(canvasElement).getByRole('button', { name: /^Filters/ });
		await expect(trigger).toHaveAttribute('data-count', '5');

		const dialog = await openFilters(canvasElement);
		await userEvent.click(dialog.getByRole('button', { name: 'Clear filter' }));
		await expect(dialog.getByRole('checkbox', { name: 'Home' })).not.toBeChecked();
		await expect(dialog.getByRole('checkbox', { name: 'California' })).toBeChecked();
		await expect(dialog.getByRole('button', { name: 'Apply filters (3)' })).toBeInTheDocument();

		await userEvent.click(dialog.getByRole('button', { name: 'Clear all' }));
		await expect(dialog.getByRole('checkbox', { name: 'California' })).not.toBeChecked();
		await userEvent.click(dialog.getByRole('button', { name: 'Apply filters' }));
		await expect(onFiltersChange).toHaveBeenCalledWith({
			lobs: [],
			states: [],
			requested: '',
			appointed: null
		});
		await expect(trigger).toHaveAttribute('data-count', '0');
	}
}`,...z.parameters?.docs?.source},description:{story:'"Clear all" empties every filter in the draft, a text to `\'\'` and any other\nvalue that is not a list to `null`; "Clear filter" empties one.',...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <CarrierList />,
	play: async ({ canvasElement }) => {
		onFiltersChange.mockClear();
		const dialog = await openFilters(canvasElement);
		const search = dialog.getByRole('searchbox', { name: 'Search State' });

		await userEvent.click(dialog.getByRole('checkbox', { name: 'Arizona' }));
		const list = document.querySelector<HTMLElement>('[data-slot="filters-search-list"]')!;
		list.scrollTop = list.scrollHeight;
		await expect(list.scrollTop).toBeGreaterThan(0);
		// Every state has an "a", so the list stays as long and only the search can scroll it back.
		await userEvent.type(search, 'a');
		await expect(list.scrollTop).toBe(0);
		await userEvent.clear(search);
		await userEvent.type(search, 'co');
		await expect(dialog.getByRole('checkbox', { name: 'Colorado' })).toBeInTheDocument();
		await expect(dialog.queryByRole('checkbox', { name: 'Arizona' })).not.toBeInTheDocument();
		await userEvent.click(dialog.getByRole('checkbox', { name: 'Colorado' }));

		await userEvent.type(search, 'x');
		await expect(dialog.getByText('No results')).toBeInTheDocument();
		await userEvent.click(dialog.getByRole('button', { name: 'Clear State search' }));
		await expect(dialog.getByRole('checkbox', { name: 'Arizona' })).toBeChecked();

		await userEvent.click(dialog.getByRole('button', { name: 'Apply filters (2)' }));
		await expect(onFiltersChange).toHaveBeenCalledWith({ lobs: [], states: ['AZ', 'CO'] });
	}
}`,...B.parameters?.docs?.source},description:{story:`The search narrows the options shown; an option checked and searched out of
view stays checked, and a search with no match says so.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => (
		<CarrierList
			stateOptions={
				new Promise<FiltersOption[]>(resolve => {
					resolveStates = resolve;
				})
			}
		/>
	),
	play: async ({ canvasElement }) => {
		await openFilters(canvasElement);
		const dialog = within(screen.getByRole('dialog'));
		await expect(dialog.getByRole('checkbox', { name: 'Home' })).toBeInTheDocument();
		await expect(
			screen.getByRole('dialog').querySelector('[data-slot=filters-loading]')
		).not.toBeNull();

		resolveStates(states);
		await expect(await dialog.findByRole('checkbox', { name: 'Texas' })).toBeInTheDocument();
	}
}`,...V.parameters?.docs?.source},description:{story:`Options passed as a promise show a skeleton until it resolves.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <CarrierList stateOptions={failingStates} />,
	play: async ({ canvasElement }) => {
		const dialog = await openFilters(canvasElement);
		await expect(await dialog.findByText('The options could not be loaded')).toBeInTheDocument();
		await userEvent.click(dialog.getByRole('checkbox', { name: 'Home' }));
		await expect(dialog.getByRole('button', { name: 'Apply filters (1)' })).toBeInTheDocument();
	}
}`,...H.parameters?.docs?.source},description:{story:`Options whose promise rejects leave a line in their filter; the rest of the modal works.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => (
		<CarrierList
			onSearch={query =>
				states.filter(state => String(state.value).toLowerCase() === query.toLowerCase())
			}
		/>
	),
	play: async ({ canvasElement }) => {
		const dialog = await openFilters(canvasElement);
		await userEvent.type(dialog.getByRole('searchbox', { name: 'Search State' }), 'nv');
		await expect(dialog.getByRole('checkbox', { name: 'Nevada' })).toBeInTheDocument();
		await expect(dialog.queryByRole('checkbox', { name: 'Arizona' })).not.toBeInTheDocument();
	}
}`,...U.parameters?.docs?.source},description:{story:"`onSearch` replaces the label match: here a state is found by its code, which\nno label contains.",...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <CarrierList />,
	play: async ({ canvasElement }) => {
		onFiltersChange.mockClear();
		const dialog = await openFilters(canvasElement);
		await userEvent.click(dialog.getByRole('checkbox', { name: 'Home' }));
		const search = dialog.getByRole('searchbox', { name: 'Search State' });
		await userEvent.type(search, 'ca');

		await userEvent.keyboard('{Escape}');
		await expect(search).toHaveValue('');
		// The modal stays mounted while it animates out, so its state is what says it is still open.
		await expect(screen.getByRole('dialog', { name: 'Filters' })).toHaveAttribute(
			'data-state',
			'open'
		);
		await expect(dialog.getByRole('checkbox', { name: 'Home' })).toBeChecked();

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
		await expect(onFiltersChange).not.toHaveBeenCalled();
	}
}`,...W.parameters?.docs?.source},description:{story:`Escape in a search field with text empties it and keeps the modal and its
draft; the next Escape closes the modal.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <CarrierList topSlot={presets} initial={{ lobs: ['auto'], states: ['CA'] }} />,
	play: async ({ canvasElement }) => {
		onFiltersChange.mockClear();
		const dialog = await openFilters(canvasElement);

		await userEvent.click(dialog.getByRole('button', { name: 'Northwest umbrella' }));
		await expect(dialog.getByRole('checkbox', { name: 'Auto' })).not.toBeChecked();
		await expect(dialog.getByRole('checkbox', { name: 'California' })).not.toBeChecked();
		await expect(dialog.getByRole('checkbox', { name: 'Umbrella' })).toBeChecked();
		await expect(dialog.getByRole('checkbox', { name: 'Washington' })).toBeChecked();
		await userEvent.click(dialog.getByRole('button', { name: 'Reset' }));
		await expect(dialog.getByRole('checkbox', { name: 'Umbrella' })).not.toBeChecked();
		await userEvent.click(dialog.getByRole('checkbox', { name: 'Auto' }));

		await userEvent.click(dialog.getByRole('button', { name: 'Apply filters (1)' }));
		await expect(onFiltersChange).toHaveBeenCalledWith({ lobs: ['auto'], states: [] });
	}
}`,...G.parameters?.docs?.source},description:{story:'What the `topSlot` sets or clears lands in the draft, and "Apply filters" sends it.',...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => (
		<CarrierList topSlot={keepWashington} initial={{ lobs: ['auto'], states: ['CA'] }} />
	),
	play: async ({ canvasElement }) => {
		onFiltersChange.mockClear();
		const dialog = await openFilters(canvasElement);
		await userEvent.click(dialog.getByRole('button', { name: 'Only Washington' }));
		await expect(dialog.getByRole('checkbox', { name: 'Auto' })).not.toBeChecked();
		await expect(dialog.getByRole('checkbox', { name: 'California' })).not.toBeChecked();
		await expect(dialog.getByRole('checkbox', { name: 'Washington' })).toBeChecked();

		await userEvent.click(dialog.getByRole('button', { name: 'Apply filters (1)' }));
		await expect(onFiltersChange).toHaveBeenCalledWith({ lobs: [], states: ['WA'] });
	}
}`,...K.parameters?.docs?.source},description:{story:"`getFilters` reads the draft as the handler left it, so a `clearFilters` just before is already in.",...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <CarrierList />,
	play: async ({ canvasElement }) => {
		onFiltersChange.mockClear();
		let dialog = await openFilters(canvasElement);
		const requested = () => dialog.getByRole('combobox', { name: 'Requested' });
		await expect(requested()).toHaveTextContent('Any time');

		await userEvent.click(requested());
		await userEvent.click(await screen.findByRole('option', { name: 'Last 30 days' }));
		// The list closes with an animation; until it is gone Radix hides the rest of the page.
		await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
		await expect(requested()).toHaveTextContent('Last 30 days');
		await userEvent.click(dialog.getByRole('button', { name: 'Apply filters (1)' }));
		await expect(onFiltersChange).toHaveBeenLastCalledWith({
			lobs: [],
			states: [],
			requested: '30'
		});
		await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());

		dialog = await openFilters(canvasElement);
		await userEvent.click(requested());
		await userEvent.click(await screen.findByRole('option', { name: 'Any time' }));
		// The list closes with an animation; until it is gone Radix hides the rest of the page.
		await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
		await userEvent.click(dialog.getByRole('button', { name: 'Apply filters' }));
		await expect(onFiltersChange).toHaveBeenLastCalledWith({
			lobs: [],
			states: [],
			requested: ''
		});
	}
}`,...q.parameters?.docs?.source},description:{story:"A select filter stores the option picked; its empty option sets the key back to `''`.",...q.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => (
		<form
			onSubmit={event => {
				event.preventDefault();
				onPageSubmit();
			}}>
			<CarrierList />
		</form>
	),
	play: async ({ canvasElement }) => {
		onFiltersChange.mockClear();
		onPageSubmit.mockClear();
		const dialog = await openFilters(canvasElement);
		await userEvent.click(dialog.getByRole('checkbox', { name: 'Home' }));
		await userEvent.type(dialog.getByRole('searchbox', { name: 'Search State' }), 'tex{Enter}');

		await expect(onFiltersChange).toHaveBeenCalledWith({ lobs: ['home'], states: [] });
		await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
		await expect(onPageSubmit).not.toHaveBeenCalled();
	}
}`,...Y.parameters?.docs?.source},description:{story:`Enter in a field of the modal applies the filters, as the button does, and
does not submit a form the trigger sits in.`,...Y.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => (
		<Filters.Root<ProducerFilters>
			filters={{ statuses: [1] }}
			onFiltersChange={onProducerFiltersChange}>
			<Filters.MultipleCheckbox<ProducerFilters>
				name="statuses"
				label="Onboarding status"
				options={[
					{ value: 1, label: 'Approved' },
					{ value: 2, label: 'Ready to quote' },
					{ value: 3, label: 'Terminated' }
				]}
			/>
		</Filters.Root>
	),
	play: async ({ canvasElement }) => {
		onProducerFiltersChange.mockClear();
		const dialog = await openFilters(canvasElement);
		await expect(dialog.getByRole('checkbox', { name: 'Approved' })).toBeChecked();
		await userEvent.click(dialog.getByRole('checkbox', { name: 'Terminated' }));
		await userEvent.click(dialog.getByRole('button', { name: 'Apply filters (2)' }));
		await expect(onProducerFiltersChange).toHaveBeenCalledWith({ statuses: [1, 3] });
	}
}`,...Z.parameters?.docs?.source},description:{story:"Options with number values edit a `number[]` key, such as an enum, and apply numbers.",...Z.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => (
		<Filters.Root<PeriodFilters>
			filters={{ requested: '7' }}
			onFiltersChange={onPeriodFiltersChange}>
			<Filters.Select<PeriodFilters>
				name="requested"
				label="Requested"
				options={periods}
				placeholder="Pick a period"
				isClearable
			/>
		</Filters.Root>
	),
	play: async ({ canvasElement }) => {
		onPeriodFiltersChange.mockClear();
		const dialog = await openFilters(canvasElement);
		const requested = dialog.getByRole('combobox', { name: 'Requested' });
		await expect(requested).toHaveTextContent('Last 7 days');

		await userEvent.click(dialog.getByRole('button', { name: 'Clear filter' }));
		await expect(requested).toHaveTextContent('Pick a period');
		await userEvent.click(dialog.getByRole('button', { name: 'Apply filters' }));
		await expect(onPeriodFiltersChange).toHaveBeenCalledWith({ requested: '' });
	}
}`,...$.parameters?.docs?.source},description:{story:'Without `emptyOption`, an empty select shows its `placeholder`, and only\n"Clear filter" (`isClearable`) or "Clear all" empty it again.',...$.parameters?.docs?.description}}}})))()}dr();export{L as AppliesTheDraft,z as Clears,$ as ClearsASelect,N as Default,R as DropsTheDraftOnClose,Y as EnterApplies,W as EscapeEmptiesTheSearchFirst,H as FailsToLoadTheOptions,F as LoadingOptions,V as LoadsTheOptions,Z as NumberValues,B as SearchesTheOptions,U as SearchesWithOnSearch,q as SelectsAnOption,G as TopSlotEditsTheDraft,K as TopSlotReadsTheLatestDraft,P as WithAppliedFilters,I as WithTopSlot,ur as __namedExportsOrder,nr as default};