import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t}from"./iframe-DzBZ9299.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,t as i}from"./createLucideIcon-fa4En5EB.js";import{n as a,t as o}from"./dist-CgtA2B5b.js";import{n as s,t as c}from"./button-CoJywV3q.js";import{n as ee,t as l}from"./skeleton-CqlDRNUm.js";import{n as te,t as u}from"./modal-cJW_TjF8.js";import{n as ne,t as re}from"./checkbox-group-NykXYixa.js";import{n as ie,t as ae}from"./input-search-CCSh6apw.js";var d,oe;function se(){return(se=e((()=>{r(),d={name:`list-filter`,size:24,node:[[`path`,{d:`M2 5h20`,key:`1fs1ex`}],[`path`,{d:`M6 12h12`,key:`8npq4p`}],[`path`,{d:`M9 19h6`,key:`456am0`}]]},d.node,oe=i(d)})))()}var f,p,m,h,g,_,v,ce,le,y,ue,b,de,x,fe,S,pe,me,he,C,w,T,E;function ge(){return(ge=e((()=>{f=t(),se(),o(),s(),ne(),ie(),te(),ee(),p=n(),m=a({slots:{trigger:[`data-count:not-data-[count=0]:relative`,`data-count:not-data-[count=0]:border-2`,`data-count:not-data-[count=0]:border-border-default-base-inverse-secondary`,`data-count:not-data-[count=0]:before:absolute`,`data-count:not-data-[count=0]:before:-top-2`,`data-count:not-data-[count=0]:before:-right-2`,`data-count:not-data-[count=0]:before:flex`,`data-count:not-data-[count=0]:before:h-5`,`data-count:not-data-[count=0]:before:min-w-5`,`data-count:not-data-[count=0]:before:items-center`,`data-count:not-data-[count=0]:before:justify-center`,`data-count:not-data-[count=0]:before:rounded-full`,`data-count:not-data-[count=0]:before:border-2`,`data-count:not-data-[count=0]:before:border-bg-default-base-primary`,`data-count:not-data-[count=0]:before:bg-bg-default-base-inverse-tertiary`,`data-count:not-data-[count=0]:before:px-1`,`data-count:not-data-[count=0]:before:text-2xs`,`data-count:not-data-[count=0]:before:font-semibold`,`data-count:not-data-[count=0]:before:text-text-default-base-inverse-primary`,`data-count:not-data-[count=0]:before:content-[attr(data-count)]`],content:`gap-0 py-0`,title:`grid grid-cols-[1fr_auto] gap-3 border-b border-border-default-base-primary p-3 pl-14 text-center text-sm leading-5.5`,body:`my-0 flex min-h-0 flex-1 flex-col gap-6 px-6 py-8`,footer:`justify-between border-t border-border-default-base-primary px-6 py-4`,group:`flex flex-col gap-3`,controls:`flex w-full flex-col items-start gap-4`,label:`text-sm font-semibold text-text-default-base-primary`,options:`w-full`,searchList:`h-37 w-full overflow-y-auto rounded-md border border-border-default-neutral-primary p-2`,empty:`text-sm text-text-default-base-secondary`,loading:`flex w-full flex-col gap-2`,loadingRow:`flex h-6 items-center gap-3`,loadingControl:`flex size-6 items-center justify-center`}}),h=m(),g=new Set([`searchText`,`searchTerm`,`offset`,`limit`,`page`,`pageSize`,`field`,`direction`]),_=e=>Array.isArray(e)&&e.length===3&&e[2]===`range`,v=e=>e!=null&&e!==``,ce=e=>typeof e==`object`&&!!e&&`start`in e&&`end`in e&&(v(e.start)||v(e.end)),le=e=>_(e)||ce(e)?1:Array.isArray(e)?e.length:typeof e==`string`?e===``?0:1:+(e===!0||typeof e==`number`),y=e=>Object.entries(e).reduce((e,[t,n])=>g.has(t)?e:e+le(n),0),ue=e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e,g.has(e)?t:Array.isArray(t)&&!_(t)?[]:null])),b=(0,f.createContext)(null),de=e=>{let t=(0,f.use)(b);if(!t)throw Error(`${e} must be rendered inside a Filters.Root`);return t},x=({filters:e,onFiltersChange:t,topSlot:n,children:r})=>{let[i,a]=(0,f.useState)(!1),o=y(e);return(0,p.jsxs)(u.Root,{open:i,onOpenChange:a,children:[(0,p.jsx)(u.Trigger,{asChild:!0,children:(0,p.jsxs)(c,{variant:`ghost`,size:`sm`,"data-slot":`filters-trigger`,"data-count":o,"aria-label":o>0?`Filters, ${o} applied`:void 0,className:h.trigger(),children:[(0,p.jsx)(oe,{}),`Filters`]})}),(0,p.jsxs)(u.Content,{className:h.content(),children:[(0,p.jsx)(u.Title,{className:h.title(),children:`Filters`}),(0,p.jsx)(fe,{filters:e,topSlot:n,onApply:e=>{t(e),a(!1)},children:r})]})]})},x.displayName=`Filters.Root`,fe=({filters:e,topSlot:t,onApply:n,children:r})=>{let[i,a]=(0,f.useState)(e),o=()=>a(e=>ue(e)),s=y(i);return(0,p.jsxs)(b,{value:{values:i,setValue:(e,t)=>a(n=>({...n,[e]:t}))},children:[(0,p.jsxs)(u.Body,{"data-slot":`filters-body`,className:h.body(),children:[t?.({getFilters:()=>i,setFilters:e=>a(t=>({...t,...e})),clearFilters:o}),r]}),(0,p.jsxs)(u.Footer,{"data-slot":`filters-footer`,className:h.footer(),children:[(0,p.jsx)(c,{type:`button`,variant:`ghost`,size:`md`,onClick:o,children:`Clear all`}),(0,p.jsx)(c,{type:`button`,size:`md`,onClick:()=>n(i),children:s>0?`Apply filters (${s})`:`Apply filters`})]})]})},S=({label:e,labelId:t,onClear:n,children:r})=>(0,p.jsxs)(`div`,{"data-slot":`filters-group`,className:h.group(),children:[(0,p.jsx)(`h3`,{id:t,className:h.label(),children:e}),(0,p.jsxs)(`div`,{className:h.controls(),children:[r,n&&(0,p.jsx)(c,{type:`button`,variant:`link`,onClick:n,children:`Clear filter`})]})]}),pe=class extends f.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}render(){return this.state.failed?(0,p.jsx)(`p`,{className:h.empty(),children:`The options could not be loaded`}):this.props.children}},me=[`w-28`,`w-36`,`w-24`,`w-32`,`w-28`],he=({rows:e})=>(0,p.jsx)(`div`,{"data-slot":`filters-loading`,className:h.loading(),children:me.slice(0,e).map((e,t)=>(0,p.jsxs)(`div`,{className:h.loadingRow(),children:[(0,p.jsx)(`span`,{className:h.loadingControl(),children:(0,p.jsx)(l,{className:`size-4`})}),(0,p.jsx)(l,{className:`h-4 ${e}`})]},t))}),C=({options:e,query:t,filter:n,labelId:r,value:i,onValueChange:a})=>{let o=e instanceof Promise?(0,f.use)(e):e,s=t===void 0?o:n?n(t):o.filter(e=>e.label.toLowerCase().includes(t.toLowerCase()));return s.length===0?(0,p.jsx)(`p`,{className:h.empty(),children:`No results`}):(0,p.jsx)(re.Root,{"aria-labelledby":r,value:i,onValueChange:a,className:h.options(),children:s.map(e=>(0,p.jsx)(re.Item,{value:e.value,children:e.label},e.value))})},w=(e,t)=>{let{values:n,setValue:r}=de(t),i=n[e];return{value:Array.isArray(i)?i:[],setValue:t=>r(e,t)}},T=({name:e,label:t,options:n,isClearable:r=!1})=>{let i=(0,f.useId)(),{value:a,setValue:o}=w(e,`Filters.MultipleCheckbox`);return(0,p.jsx)(S,{label:t,labelId:i,onClear:r?()=>o([]):void 0,children:(0,p.jsx)(pe,{children:(0,p.jsx)(f.Suspense,{fallback:(0,p.jsx)(he,{rows:3}),children:(0,p.jsx)(C,{options:n,labelId:i,value:a,onValueChange:o})})})})},T.displayName=`Filters.MultipleCheckbox`,E=({name:e,label:t,options:n,isClearable:r=!1,onSearch:i})=>{let a=(0,f.useId)(),[o,s]=(0,f.useState)(``),c=(0,f.useRef)(null),{value:ee,setValue:l}=w(e,`Filters.MultipleCheckboxSyncSearch`);return(0,p.jsxs)(S,{label:t,labelId:a,onClear:r?()=>l([]):void 0,children:[(0,p.jsx)(ae,{"aria-label":`Search ${t}`,clearLabel:`Clear ${t} search`,value:o,onChange:e=>{s(e.target.value),c.current?.scrollTo(0,0)},className:`w-full`}),(0,p.jsx)(`div`,{ref:c,"data-slot":`filters-search-list`,className:h.searchList(),children:(0,p.jsx)(pe,{children:(0,p.jsx)(f.Suspense,{fallback:(0,p.jsx)(he,{rows:5}),children:(0,p.jsx)(C,{options:n,query:o,filter:i,labelId:a,value:ee,onValueChange:l})})})})]})},E.displayName=`Filters.MultipleCheckboxSyncSearch`;try{m.displayName=`filtersRecipe`,m.__docgenInfo={description:``,displayName:`filtersRecipe`,filePath:`/home/runner/work/design-system/design-system/src/filters/filters.tsx`,methods:[],props:{class:{defaultValue:null,declarations:[{fileName:`design-system/node_modules/.pnpm/tailwind-variants@4.1.0/node_modules/tailwind-variants/dist/types-CQw5YZqM.d.ts`,name:`TypeLiteral`},{fileName:`design-system/node_modules/.pnpm/tailwind-variants@4.1.0/node_modules/tailwind-variants/dist/types-CQw5YZqM.d.ts`,name:`TypeLiteral`}],description:``,name:`class`,required:!1,tags:{},type:{name:`ClassNameValue`}},className:{defaultValue:null,declarations:[{fileName:`design-system/node_modules/.pnpm/tailwind-variants@4.1.0/node_modules/tailwind-variants/dist/types-CQw5YZqM.d.ts`,name:`TypeLiteral`},{fileName:`design-system/node_modules/.pnpm/tailwind-variants@4.1.0/node_modules/tailwind-variants/dist/types-CQw5YZqM.d.ts`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`ClassNameValue`}}},tags:{}}}catch{}try{y.displayName=`countFilters`,y.__docgenInfo={description:"Every checked option counts once; a range, a `true`, a number or a text count once each.",displayName:`countFilters`,filePath:`/home/runner/work/design-system/design-system/src/filters/filters.tsx`,methods:[],props:{},tags:{}}}catch{}try{x.displayName=`Filters.Root`,x.__docgenInfo={description:'Filters for a list page: a "Filters" button that opens a modal with the\nfilters a page passes as children. The modal edits a draft of `filters`:\n"Apply filters" sends the whole draft to `onFiltersChange` and closes it,\n"Clear all" empties every filter, and closing it any other way drops the\ndraft. The button shows how many values are applied in a badge.\n\nPass the filters type as the generic, `<Filters.Root<CarrierFilters>>`, and\nthe same type to each filter, so `name` only takes the keys that fit it.',displayName:`Filters.Root`,filePath:`/home/runner/work/design-system/design-system/src/filters/filters.tsx`,methods:[],props:{filters:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"The applied values. The modal starts from them each time it opens, and the\ntrigger's badge counts them. The page's own query and paging keys\n(`searchText`, `page`, `limit`…) may stay in: they are not counted, and\n\"Clear all\" keeps them.",name:`filters`,required:!0,tags:{},type:{name:`Partial<Search>`}},onFiltersChange:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`Receives every value of the draft when "Apply filters" is pressed, then the modal closes.`,name:`onFiltersChange`,required:!0,tags:{},type:{name:`(filters: Partial<Search>) => void`}},topSlot:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`Content rendered above the filters, handed the draft to read and write.`,name:`topSlot`,required:!1,tags:{},type:{name:`((api: FiltersTopSlotApi<Search>) => ReactNode)`}},children:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"The filters: `Filters.MultipleCheckbox` and `Filters.MultipleCheckboxSyncSearch`.",name:`children`,required:!0,tags:{},type:{name:`ReactNode`}}},tags:{summary:`Modal of filters for a list page, applied together`,example:`\`\`\`tsx
import { Filters } from '@agentero/design-system/filters';

type CarrierFilters = { states: string[]; lobs: string[]; searchText: string };

<Filters.Root<CarrierFilters> filters={filters} onFiltersChange={setFilters}>
  <Filters.MultipleCheckbox<CarrierFilters> name="lobs" label="Line of business" options={lobs} />
  <Filters.MultipleCheckboxSyncSearch<CarrierFilters> name="states" label="State" options={states} />
</Filters.Root>
\`\`\``,dataAttribute:`{number} data-count - On the trigger: how many values are applied`}}}catch{}try{T.displayName=`Filters.MultipleCheckbox`,T.__docgenInfo={description:"One filter of a `Filters.Root`: a heading and a checkbox per option, editing\na `string[]` key of the filters. Each checked option counts once in the\ntrigger's badge.",displayName:`Filters.MultipleCheckbox`,filePath:`/home/runner/work/design-system/design-system/src/filters/filters.tsx`,methods:[],props:{name:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"The key of the filters it edits, one holding a `string[]`.",name:`name`,required:!0,tags:{},type:{name:`string`}},label:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`Heading of the filter, and the name of its checkbox group.`,name:`label`,required:!0,tags:{},type:{name:`string`}},options:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`The options, or a promise of them: the filter shows a skeleton until it
resolves, and a line saying the options could not be loaded if it rejects.`,name:`options`,required:!0,tags:{},type:{name:`FiltersOption[] | Promise<FiltersOption[]>`}},isClearable:{defaultValue:{value:`false`},declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:'Adds a "Clear filter" link under the options. Defaults to `false`.',name:`isClearable`,required:!1,tags:{},type:{name:`boolean`}}},tags:{summary:`Checkbox filter editing a string array key`}}}catch{}try{E.displayName=`Filters.MultipleCheckboxSyncSearch`,E.__docgenInfo={description:`\`Filters.MultipleCheckbox\` for a long list: a search field above the
options, which scroll in a fixed height. The search narrows what is shown
only; an option checked and then searched out of view stays checked.`,displayName:`Filters.MultipleCheckboxSyncSearch`,filePath:`/home/runner/work/design-system/design-system/src/filters/filters.tsx`,methods:[],props:{name:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"The key of the filters it edits, one holding a `string[]`.",name:`name`,required:!0,tags:{},type:{name:`string`}},label:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`Heading of the filter, and the name of its checkbox group.`,name:`label`,required:!0,tags:{},type:{name:`string`}},options:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`The options, or a promise of them: the filter shows a skeleton until it
resolves, and a line saying the options could not be loaded if it rejects.`,name:`options`,required:!0,tags:{},type:{name:`FiltersOption[] | Promise<FiltersOption[]>`}},isClearable:{defaultValue:{value:`false`},declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:'Adds a "Clear filter" link under the options. Defaults to `false`.',name:`isClearable`,required:!1,tags:{},type:{name:`boolean`}},onSearch:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`Returns the options to show for the text typed. Defaults to the options
whose label contains it, case ignored.`,name:`onSearch`,required:!1,tags:{},type:{name:`((query: string) => FiltersOption[])`}}},tags:{summary:`Checkbox filter with a search field, for long lists`}}}catch{}})))()}var D;function _e(){return(_e=e((()=>{ge(),D={Root:x,MultipleCheckbox:T,MultipleCheckboxSyncSearch:E}})))()}var ve,O,k,A,j,M,N,P,ye,F,be,I,L,R,z,B,V,xe,H,U,W,G,K,q,J,Y,X,Z,Q,$,Se;function Ce(){return(Ce=e((()=>{ve=t(),_e(),s(),O=n(),{expect:k,fn:A,screen:j,userEvent:M,waitFor:N,within:P}=__STORYBOOK_MODULE_TEST__,ye={title:`Components/Filters`,component:D.Root,tags:[`autodocs`],argTypes:{filters:{control:!1},topSlot:{control:!1},children:{control:!1}},args:{filters:{},onFiltersChange:A(),children:null},parameters:{docs:{description:{component:`Filters is the "Filters" button of a list page and the modal it opens. The
modal edits a draft of the page's filters; "Apply filters" hands the whole
draft back, and the button counts what is applied in a badge.`}}}},F=[`!dev`,`!autodocs`,`!manifest`],be=[{value:`home`,label:`Home`},{value:`auto`,label:`Auto`},{value:`umbrella`,label:`Umbrella`}],I=[{value:`AZ`,label:`Arizona`},{value:`CA`,label:`California`},{value:`CO`,label:`Colorado`},{value:`FL`,label:`Florida`},{value:`NV`,label:`Nevada`},{value:`TX`,label:`Texas`},{value:`WA`,label:`Washington`}],L=A(),R=({initial:e={lobs:[],states:[]},isClearable:t,stateOptions:n=I,topSlot:r})=>{let[i,a]=(0,ve.useState)(e);return(0,O.jsx)(`div`,{className:`p-4`,children:(0,O.jsxs)(D.Root,{filters:i,topSlot:r,onFiltersChange:e=>{L(e),a(e)},children:[(0,O.jsx)(D.MultipleCheckbox,{name:`lobs`,label:`Line of business`,options:be,isClearable:t}),(0,O.jsx)(D.MultipleCheckboxSyncSearch,{name:`states`,label:`State`,options:n})]})})},z=async e=>(await M.click(P(e).getByRole(`button`,{name:/^Filters/})),P(await j.findByRole(`dialog`,{name:`Filters`}))),B={render:()=>(0,O.jsx)(R,{})},V={render:()=>(0,O.jsx)(R,{isClearable:!0,initial:{lobs:[`home`,`auto`],states:[`CA`]}})},xe=new Promise(()=>{}),H={render:()=>(0,O.jsx)(R,{stateOptions:xe})},U=e=>(0,O.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,O.jsx)(c,{type:`button`,variant:`secondary`,size:`sm`,onClick:()=>e.setFilters({lobs:[`umbrella`],states:[`WA`]}),children:`Northwest umbrella`}),(0,O.jsx)(c,{type:`button`,variant:`secondary`,size:`sm`,onClick:e.clearFilters,children:`Reset`})]}),W={render:()=>(0,O.jsx)(R,{topSlot:U})},G={tags:F,render:()=>(0,O.jsx)(R,{initial:{lobs:[],states:[],searchText:`acme`,page:2}}),play:async({canvasElement:e})=>{L.mockClear();let t=P(e).getByRole(`button`,{name:/^Filters/});await k(t).toHaveAttribute(`data-count`,`0`);let n=await z(e);await k(n.getByRole(`group`,{name:`Line of business`})).toBeInTheDocument(),await M.click(n.getByRole(`checkbox`,{name:`Home`})),await M.click(n.getByRole(`checkbox`,{name:`Texas`})),await k(t).toHaveAttribute(`data-count`,`0`),await k(L).not.toHaveBeenCalled(),await M.click(n.getByRole(`button`,{name:`Apply filters (2)`})),await k(L).toHaveBeenCalledWith({lobs:[`home`],states:[`TX`],searchText:`acme`,page:2}),await N(()=>k(j.queryByRole(`dialog`)).not.toBeInTheDocument()),await k(t).toHaveAttribute(`data-count`,`2`),await k(t).toHaveAccessibleName(`Filters, 2 applied`),await k(t).toHaveFocus()}},K={tags:F,render:()=>(0,O.jsx)(R,{initial:{lobs:[`auto`],states:[]}}),play:async({canvasElement:e})=>{L.mockClear();let t=await z(e);await k(t.getByRole(`checkbox`,{name:`Auto`})).toBeChecked(),await M.click(t.getByRole(`checkbox`,{name:`Auto`})),await M.click(t.getByRole(`checkbox`,{name:`Home`})),await M.click(t.getByRole(`button`,{name:`Close`})),await N(()=>k(j.queryByRole(`dialog`)).not.toBeInTheDocument()),t=await z(e),await k(t.getByRole(`checkbox`,{name:`Auto`})).toBeChecked(),await k(t.getByRole(`checkbox`,{name:`Home`})).not.toBeChecked(),await k(L).not.toHaveBeenCalled()}},q={tags:F,render:()=>(0,O.jsx)(R,{isClearable:!0,initial:{lobs:[`home`,`auto`],states:[`CA`],appointed:!0,searchText:`acme`}}),play:async({canvasElement:e})=>{L.mockClear();let t=P(e).getByRole(`button`,{name:/^Filters/});await k(t).toHaveAttribute(`data-count`,`4`);let n=await z(e);await M.click(n.getByRole(`button`,{name:`Clear filter`})),await k(n.getByRole(`checkbox`,{name:`Home`})).not.toBeChecked(),await k(n.getByRole(`checkbox`,{name:`California`})).toBeChecked(),await k(n.getByRole(`button`,{name:`Apply filters (2)`})).toBeInTheDocument(),await M.click(n.getByRole(`button`,{name:`Clear all`})),await k(n.getByRole(`checkbox`,{name:`California`})).not.toBeChecked(),await M.click(n.getByRole(`button`,{name:`Apply filters`})),await k(L).toHaveBeenCalledWith({lobs:[],states:[],appointed:null,searchText:`acme`}),await k(t).toHaveAttribute(`data-count`,`0`)}},J={tags:F,render:()=>(0,O.jsx)(R,{}),play:async({canvasElement:e})=>{L.mockClear();let t=await z(e),n=t.getByRole(`searchbox`,{name:`Search State`});await M.click(t.getByRole(`checkbox`,{name:`Arizona`}));let r=document.querySelector(`[data-slot="filters-search-list"]`);r.scrollTop=r.scrollHeight,await k(r.scrollTop).toBeGreaterThan(0),await M.type(n,`a`),await k(r.scrollTop).toBe(0),await M.clear(n),await M.type(n,`co`),await k(t.getByRole(`checkbox`,{name:`Colorado`})).toBeInTheDocument(),await k(t.queryByRole(`checkbox`,{name:`Arizona`})).not.toBeInTheDocument(),await M.click(t.getByRole(`checkbox`,{name:`Colorado`})),await M.type(n,`x`),await k(t.getByText(`No results`)).toBeInTheDocument(),await M.click(t.getByRole(`button`,{name:`Clear State search`})),await k(t.getByRole(`checkbox`,{name:`Arizona`})).toBeChecked(),await M.click(t.getByRole(`button`,{name:`Apply filters (2)`})),await k(L).toHaveBeenCalledWith({lobs:[],states:[`AZ`,`CO`]})}},Y=()=>{},X={tags:F,render:()=>(0,O.jsx)(R,{stateOptions:new Promise(e=>{Y=e})}),play:async({canvasElement:e})=>{await z(e);let t=P(j.getByRole(`dialog`));await k(t.getByRole(`checkbox`,{name:`Home`})).toBeInTheDocument(),await k(j.getByRole(`dialog`).querySelector(`[data-slot=filters-loading]`)).not.toBeNull(),Y(I),await k(await t.findByRole(`checkbox`,{name:`Texas`})).toBeInTheDocument()}},Z=Promise.reject(Error(`Network error`)),Z.catch(()=>{}),Q={tags:F,render:()=>(0,O.jsx)(R,{stateOptions:Z}),play:async({canvasElement:e})=>{let t=await z(e);await k(await t.findByText(`The options could not be loaded`)).toBeInTheDocument(),await M.click(t.getByRole(`checkbox`,{name:`Home`})),await k(t.getByRole(`button`,{name:`Apply filters (1)`})).toBeInTheDocument()}},$={tags:F,render:()=>(0,O.jsx)(R,{topSlot:U}),play:async({canvasElement:e})=>{L.mockClear();let t=await z(e);await M.click(t.getByRole(`button`,{name:`Northwest umbrella`})),await k(t.getByRole(`checkbox`,{name:`Umbrella`})).toBeChecked(),await k(t.getByRole(`checkbox`,{name:`Washington`})).toBeChecked(),await M.click(t.getByRole(`button`,{name:`Reset`})),await k(t.getByRole(`checkbox`,{name:`Umbrella`})).not.toBeChecked(),await M.click(t.getByRole(`checkbox`,{name:`Auto`})),await M.click(t.getByRole(`button`,{name:`Apply filters (1)`})),await k(L).toHaveBeenCalledWith({lobs:[`auto`],states:[]})}},Se=[`Default`,`WithAppliedFilters`,`LoadingOptions`,`WithTopSlot`,`AppliesTheDraft`,`DropsTheDraftOnClose`,`Clears`,`SearchesTheOptions`,`LoadsTheOptions`,`FailsToLoadTheOptions`,`TopSlotEditsTheDraft`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => <CarrierList />
}`,...B.parameters?.docs?.source},description:{story:`A list page's filters: a checkbox filter and a searchable one for a long
list. Open the modal, check some options and apply them.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => <CarrierList isClearable initial={{
    lobs: ['home', 'auto'],
    states: ['CA']
  }} />
}`,...V.parameters?.docs?.source},description:{story:'With values applied, the trigger counts them in a badge and the modal opens\non them. `isClearable` adds a "Clear filter" link under a filter.',...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => <CarrierList stateOptions={pendingStates} />
}`,...H.parameters?.docs?.source},description:{story:`Options passed as a promise show rows of skeleton until it resolves.`,...H.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => <CarrierList topSlot={presets} />
}`,...W.parameters?.docs?.source},description:{story:"`topSlot` renders above the filters and reads and writes the draft, here as\ntwo presets: what one sets shows in the filters at once.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <CarrierList initial={{
    lobs: [],
    states: [],
    searchText: 'acme',
    page: 2
  }} />,
  play: async ({
    canvasElement
  }) => {
    onFiltersChange.mockClear();
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', {
      name: /^Filters/
    });
    await expect(trigger).toHaveAttribute('data-count', '0');
    const dialog = await openFilters(canvasElement);
    await expect(dialog.getByRole('group', {
      name: 'Line of business'
    })).toBeInTheDocument();
    await userEvent.click(dialog.getByRole('checkbox', {
      name: 'Home'
    }));
    await userEvent.click(dialog.getByRole('checkbox', {
      name: 'Texas'
    }));
    await expect(trigger).toHaveAttribute('data-count', '0');
    await expect(onFiltersChange).not.toHaveBeenCalled();
    await userEvent.click(dialog.getByRole('button', {
      name: 'Apply filters (2)'
    }));
    await expect(onFiltersChange).toHaveBeenCalledWith({
      lobs: ['home'],
      states: ['TX'],
      searchText: 'acme',
      page: 2
    });
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(trigger).toHaveAttribute('data-count', '2');
    await expect(trigger).toHaveAccessibleName('Filters, 2 applied');
    await expect(trigger).toHaveFocus();
  }
}`,...G.parameters?.docs?.source},description:{story:`Nothing reaches the page until "Apply filters", which sends the whole draft,
keeps the page's own keys, closes the modal and puts the count on the
trigger.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <CarrierList initial={{
    lobs: ['auto'],
    states: []
  }} />,
  play: async ({
    canvasElement
  }) => {
    onFiltersChange.mockClear();
    let dialog = await openFilters(canvasElement);
    await expect(dialog.getByRole('checkbox', {
      name: 'Auto'
    })).toBeChecked();
    await userEvent.click(dialog.getByRole('checkbox', {
      name: 'Auto'
    }));
    await userEvent.click(dialog.getByRole('checkbox', {
      name: 'Home'
    }));
    await userEvent.click(dialog.getByRole('button', {
      name: 'Close'
    }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    dialog = await openFilters(canvasElement);
    await expect(dialog.getByRole('checkbox', {
      name: 'Auto'
    })).toBeChecked();
    await expect(dialog.getByRole('checkbox', {
      name: 'Home'
    })).not.toBeChecked();
    await expect(onFiltersChange).not.toHaveBeenCalled();
  }
}`,...K.parameters?.docs?.source},description:{story:`Closing the modal without applying drops the draft: it opens again on the applied values.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <CarrierList isClearable initial={{
    lobs: ['home', 'auto'],
    states: ['CA'],
    appointed: true,
    searchText: 'acme'
  }} />,
  play: async ({
    canvasElement
  }) => {
    onFiltersChange.mockClear();
    const trigger = within(canvasElement).getByRole('button', {
      name: /^Filters/
    });
    await expect(trigger).toHaveAttribute('data-count', '4');
    const dialog = await openFilters(canvasElement);
    await userEvent.click(dialog.getByRole('button', {
      name: 'Clear filter'
    }));
    await expect(dialog.getByRole('checkbox', {
      name: 'Home'
    })).not.toBeChecked();
    await expect(dialog.getByRole('checkbox', {
      name: 'California'
    })).toBeChecked();
    await expect(dialog.getByRole('button', {
      name: 'Apply filters (2)'
    })).toBeInTheDocument();
    await userEvent.click(dialog.getByRole('button', {
      name: 'Clear all'
    }));
    await expect(dialog.getByRole('checkbox', {
      name: 'California'
    })).not.toBeChecked();
    await userEvent.click(dialog.getByRole('button', {
      name: 'Apply filters'
    }));
    await expect(onFiltersChange).toHaveBeenCalledWith({
      lobs: [],
      states: [],
      appointed: null,
      searchText: 'acme'
    });
    await expect(trigger).toHaveAttribute('data-count', '0');
  }
}`,...q.parameters?.docs?.source},description:{story:`"Clear all" empties every filter in the draft and keeps the page's own keys;
"Clear filter" empties one.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <CarrierList />,
  play: async ({
    canvasElement
  }) => {
    onFiltersChange.mockClear();
    const dialog = await openFilters(canvasElement);
    const search = dialog.getByRole('searchbox', {
      name: 'Search State'
    });
    await userEvent.click(dialog.getByRole('checkbox', {
      name: 'Arizona'
    }));
    const list = document.querySelector<HTMLElement>('[data-slot="filters-search-list"]')!;
    list.scrollTop = list.scrollHeight;
    await expect(list.scrollTop).toBeGreaterThan(0);
    // Every state has an "a", so the list stays as long and only the search can scroll it back.
    await userEvent.type(search, 'a');
    await expect(list.scrollTop).toBe(0);
    await userEvent.clear(search);
    await userEvent.type(search, 'co');
    await expect(dialog.getByRole('checkbox', {
      name: 'Colorado'
    })).toBeInTheDocument();
    await expect(dialog.queryByRole('checkbox', {
      name: 'Arizona'
    })).not.toBeInTheDocument();
    await userEvent.click(dialog.getByRole('checkbox', {
      name: 'Colorado'
    }));
    await userEvent.type(search, 'x');
    await expect(dialog.getByText('No results')).toBeInTheDocument();
    await userEvent.click(dialog.getByRole('button', {
      name: 'Clear State search'
    }));
    await expect(dialog.getByRole('checkbox', {
      name: 'Arizona'
    })).toBeChecked();
    await userEvent.click(dialog.getByRole('button', {
      name: 'Apply filters (2)'
    }));
    await expect(onFiltersChange).toHaveBeenCalledWith({
      lobs: [],
      states: ['AZ', 'CO']
    });
  }
}`,...J.parameters?.docs?.source},description:{story:`The search narrows the options shown; an option checked and searched out of
view stays checked, and a search with no match says so.`,...J.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <CarrierList stateOptions={new Promise<FiltersOption[]>(resolve => {
    resolveStates = resolve;
  })} />,
  play: async ({
    canvasElement
  }) => {
    await openFilters(canvasElement);
    const dialog = within(screen.getByRole('dialog'));
    await expect(dialog.getByRole('checkbox', {
      name: 'Home'
    })).toBeInTheDocument();
    await expect(screen.getByRole('dialog').querySelector('[data-slot=filters-loading]')).not.toBeNull();
    resolveStates(states);
    await expect(await dialog.findByRole('checkbox', {
      name: 'Texas'
    })).toBeInTheDocument();
  }
}`,...X.parameters?.docs?.source},description:{story:`Options passed as a promise show a skeleton until it resolves.`,...X.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <CarrierList stateOptions={failingStates} />,
  play: async ({
    canvasElement
  }) => {
    const dialog = await openFilters(canvasElement);
    await expect(await dialog.findByText('The options could not be loaded')).toBeInTheDocument();
    await userEvent.click(dialog.getByRole('checkbox', {
      name: 'Home'
    }));
    await expect(dialog.getByRole('button', {
      name: 'Apply filters (1)'
    })).toBeInTheDocument();
  }
}`,...Q.parameters?.docs?.source},description:{story:`Options whose promise rejects leave a line in their filter; the rest of the modal works.`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <CarrierList topSlot={presets} />,
  play: async ({
    canvasElement
  }) => {
    onFiltersChange.mockClear();
    const dialog = await openFilters(canvasElement);
    await userEvent.click(dialog.getByRole('button', {
      name: 'Northwest umbrella'
    }));
    await expect(dialog.getByRole('checkbox', {
      name: 'Umbrella'
    })).toBeChecked();
    await expect(dialog.getByRole('checkbox', {
      name: 'Washington'
    })).toBeChecked();
    await userEvent.click(dialog.getByRole('button', {
      name: 'Reset'
    }));
    await expect(dialog.getByRole('checkbox', {
      name: 'Umbrella'
    })).not.toBeChecked();
    await userEvent.click(dialog.getByRole('checkbox', {
      name: 'Auto'
    }));
    await userEvent.click(dialog.getByRole('button', {
      name: 'Apply filters (1)'
    }));
    await expect(onFiltersChange).toHaveBeenCalledWith({
      lobs: ['auto'],
      states: []
    });
  }
}`,...$.parameters?.docs?.source},description:{story:'What the `topSlot` sets or clears lands in the draft, and "Apply filters" sends it.',...$.parameters?.docs?.description}}}})))()}Ce();export{G as AppliesTheDraft,q as Clears,B as Default,K as DropsTheDraftOnClose,Q as FailsToLoadTheOptions,H as LoadingOptions,X as LoadsTheOptions,J as SearchesTheOptions,$ as TopSlotEditsTheDraft,V as WithAppliedFilters,W as WithTopSlot,Se as __namedExportsOrder,ye as default};