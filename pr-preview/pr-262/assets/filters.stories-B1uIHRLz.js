import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t}from"./iframe-DFhm6tFL.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,t as i}from"./createLucideIcon-DXR5P6t9.js";import{n as a,t as o}from"./select-DD2EAecg.js";import{n as s,t as c}from"./dist-CgtA2B5b.js";import{n as l,t as u}from"./button-CRnmsf8V.js";import{n as ee,t as te}from"./skeleton-CqlDRNUm.js";import{n as ne,t as d}from"./modal-CTIxIwZB.js";import{n as re,t as ie}from"./checkbox-group-CY0280aP.js";import{n as ae,t as oe}from"./input-search-CypOIHp4.js";var se,ce;function le(){return(le=e((()=>{r(),se={name:`list-filter`,size:24,node:[[`path`,{d:`M2 5h20`,key:`1fs1ex`}],[`path`,{d:`M6 12h12`,key:`8npq4p`}],[`path`,{d:`M9 19h6`,key:`456am0`}]]},se.node,ce=i(se)})))()}var f,p,m,h,g,_,v,ue,de,y,fe,pe,me,he,ge,b,_e,x,ve,ye,be,xe,Se,S,C,w,T;function Ce(){return(Ce=e((()=>{f=t(),le(),c(),l(),re(),ae(),ne(),a(),ee(),p=n(),m=s({slots:{trigger:[`data-count:not-data-[count=0]:relative`,`data-count:not-data-[count=0]:border-2`,`data-count:not-data-[count=0]:border-border-default-base-inverse-secondary`,`data-count:not-data-[count=0]:before:absolute`,`data-count:not-data-[count=0]:before:-top-2`,`data-count:not-data-[count=0]:before:-right-2`,`data-count:not-data-[count=0]:before:flex`,`data-count:not-data-[count=0]:before:h-5`,`data-count:not-data-[count=0]:before:min-w-5`,`data-count:not-data-[count=0]:before:items-center`,`data-count:not-data-[count=0]:before:justify-center`,`data-count:not-data-[count=0]:before:rounded-full`,`data-count:not-data-[count=0]:before:border-2`,`data-count:not-data-[count=0]:before:border-bg-default-base-primary`,`data-count:not-data-[count=0]:before:bg-bg-default-base-inverse-tertiary`,`data-count:not-data-[count=0]:before:px-1`,`data-count:not-data-[count=0]:before:text-2xs`,`data-count:not-data-[count=0]:before:font-semibold`,`data-count:not-data-[count=0]:before:text-text-default-base-inverse-primary`,`data-count:not-data-[count=0]:before:content-[attr(data-count)]`],content:`gap-0 py-0`,form:`contents`,title:`grid grid-cols-[1fr_auto] gap-3 border-b border-border-default-base-primary p-3 pl-14 text-center text-sm leading-5.5`,body:`my-0 flex min-h-0 flex-1 flex-col gap-6 px-6 py-8`,footer:`justify-between border-t border-border-default-base-primary px-6 py-4`,group:`flex flex-col gap-3`,controls:`flex w-full flex-col items-start gap-4`,label:`text-sm font-semibold text-text-default-base-primary`,options:`w-full`,select:`w-full`,searchList:`h-37 w-full overflow-y-auto rounded-md border border-border-default-neutral-primary p-2`,empty:`text-sm text-text-default-base-secondary`,loading:`flex w-full flex-col gap-2`,loadingRow:`flex h-6 items-center gap-3`,loadingControl:`flex size-6 items-center justify-center`}}),h=m(),g=new Set([`searchText`,`searchTerm`,`offset`,`limit`,`page`,`pageSize`,`field`,`direction`]),_=e=>Array.isArray(e)&&e.length===3&&e[2]===`range`,v=e=>e!=null&&e!==``,ue=e=>typeof e==`object`&&!!e&&`start`in e&&`end`in e&&(v(e.start)||v(e.end)),de=e=>_(e)||ue(e)?1:Array.isArray(e)?e.length:typeof e==`string`?e===``?0:1:+(e===!0||typeof e==`number`),y=e=>Object.entries(e).reduce((e,[t,n])=>g.has(t)?e:e+de(n),0),fe=e=>typeof e==`string`?``:Array.isArray(e)&&!_(e)?[]:null,pe=e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e,g.has(e)?t:fe(t)])),me=e=>Object.fromEntries(Object.entries(e).filter(([e])=>!g.has(e))),he=(0,f.createContext)(null),ge=e=>{let t=(0,f.use)(he);if(!t)throw Error(`${e} must be rendered inside a Filters.Root`);return t},b=({filters:e,onFiltersChange:t,topSlot:n,children:r})=>{let[i,a]=(0,f.useState)(!1),o=y(e);return(0,p.jsxs)(d.Root,{open:i,onOpenChange:a,children:[(0,p.jsx)(d.Trigger,{asChild:!0,children:(0,p.jsxs)(u,{variant:`ghost`,size:`sm`,"data-slot":`filters-trigger`,"data-count":o,"aria-label":o>0?`Filters, ${o} applied`:void 0,className:h.trigger(),children:[(0,p.jsx)(ce,{}),`Filters`]})}),(0,p.jsxs)(d.Content,{className:h.content(),children:[(0,p.jsx)(d.Title,{className:h.title(),children:`Filters`}),(0,p.jsx)(_e,{filters:e,topSlot:n,onApply:e=>{t(e),a(!1)},children:r})]})]})},b.displayName=`Filters.Root`,_e=({filters:e,topSlot:t,onApply:n,children:r})=>{let[i,a]=(0,f.useState)(e),o=()=>a(e=>pe(e)),s=y(i);return(0,p.jsx)(he,{value:{values:i,setValue:(e,t)=>a(n=>({...n,[e]:t}))},children:(0,p.jsxs)(`form`,{noValidate:!0,className:h.form(),onSubmit:e=>{e.preventDefault(),e.stopPropagation(),n(me(i))},children:[(0,p.jsxs)(d.Body,{"data-slot":`filters-body`,className:h.body(),children:[t?.({getFilters:()=>i,setFilters:e=>a(t=>({...t,...e})),clearFilters:o}),r]}),(0,p.jsxs)(d.Footer,{"data-slot":`filters-footer`,className:h.footer(),children:[(0,p.jsx)(u,{type:`button`,variant:`ghost`,size:`md`,onClick:o,children:`Clear all`}),(0,p.jsx)(u,{type:`submit`,size:`md`,children:s>0?`Apply filters (${s})`:`Apply filters`})]})]})})},x=({label:e,labelId:t,onClear:n,children:r})=>(0,p.jsxs)(`div`,{"data-slot":`filters-group`,className:h.group(),children:[(0,p.jsx)(`h3`,{id:t,className:h.label(),children:e}),(0,p.jsxs)(`div`,{className:h.controls(),children:[r,n&&(0,p.jsx)(u,{type:`button`,variant:`link`,onClick:n,children:`Clear filter`})]})]}),ve=class extends f.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}render(){return this.state.failed?(0,p.jsx)(`p`,{className:h.empty(),children:`The options could not be loaded`}):this.props.children}},ye=[`w-28`,`w-36`,`w-24`,`w-32`,`w-28`],be=({rows:e})=>(0,p.jsx)(`div`,{"data-slot":`filters-loading`,className:h.loading(),children:ye.slice(0,e).map((e,t)=>(0,p.jsxs)(`div`,{className:h.loadingRow(),children:[(0,p.jsx)(`span`,{className:h.loadingControl(),children:(0,p.jsx)(te,{className:`size-4`})}),(0,p.jsx)(te,{className:`h-4 ${e}`})]},t))}),xe=({options:e,query:t,filter:n,labelId:r,value:i,onValueChange:a})=>{let o=e instanceof Promise?(0,f.use)(e):e,s=new Map([...i,...o.map(e=>e.value)].map(e=>[String(e),e])),c=t===void 0?o:n?n(t):o.filter(e=>e.label.toLowerCase().includes(t.toLowerCase()));return c.length===0?(0,p.jsx)(`p`,{className:h.empty(),children:`No results`}):(0,p.jsx)(ie.Root,{"aria-labelledby":r,value:i.map(String),onValueChange:e=>a(e.map(e=>s.get(e)??e)),className:h.options(),children:c.map(e=>(0,p.jsx)(ie.Item,{value:String(e.value),children:e.label},e.value))})},Se=(e,t)=>{let{values:n,setValue:r}=ge(t),i=n[e];return{value:Array.isArray(i)?i:[],setValue:t=>r(e,t)}},S=({name:e,label:t,options:n,isClearable:r=!1})=>{let i=(0,f.useId)(),{value:a,setValue:o}=Se(e,`Filters.MultipleCheckbox`);return(0,p.jsx)(x,{label:t,labelId:i,onClear:r?()=>o([]):void 0,children:(0,p.jsx)(ve,{children:(0,p.jsx)(f.Suspense,{fallback:(0,p.jsx)(be,{rows:3}),children:(0,p.jsx)(xe,{options:n,labelId:i,value:a,onValueChange:o})})})})},S.displayName=`Filters.MultipleCheckbox`,C=({name:e,label:t,options:n,isClearable:r=!1,onSearch:i})=>{let a=(0,f.useId)(),[o,s]=(0,f.useState)(``),c=(0,f.useRef)(null),{value:l,setValue:u}=Se(e,`Filters.MultipleCheckboxSyncSearch`);return(0,p.jsxs)(x,{label:t,labelId:a,onClear:r?()=>u([]):void 0,children:[(0,p.jsx)(oe,{"aria-label":`Search ${t}`,clearLabel:`Clear ${t} search`,value:o,onChange:e=>{s(e.target.value),c.current?.scrollTo(0,0)},className:`w-full`}),(0,p.jsx)(`div`,{ref:c,"data-slot":`filters-search-list`,className:h.searchList(),children:(0,p.jsx)(ve,{children:(0,p.jsx)(f.Suspense,{fallback:(0,p.jsx)(be,{rows:5}),children:(0,p.jsx)(xe,{options:n,query:o,filter:i,labelId:a,value:l,onValueChange:u})})})})]})},C.displayName=`Filters.MultipleCheckboxSyncSearch`,w=`__filters-empty__`,T=({name:e,label:t,options:n,emptyOption:r,placeholder:i,isClearable:a=!1})=>{let s=(0,f.useId)(),{values:c,setValue:l}=ge(`Filters.Select`),u=c[e],ee=typeof u==`string`&&u!==``?u:r?w:``;return(0,p.jsx)(x,{label:t,labelId:s,onClear:a?()=>l(e,``):void 0,children:(0,p.jsxs)(o.Root,{value:ee,onValueChange:t=>l(e,t===w?``:t),children:[(0,p.jsx)(o.Trigger,{"aria-labelledby":s,placeholder:i,className:h.select()}),(0,p.jsxs)(o.Content,{children:[r&&(0,p.jsx)(o.Item,{value:w,children:r}),n.map(e=>(0,p.jsx)(o.Item,{value:String(e.value),children:e.label},e.value))]})]})})},T.displayName=`Filters.Select`;try{m.displayName=`filtersRecipe`,m.__docgenInfo={description:``,displayName:`filtersRecipe`,filePath:`/home/runner/work/design-system/design-system/src/filters/filters.tsx`,methods:[],props:{class:{defaultValue:null,declarations:[{fileName:`design-system/node_modules/.pnpm/tailwind-variants@4.1.0/node_modules/tailwind-variants/dist/types-CQw5YZqM.d.ts`,name:`TypeLiteral`},{fileName:`design-system/node_modules/.pnpm/tailwind-variants@4.1.0/node_modules/tailwind-variants/dist/types-CQw5YZqM.d.ts`,name:`TypeLiteral`}],description:``,name:`class`,required:!1,tags:{},type:{name:`ClassNameValue`}},className:{defaultValue:null,declarations:[{fileName:`design-system/node_modules/.pnpm/tailwind-variants@4.1.0/node_modules/tailwind-variants/dist/types-CQw5YZqM.d.ts`,name:`TypeLiteral`},{fileName:`design-system/node_modules/.pnpm/tailwind-variants@4.1.0/node_modules/tailwind-variants/dist/types-CQw5YZqM.d.ts`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`ClassNameValue`}}},tags:{}}}catch{}try{y.displayName=`countFilters`,y.__docgenInfo={description:"Every checked option counts once; a range, a `true`, a number or a text count once each.",displayName:`countFilters`,filePath:`/home/runner/work/design-system/design-system/src/filters/filters.tsx`,methods:[],props:{},tags:{}}}catch{}try{b.displayName=`Filters.Root`,b.__docgenInfo={description:'Filters for a list page: a "Filters" button that opens a modal with the\nfilters a page passes as children. The modal edits a draft of `filters`:\n"Apply filters" sends the whole draft to `onFiltersChange` and closes it,\n"Clear all" empties every filter, and closing it any other way drops the\ndraft. The button shows how many values are applied in a badge.\n\nPass the filters type as the generic, `<Filters.Root<CarrierFilters>>`, and\nthe same type to each filter, so `name` only takes the keys that fit it.',displayName:`Filters.Root`,filePath:`/home/runner/work/design-system/design-system/src/filters/filters.tsx`,methods:[],props:{filters:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"The applied values. The modal starts from them each time it opens, and the\ntrigger's badge counts them. The page's own query and paging keys\n(`searchText`, `page`, `limit`…) may stay in: they are not counted, and\n\"Clear all\" keeps them.",name:`filters`,required:!0,tags:{},type:{name:`Partial<Search>`}},onFiltersChange:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"Receives the draft's filters when \"Apply filters\" is pressed, then the\nmodal closes. The page's query and paging keys are left out, so merge the\nvalues into the page's state instead of replacing it. \"Clear all\" empties\na `string` key to `''` and a list to `[]`, but any other key to `null`,\nwhatever its type says, as nuqs drops a `null` from the URL.",name:`onFiltersChange`,required:!0,tags:{},type:{name:`(filters: Partial<Search>) => void`}},topSlot:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`Content rendered above the filters, handed the draft to read and write.`,name:`topSlot`,required:!1,tags:{},type:{name:`((api: FiltersTopSlotApi<Search>) => ReactNode)`}},children:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"The filters: `Filters.MultipleCheckbox`, `Filters.MultipleCheckboxSyncSearch` and `Filters.Select`.",name:`children`,required:!0,tags:{},type:{name:`ReactNode`}}},tags:{summary:`Modal of filters for a list page, applied together`,example:`\`\`\`tsx
import { Filters } from '@agentero/design-system/filters';

type CarrierFilters = { states: string[]; lobs: string[]; searchText: string };

<Filters.Root<CarrierFilters> filters={filters} onFiltersChange={setFilters}>
  <Filters.MultipleCheckbox<CarrierFilters> name="lobs" label="Line of business" options={lobs} />
  <Filters.MultipleCheckboxSyncSearch<CarrierFilters> name="states" label="State" options={states} />
</Filters.Root>
\`\`\``,dataAttribute:`{number} data-count - On the trigger: how many values are applied`}}}catch{}try{S.displayName=`Filters.MultipleCheckbox`,S.__docgenInfo={description:"One filter of a `Filters.Root`: a heading and a checkbox per option, editing\na `string[]` or `number[]` key of the filters. Each checked option counts once in the\ntrigger's badge.",displayName:`Filters.MultipleCheckbox`,filePath:`/home/runner/work/design-system/design-system/src/filters/filters.tsx`,methods:[],props:{name:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"The key of the filters it edits, one holding a `string[]` or a `number[]`.",name:`name`,required:!0,tags:{},type:{name:`string`}},label:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`Heading of the filter, and the name of its checkbox group.`,name:`label`,required:!0,tags:{},type:{name:`string`}},options:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`The options, or a promise of them: the filter shows a skeleton until it
resolves, and a line saying the options could not be loaded if it rejects.`,name:`options`,required:!0,tags:{},type:{name:`FiltersOption[] | Promise<FiltersOption[]>`}},isClearable:{defaultValue:{value:`false`},declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:'Adds a "Clear filter" link under the options. Defaults to `false`.',name:`isClearable`,required:!1,tags:{},type:{name:`boolean`}}},tags:{summary:`Checkbox filter editing a string array key`}}}catch{}try{C.displayName=`Filters.MultipleCheckboxSyncSearch`,C.__docgenInfo={description:`\`Filters.MultipleCheckbox\` for a long list: a search field above the
options, which scroll in a fixed height. The search narrows what is shown
only; an option checked and then searched out of view stays checked.`,displayName:`Filters.MultipleCheckboxSyncSearch`,filePath:`/home/runner/work/design-system/design-system/src/filters/filters.tsx`,methods:[],props:{name:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"The key of the filters it edits, one holding a `string[]` or a `number[]`.",name:`name`,required:!0,tags:{},type:{name:`string`}},label:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`Heading of the filter, and the name of its checkbox group.`,name:`label`,required:!0,tags:{},type:{name:`string`}},options:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`The options, or a promise of them: the filter shows a skeleton until it
resolves, and a line saying the options could not be loaded if it rejects.`,name:`options`,required:!0,tags:{},type:{name:`FiltersOption[] | Promise<FiltersOption[]>`}},isClearable:{defaultValue:{value:`false`},declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:'Adds a "Clear filter" link under the options. Defaults to `false`.',name:`isClearable`,required:!1,tags:{},type:{name:`boolean`}},onSearch:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`Returns the options to show for the text typed. Defaults to the options
whose label contains it, case ignored.`,name:`onSearch`,required:!1,tags:{},type:{name:`((query: string) => FiltersOption[])`}}},tags:{summary:`Checkbox filter with a search field, for long lists`}}}catch{}try{T.displayName=`Filters.Select`,T.__docgenInfo={description:"One filter of a `Filters.Root` picking a single option: a heading and a\nselect, editing a `string` key of the filters. Emptied, the key is `''`.\nA picked option counts once in the trigger's badge.",displayName:`Filters.Select`,filePath:`/home/runner/work/design-system/design-system/src/filters/filters.tsx`,methods:[],props:{name:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"The key of the filters it edits, one holding a `string`.",name:`name`,required:!0,tags:{},type:{name:`string`}},label:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`Heading of the filter, and the name of its select.`,name:`label`,required:!0,tags:{},type:{name:`string`}},options:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"The options. A `value` cannot be `''`: an empty filter is `emptyOption` or the placeholder.",name:`options`,required:!0,tags:{},type:{name:`FiltersOption[]`}},emptyOption:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`Label of a first option that empties the filter, such as "All carriers".
Without it, an empty filter shows \`placeholder\` and only "Clear filter" or
"Clear all" empty it.`,name:`emptyOption`,required:!1,tags:{},type:{name:`string`}},placeholder:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"Shown while the filter is empty and there is no `emptyOption`.",name:`placeholder`,required:!1,tags:{},type:{name:`string`}},isClearable:{defaultValue:{value:`false`},declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:'Adds a "Clear filter" link under the select. Defaults to `false`.',name:`isClearable`,required:!1,tags:{},type:{name:`boolean`}}},tags:{summary:`Select filter editing a string key`}}}catch{}})))()}var E;function we(){return(we=e((()=>{Ce(),E={Root:b,MultipleCheckbox:S,MultipleCheckboxSyncSearch:C,Select:T}})))()}var Te,D,O,k,A,j,M,N,Ee,P,De,Oe,ke,F,I,L,R,z,Ae,B,je,V,H,U,W,G,Me,K,Ne,q,J,Y,X,Z,Q,$,Pe;function Fe(){return(Fe=e((()=>{Te=t(),we(),l(),D=n(),{expect:O,fn:k,screen:A,userEvent:j,waitFor:M,within:N}=__STORYBOOK_MODULE_TEST__,Ee={title:`Components/Filters`,component:E.Root,tags:[`autodocs`],argTypes:{filters:{control:!1},topSlot:{control:!1},children:{control:!1}},args:{filters:{},onFiltersChange:k(),children:null},parameters:{docs:{description:{component:`Filters is the "Filters" button of a list page and the modal it opens. The
modal edits a draft of the page's filters; "Apply filters" hands the draft's
filters back, and the button counts what is applied in a badge.`}}}},P=[`!dev`,`!autodocs`,`!manifest`],De=[{value:`home`,label:`Home`},{value:`auto`,label:`Auto`},{value:`umbrella`,label:`Umbrella`}],Oe=[{value:`AZ`,label:`Arizona`},{value:`CA`,label:`California`},{value:`CO`,label:`Colorado`},{value:`FL`,label:`Florida`},{value:`NV`,label:`Nevada`},{value:`TX`,label:`Texas`},{value:`WA`,label:`Washington`}],ke=[{value:`7`,label:`Last 7 days`},{value:`30`,label:`Last 30 days`},{value:`90`,label:`Last 90 days`}],F=k(),I=({initial:e={lobs:[],states:[]},isClearable:t,stateOptions:n=Oe,topSlot:r})=>{let[i,a]=(0,Te.useState)(e);return(0,D.jsx)(`div`,{className:`p-4`,children:(0,D.jsxs)(E.Root,{filters:i,topSlot:r,onFiltersChange:e=>{F(e),a(t=>({...t,...e}))},children:[(0,D.jsx)(E.MultipleCheckbox,{name:`lobs`,label:`Line of business`,options:De,isClearable:t}),(0,D.jsx)(E.MultipleCheckboxSyncSearch,{name:`states`,label:`State`,options:n}),(0,D.jsx)(E.Select,{name:`requested`,label:`Requested`,options:ke,emptyOption:`Any time`})]})})},L=async e=>(await j.click(N(e).getByRole(`button`,{name:/^Filters/})),N(await A.findByRole(`dialog`,{name:`Filters`}))),R={render:()=>(0,D.jsx)(I,{})},z={render:()=>(0,D.jsx)(I,{isClearable:!0,initial:{lobs:[`home`,`auto`],states:[`CA`]}})},Ae=new Promise(()=>{}),B={render:()=>(0,D.jsx)(I,{stateOptions:Ae})},je=e=>(0,D.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,D.jsx)(u,{type:`button`,variant:`secondary`,size:`sm`,onClick:()=>{e.clearFilters(),e.setFilters({lobs:[`umbrella`],states:[`WA`]})},children:`Northwest umbrella`}),(0,D.jsx)(u,{type:`button`,variant:`secondary`,size:`sm`,onClick:e.clearFilters,children:`Reset`})]}),V={render:()=>(0,D.jsx)(I,{topSlot:je})},H={tags:P,render:()=>(0,D.jsx)(I,{initial:{lobs:[],states:[],searchText:`acme`,page:2}}),play:async({canvasElement:e})=>{F.mockClear();let t=N(e).getByRole(`button`,{name:/^Filters/});await O(t).toHaveAttribute(`data-count`,`0`);let n=await L(e);await O(n.getByRole(`group`,{name:`Line of business`})).toBeInTheDocument(),await j.click(n.getByRole(`checkbox`,{name:`Home`})),await j.click(n.getByRole(`checkbox`,{name:`Texas`})),await O(t).toHaveAttribute(`data-count`,`0`),await O(F).not.toHaveBeenCalled(),await j.click(n.getByRole(`button`,{name:`Apply filters (2)`})),await O(F).toHaveBeenCalledWith({lobs:[`home`],states:[`TX`]}),await M(()=>O(A.queryByRole(`dialog`)).not.toBeInTheDocument()),await O(t).toHaveAttribute(`data-count`,`2`),await O(t).toHaveAccessibleName(`Filters, 2 applied`),await O(t).toHaveFocus()}},U={tags:P,render:()=>(0,D.jsx)(I,{initial:{lobs:[`auto`],states:[]}}),play:async({canvasElement:e})=>{F.mockClear();let t=await L(e);await O(t.getByRole(`checkbox`,{name:`Auto`})).toBeChecked(),await j.click(t.getByRole(`checkbox`,{name:`Auto`})),await j.click(t.getByRole(`checkbox`,{name:`Home`})),await j.click(t.getByRole(`button`,{name:`Close`})),await M(()=>O(A.queryByRole(`dialog`)).not.toBeInTheDocument()),t=await L(e),await O(t.getByRole(`checkbox`,{name:`Auto`})).toBeChecked(),await O(t.getByRole(`checkbox`,{name:`Home`})).not.toBeChecked(),await O(F).not.toHaveBeenCalled()}},W={tags:P,render:()=>(0,D.jsx)(I,{isClearable:!0,initial:{lobs:[`home`,`auto`],states:[`CA`],requested:`30`,appointed:!0,searchText:`acme`}}),play:async({canvasElement:e})=>{F.mockClear();let t=N(e).getByRole(`button`,{name:/^Filters/});await O(t).toHaveAttribute(`data-count`,`5`);let n=await L(e);await j.click(n.getByRole(`button`,{name:`Clear filter`})),await O(n.getByRole(`checkbox`,{name:`Home`})).not.toBeChecked(),await O(n.getByRole(`checkbox`,{name:`California`})).toBeChecked(),await O(n.getByRole(`button`,{name:`Apply filters (3)`})).toBeInTheDocument(),await j.click(n.getByRole(`button`,{name:`Clear all`})),await O(n.getByRole(`checkbox`,{name:`California`})).not.toBeChecked(),await j.click(n.getByRole(`button`,{name:`Apply filters`})),await O(F).toHaveBeenCalledWith({lobs:[],states:[],requested:``,appointed:null}),await O(t).toHaveAttribute(`data-count`,`0`)}},G={tags:P,render:()=>(0,D.jsx)(I,{}),play:async({canvasElement:e})=>{F.mockClear();let t=await L(e),n=t.getByRole(`searchbox`,{name:`Search State`});await j.click(t.getByRole(`checkbox`,{name:`Arizona`}));let r=document.querySelector(`[data-slot="filters-search-list"]`);r.scrollTop=r.scrollHeight,await O(r.scrollTop).toBeGreaterThan(0),await j.type(n,`a`),await O(r.scrollTop).toBe(0),await j.clear(n),await j.type(n,`co`),await O(t.getByRole(`checkbox`,{name:`Colorado`})).toBeInTheDocument(),await O(t.queryByRole(`checkbox`,{name:`Arizona`})).not.toBeInTheDocument(),await j.click(t.getByRole(`checkbox`,{name:`Colorado`})),await j.type(n,`x`),await O(t.getByText(`No results`)).toBeInTheDocument(),await j.click(t.getByRole(`button`,{name:`Clear State search`})),await O(t.getByRole(`checkbox`,{name:`Arizona`})).toBeChecked(),await j.click(t.getByRole(`button`,{name:`Apply filters (2)`})),await O(F).toHaveBeenCalledWith({lobs:[],states:[`AZ`,`CO`]})}},Me=()=>{},K={tags:P,render:()=>(0,D.jsx)(I,{stateOptions:new Promise(e=>{Me=e})}),play:async({canvasElement:e})=>{await L(e);let t=N(A.getByRole(`dialog`));await O(t.getByRole(`checkbox`,{name:`Home`})).toBeInTheDocument(),await O(A.getByRole(`dialog`).querySelector(`[data-slot=filters-loading]`)).not.toBeNull(),Me(Oe),await O(await t.findByRole(`checkbox`,{name:`Texas`})).toBeInTheDocument()}},Ne=Promise.reject(Error(`Network error`)),Ne.catch(()=>{}),q={tags:P,render:()=>(0,D.jsx)(I,{stateOptions:Ne}),play:async({canvasElement:e})=>{let t=await L(e);await O(await t.findByText(`The options could not be loaded`)).toBeInTheDocument(),await j.click(t.getByRole(`checkbox`,{name:`Home`})),await O(t.getByRole(`button`,{name:`Apply filters (1)`})).toBeInTheDocument()}},J={tags:P,render:()=>(0,D.jsx)(I,{topSlot:je,initial:{lobs:[`auto`],states:[`CA`]}}),play:async({canvasElement:e})=>{F.mockClear();let t=await L(e);await j.click(t.getByRole(`button`,{name:`Northwest umbrella`})),await O(t.getByRole(`checkbox`,{name:`Auto`})).not.toBeChecked(),await O(t.getByRole(`checkbox`,{name:`California`})).not.toBeChecked(),await O(t.getByRole(`checkbox`,{name:`Umbrella`})).toBeChecked(),await O(t.getByRole(`checkbox`,{name:`Washington`})).toBeChecked(),await j.click(t.getByRole(`button`,{name:`Reset`})),await O(t.getByRole(`checkbox`,{name:`Umbrella`})).not.toBeChecked(),await j.click(t.getByRole(`checkbox`,{name:`Auto`})),await j.click(t.getByRole(`button`,{name:`Apply filters (1)`})),await O(F).toHaveBeenCalledWith({lobs:[`auto`],states:[]})}},Y={tags:P,render:()=>(0,D.jsx)(I,{}),play:async({canvasElement:e})=>{F.mockClear();let t=await L(e),n=()=>t.getByRole(`combobox`,{name:`Requested`});await O(n()).toHaveTextContent(`Any time`),await j.click(n()),await j.click(await A.findByRole(`option`,{name:`Last 30 days`})),await O(n()).toHaveTextContent(`Last 30 days`),await j.click(t.getByRole(`button`,{name:`Apply filters (1)`})),await O(F).toHaveBeenLastCalledWith({lobs:[],states:[],requested:`30`}),await M(()=>O(A.queryByRole(`dialog`)).not.toBeInTheDocument()),t=await L(e),await j.click(n()),await j.click(await A.findByRole(`option`,{name:`Any time`})),await j.click(t.getByRole(`button`,{name:`Apply filters`})),await O(F).toHaveBeenLastCalledWith({lobs:[],states:[],requested:``})}},X=k(),Z={tags:P,render:()=>(0,D.jsx)(`form`,{onSubmit:e=>{e.preventDefault(),X()},children:(0,D.jsx)(I,{})}),play:async({canvasElement:e})=>{F.mockClear(),X.mockClear();let t=await L(e);await j.click(t.getByRole(`checkbox`,{name:`Home`})),await j.type(t.getByRole(`searchbox`,{name:`Search State`}),`tex{Enter}`),await O(F).toHaveBeenCalledWith({lobs:[`home`],states:[]}),await M(()=>O(A.queryByRole(`dialog`)).not.toBeInTheDocument()),await O(X).not.toHaveBeenCalled()}},Q=k(),$={tags:P,render:()=>(0,D.jsx)(E.Root,{filters:{statuses:[1]},onFiltersChange:Q,children:(0,D.jsx)(E.MultipleCheckbox,{name:`statuses`,label:`Onboarding status`,options:[{value:1,label:`Approved`},{value:2,label:`Ready to quote`},{value:3,label:`Terminated`}]})}),play:async({canvasElement:e})=>{Q.mockClear();let t=await L(e);await O(t.getByRole(`checkbox`,{name:`Approved`})).toBeChecked(),await j.click(t.getByRole(`checkbox`,{name:`Terminated`})),await j.click(t.getByRole(`button`,{name:`Apply filters (2)`})),await O(Q).toHaveBeenCalledWith({statuses:[1,3]})}},Pe=[`Default`,`WithAppliedFilters`,`LoadingOptions`,`WithTopSlot`,`AppliesTheDraft`,`DropsTheDraftOnClose`,`Clears`,`SearchesTheOptions`,`LoadsTheOptions`,`FailsToLoadTheOptions`,`TopSlotEditsTheDraft`,`SelectsAnOption`,`EnterApplies`,`NumberValues`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => <CarrierList />
}`,...R.parameters?.docs?.source},description:{story:`A list page's filters: a checkbox filter, a searchable one for a long list
and a select. Open the modal, pick some options and apply them.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => <CarrierList isClearable initial={{
    lobs: ['home', 'auto'],
    states: ['CA']
  }} />
}`,...z.parameters?.docs?.source},description:{story:'With values applied, the trigger counts them in a badge and the modal opens\non them. `isClearable` adds a "Clear filter" link under a filter.',...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => <CarrierList stateOptions={pendingStates} />
}`,...B.parameters?.docs?.source},description:{story:`Options passed as a promise show rows of skeleton until it resolves.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => <CarrierList topSlot={presets} />
}`,...V.parameters?.docs?.source},description:{story:"`topSlot` renders above the filters and reads and writes the draft, here as\ntwo presets: what one sets shows in the filters at once. A preset that\nreplaces the draft calls `clearFilters` and then `setFilters`.",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
}`,...H.parameters?.docs?.source},description:{story:`Nothing reaches the page until "Apply filters", which sends the draft's
filters without the page's own keys, closes the modal and puts the count on
the trigger.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source},description:{story:`Closing the modal without applying drops the draft: it opens again on the applied values.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source},description:{story:'"Clear all" empties every filter in the draft, a text to `\'\'` and any other\nvalue that is not a list to `null`; "Clear filter" empties one.',...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source},description:{story:`The search narrows the options shown; an option checked and searched out of
view stays checked, and a search with no match says so.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source},description:{story:`Options passed as a promise show a skeleton until it resolves.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source},description:{story:`Options whose promise rejects leave a line in their filter; the rest of the modal works.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source},description:{story:'What the `topSlot` sets or clears lands in the draft, and "Apply filters" sends it.',...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
does not submit a form the trigger sits in.`,...Z.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source},description:{story:"Options with number values edit a `number[]` key, such as an enum, and apply numbers.",...$.parameters?.docs?.description}}}})))()}Fe();export{H as AppliesTheDraft,W as Clears,R as Default,U as DropsTheDraftOnClose,Z as EnterApplies,q as FailsToLoadTheOptions,B as LoadingOptions,K as LoadsTheOptions,$ as NumberValues,G as SearchesTheOptions,Y as SelectsAnOption,J as TopSlotEditsTheDraft,z as WithAppliedFilters,V as WithTopSlot,Pe as __namedExportsOrder,Ee as default};