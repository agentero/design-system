import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t}from"./iframe-B0GbEYRK.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,t as i}from"./createLucideIcon-C7k7B90r.js";import{n as a,t as o}from"./dist-CgtA2B5b.js";import{n as s,t as c}from"./button-DhYeoJFO.js";import{n as ee,t as l}from"./skeleton-CqlDRNUm.js";import{n as te,t as u}from"./modal-DPI4wNjl.js";import{n as ne,t as re}from"./checkbox-group-B828zmxy.js";import{n as ie,t as ae}from"./input-search-BZAn1ulc.js";var d,oe;function f(){return(f=e((()=>{r(),d={name:`list-filter`,size:24,node:[[`path`,{d:`M2 5h20`,key:`1fs1ex`}],[`path`,{d:`M6 12h12`,key:`8npq4p`}],[`path`,{d:`M9 19h6`,key:`456am0`}]]},d.node,oe=i(d)})))()}var p,m,h,g,_,v,y,se,ce,b,le,x,ue,S,de,C,w,T,E,D,O,k;function fe(){return(fe=e((()=>{p=t(),f(),o(),s(),ne(),ie(),te(),ee(),m=n(),h=a({slots:{trigger:[`data-count:not-data-[count=0]:relative`,`data-count:not-data-[count=0]:border-2`,`data-count:not-data-[count=0]:border-border-default-base-inverse-secondary`,`data-count:not-data-[count=0]:before:absolute`,`data-count:not-data-[count=0]:before:-top-2`,`data-count:not-data-[count=0]:before:-right-2`,`data-count:not-data-[count=0]:before:flex`,`data-count:not-data-[count=0]:before:h-5`,`data-count:not-data-[count=0]:before:min-w-5`,`data-count:not-data-[count=0]:before:items-center`,`data-count:not-data-[count=0]:before:justify-center`,`data-count:not-data-[count=0]:before:rounded-full`,`data-count:not-data-[count=0]:before:border-2`,`data-count:not-data-[count=0]:before:border-bg-default-base-primary`,`data-count:not-data-[count=0]:before:bg-bg-default-base-inverse-tertiary`,`data-count:not-data-[count=0]:before:px-1`,`data-count:not-data-[count=0]:before:text-2xs`,`data-count:not-data-[count=0]:before:font-semibold`,`data-count:not-data-[count=0]:before:text-text-default-base-inverse-primary`,`data-count:not-data-[count=0]:before:content-[attr(data-count)]`],content:`gap-0 py-0`,title:`grid grid-cols-[1fr_auto] gap-3 border-b border-border-default-base-primary p-3 pl-14 text-center text-sm leading-5.5`,body:`my-0 flex min-h-0 flex-1 flex-col gap-6 px-6 py-8`,footer:`justify-between border-t border-border-default-base-primary px-6 py-4`,group:`flex flex-col gap-3`,controls:`flex w-full flex-col items-start gap-4`,label:`text-sm font-semibold text-text-default-base-primary`,options:`w-full`,searchList:`h-37 w-full overflow-y-auto rounded-md border border-border-default-neutral-primary p-2`,empty:`text-sm text-text-default-base-secondary`}}),g=h(),_=new Set([`searchText`,`searchTerm`,`offset`,`limit`,`page`,`pageSize`,`field`,`direction`]),v=e=>Array.isArray(e)&&e.length===3&&e[2]===`range`,y=e=>e!=null&&e!==``,se=e=>typeof e==`object`&&!!e&&`start`in e&&`end`in e&&(y(e.start)||y(e.end)),ce=e=>v(e)||se(e)?1:Array.isArray(e)?e.length:typeof e==`string`?e===``?0:1:+(e===!0||typeof e==`number`),b=e=>Object.entries(e).reduce((e,[t,n])=>_.has(t)?e:e+ce(n),0),le=e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e,_.has(e)?t:Array.isArray(t)&&!v(t)?[]:null])),x=(0,p.createContext)(null),ue=e=>{let t=(0,p.use)(x);if(!t)throw Error(`${e} must be rendered inside a Filters.Root`);return t},S=({filters:e,onFiltersChange:t,topSlot:n,children:r})=>{let[i,a]=(0,p.useState)(!1),o=b(e);return(0,m.jsxs)(u.Root,{open:i,onOpenChange:a,children:[(0,m.jsx)(u.Trigger,{asChild:!0,children:(0,m.jsxs)(c,{variant:`ghost`,size:`sm`,"data-slot":`filters-trigger`,"data-count":o,"aria-label":o>0?`Filters, ${o} applied`:void 0,className:g.trigger(),children:[(0,m.jsx)(oe,{}),`Filters`]})}),(0,m.jsxs)(u.Content,{className:g.content(),children:[(0,m.jsx)(u.Title,{className:g.title(),children:`Filters`}),(0,m.jsx)(de,{filters:e,topSlot:n,onApply:e=>{t(e),a(!1)},children:r})]})]})},S.displayName=`Filters.Root`,de=({filters:e,topSlot:t,onApply:n,children:r})=>{let[i,a]=(0,p.useState)(e),o=()=>a(e=>le(e)),s=b(i);return(0,m.jsxs)(x,{value:{values:i,setValue:(e,t)=>a(n=>({...n,[e]:t}))},children:[(0,m.jsxs)(u.Body,{"data-slot":`filters-body`,className:g.body(),children:[t?.({getFilters:()=>i,setFilters:e=>a(t=>({...t,...e})),clearFilters:o}),r]}),(0,m.jsxs)(u.Footer,{"data-slot":`filters-footer`,className:g.footer(),children:[(0,m.jsx)(c,{type:`button`,variant:`ghost`,size:`md`,onClick:o,children:`Clear all`}),(0,m.jsx)(c,{type:`button`,size:`md`,onClick:()=>n(i),children:s>0?`Apply filters (${s})`:`Apply filters`})]})]})},C=({label:e,labelId:t,onClear:n,children:r})=>(0,m.jsxs)(`div`,{"data-slot":`filters-group`,className:g.group(),children:[(0,m.jsx)(`h3`,{id:t,className:g.label(),children:e}),(0,m.jsxs)(`div`,{className:g.controls(),children:[r,n&&(0,m.jsx)(c,{type:`button`,variant:`link`,onClick:n,children:`Clear filter`})]})]}),w=class extends p.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}render(){return this.state.failed?(0,m.jsx)(`p`,{className:g.empty(),children:`The options could not be loaded`}):this.props.children}},T=()=>(0,m.jsxs)(`div`,{"data-slot":`filters-loading`,className:`flex w-full flex-col gap-4`,children:[(0,m.jsx)(l,{className:`h-4 w-40`}),(0,m.jsx)(l,{className:`h-4 w-32`}),(0,m.jsx)(l,{className:`h-4 w-36`})]}),E=({options:e,query:t,filter:n,labelId:r,value:i,onValueChange:a})=>{let o=e instanceof Promise?(0,p.use)(e):e,s=t===void 0?o:n?n(t):o.filter(e=>e.label.toLowerCase().includes(t.toLowerCase()));return s.length===0?(0,m.jsx)(`p`,{className:g.empty(),children:`No results`}):(0,m.jsx)(re.Root,{"aria-labelledby":r,value:i,onValueChange:a,className:g.options(),children:s.map(e=>(0,m.jsx)(re.Item,{value:e.value,children:e.label},e.value))})},D=(e,t)=>{let{values:n,setValue:r}=ue(t),i=n[e];return{value:Array.isArray(i)?i:[],setValue:t=>r(e,t)}},O=({name:e,label:t,options:n,isClearable:r=!1})=>{let i=(0,p.useId)(),{value:a,setValue:o}=D(e,`Filters.MultipleCheckbox`);return(0,m.jsx)(C,{label:t,labelId:i,onClear:r?()=>o([]):void 0,children:(0,m.jsx)(w,{children:(0,m.jsx)(p.Suspense,{fallback:(0,m.jsx)(T,{}),children:(0,m.jsx)(E,{options:n,labelId:i,value:a,onValueChange:o})})})})},O.displayName=`Filters.MultipleCheckbox`,k=({name:e,label:t,options:n,isClearable:r=!1,onSearch:i})=>{let a=(0,p.useId)(),[o,s]=(0,p.useState)(``),c=(0,p.useRef)(null),{value:ee,setValue:l}=D(e,`Filters.MultipleCheckboxSyncSearch`);return(0,m.jsxs)(C,{label:t,labelId:a,onClear:r?()=>l([]):void 0,children:[(0,m.jsx)(ae,{"aria-label":`Search ${t}`,clearLabel:`Clear ${t} search`,value:o,onChange:e=>{s(e.target.value),c.current?.scrollTo(0,0)},className:`w-full`}),(0,m.jsx)(`div`,{ref:c,"data-slot":`filters-search-list`,className:g.searchList(),children:(0,m.jsx)(w,{children:(0,m.jsx)(p.Suspense,{fallback:(0,m.jsx)(T,{}),children:(0,m.jsx)(E,{options:n,query:o,filter:i,labelId:a,value:ee,onValueChange:l})})})})]})},k.displayName=`Filters.MultipleCheckboxSyncSearch`;try{h.displayName=`filtersRecipe`,h.__docgenInfo={description:``,displayName:`filtersRecipe`,filePath:`/home/runner/work/design-system/design-system/src/filters/filters.tsx`,methods:[],props:{class:{defaultValue:null,declarations:[{fileName:`design-system/node_modules/.pnpm/tailwind-variants@4.1.0/node_modules/tailwind-variants/dist/types-CQw5YZqM.d.ts`,name:`TypeLiteral`},{fileName:`design-system/node_modules/.pnpm/tailwind-variants@4.1.0/node_modules/tailwind-variants/dist/types-CQw5YZqM.d.ts`,name:`TypeLiteral`}],description:``,name:`class`,required:!1,tags:{},type:{name:`ClassNameValue`}},className:{defaultValue:null,declarations:[{fileName:`design-system/node_modules/.pnpm/tailwind-variants@4.1.0/node_modules/tailwind-variants/dist/types-CQw5YZqM.d.ts`,name:`TypeLiteral`},{fileName:`design-system/node_modules/.pnpm/tailwind-variants@4.1.0/node_modules/tailwind-variants/dist/types-CQw5YZqM.d.ts`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`ClassNameValue`}}},tags:{}}}catch{}try{b.displayName=`countFilters`,b.__docgenInfo={description:"Every checked option counts once; a range, a `true`, a number or a text count once each.",displayName:`countFilters`,filePath:`/home/runner/work/design-system/design-system/src/filters/filters.tsx`,methods:[],props:{},tags:{}}}catch{}try{S.displayName=`Filters.Root`,S.__docgenInfo={description:'Filters for a list page: a "Filters" button that opens a modal with the\nfilters a page passes as children. The modal edits a draft of `filters`:\n"Apply filters" sends the whole draft to `onFiltersChange` and closes it,\n"Clear all" empties every filter, and closing it any other way drops the\ndraft. The button shows how many values are applied in a badge.\n\nPass the filters type as the generic, `<Filters.Root<CarrierFilters>>`, and\nthe same type to each filter, so `name` only takes the keys that fit it.',displayName:`Filters.Root`,filePath:`/home/runner/work/design-system/design-system/src/filters/filters.tsx`,methods:[],props:{filters:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"The applied values. The modal starts from them each time it opens, and the\ntrigger's badge counts them. The page's own query and paging keys\n(`searchText`, `page`, `limit`…) may stay in: they are not counted, and\n\"Clear all\" keeps them.",name:`filters`,required:!0,tags:{},type:{name:`Partial<Search>`}},onFiltersChange:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`Receives every value of the draft when "Apply filters" is pressed, then the modal closes.`,name:`onFiltersChange`,required:!0,tags:{},type:{name:`(filters: Partial<Search>) => void`}},topSlot:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`Content rendered above the filters, handed the draft to read and write.`,name:`topSlot`,required:!1,tags:{},type:{name:`((api: FiltersTopSlotApi<Search>) => ReactNode)`}},children:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"The filters: `Filters.MultipleCheckbox` and `Filters.MultipleCheckboxSyncSearch`.",name:`children`,required:!0,tags:{},type:{name:`ReactNode`}}},tags:{summary:`Modal of filters for a list page, applied together`,example:`\`\`\`tsx
import { Filters } from '@agentero/design-system/filters';

type CarrierFilters = { states: string[]; lobs: string[]; searchText: string };

<Filters.Root<CarrierFilters> filters={filters} onFiltersChange={setFilters}>
  <Filters.MultipleCheckbox<CarrierFilters> name="lobs" label="Line of business" options={lobs} />
  <Filters.MultipleCheckboxSyncSearch<CarrierFilters> name="states" label="State" options={states} />
</Filters.Root>
\`\`\``,dataAttribute:`{number} data-count - On the trigger: how many values are applied`}}}catch{}try{O.displayName=`Filters.MultipleCheckbox`,O.__docgenInfo={description:"One filter of a `Filters.Root`: a heading and a checkbox per option, editing\na `string[]` key of the filters. Each checked option counts once in the\ntrigger's badge.",displayName:`Filters.MultipleCheckbox`,filePath:`/home/runner/work/design-system/design-system/src/filters/filters.tsx`,methods:[],props:{name:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"The key of the filters it edits, one holding a `string[]`.",name:`name`,required:!0,tags:{},type:{name:`string`}},label:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`Heading of the filter, and the name of its checkbox group.`,name:`label`,required:!0,tags:{},type:{name:`string`}},options:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`The options, or a promise of them: the filter shows a skeleton until it
resolves, and a line saying the options could not be loaded if it rejects.`,name:`options`,required:!0,tags:{},type:{name:`FiltersOption[] | Promise<FiltersOption[]>`}},isClearable:{defaultValue:{value:`false`},declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:'Adds a "Clear filter" link under the options. Defaults to `false`.',name:`isClearable`,required:!1,tags:{},type:{name:`boolean`}}},tags:{summary:`Checkbox filter editing a string array key`}}}catch{}try{k.displayName=`Filters.MultipleCheckboxSyncSearch`,k.__docgenInfo={description:`\`Filters.MultipleCheckbox\` for a long list: a search field above the
options, which scroll in a fixed height. The search narrows what is shown
only; an option checked and then searched out of view stays checked.`,displayName:`Filters.MultipleCheckboxSyncSearch`,filePath:`/home/runner/work/design-system/design-system/src/filters/filters.tsx`,methods:[],props:{name:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"The key of the filters it edits, one holding a `string[]`.",name:`name`,required:!0,tags:{},type:{name:`string`}},label:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`Heading of the filter, and the name of its checkbox group.`,name:`label`,required:!0,tags:{},type:{name:`string`}},options:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`The options, or a promise of them: the filter shows a skeleton until it
resolves, and a line saying the options could not be loaded if it rejects.`,name:`options`,required:!0,tags:{},type:{name:`FiltersOption[] | Promise<FiltersOption[]>`}},isClearable:{defaultValue:{value:`false`},declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:'Adds a "Clear filter" link under the options. Defaults to `false`.',name:`isClearable`,required:!1,tags:{},type:{name:`boolean`}},onSearch:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`Returns the options to show for the text typed. Defaults to the options
whose label contains it, case ignored.`,name:`onSearch`,required:!1,tags:{},type:{name:`((query: string) => FiltersOption[])`}}},tags:{summary:`Checkbox filter with a search field, for long lists`}}}catch{}})))()}var A;function pe(){return(pe=e((()=>{fe(),A={Root:S,MultipleCheckbox:O,MultipleCheckboxSyncSearch:k}})))()}var me,j,M,N,P,F,I,L,R,z,he,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,ge;function _e(){return(_e=e((()=>{me=t(),pe(),s(),j=n(),{expect:M,fn:N,screen:P,userEvent:F,waitFor:I,within:L}=__STORYBOOK_MODULE_TEST__,R={title:`Components/Filters`,component:A.Root,tags:[`autodocs`],argTypes:{filters:{control:!1},topSlot:{control:!1},children:{control:!1}},args:{filters:{},onFiltersChange:N(),children:null},parameters:{docs:{description:{component:`Filters is the "Filters" button of a list page and the modal it opens. The
modal edits a draft of the page's filters; "Apply filters" hands the whole
draft back, and the button counts what is applied in a badge.`}}}},z=[`!dev`,`!autodocs`,`!manifest`],he=[{value:`home`,label:`Home`},{value:`auto`,label:`Auto`},{value:`umbrella`,label:`Umbrella`}],B=[{value:`AZ`,label:`Arizona`},{value:`CA`,label:`California`},{value:`CO`,label:`Colorado`},{value:`FL`,label:`Florida`},{value:`NV`,label:`Nevada`},{value:`TX`,label:`Texas`},{value:`WA`,label:`Washington`}],V=N(),H=({initial:e={lobs:[],states:[]},isClearable:t,stateOptions:n=B,topSlot:r})=>{let[i,a]=(0,me.useState)(e);return(0,j.jsxs)(`div`,{className:`flex flex-col items-start gap-4 p-4`,children:[(0,j.jsxs)(A.Root,{filters:i,topSlot:r,onFiltersChange:e=>{V(e),a(e)},children:[(0,j.jsx)(A.MultipleCheckbox,{name:`lobs`,label:`Line of business`,options:he,isClearable:t}),(0,j.jsx)(A.MultipleCheckboxSyncSearch,{name:`states`,label:`State`,options:n})]}),(0,j.jsx)(`output`,{"aria-label":`Applied filters`,children:JSON.stringify(i)})]})},U=async e=>(await F.click(L(e).getByRole(`button`,{name:/^Filters/})),L(await P.findByRole(`dialog`,{name:`Filters`}))),W={render:()=>(0,j.jsx)(H,{})},G={tags:z,render:()=>(0,j.jsx)(H,{initial:{lobs:[],states:[],searchText:`acme`,page:2}}),play:async({canvasElement:e})=>{V.mockClear();let t=L(e).getByRole(`button`,{name:/^Filters/});await M(t).toHaveAttribute(`data-count`,`0`);let n=await U(e);await M(n.getByRole(`group`,{name:`Line of business`})).toBeInTheDocument(),await F.click(n.getByRole(`checkbox`,{name:`Home`})),await F.click(n.getByRole(`checkbox`,{name:`Texas`})),await M(t).toHaveAttribute(`data-count`,`0`),await M(V).not.toHaveBeenCalled(),await F.click(n.getByRole(`button`,{name:`Apply filters (2)`})),await M(V).toHaveBeenCalledWith({lobs:[`home`],states:[`TX`],searchText:`acme`,page:2}),await I(()=>M(P.queryByRole(`dialog`)).not.toBeInTheDocument()),await M(t).toHaveAttribute(`data-count`,`2`),await M(t).toHaveAccessibleName(`Filters, 2 applied`),await M(t).toHaveFocus()}},K={tags:z,render:()=>(0,j.jsx)(H,{initial:{lobs:[`auto`],states:[]}}),play:async({canvasElement:e})=>{V.mockClear();let t=await U(e);await M(t.getByRole(`checkbox`,{name:`Auto`})).toBeChecked(),await F.click(t.getByRole(`checkbox`,{name:`Auto`})),await F.click(t.getByRole(`checkbox`,{name:`Home`})),await F.click(t.getByRole(`button`,{name:`Close`})),await I(()=>M(P.queryByRole(`dialog`)).not.toBeInTheDocument()),t=await U(e),await M(t.getByRole(`checkbox`,{name:`Auto`})).toBeChecked(),await M(t.getByRole(`checkbox`,{name:`Home`})).not.toBeChecked(),await M(V).not.toHaveBeenCalled()}},q={tags:z,render:()=>(0,j.jsx)(H,{isClearable:!0,initial:{lobs:[`home`,`auto`],states:[`CA`],appointed:!0,searchText:`acme`}}),play:async({canvasElement:e})=>{V.mockClear();let t=L(e).getByRole(`button`,{name:/^Filters/});await M(t).toHaveAttribute(`data-count`,`4`);let n=await U(e);await F.click(n.getByRole(`button`,{name:`Clear filter`})),await M(n.getByRole(`checkbox`,{name:`Home`})).not.toBeChecked(),await M(n.getByRole(`checkbox`,{name:`California`})).toBeChecked(),await M(n.getByRole(`button`,{name:`Apply filters (2)`})).toBeInTheDocument(),await F.click(n.getByRole(`button`,{name:`Clear all`})),await M(n.getByRole(`checkbox`,{name:`California`})).not.toBeChecked(),await F.click(n.getByRole(`button`,{name:`Apply filters`})),await M(V).toHaveBeenCalledWith({lobs:[],states:[],appointed:null,searchText:`acme`}),await M(t).toHaveAttribute(`data-count`,`0`)}},J={tags:z,render:()=>(0,j.jsx)(H,{}),play:async({canvasElement:e})=>{V.mockClear();let t=await U(e),n=t.getByRole(`searchbox`,{name:`Search State`});await F.click(t.getByRole(`checkbox`,{name:`Arizona`}));let r=document.querySelector(`[data-slot="filters-search-list"]`);r.scrollTop=r.scrollHeight,await M(r.scrollTop).toBeGreaterThan(0),await F.type(n,`a`),await M(r.scrollTop).toBe(0),await F.clear(n),await F.type(n,`co`),await M(t.getByRole(`checkbox`,{name:`Colorado`})).toBeInTheDocument(),await M(t.queryByRole(`checkbox`,{name:`Arizona`})).not.toBeInTheDocument(),await F.click(t.getByRole(`checkbox`,{name:`Colorado`})),await F.type(n,`x`),await M(t.getByText(`No results`)).toBeInTheDocument(),await F.click(t.getByRole(`button`,{name:`Clear State search`})),await M(t.getByRole(`checkbox`,{name:`Arizona`})).toBeChecked(),await F.click(t.getByRole(`button`,{name:`Apply filters (2)`})),await M(V).toHaveBeenCalledWith({lobs:[],states:[`AZ`,`CO`]})}},Y=()=>{},X={tags:z,render:()=>(0,j.jsx)(H,{stateOptions:new Promise(e=>{Y=e})}),play:async({canvasElement:e})=>{await U(e);let t=L(P.getByRole(`dialog`));await M(t.getByRole(`checkbox`,{name:`Home`})).toBeInTheDocument(),await M(P.getByRole(`dialog`).querySelector(`[data-slot=filters-loading]`)).not.toBeNull(),Y(B),await M(await t.findByRole(`checkbox`,{name:`Texas`})).toBeInTheDocument()}},Z=Promise.reject(Error(`Network error`)),Z.catch(()=>{}),Q={tags:z,render:()=>(0,j.jsx)(H,{stateOptions:Z}),play:async({canvasElement:e})=>{let t=await U(e);await M(await t.findByText(`The options could not be loaded`)).toBeInTheDocument(),await F.click(t.getByRole(`checkbox`,{name:`Home`})),await M(t.getByRole(`button`,{name:`Apply filters (1)`})).toBeInTheDocument()}},$={tags:z,render:()=>(0,j.jsx)(H,{topSlot:e=>(0,j.jsxs)(`div`,{className:`flex gap-2`,children:[(0,j.jsx)(c,{type:`button`,variant:`secondary`,size:`sm`,onClick:()=>e.setFilters({lobs:[`umbrella`],states:[`WA`]}),children:`Northwest umbrella`}),(0,j.jsx)(c,{type:`button`,variant:`secondary`,size:`sm`,onClick:e.clearFilters,children:`Reset`})]})}),play:async({canvasElement:e})=>{V.mockClear();let t=await U(e);await F.click(t.getByRole(`button`,{name:`Northwest umbrella`})),await M(t.getByRole(`checkbox`,{name:`Umbrella`})).toBeChecked(),await M(t.getByRole(`checkbox`,{name:`Washington`})).toBeChecked(),await F.click(t.getByRole(`button`,{name:`Reset`})),await M(t.getByRole(`checkbox`,{name:`Umbrella`})).not.toBeChecked(),await F.click(t.getByRole(`checkbox`,{name:`Auto`})),await F.click(t.getByRole(`button`,{name:`Apply filters (1)`})),await M(V).toHaveBeenCalledWith({lobs:[`auto`],states:[]})}},ge=[`Default`,`AppliesTheDraft`,`DropsTheDraftOnClose`,`Clears`,`SearchesTheOptions`,`LoadsTheOptions`,`FailsToLoadTheOptions`,`TopSlot`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => <CarrierList />
}`,...W.parameters?.docs?.source},description:{story:`A list page's filters: a checkbox filter and a searchable one for a long
list. Open the modal, check some options and apply them.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
  render: () => <CarrierList topSlot={api => <div className="flex gap-2">
                    <Button type="button" variant="secondary" size="sm" onClick={() => api.setFilters({
      lobs: ['umbrella'],
      states: ['WA']
    })}>
                        Northwest umbrella
                    </Button>
                    <Button type="button" variant="secondary" size="sm" onClick={api.clearFilters}>
                        Reset
                    </Button>
                </div>} />,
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
}`,...$.parameters?.docs?.source},description:{story:"The `topSlot` reads and writes the draft; what it sets shows in the filters at once.",...$.parameters?.docs?.description}}}})))()}_e();export{G as AppliesTheDraft,q as Clears,W as Default,K as DropsTheDraftOnClose,Q as FailsToLoadTheOptions,X as LoadsTheOptions,J as SearchesTheOptions,$ as TopSlot,ge as __namedExportsOrder,R as default};