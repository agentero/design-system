import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{n,t as r}from"./createLucideIcon-ByMazUkl.js";import{i as ee,n as i,r as a,t as o}from"./arrow-up-BvYKbb5p.js";import{n as s,t as c}from"./check-BE8vgNlx.js";import{n as l,t as u}from"./chevron-down-BqAzcpuL.js";import{i as d,n as f,r as te,t as ne}from"./ellipsis-CHAt4Ydi.js";import{n as re,t as p}from"./chevron-right-CQN8V3D_.js";import{a as ie,c as ae,i as oe,n as se,o as ce,r as m,s as h,t as g}from"./triangle-exclamation-point-CeApcQWI.js";import{i as _,n as v,r as y,t as b}from"./eye-D-Z7L6j8.js";import{n as x,t as S}from"./info-C_h3WjWU.js";import{n as C,t as w}from"./plus-CQpqAbiI.js";import{n as T,t as E}from"./search-C62SttPV.js";import{n as D,t as O}from"./trash-kQihgRwb.js";import{n as k,t as A}from"./x-B1LclGd5.js";import{n as j,t as M}from"./button-Dx6EOK5N.js";import{a as N,i as le,n as P,o as F,r as I,s as L,t as R}from"./custom-QpVCVstI.js";var z,B;function V(){return(V=e((()=>{n(),(z={name:`bell`,size:24,node:[[`path`,{d:`M10.268 21a2 2 0 0 0 3.464 0`,key:`vwvbt9`}],[`path`,{d:`M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326`,key:`11g9vi`}]]}).node,B=r(z)})))()}var H,U;function W(){return(W=e((()=>{n(),(H={name:`download`,size:24,node:[[`path`,{d:`M12 15V3`,key:`m9g1x1`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}],[`path`,{d:`m7 10 5 5 5-5`,key:`brsn70`}]]}).node,U=r(H)})))()}var G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ee(),i(),V(),s(),l(),d(),re(),ce(),ae(),W(),f(),v(),_(),x(),C(),T(),oe(),D(),se(),k(),j(),L(),G=t(),K={title:`Foundations/Icons`,parameters:{docs:{description:{component:"Icons ship with the design system. `lucide-react` is a runtime dependency\nhere and reaches consumers through the `@agentero/design-system/icons`\nsubpath, so nothing is declared or versioned on the consumer side.\n\nThere is no wrapper component and no size scale: a lucide icon is a plain\nSVG that takes `className`, so Tailwind already does the job — `size-*` for\nsize, a `text-*` token for color, `shrink-0` when it sits next to text in a\nflex row. The stroke is 1.5, as the Figma library draws it: the theme sets\nit on every `svg.lucide`, so don't pass `strokeWidth` (the prop loses to that\nrule); put a `stroke-*` class on the icon when one really needs another.\n\nAlways import the `*Icon` form. Lucide also exports bare names such as `Tag`,\n`Table` and `Command` that collide with design-system components, so an\nauto-import on the bare name lands on the icon.\n\n```tsx\nimport { ChevronRightIcon } from '@agentero/design-system/icons';\n\n<ChevronRightIcon className=\"size-4 shrink-0 text-icon-default-base-secondary\" />\n```"}},layout:`padded`},tags:[`autodocs`,`!manifest`]},q={render:()=>G.jsx(`div`,{className:`flex items-end gap-8 text-icon-default-base-primary`,children:[`size-3.5`,`size-4`,`size-5`,`size-6`].map(e=>G.jsxs(`div`,{className:`flex flex-col items-center gap-2`,children:[G.jsx(p,{className:e}),G.jsx(`span`,{className:`text-xs text-text-default-base-tertiary`,children:e})]},e))})},J={render:()=>G.jsx(`div`,{className:`flex gap-8`,children:[{token:`text-icon-default-base-primary`,Icon:B,label:`primary`},{token:`text-icon-default-base-secondary`,Icon:B,label:`secondary`},{token:`text-icon-default-base-tertiary`,Icon:B,label:`tertiary`},{token:`text-icon-default-danger-primary`,Icon:g,label:`danger`},{token:`text-icon-default-positive-primary`,Icon:h,label:`positive`}].map(({token:e,Icon:t,label:n})=>G.jsxs(`div`,{className:`flex flex-col items-center gap-2 ${e}`,children:[G.jsx(t,{className:`size-5`}),G.jsx(`span`,{className:`text-xs text-text-default-base-tertiary`,children:n})]},n))})},Y={render:()=>G.jsx(`div`,{className:`grid grid-cols-2 gap-4 text-icon-default-base-primary sm:grid-cols-4`,children:[{Icon:p,name:`ChevronRightIcon`,where:`Pagination, DropdownMenu`},{Icon:te,name:`ChevronLeftIcon`,where:`Pagination`},{Icon:u,name:`ChevronDownIcon`,where:`Accordion, Combobox, Table`},{Icon:c,name:`CheckIcon`,where:`CheckList`},{Icon:A,name:`XIcon`,where:`Alert, Modal, Toast`},{Icon:E,name:`SearchIcon`,where:`Command, Combobox, InputSearch`},{Icon:I,name:`CircleXFilledIcon`,where:`Combobox, InputSearch clear`},{Icon:b,name:`EyeIcon`,where:`InputPassword`},{Icon:y,name:`EyeClosedIcon`,where:`InputPassword`},{Icon:o,name:`ArrowUpIcon`,where:`DataTable sorted`},{Icon:a,name:`ArrowUpDownIcon`,where:`DataTable sortable`},{Icon:ne,name:`EllipsisIcon`,where:`Pagination ellipsis`},{Icon:h,name:`CircleCheckIcon`,where:`Alert`},{Icon:ie,name:`CircleAlertIcon`,where:`Alert`},{Icon:g,name:`TriangleAlertIcon`,where:`Alert`},{Icon:S,name:`InfoIcon`,where:`Alert, Field`},{Icon:P,name:`CircleCheckFilledIcon`,where:`Toast`},{Icon:R,name:`CircleAlertFilledIcon`,where:`Toast`},{Icon:N,name:`TriangleAlertFilledIcon`,where:`Toast`},{Icon:le,name:`InfoFilledIcon`,where:`Toast`},{Icon:m,name:`StarIcon`,where:`Alert creative`}].map(({Icon:e,name:t,where:n})=>G.jsxs(`div`,{className:`flex items-start gap-2`,children:[G.jsx(e,{className:`size-5 shrink-0`}),G.jsxs(`span`,{className:`flex flex-col text-xs`,children:[G.jsx(`span`,{className:`text-text-default-base-primary`,children:t}),G.jsx(`span`,{className:`text-text-default-base-tertiary`,children:n})]})]},t))})},X={render:()=>G.jsx(`div`,{className:`grid grid-cols-2 gap-4 text-icon-default-base-primary sm:grid-cols-4`,children:Object.entries(F).map(([e,t])=>G.jsxs(`div`,{className:`flex items-center gap-2`,children:[G.jsx(t,{className:`size-5 shrink-0`}),G.jsx(`span`,{className:`text-xs text-text-default-base-primary`,children:e})]},e))})},Z={render:()=>G.jsxs(`div`,{className:`flex items-center gap-4`,children:[G.jsxs(M,{children:[G.jsx(w,{}),`Create agent`]}),G.jsxs(`span`,{className:`flex items-center gap-2 text-sm text-text-default-base-secondary`,children:[G.jsx(U,{className:`size-4 shrink-0`}),`Download report`]}),G.jsxs(`span`,{className:`flex items-center gap-2 text-sm text-text-default-danger-primary`,children:[G.jsx(O,{className:`size-4 shrink-0`}),`Delete`]})]})},Q=[`Sizes`,`Colors`,`InComponents`,`Custom`,`InComposition`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="flex items-end gap-8 text-icon-default-base-primary">
			{['size-3.5', 'size-4', 'size-5', 'size-6'].map(size => (
				<div key={size} className="flex flex-col items-center gap-2">
					<ChevronRightIcon className={size} />
					<span className="text-xs text-text-default-base-tertiary">{size}</span>
				</div>
			))}
		</div>
	)
}`,...q.parameters?.docs?.source},description:{story:"Size comes from a `size-*` class on the icon. The design system imposes no\nscale — components pick the size that fits their own density.",...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="flex gap-8">
			{[
				{ token: 'text-icon-default-base-primary', Icon: BellIcon, label: 'primary' },
				{ token: 'text-icon-default-base-secondary', Icon: BellIcon, label: 'secondary' },
				{ token: 'text-icon-default-base-tertiary', Icon: BellIcon, label: 'tertiary' },
				{ token: 'text-icon-default-danger-primary', Icon: TriangleAlertIcon, label: 'danger' },
				{ token: 'text-icon-default-positive-primary', Icon: CircleCheckIcon, label: 'positive' }
			].map(({ token, Icon, label }) => (
				<div key={label} className={\`flex flex-col items-center gap-2 \${token}\`}>
					<Icon className="size-5" />
					<span className="text-xs text-text-default-base-tertiary">{label}</span>
				</div>
			))}
		</div>
	)
}`,...J.parameters?.docs?.source},description:{story:'Lucide paints with `stroke="currentColor"` and leaves `fill` empty, so color\ncomes from a `text-*` token — **not** from `fill-*`, which is what the old\ninlined Material glyphs used and which does nothing here.',...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="grid grid-cols-2 gap-4 text-icon-default-base-primary sm:grid-cols-4">
			{[
				{ Icon: ChevronRightIcon, name: 'ChevronRightIcon', where: 'Pagination, DropdownMenu' },
				{ Icon: ChevronLeftIcon, name: 'ChevronLeftIcon', where: 'Pagination' },
				{ Icon: ChevronDownIcon, name: 'ChevronDownIcon', where: 'Accordion, Combobox, Table' },
				{ Icon: CheckIcon, name: 'CheckIcon', where: 'CheckList' },
				{ Icon: XIcon, name: 'XIcon', where: 'Alert, Modal, Toast' },
				{ Icon: SearchIcon, name: 'SearchIcon', where: 'Command, Combobox, InputSearch' },
				{
					Icon: custom.CircleXFilledIcon,
					name: 'CircleXFilledIcon',
					where: 'Combobox, InputSearch clear'
				},
				{ Icon: EyeIcon, name: 'EyeIcon', where: 'InputPassword' },
				{ Icon: EyeClosedIcon, name: 'EyeClosedIcon', where: 'InputPassword' },
				{ Icon: ArrowUpIcon, name: 'ArrowUpIcon', where: 'DataTable sorted' },
				{ Icon: ArrowUpDownIcon, name: 'ArrowUpDownIcon', where: 'DataTable sortable' },
				{ Icon: EllipsisIcon, name: 'EllipsisIcon', where: 'Pagination ellipsis' },
				{ Icon: CircleCheckIcon, name: 'CircleCheckIcon', where: 'Alert' },
				{ Icon: CircleAlertIcon, name: 'CircleAlertIcon', where: 'Alert' },
				{ Icon: TriangleAlertIcon, name: 'TriangleAlertIcon', where: 'Alert' },
				{ Icon: InfoIcon, name: 'InfoIcon', where: 'Alert, Field' },
				{ Icon: custom.CircleCheckFilledIcon, name: 'CircleCheckFilledIcon', where: 'Toast' },
				{ Icon: custom.CircleAlertFilledIcon, name: 'CircleAlertFilledIcon', where: 'Toast' },
				{ Icon: custom.TriangleAlertFilledIcon, name: 'TriangleAlertFilledIcon', where: 'Toast' },
				{ Icon: custom.InfoFilledIcon, name: 'InfoFilledIcon', where: 'Toast' },
				{ Icon: StarIcon, name: 'StarIcon', where: 'Alert creative' }
			].map(({ Icon, name, where }) => (
				<div key={name} className="flex items-start gap-2">
					<Icon className="size-5 shrink-0" />
					<span className="flex flex-col text-xs">
						<span className="text-text-default-base-primary">{name}</span>
						<span className="text-text-default-base-tertiary">{where}</span>
					</span>
				</div>
			))}
		</div>
	)
}`,...Y.parameters?.docs?.source},description:{story:`The icons the components themselves render, with the name each one replaced.
The Checkbox check and minus, and the Combobox row check that mirrors them,
are not here: they are the Figma Base Checkbox glyphs, kept as local SVGs.
Use this page to check a swap before reaching for a different lucide glyph.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="grid grid-cols-2 gap-4 text-icon-default-base-primary sm:grid-cols-4">
			{Object.entries(custom).map(([name, Icon]) => (
				<div key={name} className="flex items-center gap-2">
					<Icon className="size-5 shrink-0" />
					<span className="text-xs text-text-default-base-primary">{name}</span>
				</div>
			))}
		</div>
	)
}`,...X.parameters?.docs?.source},description:{story:"Glyphs the Figma library draws and lucide doesn't ship. They come from the same\nsubpath and behave like any lucide icon: `size-*`, a `text-*` token, and the\nfilled ones paint with `currentColor` too.",...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="flex items-center gap-4">
			<Button>
				<PlusIcon />
				Create agent
			</Button>
			<span className="flex items-center gap-2 text-sm text-text-default-base-secondary">
				<DownloadIcon className="size-4 shrink-0" />
				Download report
			</span>
			<span className="flex items-center gap-2 text-sm text-text-default-danger-primary">
				<Trash2Icon className="size-4 shrink-0" />
				Delete
			</span>
		</div>
	)
}`,...Z.parameters?.docs?.source},description:{story:"Next to text: `size-*` to match the line, `shrink-0` so the flex row can't\nsquash it, and no color of its own so it follows the parent's token. Inside a\nButton none of that is needed: the recipe sizes the icon and colors it.",...Z.parameters?.docs?.description}}}})))()}$();export{J as Colors,X as Custom,Y as InComponents,Z as InComposition,q as Sizes,Q as __namedExportsOrder,K as default};