import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t}from"./iframe-RPGeWJ7D.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,t as i}from"./createLucideIcon-BY3lT9Oo.js";import{n as a,t as o}from"./dist-CgtA2B5b.js";import{n as s,t as c}from"./button-B24pZotP.js";import{n as l,t as u}from"./skeleton-CqlDRNUm.js";import{n as ee,t as d}from"./modal-Ca7YUr7f.js";import{n as te,t as ne}from"./checkbox-group-D906Z9Pp.js";import{n as re,t as ie}from"./input-search-DFPtVLcs.js";var f,p;function m(){return(m=e((()=>{r(),f={name:`list-filter`,size:24,node:[[`path`,{d:`M2 5h20`,key:`1fs1ex`}],[`path`,{d:`M6 12h12`,key:`8npq4p`}],[`path`,{d:`M9 19h6`,key:`456am0`}]]},f.node,p=i(f)})))()}var h,g,_,v,y,b,x,ae,oe,S,C,w,se,T,ce,E,D,O,k,A,j;function le(){return(le=e((()=>{h=t(),m(),o(),s(),te(),re(),ee(),l(),g=n(),_=a({slots:{trigger:[`data-count:not-data-[count=0]:relative`,`data-count:not-data-[count=0]:border-2`,`data-count:not-data-[count=0]:border-border-default-base-inverse-secondary`,`data-count:not-data-[count=0]:before:absolute`,`data-count:not-data-[count=0]:before:-top-2`,`data-count:not-data-[count=0]:before:-right-2`,`data-count:not-data-[count=0]:before:flex`,`data-count:not-data-[count=0]:before:h-5`,`data-count:not-data-[count=0]:before:min-w-5`,`data-count:not-data-[count=0]:before:items-center`,`data-count:not-data-[count=0]:before:justify-center`,`data-count:not-data-[count=0]:before:rounded-full`,`data-count:not-data-[count=0]:before:border-2`,`data-count:not-data-[count=0]:before:border-bg-default-base-primary`,`data-count:not-data-[count=0]:before:bg-bg-default-base-inverse-tertiary`,`data-count:not-data-[count=0]:before:px-1`,`data-count:not-data-[count=0]:before:text-2xs`,`data-count:not-data-[count=0]:before:font-semibold`,`data-count:not-data-[count=0]:before:text-text-default-base-inverse-primary`,`data-count:not-data-[count=0]:before:content-[attr(data-count)]`],body:`flex flex-col gap-8`,footer:`justify-between`,group:`flex flex-col items-start gap-4`,label:`text-sm font-semibold text-text-default-base-primary`,options:`w-full`,searchList:`-m-1 h-33 w-[calc(100%+0.5rem)] overflow-y-auto p-1`,empty:`text-sm text-text-default-base-secondary`}}),v=_(),y=new Set([`searchText`,`searchTerm`,`offset`,`limit`,`page`,`pageSize`,`field`,`direction`]),b=e=>Array.isArray(e)&&e.length===3&&e[2]===`range`,x=e=>e!=null&&e!==``,ae=e=>typeof e==`object`&&!!e&&`start`in e&&`end`in e&&(x(e.start)||x(e.end)),oe=e=>b(e)||ae(e)?1:Array.isArray(e)?e.length:typeof e==`string`?e===``?0:1:+(e===!0||typeof e==`number`),S=e=>Object.entries(e).reduce((e,[t,n])=>y.has(t)?e:e+oe(n),0),C=e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e,y.has(e)?t:Array.isArray(t)&&!b(t)?[]:null])),w=(0,h.createContext)(null),se=e=>{let t=(0,h.use)(w);if(!t)throw Error(`${e} must be rendered inside a Filters.Root`);return t},T=({filters:e,onFiltersChange:t,topSlot:n,children:r})=>{let[i,a]=(0,h.useState)(!1),o=S(e);return(0,g.jsxs)(d.Root,{open:i,onOpenChange:a,children:[(0,g.jsx)(d.Trigger,{asChild:!0,children:(0,g.jsxs)(c,{variant:`ghost`,size:`sm`,"data-slot":`filters-trigger`,"data-count":o,"aria-label":o>0?`Filters, ${o} applied`:void 0,className:v.trigger(),children:[(0,g.jsx)(p,{}),`Filters`]})}),(0,g.jsxs)(d.Content,{children:[(0,g.jsx)(d.Title,{children:`Filters`}),(0,g.jsx)(ce,{filters:e,topSlot:n,onApply:e=>{t(e),a(!1)},children:r})]})]})},T.displayName=`Filters.Root`,ce=({filters:e,topSlot:t,onApply:n,children:r})=>{let[i,a]=(0,h.useState)(e),o=()=>a(e=>C(e)),s=S(i);return(0,g.jsxs)(w,{value:{values:i,setValue:(e,t)=>a(n=>({...n,[e]:t}))},children:[(0,g.jsxs)(d.Body,{"data-slot":`filters-body`,className:v.body(),children:[t?.({getFilters:()=>i,setFilters:e=>a(t=>({...t,...e})),clearFilters:o}),r]}),(0,g.jsxs)(d.Footer,{"data-slot":`filters-footer`,className:v.footer(),children:[(0,g.jsx)(c,{type:`button`,variant:`ghost`,onClick:o,children:`Clear all`}),(0,g.jsx)(c,{type:`button`,onClick:()=>n(i),children:s>0?`Apply filters (${s})`:`Apply filters`})]})]})},E=({label:e,labelId:t,onClear:n,children:r})=>(0,g.jsxs)(`div`,{"data-slot":`filters-group`,className:v.group(),children:[(0,g.jsx)(`h3`,{id:t,className:v.label(),children:e}),r,n&&(0,g.jsx)(c,{type:`button`,variant:`link`,onClick:n,children:`Clear filter`})]}),D=()=>(0,g.jsxs)(`div`,{"data-slot":`filters-loading`,className:`flex w-full flex-col gap-4`,children:[(0,g.jsx)(u,{className:`h-4 w-40`}),(0,g.jsx)(u,{className:`h-4 w-32`}),(0,g.jsx)(u,{className:`h-4 w-36`})]}),O=({options:e,query:t,filter:n,labelId:r,value:i,onValueChange:a})=>{let o=e instanceof Promise?(0,h.use)(e):e,s=t===void 0?o:n?n(t):o.filter(e=>e.label.toLowerCase().includes(t.toLowerCase()));return s.length===0?(0,g.jsx)(`p`,{className:v.empty(),children:`No results`}):(0,g.jsx)(ne.Root,{"aria-labelledby":r,value:i,onValueChange:a,className:v.options(),children:s.map(e=>(0,g.jsx)(ne.Item,{value:e.value,children:e.label},e.value))})},k=(e,t)=>{let{values:n,setValue:r}=se(t),i=n[e];return{value:Array.isArray(i)?i:[],setValue:t=>r(e,t)}},A=({name:e,label:t,options:n,isClearable:r=!1})=>{let i=(0,h.useId)(),{value:a,setValue:o}=k(e,`Filters.MultipleCheckbox`);return(0,g.jsx)(E,{label:t,labelId:i,onClear:r?()=>o([]):void 0,children:(0,g.jsx)(h.Suspense,{fallback:(0,g.jsx)(D,{}),children:(0,g.jsx)(O,{options:n,labelId:i,value:a,onValueChange:o})})})},A.displayName=`Filters.MultipleCheckbox`,j=({name:e,label:t,options:n,isClearable:r=!1,onSearch:i})=>{let a=(0,h.useId)(),[o,s]=(0,h.useState)(``),{value:c,setValue:l}=k(e,`Filters.MultipleCheckboxSyncSearch`);return(0,g.jsxs)(E,{label:t,labelId:a,onClear:r?()=>l([]):void 0,children:[(0,g.jsx)(ie,{"aria-label":`Search ${t}`,clearLabel:`Clear ${t} search`,value:o,onChange:e=>s(e.target.value),className:`w-full`}),(0,g.jsx)(`div`,{"data-slot":`filters-search-list`,className:v.searchList(),children:(0,g.jsx)(h.Suspense,{fallback:(0,g.jsx)(D,{}),children:(0,g.jsx)(O,{options:n,query:o,filter:i,labelId:a,value:c,onValueChange:l})})})]})},j.displayName=`Filters.MultipleCheckboxSyncSearch`;try{_.displayName=`filtersRecipe`,_.__docgenInfo={description:``,displayName:`filtersRecipe`,filePath:`/home/runner/work/design-system/design-system/src/filters/filters.tsx`,methods:[],props:{class:{defaultValue:null,declarations:[{fileName:`design-system/node_modules/.pnpm/tailwind-variants@4.1.0/node_modules/tailwind-variants/dist/types-CQw5YZqM.d.ts`,name:`TypeLiteral`},{fileName:`design-system/node_modules/.pnpm/tailwind-variants@4.1.0/node_modules/tailwind-variants/dist/types-CQw5YZqM.d.ts`,name:`TypeLiteral`}],description:``,name:`class`,required:!1,tags:{},type:{name:`ClassNameValue`}},className:{defaultValue:null,declarations:[{fileName:`design-system/node_modules/.pnpm/tailwind-variants@4.1.0/node_modules/tailwind-variants/dist/types-CQw5YZqM.d.ts`,name:`TypeLiteral`},{fileName:`design-system/node_modules/.pnpm/tailwind-variants@4.1.0/node_modules/tailwind-variants/dist/types-CQw5YZqM.d.ts`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`ClassNameValue`}}},tags:{}}}catch{}try{S.displayName=`countFilters`,S.__docgenInfo={description:"Every checked option counts once; a range, a `true`, a number or a text count once each.",displayName:`countFilters`,filePath:`/home/runner/work/design-system/design-system/src/filters/filters.tsx`,methods:[],props:{},tags:{}}}catch{}try{T.displayName=`Filters.Root`,T.__docgenInfo={description:'Filters for a list page: a "Filters" button that opens a modal with the\nfilters a page passes as children. The modal edits a draft of `filters`:\n"Apply filters" sends the whole draft to `onFiltersChange` and closes it,\n"Clear all" empties every filter, and closing it any other way drops the\ndraft. The button shows how many values are applied in a badge.\n\nPass the filters type as the generic, `<Filters.Root<CarrierFilters>>`, and\nthe same type to each filter, so `name` only takes the keys that fit it.',displayName:`Filters.Root`,filePath:`/home/runner/work/design-system/design-system/src/filters/filters.tsx`,methods:[],props:{filters:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"The applied values. The modal starts from them each time it opens, and the\ntrigger's badge counts them. The page's own query and paging keys\n(`searchText`, `page`, `limit`…) may stay in: they are not counted, and\n\"Clear all\" keeps them.",name:`filters`,required:!0,tags:{},type:{name:`Partial<Search>`}},onFiltersChange:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`Receives every value of the draft when "Apply filters" is pressed, then the modal closes.`,name:`onFiltersChange`,required:!0,tags:{},type:{name:`(filters: Partial<Search>) => void`}},topSlot:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`Content rendered above the filters, handed the draft to read and write.`,name:`topSlot`,required:!1,tags:{},type:{name:`((api: FiltersTopSlotApi<Search>) => ReactNode)`}},children:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"The filters: `Filters.MultipleCheckbox` and `Filters.MultipleCheckboxSyncSearch`.",name:`children`,required:!0,tags:{},type:{name:`ReactNode`}}},tags:{summary:`Modal of filters for a list page, applied together`,example:`\`\`\`tsx
import { Filters } from '@agentero/design-system/filters';

type CarrierFilters = { states: string[]; lobs: string[]; searchText: string };

<Filters.Root<CarrierFilters> filters={filters} onFiltersChange={setFilters}>
  <Filters.MultipleCheckbox<CarrierFilters> name="lobs" label="Line of business" options={lobs} />
  <Filters.MultipleCheckboxSyncSearch<CarrierFilters> name="states" label="State" options={states} />
</Filters.Root>
\`\`\``,dataAttribute:`{number} data-count - On the trigger: how many values are applied`}}}catch{}try{A.displayName=`Filters.MultipleCheckbox`,A.__docgenInfo={description:"One filter of a `Filters.Root`: a heading and a checkbox per option, editing\na `string[]` key of the filters. Each checked option counts once in the\ntrigger's badge.",displayName:`Filters.MultipleCheckbox`,filePath:`/home/runner/work/design-system/design-system/src/filters/filters.tsx`,methods:[],props:{name:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"The key of the filters it edits, one holding a `string[]`.",name:`name`,required:!0,tags:{},type:{name:`string`}},label:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`Heading of the filter, and the name of its checkbox group.`,name:`label`,required:!0,tags:{},type:{name:`string`}},options:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`The options, or a promise of them: the filter shows a skeleton until it resolves.`,name:`options`,required:!0,tags:{},type:{name:`FiltersOption[] | Promise<FiltersOption[]>`}},isClearable:{defaultValue:{value:`false`},declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:'Adds a "Clear filter" link under the options. Defaults to `false`.',name:`isClearable`,required:!1,tags:{},type:{name:`boolean`}}},tags:{summary:`Checkbox filter editing a string array key`}}}catch{}try{j.displayName=`Filters.MultipleCheckboxSyncSearch`,j.__docgenInfo={description:`\`Filters.MultipleCheckbox\` for a long list: a search field above the
options, which scroll in a fixed height. The search narrows what is shown
only; an option checked and then searched out of view stays checked.`,displayName:`Filters.MultipleCheckboxSyncSearch`,filePath:`/home/runner/work/design-system/design-system/src/filters/filters.tsx`,methods:[],props:{name:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:"The key of the filters it edits, one holding a `string[]`.",name:`name`,required:!0,tags:{},type:{name:`string`}},label:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`Heading of the filter, and the name of its checkbox group.`,name:`label`,required:!0,tags:{},type:{name:`string`}},options:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`The options, or a promise of them: the filter shows a skeleton until it resolves.`,name:`options`,required:!0,tags:{},type:{name:`FiltersOption[] | Promise<FiltersOption[]>`}},isClearable:{defaultValue:{value:`false`},declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:'Adds a "Clear filter" link under the options. Defaults to `false`.',name:`isClearable`,required:!1,tags:{},type:{name:`boolean`}},onSearch:{defaultValue:null,declarations:[{fileName:`design-system/src/filters/filters.tsx`,name:`TypeLiteral`}],description:`Returns the options to show for the text typed. Defaults to the options
whose label contains it, case ignored.`,name:`onSearch`,required:!1,tags:{},type:{name:`((query: string) => FiltersOption[])`}}},tags:{summary:`Checkbox filter with a search field, for long lists`}}}catch{}})))()}var M;function ue(){return(ue=e((()=>{le(),M={Root:T,MultipleCheckbox:A,MultipleCheckboxSyncSearch:j}})))()}var de,N,P,F,I,L,R,z,B,V,fe,H,U,W,G,K,q,J,Y,X,Z,Q,$,pe;function me(){return(me=e((()=>{de=t(),ue(),s(),N=n(),{expect:P,fn:F,screen:I,userEvent:L,waitFor:R,within:z}=__STORYBOOK_MODULE_TEST__,B={title:`Components/Filters`,component:M.Root,tags:[`autodocs`],argTypes:{filters:{control:!1},topSlot:{control:!1},children:{control:!1}},args:{filters:{},onFiltersChange:F(),children:null},parameters:{docs:{description:{component:`Filters is the "Filters" button of a list page and the modal it opens. The
modal edits a draft of the page's filters; "Apply filters" hands the whole
draft back, and the button counts what is applied in a badge.`}}}},V=[`!dev`,`!autodocs`,`!manifest`],fe=[{value:`home`,label:`Home`},{value:`auto`,label:`Auto`},{value:`umbrella`,label:`Umbrella`}],H=[{value:`AZ`,label:`Arizona`},{value:`CA`,label:`California`},{value:`CO`,label:`Colorado`},{value:`FL`,label:`Florida`},{value:`NV`,label:`Nevada`},{value:`TX`,label:`Texas`},{value:`WA`,label:`Washington`}],U=F(),W=({initial:e={lobs:[],states:[]},isClearable:t,stateOptions:n=H,topSlot:r})=>{let[i,a]=(0,de.useState)(e);return(0,N.jsxs)(`div`,{className:`flex flex-col items-start gap-4 p-4`,children:[(0,N.jsxs)(M.Root,{filters:i,topSlot:r,onFiltersChange:e=>{U(e),a(e)},children:[(0,N.jsx)(M.MultipleCheckbox,{name:`lobs`,label:`Line of business`,options:fe,isClearable:t}),(0,N.jsx)(M.MultipleCheckboxSyncSearch,{name:`states`,label:`State`,options:n})]}),(0,N.jsx)(`output`,{"aria-label":`Applied filters`,children:JSON.stringify(i)})]})},G=async e=>(await L.click(z(e).getByRole(`button`,{name:/^Filters/})),z(await I.findByRole(`dialog`,{name:`Filters`}))),K={render:()=>(0,N.jsx)(W,{})},q={tags:V,render:()=>(0,N.jsx)(W,{initial:{lobs:[],states:[],searchText:`acme`,page:2}}),play:async({canvasElement:e})=>{U.mockClear();let t=z(e).getByRole(`button`,{name:/^Filters/});await P(t).toHaveAttribute(`data-count`,`0`);let n=await G(e);await P(n.getByRole(`group`,{name:`Line of business`})).toBeInTheDocument(),await L.click(n.getByRole(`checkbox`,{name:`Home`})),await L.click(n.getByRole(`checkbox`,{name:`Texas`})),await P(t).toHaveAttribute(`data-count`,`0`),await P(U).not.toHaveBeenCalled(),await L.click(n.getByRole(`button`,{name:`Apply filters (2)`})),await P(U).toHaveBeenCalledWith({lobs:[`home`],states:[`TX`],searchText:`acme`,page:2}),await R(()=>P(I.queryByRole(`dialog`)).not.toBeInTheDocument()),await P(t).toHaveAttribute(`data-count`,`2`),await P(t).toHaveAccessibleName(`Filters, 2 applied`),await P(t).toHaveFocus()}},J={tags:V,render:()=>(0,N.jsx)(W,{initial:{lobs:[`auto`],states:[]}}),play:async({canvasElement:e})=>{U.mockClear();let t=await G(e);await P(t.getByRole(`checkbox`,{name:`Auto`})).toBeChecked(),await L.click(t.getByRole(`checkbox`,{name:`Auto`})),await L.click(t.getByRole(`checkbox`,{name:`Home`})),await L.click(t.getByRole(`button`,{name:`Close`})),await R(()=>P(I.queryByRole(`dialog`)).not.toBeInTheDocument()),t=await G(e),await P(t.getByRole(`checkbox`,{name:`Auto`})).toBeChecked(),await P(t.getByRole(`checkbox`,{name:`Home`})).not.toBeChecked(),await P(U).not.toHaveBeenCalled()}},Y={tags:V,render:()=>(0,N.jsx)(W,{isClearable:!0,initial:{lobs:[`home`,`auto`],states:[`CA`],appointed:!0,searchText:`acme`}}),play:async({canvasElement:e})=>{U.mockClear();let t=z(e).getByRole(`button`,{name:/^Filters/});await P(t).toHaveAttribute(`data-count`,`4`);let n=await G(e);await L.click(n.getByRole(`button`,{name:`Clear filter`})),await P(n.getByRole(`checkbox`,{name:`Home`})).not.toBeChecked(),await P(n.getByRole(`checkbox`,{name:`California`})).toBeChecked(),await P(n.getByRole(`button`,{name:`Apply filters (2)`})).toBeInTheDocument(),await L.click(n.getByRole(`button`,{name:`Clear all`})),await P(n.getByRole(`checkbox`,{name:`California`})).not.toBeChecked(),await L.click(n.getByRole(`button`,{name:`Apply filters`})),await P(U).toHaveBeenCalledWith({lobs:[],states:[],appointed:null,searchText:`acme`}),await P(t).toHaveAttribute(`data-count`,`0`)}},X={tags:V,render:()=>(0,N.jsx)(W,{}),play:async({canvasElement:e})=>{U.mockClear();let t=await G(e),n=t.getByRole(`searchbox`,{name:`Search State`});await L.click(t.getByRole(`checkbox`,{name:`Arizona`})),await L.type(n,`co`),await P(t.getByRole(`checkbox`,{name:`Colorado`})).toBeInTheDocument(),await P(t.queryByRole(`checkbox`,{name:`Arizona`})).not.toBeInTheDocument(),await L.click(t.getByRole(`checkbox`,{name:`Colorado`})),await L.type(n,`x`),await P(t.getByText(`No results`)).toBeInTheDocument(),await L.click(t.getByRole(`button`,{name:`Clear State search`})),await P(t.getByRole(`checkbox`,{name:`Arizona`})).toBeChecked(),await L.click(t.getByRole(`button`,{name:`Apply filters (2)`})),await P(U).toHaveBeenCalledWith({lobs:[],states:[`AZ`,`CO`]})}},Z=()=>{},Q={tags:V,render:()=>(0,N.jsx)(W,{stateOptions:new Promise(e=>{Z=e})}),play:async({canvasElement:e})=>{await G(e);let t=z(I.getByRole(`dialog`));await P(t.getByRole(`checkbox`,{name:`Home`})).toBeInTheDocument(),await P(I.getByRole(`dialog`).querySelector(`[data-slot=filters-loading]`)).not.toBeNull(),Z(H),await P(await t.findByRole(`checkbox`,{name:`Texas`})).toBeInTheDocument()}},$={tags:V,render:()=>(0,N.jsx)(W,{topSlot:e=>(0,N.jsxs)(`div`,{className:`flex gap-2`,children:[(0,N.jsx)(c,{type:`button`,variant:`secondary`,size:`sm`,onClick:()=>e.setFilters({lobs:[`umbrella`],states:[`WA`]}),children:`Northwest umbrella`}),(0,N.jsx)(c,{type:`button`,variant:`secondary`,size:`sm`,onClick:e.clearFilters,children:`Reset`})]})}),play:async({canvasElement:e})=>{U.mockClear();let t=await G(e);await L.click(t.getByRole(`button`,{name:`Northwest umbrella`})),await P(t.getByRole(`checkbox`,{name:`Umbrella`})).toBeChecked(),await P(t.getByRole(`checkbox`,{name:`Washington`})).toBeChecked(),await L.click(t.getByRole(`button`,{name:`Reset`})),await P(t.getByRole(`checkbox`,{name:`Umbrella`})).not.toBeChecked(),await L.click(t.getByRole(`checkbox`,{name:`Auto`})),await L.click(t.getByRole(`button`,{name:`Apply filters (1)`})),await P(U).toHaveBeenCalledWith({lobs:[`auto`],states:[]})}},pe=[`Default`,`AppliesTheDraft`,`DropsTheDraftOnClose`,`Clears`,`SearchesTheOptions`,`LoadsTheOptions`,`TopSlot`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => <CarrierList />
}`,...K.parameters?.docs?.source},description:{story:`A list page's filters: a checkbox filter and a searchable one for a long
list. Open the modal, check some options and apply them.

@summary Filters modal with a checkbox and a searchable filter`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source},description:{story:`Nothing reaches the page until "Apply filters", which sends the whole draft,
keeps the page's own keys, closes the modal and puts the count on the
trigger.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source},description:{story:`Closing the modal without applying drops the draft: it opens again on the applied values.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source},description:{story:`"Clear all" empties every filter in the draft and keeps the page's own keys;
"Clear filter" empties one.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source},description:{story:`The search narrows the options shown; an option checked and searched out of
view stays checked, and a search with no match says so.`,...X.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source},description:{story:`Options passed as a promise show a skeleton until it resolves.`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source},description:{story:"The `topSlot` reads and writes the draft; what it sets shows in the filters at once.",...$.parameters?.docs?.description}}}})))()}me();export{q as AppliesTheDraft,Y as Clears,K as Default,J as DropsTheDraftOnClose,Q as LoadsTheOptions,X as SearchesTheOptions,$ as TopSlot,pe as __namedExportsOrder,B as default};