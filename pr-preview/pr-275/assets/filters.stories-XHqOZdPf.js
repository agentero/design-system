import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-DUGq-2wK.js";import{n,t as r}from"./runtime-Bwvn7AEw.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{n as a,t as o}from"./createLucideIcon-D07fNeCY.js";import{n as s,t as c}from"./select-BH-Vv0G7.js";import{i as l,n as u,r as ee,t as te}from"./dist-CgtA2B5b.js";import{n as ne,t as d}from"./button-DVo63uCW.js";import{n as re,t as ie}from"./skeleton-DBtPKopL.js";import{n as ae,t as f}from"./modal-CxWFUWjm.js";import{n as oe,t as se}from"./checkbox-group-CYo9gwOM.js";import{n as ce,t as le}from"./input-search-D8sgCVQh.js";var ue,de;function fe(){return(fe=e((()=>{a(),ue={name:`list-filter`,size:24,node:[[`path`,{d:`M2 5h20`,key:`1fs1ex`}],[`path`,{d:`M6 12h12`,key:`8npq4p`}],[`path`,{d:`M9 19h6`,key:`456am0`}]]},ue.node,de=o(ue)})))()}var p,m,pe,h,g,me,he,ge,_e,ve,ye,be,xe,Se,Ce,we,Te,Ee,_,De,Oe,ke,Ae,je,Me,Ne,v,Pe;function Fe(){return(Fe=e((()=>{p=t(),fe(),te(),l(),ne(),oe(),ce(),ae(),s(),re(),m=i(),pe=u({slots:{trigger:[`data-count:not-data-[count=0]:relative`,`data-count:not-data-[count=0]:border-2`,`data-count:not-data-[count=0]:border-border-default-base-inverse-secondary`,`data-count:not-data-[count=0]:before:absolute`,`data-count:not-data-[count=0]:before:-top-2`,`data-count:not-data-[count=0]:before:-right-2`,`data-count:not-data-[count=0]:before:flex`,`data-count:not-data-[count=0]:before:h-5`,`data-count:not-data-[count=0]:before:min-w-5`,`data-count:not-data-[count=0]:before:items-center`,`data-count:not-data-[count=0]:before:justify-center`,`data-count:not-data-[count=0]:before:rounded-full`,`data-count:not-data-[count=0]:before:border-2`,`data-count:not-data-[count=0]:before:border-bg-default-base-primary`,`data-count:not-data-[count=0]:before:bg-bg-default-base-inverse-tertiary`,`data-count:not-data-[count=0]:before:px-1`,`data-count:not-data-[count=0]:before:text-2xs`,`data-count:not-data-[count=0]:before:font-semibold`,`data-count:not-data-[count=0]:before:text-text-default-base-inverse-primary`,`data-count:not-data-[count=0]:before:content-[attr(data-count)]`],content:`gap-0 py-0`,form:`contents`,title:`grid grid-cols-[1fr_auto] gap-3 border-b border-border-default-base-primary p-3 pl-14 text-center text-sm leading-5.5`,body:`my-0 flex min-h-0 flex-1 flex-col gap-6 px-6 py-8`,footer:`justify-between border-t border-border-default-base-primary px-6 py-4`,group:`flex flex-col gap-3`,controls:`flex w-full flex-col items-start gap-4`,label:`text-sm font-semibold text-text-default-base-primary`,options:`w-full`,select:`w-full`,searchList:`h-33 w-full overflow-y-auto rounded-md border border-border-default-neutral-primary p-2`,empty:`text-sm text-text-default-base-secondary`,loading:`flex w-full flex-col gap-2`,loadingRow:`flex h-6 items-center gap-3`,loadingControl:`flex size-6 items-center justify-center`}}),h=pe(),g=new Set([`searchText`,`searchTerm`,`offset`,`limit`,`page`,`pageSize`,`field`,`direction`]),me=e=>Array.isArray(e)&&e.length===3&&e[2]===`range`,he=e=>e!=null&&e!==``,ge=e=>typeof e==`object`&&!!e&&`start`in e&&`end`in e&&(he(e.start)||he(e.end)),_e=e=>me(e)||ge(e)?1:Array.isArray(e)?e.length:typeof e==`string`?e===``?0:1:+(e===!0||typeof e==`number`),ve=e=>Object.entries(e).reduce((e,[t,n])=>g.has(t)?e:e+_e(n),0),ye=e=>typeof e==`string`?``:Array.isArray(e)&&!me(e)?[]:null,be=e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e,g.has(e)?t:ye(t)])),xe=e=>Object.fromEntries(Object.entries(e).filter(([e])=>!g.has(e))),Se=(0,p.createContext)(null),Ce=e=>{let t=(0,p.use)(Se);if(!t)throw Error(`${e} must be rendered inside a Filters.Root`);return t},we=({filters:e,onFiltersChange:t,topSlot:n,children:r})=>{let[i,a]=(0,p.useState)(!1),o=ve(e);return(0,m.jsxs)(f.Root,{open:i,onOpenChange:a,children:[(0,m.jsx)(f.Trigger,{asChild:!0,children:(0,m.jsxs)(d,{variant:`ghost`,size:`sm`,"data-slot":`filters-trigger`,"data-count":o,"aria-label":o>0?`Filters, ${o} applied`:void 0,className:h.trigger(),children:[(0,m.jsx)(de,{}),`Filters`]})}),(0,m.jsxs)(f.Content,{className:h.content(),onEscapeKeyDown:e=>{Te(e.target)&&e.preventDefault()},children:[(0,m.jsx)(f.Title,{className:h.title(),children:`Filters`}),(0,m.jsx)(Ee,{filters:e,topSlot:n,onApply:e=>{t(e),a(!1)},children:r})]})]})},we.displayName=`Filters.Root`,Te=e=>e instanceof HTMLInputElement&&e.type===`search`&&e.value!==``,Ee=({filters:e,topSlot:t,onApply:n,children:r})=>{let[i,a]=(0,p.useState)(e),o=(0,p.useRef)(e),s=e=>{o.current=e(o.current),a(o.current)},c=()=>s(e=>be(e)),l=ve(i);return(0,m.jsx)(Se,{value:{values:i,setValue:(e,t)=>s(n=>({...n,[e]:t}))},children:(0,m.jsxs)(`form`,{noValidate:!0,className:h.form(),onSubmit:e=>{e.preventDefault(),e.stopPropagation(),n(xe(i))},children:[(0,m.jsxs)(f.Body,{"data-slot":`filters-body`,className:h.body(),children:[t?.({getFilters:()=>o.current,setFilters:e=>s(t=>({...t,...e})),clearFilters:c}),r]}),(0,m.jsxs)(f.Footer,{"data-slot":`filters-footer`,className:h.footer(),children:[(0,m.jsx)(d,{type:`button`,variant:`ghost`,size:`md`,onClick:c,children:`Clear all`}),(0,m.jsx)(d,{type:`submit`,size:`md`,children:l>0?`Apply filters (${l})`:`Apply filters`})]})]})})},_=({label:e,labelId:t,onClear:n,children:r})=>(0,m.jsxs)(`div`,{"data-slot":`filters-group`,className:h.group(),children:[(0,m.jsx)(`h3`,{id:t,className:h.label(),children:e}),(0,m.jsxs)(`div`,{className:h.controls(),children:[r,n&&(0,m.jsx)(d,{type:`button`,variant:`link`,onClick:n,children:`Clear filter`})]})]}),De=class extends p.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}render(){return this.state.failed?(0,m.jsx)(`p`,{className:h.empty(),children:`The options could not be loaded`}):this.props.children}},Oe=[`w-28`,`w-36`,`w-24`,`w-32`,`w-28`],ke=({rows:e})=>(0,m.jsx)(`div`,{"data-slot":`filters-loading`,className:h.loading(),children:Oe.slice(0,e).map((e,t)=>(0,m.jsxs)(`div`,{className:h.loadingRow(),children:[(0,m.jsx)(`span`,{className:h.loadingControl(),children:(0,m.jsx)(ie,{className:`size-4`})}),(0,m.jsx)(ie,{className:ee(`h-4`,e)})]},t))}),Ae=({options:e,query:t,filter:n,labelId:r,value:i,onValueChange:a})=>{let o=e instanceof Promise?(0,p.use)(e):e,s=new Map([...i,...o.map(e=>e.value)].map(e=>[String(e),e])),c=t===void 0?o:n?n(t):o.filter(e=>e.label.toLowerCase().includes(t.toLowerCase()));return c.length===0?(0,m.jsx)(`p`,{className:h.empty(),children:`No results`}):(0,m.jsx)(se.Root,{"aria-labelledby":r,value:i.map(String),onValueChange:e=>a(e.map(e=>s.get(e)??e)),className:h.options(),children:c.map(e=>(0,m.jsx)(se.Item,{value:String(e.value),children:e.label},e.value))})},je=(e,t)=>{let{values:n,setValue:r}=Ce(t),i=n[e];return{value:Array.isArray(i)?i:[],setValue:t=>r(e,t)}},Me=({name:e,label:t,options:n,isClearable:r=!1})=>{let i=(0,p.useId)(),{value:a,setValue:o}=je(e,`Filters.MultipleCheckbox`);return(0,m.jsx)(_,{label:t,labelId:i,onClear:r?()=>o([]):void 0,children:(0,m.jsx)(De,{children:(0,m.jsx)(p.Suspense,{fallback:(0,m.jsx)(ke,{rows:3}),children:(0,m.jsx)(Ae,{options:n,labelId:i,value:a,onValueChange:o})})})})},Me.displayName=`Filters.MultipleCheckbox`,Ne=({name:e,label:t,options:n,isClearable:r=!1,onSearch:i})=>{let a=(0,p.useId)(),[o,s]=(0,p.useState)(``),c=(0,p.useRef)(null),{value:l,setValue:u}=je(e,`Filters.MultipleCheckboxSyncSearch`);return(0,m.jsxs)(_,{label:t,labelId:a,onClear:r?()=>u([]):void 0,children:[(0,m.jsx)(le,{"aria-label":`Search ${t}`,clearLabel:`Clear ${t} search`,size:`sm`,value:o,onChange:e=>{s(e.target.value),c.current?.scrollTo(0,0)},onKeyDown:e=>{e.key===`Escape`&&s(``)},className:`w-full`}),(0,m.jsx)(`div`,{ref:c,"data-slot":`filters-search-list`,className:h.searchList(),children:(0,m.jsx)(De,{children:(0,m.jsx)(p.Suspense,{fallback:(0,m.jsx)(ke,{rows:5}),children:(0,m.jsx)(Ae,{options:n,query:o,filter:i,labelId:a,value:l,onValueChange:u})})})})]})},Ne.displayName=`Filters.MultipleCheckboxSyncSearch`,v=`__filters-empty__`,Pe=({name:e,label:t,options:n,emptyOption:r,placeholder:i,isClearable:a=!1})=>{let o=(0,p.useId)(),{values:s,setValue:l}=Ce(`Filters.Select`),u=s[e],ee=typeof u==`string`&&u!==``?u:r?v:``;return(0,m.jsx)(_,{label:t,labelId:o,onClear:a?()=>l(e,``):void 0,children:(0,m.jsxs)(c.Root,{value:ee,onValueChange:t=>l(e,t===v?``:t),children:[(0,m.jsx)(c.Trigger,{"aria-labelledby":o,placeholder:i,className:h.select()}),(0,m.jsxs)(c.Content,{children:[r&&(0,m.jsx)(c.Item,{value:v,children:r}),n.map(e=>(0,m.jsx)(c.Item,{value:String(e.value),children:e.label},e.value))]})]})})},Pe.displayName=`Filters.Select`})))()}var y;function Ie(){return(Ie=e((()=>{Fe(),y={Root:we,MultipleCheckbox:Me,MultipleCheckboxSyncSearch:Ne,Select:Pe}})))()}var Le,b,x,S,C,w,T,E,Re,D,ze,O,k,A,j,M,N,P,Be,F,Ve,I,L,R,z,B,He,V,Ue,H,U,W,G,We,K,q,J,Y,X,Z,Q,$,Ge;function Ke(){return(Ke=e((()=>{r(),Le=t(),Ie(),ne(),b=i(),n(),{expect:x,fn:S,screen:C,userEvent:w,waitFor:T,within:E}=__STORYBOOK_MODULE_TEST__,Re={title:`Components/Filters`,component:y.Root,subcomponents:{"Filters.MultipleCheckbox":y.MultipleCheckbox,"Filters.MultipleCheckboxSyncSearch":y.MultipleCheckboxSyncSearch,"Filters.Select":y.Select},tags:[`autodocs`],argTypes:{filters:{control:!1},topSlot:{control:!1},children:{control:!1}},args:{filters:{},onFiltersChange:S(),children:null},parameters:{docs:{description:{component:`Filters is the "Filters" button of a list page and the modal it opens. The
modal edits a draft of the page's filters; "Apply filters" hands the draft's
filters back, and the button counts what is applied in a badge.`}}}},D=[`!dev`,`!autodocs`,`!manifest`],ze=[{value:`home`,label:`Home`},{value:`auto`,label:`Auto`},{value:`umbrella`,label:`Umbrella`}],O=[{value:`AZ`,label:`Arizona`},{value:`CA`,label:`California`},{value:`CO`,label:`Colorado`},{value:`FL`,label:`Florida`},{value:`NV`,label:`Nevada`},{value:`TX`,label:`Texas`},{value:`WA`,label:`Washington`}],k=[{value:`7`,label:`Last 7 days`},{value:`30`,label:`Last 30 days`},{value:`90`,label:`Last 90 days`}],A=S(),j=({initial:e={lobs:[],states:[]},isClearable:t,stateOptions:n=O,onSearch:r,topSlot:i})=>{let[a,o]=(0,Le.useState)(e);return(0,b.jsx)(`div`,{className:`p-4`,children:(0,b.jsxs)(y.Root,{filters:a,topSlot:i,onFiltersChange:e=>{A(e),o(t=>({...t,...e}))},children:[(0,b.jsx)(y.MultipleCheckbox,{name:`lobs`,label:`Line of business`,options:ze,isClearable:t}),(0,b.jsx)(y.MultipleCheckboxSyncSearch,{name:`states`,label:`State`,options:n,onSearch:r}),(0,b.jsx)(y.Select,{name:`requested`,label:`Requested`,options:k,emptyOption:`Any time`})]})})},M=async e=>(await w.click(E(e).getByRole(`button`,{name:/^Filters/})),E(await C.findByRole(`dialog`,{name:`Filters`}))),N={render:()=>(0,b.jsx)(j,{})},P={render:()=>(0,b.jsx)(j,{isClearable:!0,initial:{lobs:[`home`,`auto`],states:[`CA`]}})},Be=new Promise(()=>{}),F={render:()=>(0,b.jsx)(j,{stateOptions:Be})},Ve=e=>(0,b.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,b.jsx)(d,{type:`button`,variant:`secondary`,size:`sm`,onClick:()=>{e.clearFilters(),e.setFilters({lobs:[`umbrella`],states:[`WA`]})},children:`Northwest umbrella`}),(0,b.jsx)(d,{type:`button`,variant:`secondary`,size:`sm`,onClick:e.clearFilters,children:`Reset`})]}),I={render:()=>(0,b.jsx)(j,{topSlot:Ve})},L={tags:D,render:()=>(0,b.jsx)(j,{initial:{lobs:[],states:[],searchText:`acme`,page:2}}),play:async({canvasElement:e})=>{A.mockClear();let t=E(e).getByRole(`button`,{name:/^Filters/});await x(t).toHaveAttribute(`data-count`,`0`);let n=await M(e);await x(n.getByRole(`group`,{name:`Line of business`})).toBeInTheDocument(),await w.click(n.getByRole(`checkbox`,{name:`Home`})),await w.click(n.getByRole(`checkbox`,{name:`Texas`})),await x(t).toHaveAttribute(`data-count`,`0`),await x(A).not.toHaveBeenCalled(),await w.click(n.getByRole(`button`,{name:`Apply filters (2)`})),await x(A).toHaveBeenCalledWith({lobs:[`home`],states:[`TX`]}),await T(()=>x(C.queryByRole(`dialog`)).not.toBeInTheDocument()),await x(t).toHaveAttribute(`data-count`,`2`),await x(t).toHaveAccessibleName(`Filters, 2 applied`),await x(t).toHaveFocus()}},R={tags:D,render:()=>(0,b.jsx)(j,{initial:{lobs:[`auto`],states:[]}}),play:async({canvasElement:e})=>{A.mockClear();let t=await M(e);await x(t.getByRole(`checkbox`,{name:`Auto`})).toBeChecked(),await w.click(t.getByRole(`checkbox`,{name:`Auto`})),await w.click(t.getByRole(`checkbox`,{name:`Home`})),await w.click(t.getByRole(`button`,{name:`Close`})),await T(()=>x(C.queryByRole(`dialog`)).not.toBeInTheDocument()),t=await M(e),await x(t.getByRole(`checkbox`,{name:`Auto`})).toBeChecked(),await x(t.getByRole(`checkbox`,{name:`Home`})).not.toBeChecked(),await x(A).not.toHaveBeenCalled()}},z={tags:D,render:()=>(0,b.jsx)(j,{isClearable:!0,initial:{lobs:[`home`,`auto`],states:[`CA`],requested:`30`,appointed:!0,searchText:`acme`}}),play:async({canvasElement:e})=>{A.mockClear();let t=E(e).getByRole(`button`,{name:/^Filters/});await x(t).toHaveAttribute(`data-count`,`5`);let n=await M(e);await w.click(n.getByRole(`button`,{name:`Clear filter`})),await x(n.getByRole(`checkbox`,{name:`Home`})).not.toBeChecked(),await x(n.getByRole(`checkbox`,{name:`California`})).toBeChecked(),await x(n.getByRole(`button`,{name:`Apply filters (3)`})).toBeInTheDocument(),await w.click(n.getByRole(`button`,{name:`Clear all`})),await x(n.getByRole(`checkbox`,{name:`California`})).not.toBeChecked(),await w.click(n.getByRole(`button`,{name:`Apply filters`})),await x(A).toHaveBeenCalledWith({lobs:[],states:[],requested:``,appointed:null}),await x(t).toHaveAttribute(`data-count`,`0`)}},B={tags:D,render:()=>(0,b.jsx)(j,{}),play:async({canvasElement:e})=>{A.mockClear();let t=await M(e),n=t.getByRole(`searchbox`,{name:`Search State`});await w.click(t.getByRole(`checkbox`,{name:`Arizona`}));let r=document.querySelector(`[data-slot="filters-search-list"]`);r.scrollTop=r.scrollHeight,await x(r.scrollTop).toBeGreaterThan(0),await w.type(n,`a`),await x(r.scrollTop).toBe(0),await w.clear(n),await w.type(n,`co`),await x(t.getByRole(`checkbox`,{name:`Colorado`})).toBeInTheDocument(),await x(t.queryByRole(`checkbox`,{name:`Arizona`})).not.toBeInTheDocument(),await w.click(t.getByRole(`checkbox`,{name:`Colorado`})),await w.type(n,`x`),await x(t.getByText(`No results`)).toBeInTheDocument(),await w.click(t.getByRole(`button`,{name:`Clear State search`})),await x(t.getByRole(`checkbox`,{name:`Arizona`})).toBeChecked(),await w.click(t.getByRole(`button`,{name:`Apply filters (2)`})),await x(A).toHaveBeenCalledWith({lobs:[],states:[`AZ`,`CO`]})}},He=()=>{},V={tags:D,render:()=>(0,b.jsx)(j,{stateOptions:new Promise(e=>{He=e})}),play:async({canvasElement:e})=>{await M(e);let t=E(C.getByRole(`dialog`));await x(t.getByRole(`checkbox`,{name:`Home`})).toBeInTheDocument(),await x(C.getByRole(`dialog`).querySelector(`[data-slot=filters-loading]`)).not.toBeNull(),He(O),await x(await t.findByRole(`checkbox`,{name:`Texas`})).toBeInTheDocument()}},Ue=Promise.reject(Error(`Network error`)),Ue.catch(()=>{}),H={tags:D,render:()=>(0,b.jsx)(j,{stateOptions:Ue}),play:async({canvasElement:e})=>{let t=await M(e);await x(await t.findByText(`The options could not be loaded`)).toBeInTheDocument(),await w.click(t.getByRole(`checkbox`,{name:`Home`})),await x(t.getByRole(`button`,{name:`Apply filters (1)`})).toBeInTheDocument()}},U={tags:D,render:()=>(0,b.jsx)(j,{onSearch:e=>O.filter(t=>String(t.value).toLowerCase()===e.toLowerCase())}),play:async({canvasElement:e})=>{let t=await M(e);await w.type(t.getByRole(`searchbox`,{name:`Search State`}),`nv`),await x(t.getByRole(`checkbox`,{name:`Nevada`})).toBeInTheDocument(),await x(t.queryByRole(`checkbox`,{name:`Arizona`})).not.toBeInTheDocument()}},W={tags:D,render:()=>(0,b.jsx)(j,{}),play:async({canvasElement:e})=>{A.mockClear();let t=await M(e);await w.click(t.getByRole(`checkbox`,{name:`Home`}));let n=t.getByRole(`searchbox`,{name:`Search State`});await w.type(n,`ca`),await w.keyboard(`{Escape}`),await x(n).toHaveValue(``),await x(C.getByRole(`dialog`,{name:`Filters`})).toHaveAttribute(`data-state`,`open`),await x(t.getByRole(`checkbox`,{name:`Home`})).toBeChecked(),await w.keyboard(`{Escape}`),await T(()=>x(C.queryByRole(`dialog`)).not.toBeInTheDocument()),await x(A).not.toHaveBeenCalled()}},G={tags:D,render:()=>(0,b.jsx)(j,{topSlot:Ve,initial:{lobs:[`auto`],states:[`CA`]}}),play:async({canvasElement:e})=>{A.mockClear();let t=await M(e);await w.click(t.getByRole(`button`,{name:`Northwest umbrella`})),await x(t.getByRole(`checkbox`,{name:`Auto`})).not.toBeChecked(),await x(t.getByRole(`checkbox`,{name:`California`})).not.toBeChecked(),await x(t.getByRole(`checkbox`,{name:`Umbrella`})).toBeChecked(),await x(t.getByRole(`checkbox`,{name:`Washington`})).toBeChecked(),await w.click(t.getByRole(`button`,{name:`Reset`})),await x(t.getByRole(`checkbox`,{name:`Umbrella`})).not.toBeChecked(),await w.click(t.getByRole(`checkbox`,{name:`Auto`})),await w.click(t.getByRole(`button`,{name:`Apply filters (1)`})),await x(A).toHaveBeenCalledWith({lobs:[`auto`],states:[]})}},We=e=>(0,b.jsx)(d,{type:`button`,variant:`secondary`,size:`sm`,onClick:()=>{e.clearFilters(),e.setFilters({...e.getFilters(),states:[`WA`]})},children:`Only Washington`}),K={tags:D,render:()=>(0,b.jsx)(j,{topSlot:We,initial:{lobs:[`auto`],states:[`CA`]}}),play:async({canvasElement:e})=>{A.mockClear();let t=await M(e);await w.click(t.getByRole(`button`,{name:`Only Washington`})),await x(t.getByRole(`checkbox`,{name:`Auto`})).not.toBeChecked(),await x(t.getByRole(`checkbox`,{name:`California`})).not.toBeChecked(),await x(t.getByRole(`checkbox`,{name:`Washington`})).toBeChecked(),await w.click(t.getByRole(`button`,{name:`Apply filters (1)`})),await x(A).toHaveBeenCalledWith({lobs:[],states:[`WA`]})}},q={tags:D,render:()=>(0,b.jsx)(j,{}),play:async({canvasElement:e})=>{A.mockClear();let t=await M(e),n=()=>t.getByRole(`combobox`,{name:`Requested`});await x(n()).toHaveTextContent(`Any time`),await w.click(n()),await w.click(await C.findByRole(`option`,{name:`Last 30 days`})),await x(n()).toHaveTextContent(`Last 30 days`),await w.click(t.getByRole(`button`,{name:`Apply filters (1)`})),await x(A).toHaveBeenLastCalledWith({lobs:[],states:[],requested:`30`}),await T(()=>x(C.queryByRole(`dialog`)).not.toBeInTheDocument()),t=await M(e),await w.click(n()),await w.click(await C.findByRole(`option`,{name:`Any time`})),await w.click(t.getByRole(`button`,{name:`Apply filters`})),await x(A).toHaveBeenLastCalledWith({lobs:[],states:[],requested:``})}},J=S(),Y={tags:D,render:()=>(0,b.jsx)(`form`,{onSubmit:e=>{e.preventDefault(),J()},children:(0,b.jsx)(j,{})}),play:async({canvasElement:e})=>{A.mockClear(),J.mockClear();let t=await M(e);await w.click(t.getByRole(`checkbox`,{name:`Home`})),await w.type(t.getByRole(`searchbox`,{name:`Search State`}),`tex{Enter}`),await x(A).toHaveBeenCalledWith({lobs:[`home`],states:[]}),await T(()=>x(C.queryByRole(`dialog`)).not.toBeInTheDocument()),await x(J).not.toHaveBeenCalled()}},X=S(),Z={tags:D,render:()=>(0,b.jsx)(y.Root,{filters:{statuses:[1]},onFiltersChange:X,children:(0,b.jsx)(y.MultipleCheckbox,{name:`statuses`,label:`Onboarding status`,options:[{value:1,label:`Approved`},{value:2,label:`Ready to quote`},{value:3,label:`Terminated`}]})}),play:async({canvasElement:e})=>{X.mockClear();let t=await M(e);await x(t.getByRole(`checkbox`,{name:`Approved`})).toBeChecked(),await w.click(t.getByRole(`checkbox`,{name:`Terminated`})),await w.click(t.getByRole(`button`,{name:`Apply filters (2)`})),await x(X).toHaveBeenCalledWith({statuses:[1,3]})}},Q=S(),$={tags:D,render:()=>(0,b.jsx)(y.Root,{filters:{requested:`7`},onFiltersChange:Q,children:(0,b.jsx)(y.Select,{name:`requested`,label:`Requested`,options:k,placeholder:`Pick a period`,isClearable:!0})}),play:async({canvasElement:e})=>{Q.mockClear();let t=await M(e),n=t.getByRole(`combobox`,{name:`Requested`});await x(n).toHaveTextContent(`Last 7 days`),await w.click(t.getByRole(`button`,{name:`Clear filter`})),await x(n).toHaveTextContent(`Pick a period`),await w.click(t.getByRole(`button`,{name:`Apply filters`})),await x(Q).toHaveBeenCalledWith({requested:``})}},Ge=[`Default`,`WithAppliedFilters`,`LoadingOptions`,`WithTopSlot`,`AppliesTheDraft`,`DropsTheDraftOnClose`,`Clears`,`SearchesTheOptions`,`LoadsTheOptions`,`FailsToLoadTheOptions`,`SearchesWithOnSearch`,`EscapeEmptiesTheSearchFirst`,`TopSlotEditsTheDraft`,`TopSlotReadsTheLatestDraft`,`SelectsAnOption`,`EnterApplies`,`NumberValues`,`ClearsASelect`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source},description:{story:'Without `emptyOption`, an empty select shows its `placeholder`, and only\n"Clear filter" (`isClearable`) or "Clear all" empty it again.',...$.parameters?.docs?.description}}}})))()}Ke();export{L as AppliesTheDraft,z as Clears,$ as ClearsASelect,N as Default,R as DropsTheDraftOnClose,Y as EnterApplies,W as EscapeEmptiesTheSearchFirst,H as FailsToLoadTheOptions,F as LoadingOptions,V as LoadsTheOptions,Z as NumberValues,B as SearchesTheOptions,U as SearchesWithOnSearch,q as SelectsAnOption,G as TopSlotEditsTheDraft,K as TopSlotReadsTheLatestDraft,P as WithAppliedFilters,I as WithTopSlot,Ge as __namedExportsOrder,Re as default};