import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t}from"./iframe-ST2LV1ld.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,t as i}from"./createLucideIcon-rJTzFxgF.js";import{n as a,t as o}from"./select-BA1tFNjH.js";import{i as s,n as c,r as l,t as u}from"./dist-CgtA2B5b.js";import{n as ee,t as d}from"./button-Bz82Cv-0.js";import{n as te,t as ne}from"./skeleton-CqlDRNUm.js";import{n as re,t as f}from"./modal-EKT8KiCA.js";import{n as ie,t as ae}from"./checkbox-group-C7FN9mxe.js";import{n as oe,t as se}from"./input-search-BKc1NIBh.js";var ce,le;function ue(){return(ue=e((()=>{r(),ce={name:`list-filter`,size:24,node:[[`path`,{d:`M2 5h20`,key:`1fs1ex`}],[`path`,{d:`M6 12h12`,key:`8npq4p`}],[`path`,{d:`M9 19h6`,key:`456am0`}]]},ce.node,le=i(ce)})))()}var p,m,h,g,_,de,fe,pe,me,v,he,ge,_e,ve,ye,y,be,xe,Se,Ce,we,Te,Ee,De,b,x,Oe,S;function ke(){return(ke=e((()=>{p=t(),ue(),u(),s(),ee(),ie(),oe(),re(),a(),te(),m=n(),h=c({slots:{trigger:[`data-count:not-data-[count=0]:relative`,`data-count:not-data-[count=0]:border-2`,`data-count:not-data-[count=0]:border-border-default-base-inverse-secondary`,`data-count:not-data-[count=0]:before:absolute`,`data-count:not-data-[count=0]:before:-top-2`,`data-count:not-data-[count=0]:before:-right-2`,`data-count:not-data-[count=0]:before:flex`,`data-count:not-data-[count=0]:before:h-5`,`data-count:not-data-[count=0]:before:min-w-5`,`data-count:not-data-[count=0]:before:items-center`,`data-count:not-data-[count=0]:before:justify-center`,`data-count:not-data-[count=0]:before:rounded-full`,`data-count:not-data-[count=0]:before:border-2`,`data-count:not-data-[count=0]:before:border-bg-default-base-primary`,`data-count:not-data-[count=0]:before:bg-bg-default-base-inverse-tertiary`,`data-count:not-data-[count=0]:before:px-1`,`data-count:not-data-[count=0]:before:text-2xs`,`data-count:not-data-[count=0]:before:font-semibold`,`data-count:not-data-[count=0]:before:text-text-default-base-inverse-primary`,`data-count:not-data-[count=0]:before:content-[attr(data-count)]`],content:`gap-0 py-0`,form:`contents`,title:`grid grid-cols-[1fr_auto] gap-3 border-b border-border-default-base-primary p-3 pl-14 text-center text-sm leading-5.5`,body:`my-0 flex min-h-0 flex-1 flex-col gap-6 px-6 py-8`,footer:`justify-between border-t border-border-default-base-primary px-6 py-4`,group:`flex flex-col gap-3`,controls:`flex w-full flex-col items-start gap-4`,label:`text-sm font-semibold text-text-default-base-primary`,options:`w-full`,select:`w-full`,searchList:`h-33 w-full overflow-y-auto rounded-md border border-border-default-neutral-primary p-2`,empty:`text-sm text-text-default-base-secondary`,loading:`flex w-full flex-col gap-2`,loadingRow:`flex h-6 items-center gap-3`,loadingControl:`flex size-6 items-center justify-center`}}),g=h(),_=new Set([`searchText`,`searchTerm`,`offset`,`limit`,`page`,`pageSize`,`field`,`direction`]),de=e=>Array.isArray(e)&&e.length===3&&e[2]===`range`,fe=e=>e!=null&&e!==``,pe=e=>typeof e==`object`&&!!e&&`start`in e&&`end`in e&&(fe(e.start)||fe(e.end)),me=e=>de(e)||pe(e)?1:Array.isArray(e)?e.length:typeof e==`string`?e===``?0:1:+(e===!0||typeof e==`number`),v=e=>Object.entries(e).reduce((e,[t,n])=>_.has(t)?e:e+me(n),0),he=e=>typeof e==`string`?``:Array.isArray(e)&&!de(e)?[]:null,ge=e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e,_.has(e)?t:he(t)])),_e=e=>Object.fromEntries(Object.entries(e).filter(([e])=>!_.has(e))),ve=(0,p.createContext)(null),ye=e=>{let t=(0,p.use)(ve);if(!t)throw Error(`${e} must be rendered inside a Filters.Root`);return t},y=({filters:e,onFiltersChange:t,topSlot:n,children:r})=>{let[i,a]=(0,p.useState)(!1),o=v(e);return(0,m.jsxs)(f.Root,{open:i,onOpenChange:a,children:[(0,m.jsx)(f.Trigger,{asChild:!0,children:(0,m.jsxs)(d,{variant:`ghost`,size:`sm`,"data-slot":`filters-trigger`,"data-count":o,"aria-label":o>0?`Filters, ${o} applied`:void 0,className:g.trigger(),children:[(0,m.jsx)(le,{}),`Filters`]})}),(0,m.jsxs)(f.Content,{className:g.content(),onEscapeKeyDown:e=>{be(e.target)&&e.preventDefault()},children:[(0,m.jsx)(f.Title,{className:g.title(),children:`Filters`}),(0,m.jsx)(xe,{filters:e,topSlot:n,onApply:e=>{t(e),a(!1)},children:r})]})]})},y.displayName=`Filters.Root`,be=e=>e instanceof HTMLInputElement&&e.type===`search`&&e.value!==``,xe=({filters:e,topSlot:t,onApply:n,children:r})=>{let[i,a]=(0,p.useState)(e),o=(0,p.useRef)(e),s=e=>{o.current=e(o.current),a(o.current)},c=()=>s(e=>ge(e)),l=v(i);return(0,m.jsx)(ve,{value:{values:i,setValue:(e,t)=>s(n=>({...n,[e]:t}))},children:(0,m.jsxs)(`form`,{noValidate:!0,className:g.form(),onSubmit:e=>{e.preventDefault(),e.stopPropagation(),n(_e(i))},children:[(0,m.jsxs)(f.Body,{"data-slot":`filters-body`,className:g.body(),children:[t?.({getFilters:()=>o.current,setFilters:e=>s(t=>({...t,...e})),clearFilters:c}),r]}),(0,m.jsxs)(f.Footer,{"data-slot":`filters-footer`,className:g.footer(),children:[(0,m.jsx)(d,{type:`button`,variant:`ghost`,size:`md`,onClick:c,children:`Clear all`}),(0,m.jsx)(d,{type:`submit`,size:`md`,children:l>0?`Apply filters (${l})`:`Apply filters`})]})]})})},Se=({label:e,labelId:t,onClear:n,children:r})=>(0,m.jsxs)(`div`,{"data-slot":`filters-group`,className:g.group(),children:[(0,m.jsx)(`h3`,{id:t,className:g.label(),children:e}),(0,m.jsxs)(`div`,{className:g.controls(),children:[r,n&&(0,m.jsx)(d,{type:`button`,variant:`link`,onClick:n,children:`Clear filter`})]})]}),Ce=class extends p.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}render(){return this.state.failed?(0,m.jsx)(`p`,{className:g.empty(),children:`The options could not be loaded`}):this.props.children}},we=[`w-28`,`w-36`,`w-24`,`w-32`,`w-28`],Te=({rows:e})=>(0,m.jsx)(`div`,{"data-slot":`filters-loading`,className:g.loading(),children:we.slice(0,e).map((e,t)=>(0,m.jsxs)(`div`,{className:g.loadingRow(),children:[(0,m.jsx)(`span`,{className:g.loadingControl(),children:(0,m.jsx)(ne,{className:`size-4`})}),(0,m.jsx)(ne,{className:l(`h-4`,e)})]},t))}),Ee=({options:e,query:t,filter:n,labelId:r,value:i,onValueChange:a})=>{let o=e instanceof Promise?(0,p.use)(e):e,s=new Map([...i,...o.map(e=>e.value)].map(e=>[String(e),e])),c=t===void 0?o:n?n(t):o.filter(e=>e.label.toLowerCase().includes(t.toLowerCase()));return c.length===0?(0,m.jsx)(`p`,{className:g.empty(),children:`No results`}):(0,m.jsx)(ae.Root,{"aria-labelledby":r,value:i.map(String),onValueChange:e=>a(e.map(e=>s.get(e)??e)),className:g.options(),children:c.map(e=>(0,m.jsx)(ae.Item,{value:String(e.value),children:e.label},e.value))})},De=(e,t)=>{let{values:n,setValue:r}=ye(t),i=n[e];return{value:Array.isArray(i)?i:[],setValue:t=>r(e,t)}},b=({name:e,label:t,options:n,isClearable:r=!1})=>{let i=(0,p.useId)(),{value:a,setValue:o}=De(e,`Filters.MultipleCheckbox`);return(0,m.jsx)(Se,{label:t,labelId:i,onClear:r?()=>o([]):void 0,children:(0,m.jsx)(Ce,{children:(0,m.jsx)(p.Suspense,{fallback:(0,m.jsx)(Te,{rows:3}),children:(0,m.jsx)(Ee,{options:n,labelId:i,value:a,onValueChange:o})})})})},b.displayName=`Filters.MultipleCheckbox`,x=({name:e,label:t,options:n,isClearable:r=!1,onSearch:i})=>{let a=(0,p.useId)(),[o,s]=(0,p.useState)(``),c=(0,p.useRef)(null),{value:l,setValue:u}=De(e,`Filters.MultipleCheckboxSyncSearch`);return(0,m.jsxs)(Se,{label:t,labelId:a,onClear:r?()=>u([]):void 0,children:[(0,m.jsx)(se,{"aria-label":`Search ${t}`,clearLabel:`Clear ${t} search`,size:`sm`,value:o,onChange:e=>{s(e.target.value),c.current?.scrollTo(0,0)},onKeyDown:e=>{e.key===`Escape`&&s(``)},className:`w-full`}),(0,m.jsx)(`div`,{ref:c,"data-slot":`filters-search-list`,className:g.searchList(),children:(0,m.jsx)(Ce,{children:(0,m.jsx)(p.Suspense,{fallback:(0,m.jsx)(Te,{rows:5}),children:(0,m.jsx)(Ee,{options:n,query:o,filter:i,labelId:a,value:l,onValueChange:u})})})})]})},x.displayName=`Filters.MultipleCheckboxSyncSearch`,Oe=`__filters-empty__`,S=({name:e,label:t,options:n,emptyOption:r,placeholder:i,isClearable:a=!1})=>{let s=(0,p.useId)(),{values:c,setValue:l}=ye(`Filters.Select`),u=c[e],ee=typeof u==`string`&&u!==``?u:r?Oe:``;return(0,m.jsx)(Se,{label:t,labelId:s,onClear:a?()=>l(e,``):void 0,children:(0,m.jsxs)(o.Root,{value:ee,onValueChange:t=>l(e,t===Oe?``:t),children:[(0,m.jsx)(o.Trigger,{"aria-labelledby":s,placeholder:i,className:g.select()}),(0,m.jsxs)(o.Content,{children:[r&&(0,m.jsx)(o.Item,{value:Oe,children:r}),n.map(e=>(0,m.jsx)(o.Item,{value:String(e.value),children:e.label},e.value))]})]})})},S.displayName=`Filters.Select`;try{h.displayName=`filtersRecipe`,h.__docgenInfo={description:``,displayName:`filtersRecipe`,filePath:`/home/runner/work/design-system/design-system/src/filters/filters.tsx`,methods:[],props:{class:{defaultValue:null,declarations:[{fileName:`design-system/node_modules/.pnpm/tailwind-variants@4.1.0/node_modules/tailwind-variants/dist/types-CQw5YZqM.d.ts`,name:`TypeLiteral`},{fileName:`design-system/node_modules/.pnpm/tailwind-variants@4.1.0/node_modules/tailwind-variants/dist/types-CQw5YZqM.d.ts`,name:`TypeLiteral`}],description:``,name:`class`,required:!1,tags:{},type:{name:`ClassNameValue`}},className:{defaultValue:null,declarations:[{fileName:`design-system/node_modules/.pnpm/tailwind-variants@4.1.0/node_modules/tailwind-variants/dist/types-CQw5YZqM.d.ts`,name:`TypeLiteral`},{fileName:`design-system/node_modules/.pnpm/tailwind-variants@4.1.0/node_modules/tailwind-variants/dist/types-CQw5YZqM.d.ts`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`ClassNameValue`}}},tags:{}}}catch{}try{v.displayName=`countFilters`,v.__docgenInfo={description:"Every checked option counts once; a range, a `true`, a number or a text count once each. Exported\nfor the tests only: the package does not expose it.",displayName:`countFilters`,filePath:`/home/runner/work/design-system/design-system/src/filters/filters.tsx`,methods:[],props:{},tags:{}}}catch{}try{y.displayName=`Filters.Root`,y.__docgenInfo={description:'Filters for a list page: a "Filters" button that opens a modal with the\nfilters a page passes as children. The modal edits a draft of `filters`:\n"Apply filters" sends the whole draft to `onFiltersChange` and closes it,\n"Clear all" empties every filter, and closing it any other way drops the\ndraft. The button shows how many values are applied in a badge.\n\nPass the filters type as the generic, `<Filters.Root<CarrierFilters>>`, and\nthe same type to each filter, so `name` only takes the keys that fit it.',displayName:`Filters.Root`,filePath:`/home/runner/work/design-system/design-system/src/filters/filters.tsx`,methods:[],props:{filters:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"The applied values. The modal starts from them each time it opens, and the\ntrigger's badge counts them. The page's own query and paging keys\n(`searchText`, `page`, `limit`…) may stay in: they are not counted, and\n\"Clear all\" keeps them.",name:`filters`,required:!0,tags:{},type:{name:`Partial<Search>`}},onFiltersChange:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"Receives the draft's filters when \"Apply filters\" is pressed, then the\nmodal closes. The page's query and paging keys are left out, so merge the\nvalues into the page's state instead of replacing it. \"Clear all\" empties\na `string` key to `''` and a list to `[]`, but any other key to `null`,\nwhatever its type says, as nuqs drops a `null` from the URL.",name:`onFiltersChange`,required:!0,tags:{},type:{name:`(filters: Partial<Search>) => void`}},topSlot:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`Content rendered above the filters, handed the draft to read and write.`,name:`topSlot`,required:!1,tags:{},type:{name:`((api: FiltersTopSlotApi<Search>) => ReactNode) | undefined`}},children:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"The filters: `Filters.MultipleCheckbox`, `Filters.MultipleCheckboxSyncSearch` and `Filters.Select`.",name:`children`,required:!0,tags:{},type:{name:`ReactNode`}}},tags:{summary:`Modal of filters for a list page, applied together`,example:`\`\`\`tsx
import { Filters } from '@agentero/design-system/filters';

type CarrierFilters = { states: string[]; lobs: string[]; searchText: string };

<Filters.Root<CarrierFilters> filters={filters} onFiltersChange={setFilters}>
  <Filters.MultipleCheckbox<CarrierFilters> name="lobs" label="Line of business" options={lobs} />
  <Filters.MultipleCheckboxSyncSearch<CarrierFilters> name="states" label="State" options={states} />
</Filters.Root>
\`\`\``,dataAttribute:`{number} data-count - On the trigger: how many values are applied`}}}catch{}try{b.displayName=`Filters.MultipleCheckbox`,b.__docgenInfo={description:"One filter of a `Filters.Root`: a heading and a checkbox per option, editing\na `string[]` or `number[]` key of the filters. Each checked option counts once in the\ntrigger's badge.",displayName:`Filters.MultipleCheckbox`,filePath:`/home/runner/work/design-system/design-system/src/filters/filters.tsx`,methods:[],props:{name:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"The key of the filters it edits, one holding a `string[]` or a `number[]`.",name:`name`,required:!0,tags:{},type:{name:`string`}},label:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`Heading of the filter, and the name of its checkbox group.`,name:`label`,required:!0,tags:{},type:{name:`string`}},options:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`The options, or a promise of them: the filter shows a skeleton until it
resolves, and a line saying the options could not be loaded if it rejects.`,name:`options`,required:!0,tags:{},type:{name:`FiltersOption[] | Promise<FiltersOption[]>`}},isClearable:{defaultValue:{value:`false`},declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:'Adds a "Clear filter" link under the options. Defaults to `false`.',name:`isClearable`,required:!1,tags:{},type:{name:`boolean | undefined`}}},tags:{summary:`Checkbox filter editing a string array key`}}}catch{}try{x.displayName=`Filters.MultipleCheckboxSyncSearch`,x.__docgenInfo={description:`\`Filters.MultipleCheckbox\` for a long list: a search field above the
options, which scroll in a fixed height. The search narrows what is shown
only; an option checked and then searched out of view stays checked.`,displayName:`Filters.MultipleCheckboxSyncSearch`,filePath:`/home/runner/work/design-system/design-system/src/filters/filters.tsx`,methods:[],props:{name:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"The key of the filters it edits, one holding a `string[]` or a `number[]`.",name:`name`,required:!0,tags:{},type:{name:`string`}},label:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`Heading of the filter, and the name of its checkbox group.`,name:`label`,required:!0,tags:{},type:{name:`string`}},options:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`The options, or a promise of them: the filter shows a skeleton until it
resolves, and a line saying the options could not be loaded if it rejects.`,name:`options`,required:!0,tags:{},type:{name:`FiltersOption[] | Promise<FiltersOption[]>`}},isClearable:{defaultValue:{value:`false`},declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:'Adds a "Clear filter" link under the options. Defaults to `false`.',name:`isClearable`,required:!1,tags:{},type:{name:`boolean | undefined`}},onSearch:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`Returns the options to show for the text typed. Defaults to the options
whose label contains it, case ignored.`,name:`onSearch`,required:!1,tags:{},type:{name:`((query: string) => FiltersOption[]) | undefined`}}},tags:{summary:`Checkbox filter with a search field, for long lists`}}}catch{}try{S.displayName=`Filters.Select`,S.__docgenInfo={description:"One filter of a `Filters.Root` picking a single option: a heading and a\nselect, editing a `string` key of the filters. Emptied, the key is `''`.\nA picked option counts once in the trigger's badge.",displayName:`Filters.Select`,filePath:`/home/runner/work/design-system/design-system/src/filters/filters.tsx`,methods:[],props:{name:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"The key of the filters it edits, one holding a `string`.",name:`name`,required:!0,tags:{},type:{name:`string`}},label:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`Heading of the filter, and the name of its select.`,name:`label`,required:!0,tags:{},type:{name:`string`}},options:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"The options. A `value` cannot be `''`: an empty filter is `emptyOption` or the placeholder.",name:`options`,required:!0,tags:{},type:{name:`FiltersOption[]`}},emptyOption:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`Label of a first option that empties the filter, such as "All carriers".
Without it, an empty filter shows \`placeholder\` and only "Clear filter" or
"Clear all" empty it.`,name:`emptyOption`,required:!1,tags:{},type:{name:`string | undefined`}},placeholder:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"Shown while the filter is empty and there is no `emptyOption`.",name:`placeholder`,required:!1,tags:{},type:{name:`string | undefined`}},isClearable:{defaultValue:{value:`false`},declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:'Adds a "Clear filter" link under the select. Defaults to `false`.',name:`isClearable`,required:!1,tags:{},type:{name:`boolean | undefined`}}},tags:{summary:`Select filter editing a string key`}}}catch{}})))()}var C;function Ae(){return(Ae=e((()=>{ke(),C={Root:y,MultipleCheckbox:b,MultipleCheckboxSyncSearch:x,Select:S}})))()}var je,w,T,E,D,O,k,A,Me,j,Ne,Pe,Fe,M,N,P,F,I,Ie,L,Le,R,z,B,V,H,Re,U,ze,W,G,K,q,Be,J,Y,X,Z,Ve,Q,He,$,Ue;function We(){return(We=e((()=>{je=t(),Ae(),ee(),w=n(),{expect:T,fn:E,screen:D,userEvent:O,waitFor:k,within:A}=__STORYBOOK_MODULE_TEST__,Me={title:`Components/Filters`,component:C.Root,subcomponents:{"Filters.MultipleCheckbox":C.MultipleCheckbox,"Filters.MultipleCheckboxSyncSearch":C.MultipleCheckboxSyncSearch,"Filters.Select":C.Select},tags:[`autodocs`],argTypes:{filters:{control:!1},topSlot:{control:!1},children:{control:!1}},args:{filters:{},onFiltersChange:E(),children:null},parameters:{docs:{description:{component:`Filters is the "Filters" button of a list page and the modal it opens. The
modal edits a draft of the page's filters; "Apply filters" hands the draft's
filters back, and the button counts what is applied in a badge.`}}}},j=[`!dev`,`!autodocs`,`!manifest`],Ne=[{value:`home`,label:`Home`},{value:`auto`,label:`Auto`},{value:`umbrella`,label:`Umbrella`}],Pe=[{value:`AZ`,label:`Arizona`},{value:`CA`,label:`California`},{value:`CO`,label:`Colorado`},{value:`FL`,label:`Florida`},{value:`NV`,label:`Nevada`},{value:`TX`,label:`Texas`},{value:`WA`,label:`Washington`}],Fe=[{value:`7`,label:`Last 7 days`},{value:`30`,label:`Last 30 days`},{value:`90`,label:`Last 90 days`}],M=E(),N=({initial:e={lobs:[],states:[]},isClearable:t,stateOptions:n=Pe,onSearch:r,topSlot:i})=>{let[a,o]=(0,je.useState)(e);return(0,w.jsx)(`div`,{className:`p-4`,children:(0,w.jsxs)(C.Root,{filters:a,topSlot:i,onFiltersChange:e=>{M(e),o(t=>({...t,...e}))},children:[(0,w.jsx)(C.MultipleCheckbox,{name:`lobs`,label:`Line of business`,options:Ne,isClearable:t}),(0,w.jsx)(C.MultipleCheckboxSyncSearch,{name:`states`,label:`State`,options:n,onSearch:r}),(0,w.jsx)(C.Select,{name:`requested`,label:`Requested`,options:Fe,emptyOption:`Any time`})]})})},P=async e=>(await O.click(A(e).getByRole(`button`,{name:/^Filters/})),A(await D.findByRole(`dialog`,{name:`Filters`}))),F={render:()=>(0,w.jsx)(N,{})},I={render:()=>(0,w.jsx)(N,{isClearable:!0,initial:{lobs:[`home`,`auto`],states:[`CA`]}})},Ie=new Promise(()=>{}),L={render:()=>(0,w.jsx)(N,{stateOptions:Ie})},Le=e=>(0,w.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,w.jsx)(d,{type:`button`,variant:`secondary`,size:`sm`,onClick:()=>{e.clearFilters(),e.setFilters({lobs:[`umbrella`],states:[`WA`]})},children:`Northwest umbrella`}),(0,w.jsx)(d,{type:`button`,variant:`secondary`,size:`sm`,onClick:e.clearFilters,children:`Reset`})]}),R={render:()=>(0,w.jsx)(N,{topSlot:Le})},z={tags:j,render:()=>(0,w.jsx)(N,{initial:{lobs:[],states:[],searchText:`acme`,page:2}}),play:async({canvasElement:e})=>{M.mockClear();let t=A(e).getByRole(`button`,{name:/^Filters/});await T(t).toHaveAttribute(`data-count`,`0`);let n=await P(e);await T(n.getByRole(`group`,{name:`Line of business`})).toBeInTheDocument(),await O.click(n.getByRole(`checkbox`,{name:`Home`})),await O.click(n.getByRole(`checkbox`,{name:`Texas`})),await T(t).toHaveAttribute(`data-count`,`0`),await T(M).not.toHaveBeenCalled(),await O.click(n.getByRole(`button`,{name:`Apply filters (2)`})),await T(M).toHaveBeenCalledWith({lobs:[`home`],states:[`TX`]}),await k(()=>T(D.queryByRole(`dialog`)).not.toBeInTheDocument()),await T(t).toHaveAttribute(`data-count`,`2`),await T(t).toHaveAccessibleName(`Filters, 2 applied`),await T(t).toHaveFocus()}},B={tags:j,render:()=>(0,w.jsx)(N,{initial:{lobs:[`auto`],states:[]}}),play:async({canvasElement:e})=>{M.mockClear();let t=await P(e);await T(t.getByRole(`checkbox`,{name:`Auto`})).toBeChecked(),await O.click(t.getByRole(`checkbox`,{name:`Auto`})),await O.click(t.getByRole(`checkbox`,{name:`Home`})),await O.click(t.getByRole(`button`,{name:`Close`})),await k(()=>T(D.queryByRole(`dialog`)).not.toBeInTheDocument()),t=await P(e),await T(t.getByRole(`checkbox`,{name:`Auto`})).toBeChecked(),await T(t.getByRole(`checkbox`,{name:`Home`})).not.toBeChecked(),await T(M).not.toHaveBeenCalled()}},V={tags:j,render:()=>(0,w.jsx)(N,{isClearable:!0,initial:{lobs:[`home`,`auto`],states:[`CA`],requested:`30`,appointed:!0,searchText:`acme`}}),play:async({canvasElement:e})=>{M.mockClear();let t=A(e).getByRole(`button`,{name:/^Filters/});await T(t).toHaveAttribute(`data-count`,`5`);let n=await P(e);await O.click(n.getByRole(`button`,{name:`Clear filter`})),await T(n.getByRole(`checkbox`,{name:`Home`})).not.toBeChecked(),await T(n.getByRole(`checkbox`,{name:`California`})).toBeChecked(),await T(n.getByRole(`button`,{name:`Apply filters (3)`})).toBeInTheDocument(),await O.click(n.getByRole(`button`,{name:`Clear all`})),await T(n.getByRole(`checkbox`,{name:`California`})).not.toBeChecked(),await O.click(n.getByRole(`button`,{name:`Apply filters`})),await T(M).toHaveBeenCalledWith({lobs:[],states:[],requested:``,appointed:null}),await T(t).toHaveAttribute(`data-count`,`0`)}},H={tags:j,render:()=>(0,w.jsx)(N,{}),play:async({canvasElement:e})=>{M.mockClear();let t=await P(e),n=t.getByRole(`searchbox`,{name:`Search State`});await O.click(t.getByRole(`checkbox`,{name:`Arizona`}));let r=document.querySelector(`[data-slot="filters-search-list"]`);r.scrollTop=r.scrollHeight,await T(r.scrollTop).toBeGreaterThan(0),await O.type(n,`a`),await T(r.scrollTop).toBe(0),await O.clear(n),await O.type(n,`co`),await T(t.getByRole(`checkbox`,{name:`Colorado`})).toBeInTheDocument(),await T(t.queryByRole(`checkbox`,{name:`Arizona`})).not.toBeInTheDocument(),await O.click(t.getByRole(`checkbox`,{name:`Colorado`})),await O.type(n,`x`),await T(t.getByText(`No results`)).toBeInTheDocument(),await O.click(t.getByRole(`button`,{name:`Clear State search`})),await T(t.getByRole(`checkbox`,{name:`Arizona`})).toBeChecked(),await O.click(t.getByRole(`button`,{name:`Apply filters (2)`})),await T(M).toHaveBeenCalledWith({lobs:[],states:[`AZ`,`CO`]})}},Re=()=>{},U={tags:j,render:()=>(0,w.jsx)(N,{stateOptions:new Promise(e=>{Re=e})}),play:async({canvasElement:e})=>{await P(e);let t=A(D.getByRole(`dialog`));await T(t.getByRole(`checkbox`,{name:`Home`})).toBeInTheDocument(),await T(D.getByRole(`dialog`).querySelector(`[data-slot=filters-loading]`)).not.toBeNull(),Re(Pe),await T(await t.findByRole(`checkbox`,{name:`Texas`})).toBeInTheDocument()}},ze=Promise.reject(Error(`Network error`)),ze.catch(()=>{}),W={tags:j,render:()=>(0,w.jsx)(N,{stateOptions:ze}),play:async({canvasElement:e})=>{let t=await P(e);await T(await t.findByText(`The options could not be loaded`)).toBeInTheDocument(),await O.click(t.getByRole(`checkbox`,{name:`Home`})),await T(t.getByRole(`button`,{name:`Apply filters (1)`})).toBeInTheDocument()}},G={tags:j,render:()=>(0,w.jsx)(N,{onSearch:e=>Pe.filter(t=>String(t.value).toLowerCase()===e.toLowerCase())}),play:async({canvasElement:e})=>{let t=await P(e);await O.type(t.getByRole(`searchbox`,{name:`Search State`}),`nv`),await T(t.getByRole(`checkbox`,{name:`Nevada`})).toBeInTheDocument(),await T(t.queryByRole(`checkbox`,{name:`Arizona`})).not.toBeInTheDocument()}},K={tags:j,render:()=>(0,w.jsx)(N,{}),play:async({canvasElement:e})=>{M.mockClear();let t=await P(e);await O.click(t.getByRole(`checkbox`,{name:`Home`}));let n=t.getByRole(`searchbox`,{name:`Search State`});await O.type(n,`ca`),await O.keyboard(`{Escape}`),await T(n).toHaveValue(``),await T(D.getByRole(`dialog`,{name:`Filters`})).toHaveAttribute(`data-state`,`open`),await T(t.getByRole(`checkbox`,{name:`Home`})).toBeChecked(),await O.keyboard(`{Escape}`),await k(()=>T(D.queryByRole(`dialog`)).not.toBeInTheDocument()),await T(M).not.toHaveBeenCalled()}},q={tags:j,render:()=>(0,w.jsx)(N,{topSlot:Le,initial:{lobs:[`auto`],states:[`CA`]}}),play:async({canvasElement:e})=>{M.mockClear();let t=await P(e);await O.click(t.getByRole(`button`,{name:`Northwest umbrella`})),await T(t.getByRole(`checkbox`,{name:`Auto`})).not.toBeChecked(),await T(t.getByRole(`checkbox`,{name:`California`})).not.toBeChecked(),await T(t.getByRole(`checkbox`,{name:`Umbrella`})).toBeChecked(),await T(t.getByRole(`checkbox`,{name:`Washington`})).toBeChecked(),await O.click(t.getByRole(`button`,{name:`Reset`})),await T(t.getByRole(`checkbox`,{name:`Umbrella`})).not.toBeChecked(),await O.click(t.getByRole(`checkbox`,{name:`Auto`})),await O.click(t.getByRole(`button`,{name:`Apply filters (1)`})),await T(M).toHaveBeenCalledWith({lobs:[`auto`],states:[]})}},Be=e=>(0,w.jsx)(d,{type:`button`,variant:`secondary`,size:`sm`,onClick:()=>{e.clearFilters(),e.setFilters({...e.getFilters(),states:[`WA`]})},children:`Only Washington`}),J={tags:j,render:()=>(0,w.jsx)(N,{topSlot:Be,initial:{lobs:[`auto`],states:[`CA`]}}),play:async({canvasElement:e})=>{M.mockClear();let t=await P(e);await O.click(t.getByRole(`button`,{name:`Only Washington`})),await T(t.getByRole(`checkbox`,{name:`Auto`})).not.toBeChecked(),await T(t.getByRole(`checkbox`,{name:`California`})).not.toBeChecked(),await T(t.getByRole(`checkbox`,{name:`Washington`})).toBeChecked(),await O.click(t.getByRole(`button`,{name:`Apply filters (1)`})),await T(M).toHaveBeenCalledWith({lobs:[],states:[`WA`]})}},Y={tags:j,render:()=>(0,w.jsx)(N,{}),play:async({canvasElement:e})=>{M.mockClear();let t=await P(e),n=()=>t.getByRole(`combobox`,{name:`Requested`});await T(n()).toHaveTextContent(`Any time`),await O.click(n()),await O.click(await D.findByRole(`option`,{name:`Last 30 days`})),await T(n()).toHaveTextContent(`Last 30 days`),await O.click(t.getByRole(`button`,{name:`Apply filters (1)`})),await T(M).toHaveBeenLastCalledWith({lobs:[],states:[],requested:`30`}),await k(()=>T(D.queryByRole(`dialog`)).not.toBeInTheDocument()),t=await P(e),await O.click(n()),await O.click(await D.findByRole(`option`,{name:`Any time`})),await O.click(t.getByRole(`button`,{name:`Apply filters`})),await T(M).toHaveBeenLastCalledWith({lobs:[],states:[],requested:``})}},X=E(),Z={tags:j,render:()=>(0,w.jsx)(`form`,{onSubmit:e=>{e.preventDefault(),X()},children:(0,w.jsx)(N,{})}),play:async({canvasElement:e})=>{M.mockClear(),X.mockClear();let t=await P(e);await O.click(t.getByRole(`checkbox`,{name:`Home`})),await O.type(t.getByRole(`searchbox`,{name:`Search State`}),`tex{Enter}`),await T(M).toHaveBeenCalledWith({lobs:[`home`],states:[]}),await k(()=>T(D.queryByRole(`dialog`)).not.toBeInTheDocument()),await T(X).not.toHaveBeenCalled()}},Ve=E(),Q={tags:j,render:()=>(0,w.jsx)(C.Root,{filters:{statuses:[1]},onFiltersChange:Ve,children:(0,w.jsx)(C.MultipleCheckbox,{name:`statuses`,label:`Onboarding status`,options:[{value:1,label:`Approved`},{value:2,label:`Ready to quote`},{value:3,label:`Terminated`}]})}),play:async({canvasElement:e})=>{Ve.mockClear();let t=await P(e);await T(t.getByRole(`checkbox`,{name:`Approved`})).toBeChecked(),await O.click(t.getByRole(`checkbox`,{name:`Terminated`})),await O.click(t.getByRole(`button`,{name:`Apply filters (2)`})),await T(Ve).toHaveBeenCalledWith({statuses:[1,3]})}},He=E(),$={tags:j,render:()=>(0,w.jsx)(C.Root,{filters:{requested:`7`},onFiltersChange:He,children:(0,w.jsx)(C.Select,{name:`requested`,label:`Requested`,options:Fe,placeholder:`Pick a period`,isClearable:!0})}),play:async({canvasElement:e})=>{He.mockClear();let t=await P(e),n=t.getByRole(`combobox`,{name:`Requested`});await T(n).toHaveTextContent(`Last 7 days`),await O.click(t.getByRole(`button`,{name:`Clear filter`})),await T(n).toHaveTextContent(`Pick a period`),await O.click(t.getByRole(`button`,{name:`Apply filters`})),await T(He).toHaveBeenCalledWith({requested:``})}},Ue=[`Default`,`WithAppliedFilters`,`LoadingOptions`,`WithTopSlot`,`AppliesTheDraft`,`DropsTheDraftOnClose`,`Clears`,`SearchesTheOptions`,`LoadsTheOptions`,`FailsToLoadTheOptions`,`SearchesWithOnSearch`,`EscapeEmptiesTheSearchFirst`,`TopSlotEditsTheDraft`,`TopSlotReadsTheLatestDraft`,`SelectsAnOption`,`EnterApplies`,`NumberValues`,`ClearsASelect`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => <CarrierList />
}`,...F.parameters?.docs?.source},description:{story:`A list page's filters: a checkbox filter, a searchable one for a long list
and a select. Open the modal, pick some options and apply them.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => <CarrierList isClearable initial={{
    lobs: ['home', 'auto'],
    states: ['CA']
  }} />
}`,...I.parameters?.docs?.source},description:{story:'With values applied, the trigger counts them in a badge and the modal opens\non them. `isClearable` adds a "Clear filter" link under a filter.',...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => <CarrierList stateOptions={pendingStates} />
}`,...L.parameters?.docs?.source},description:{story:`Options passed as a promise show rows of skeleton until it resolves.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => <CarrierList topSlot={presets} />
}`,...R.parameters?.docs?.source},description:{story:"`topSlot` renders above the filters and reads and writes the draft, here as\ntwo presets: what one sets shows in the filters at once. A preset that\nreplaces the draft calls `clearFilters` and then `setFilters`.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
      states: ['TX']
    });
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(trigger).toHaveAttribute('data-count', '2');
    await expect(trigger).toHaveAccessibleName('Filters, 2 applied');
    await expect(trigger).toHaveFocus();
  }
}`,...z.parameters?.docs?.source},description:{story:`Nothing reaches the page until "Apply filters", which sends the draft's
filters without the page's own keys, closes the modal and puts the count on
the trigger.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source},description:{story:`Closing the modal without applying drops the draft: it opens again on the applied values.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <CarrierList isClearable initial={{
    lobs: ['home', 'auto'],
    states: ['CA'],
    requested: '30',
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
    await expect(trigger).toHaveAttribute('data-count', '5');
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
      name: 'Apply filters (3)'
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
      requested: '',
      appointed: null
    });
    await expect(trigger).toHaveAttribute('data-count', '0');
  }
}`,...V.parameters?.docs?.source},description:{story:'"Clear all" empties every filter in the draft, a text to `\'\'` and any other\nvalue that is not a list to `null`; "Clear filter" empties one.',...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
}`,...H.parameters?.docs?.source},description:{story:`The search narrows the options shown; an option checked and searched out of
view stays checked, and a search with no match says so.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source},description:{story:`Options passed as a promise show a skeleton until it resolves.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source},description:{story:`Options whose promise rejects leave a line in their filter; the rest of the modal works.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <CarrierList onSearch={query => states.filter(state => String(state.value).toLowerCase() === query.toLowerCase())} />,
  play: async ({
    canvasElement
  }) => {
    const dialog = await openFilters(canvasElement);
    await userEvent.type(dialog.getByRole('searchbox', {
      name: 'Search State'
    }), 'nv');
    await expect(dialog.getByRole('checkbox', {
      name: 'Nevada'
    })).toBeInTheDocument();
    await expect(dialog.queryByRole('checkbox', {
      name: 'Arizona'
    })).not.toBeInTheDocument();
  }
}`,...G.parameters?.docs?.source},description:{story:"`onSearch` replaces the label match: here a state is found by its code, which\nno label contains.",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <CarrierList />,
  play: async ({
    canvasElement
  }) => {
    onFiltersChange.mockClear();
    const dialog = await openFilters(canvasElement);
    await userEvent.click(dialog.getByRole('checkbox', {
      name: 'Home'
    }));
    const search = dialog.getByRole('searchbox', {
      name: 'Search State'
    });
    await userEvent.type(search, 'ca');
    await userEvent.keyboard('{Escape}');
    await expect(search).toHaveValue('');
    // The modal stays mounted while it animates out, so its state is what says it is still open.
    await expect(screen.getByRole('dialog', {
      name: 'Filters'
    })).toHaveAttribute('data-state', 'open');
    await expect(dialog.getByRole('checkbox', {
      name: 'Home'
    })).toBeChecked();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(onFiltersChange).not.toHaveBeenCalled();
  }
}`,...K.parameters?.docs?.source},description:{story:`Escape in a search field with text empties it and keeps the modal and its
draft; the next Escape closes the modal.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <CarrierList topSlot={presets} initial={{
    lobs: ['auto'],
    states: ['CA']
  }} />,
  play: async ({
    canvasElement
  }) => {
    onFiltersChange.mockClear();
    const dialog = await openFilters(canvasElement);
    await userEvent.click(dialog.getByRole('button', {
      name: 'Northwest umbrella'
    }));
    await expect(dialog.getByRole('checkbox', {
      name: 'Auto'
    })).not.toBeChecked();
    await expect(dialog.getByRole('checkbox', {
      name: 'California'
    })).not.toBeChecked();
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
}`,...q.parameters?.docs?.source},description:{story:'What the `topSlot` sets or clears lands in the draft, and "Apply filters" sends it.',...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <CarrierList topSlot={keepWashington} initial={{
    lobs: ['auto'],
    states: ['CA']
  }} />,
  play: async ({
    canvasElement
  }) => {
    onFiltersChange.mockClear();
    const dialog = await openFilters(canvasElement);
    await userEvent.click(dialog.getByRole('button', {
      name: 'Only Washington'
    }));
    await expect(dialog.getByRole('checkbox', {
      name: 'Auto'
    })).not.toBeChecked();
    await expect(dialog.getByRole('checkbox', {
      name: 'California'
    })).not.toBeChecked();
    await expect(dialog.getByRole('checkbox', {
      name: 'Washington'
    })).toBeChecked();
    await userEvent.click(dialog.getByRole('button', {
      name: 'Apply filters (1)'
    }));
    await expect(onFiltersChange).toHaveBeenCalledWith({
      lobs: [],
      states: ['WA']
    });
  }
}`,...J.parameters?.docs?.source},description:{story:"`getFilters` reads the draft as the handler left it, so a `clearFilters` just before is already in.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <CarrierList />,
  play: async ({
    canvasElement
  }) => {
    onFiltersChange.mockClear();
    let dialog = await openFilters(canvasElement);
    const requested = () => dialog.getByRole('combobox', {
      name: 'Requested'
    });
    await expect(requested()).toHaveTextContent('Any time');
    await userEvent.click(requested());
    await userEvent.click(await screen.findByRole('option', {
      name: 'Last 30 days'
    }));
    await expect(requested()).toHaveTextContent('Last 30 days');
    await userEvent.click(dialog.getByRole('button', {
      name: 'Apply filters (1)'
    }));
    await expect(onFiltersChange).toHaveBeenLastCalledWith({
      lobs: [],
      states: [],
      requested: '30'
    });
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    dialog = await openFilters(canvasElement);
    await userEvent.click(requested());
    await userEvent.click(await screen.findByRole('option', {
      name: 'Any time'
    }));
    await userEvent.click(dialog.getByRole('button', {
      name: 'Apply filters'
    }));
    await expect(onFiltersChange).toHaveBeenLastCalledWith({
      lobs: [],
      states: [],
      requested: ''
    });
  }
}`,...Y.parameters?.docs?.source},description:{story:"A select filter stores the option picked; its empty option sets the key back to `''`.",...Y.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <form onSubmit={event => {
    event.preventDefault();
    onPageSubmit();
  }}>
            <CarrierList />
        </form>,
  play: async ({
    canvasElement
  }) => {
    onFiltersChange.mockClear();
    onPageSubmit.mockClear();
    const dialog = await openFilters(canvasElement);
    await userEvent.click(dialog.getByRole('checkbox', {
      name: 'Home'
    }));
    await userEvent.type(dialog.getByRole('searchbox', {
      name: 'Search State'
    }), 'tex{Enter}');
    await expect(onFiltersChange).toHaveBeenCalledWith({
      lobs: ['home'],
      states: []
    });
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(onPageSubmit).not.toHaveBeenCalled();
  }
}`,...Z.parameters?.docs?.source},description:{story:`Enter in a field of the modal applies the filters, as the button does, and
does not submit a form the trigger sits in.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <Filters.Root<ProducerFilters> filters={{
    statuses: [1]
  }} onFiltersChange={onProducerFiltersChange}>
            <Filters.MultipleCheckbox<ProducerFilters> name="statuses" label="Onboarding status" options={[{
      value: 1,
      label: 'Approved'
    }, {
      value: 2,
      label: 'Ready to quote'
    }, {
      value: 3,
      label: 'Terminated'
    }]} />
        </Filters.Root>,
  play: async ({
    canvasElement
  }) => {
    onProducerFiltersChange.mockClear();
    const dialog = await openFilters(canvasElement);
    await expect(dialog.getByRole('checkbox', {
      name: 'Approved'
    })).toBeChecked();
    await userEvent.click(dialog.getByRole('checkbox', {
      name: 'Terminated'
    }));
    await userEvent.click(dialog.getByRole('button', {
      name: 'Apply filters (2)'
    }));
    await expect(onProducerFiltersChange).toHaveBeenCalledWith({
      statuses: [1, 3]
    });
  }
}`,...Q.parameters?.docs?.source},description:{story:"Options with number values edit a `number[]` key, such as an enum, and apply numbers.",...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <Filters.Root<PeriodFilters> filters={{
    requested: '7'
  }} onFiltersChange={onPeriodFiltersChange}>
            <Filters.Select<PeriodFilters> name="requested" label="Requested" options={periods} placeholder="Pick a period" isClearable />
        </Filters.Root>,
  play: async ({
    canvasElement
  }) => {
    onPeriodFiltersChange.mockClear();
    const dialog = await openFilters(canvasElement);
    const requested = dialog.getByRole('combobox', {
      name: 'Requested'
    });
    await expect(requested).toHaveTextContent('Last 7 days');
    await userEvent.click(dialog.getByRole('button', {
      name: 'Clear filter'
    }));
    await expect(requested).toHaveTextContent('Pick a period');
    await userEvent.click(dialog.getByRole('button', {
      name: 'Apply filters'
    }));
    await expect(onPeriodFiltersChange).toHaveBeenCalledWith({
      requested: ''
    });
  }
}`,...$.parameters?.docs?.source},description:{story:'Without `emptyOption`, an empty select shows its `placeholder`, and only\n"Clear filter" (`isClearable`) or "Clear all" empty it again.',...$.parameters?.docs?.description}}}})))()}We();export{z as AppliesTheDraft,V as Clears,$ as ClearsASelect,F as Default,B as DropsTheDraftOnClose,Z as EnterApplies,K as EscapeEmptiesTheSearchFirst,W as FailsToLoadTheOptions,L as LoadingOptions,U as LoadsTheOptions,Q as NumberValues,H as SearchesTheOptions,G as SearchesWithOnSearch,Y as SelectsAnOption,q as TopSlotEditsTheDraft,J as TopSlotReadsTheLatestDraft,I as WithAppliedFilters,R as WithTopSlot,Ue as __namedExportsOrder,Me as default};