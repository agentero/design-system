import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-Bwvn7AEw.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{n as i,t as a}from"./plus-C3hsmOhr.js";import{n as o,t as s}from"./x-DduLunkT.js";import{n as c,t as l}from"./button-D1ptsSv8.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{n(),i(),o(),c(),u=r(),t(),{expect:d,within:f}=__STORYBOOK_MODULE_TEST__,p=e=>(0,u.jsx)(`svg`,{viewBox:`0 0 24 24`,xmlns:`http://www.w3.org/2000/svg`,"aria-hidden":!0,...e,children:(0,u.jsx)(`path`,{d:`M11.25 12.75H6.25a.75.75 0 0 1 0-1.5h5v-5a.75.75 0 0 1 1.5 0v5h5a.75.75 0 0 1 0 1.5h-5v5a.75.75 0 0 1-1.5 0z`})}),m=e=>(0,u.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,"aria-hidden":!0,...e,children:(0,u.jsx)(`path`,{fill:`#434856`,d:`M11.25 12.75H6.25a.75.75 0 0 1 0-1.5h5v-5a.75.75 0 0 1 1.5 0v5h5a.75.75 0 0 1 0 1.5h-5v5a.75.75 0 0 1-1.5 0z`})}),h=e=>(0,u.jsxs)(`svg`,{viewBox:`0 0 24 24`,fill:`#000000`,xmlns:`http://www.w3.org/2000/svg`,"aria-hidden":!0,...e,children:[(0,u.jsx)(`path`,{d:`M0 0h24v24H0z`,fill:`none`}),(0,u.jsx)(`path`,{d:`M11.25 12.75H6.25a.75.75 0 0 1 0-1.5h5v-5a.75.75 0 0 1 1.5 0v5h5a.75.75 0 0 1 0 1.5h-5v5a.75.75 0 0 1-1.5 0z`})]}),g=`Button`,_=[`primary`,`secondary`,`tertiary`,`ghost`,`link`],v=[`xs`,`sm`,`md`,`lg`],y=[`primary`,`secondary`,`tertiary`,`ghost`],b=({children:e})=>(0,u.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`1rem`},children:e}),x=({children:e})=>(0,u.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1rem`},children:e}),S={title:`Components/Button`,component:l,tags:[`autodocs`],argTypes:{children:{control:`text`,table:{type:{summary:`React.ReactNode`}}},variant:{control:`radio`,options:_},size:{control:`radio`,options:v},status:{control:`radio`,options:[void 0,`danger`]},loading:{control:`boolean`},disabled:{control:`boolean`},rounded:{control:`boolean`}},args:{children:g,variant:`primary`,size:`sm`},parameters:{docs:{description:{component:"Button is the design system's primary actionable control. Pick `variant` to\nexpress hierarchy, `size` for prominence, and `status=\"danger\"` for\ndestructive actions. Pass `asChild` to render Button's styles on any nested\nelement — a plain `<a>`, a framework `<Link>`, or a custom component —\nwithout Button binding to any particular framework."}}}},C={},w={render:()=>(0,u.jsx)(b,{children:_.map(e=>(0,u.jsx)(l,{variant:e,children:g},e))})},T={render:()=>(0,u.jsx)(b,{children:v.map(e=>(0,u.jsx)(l,{size:e,children:g},e))})},E={render:()=>(0,u.jsx)(b,{children:_.map(e=>(0,u.jsx)(l,{asChild:!0,variant:e,disabled:!0,children:(0,u.jsx)(`a`,{children:g})},e))})},D={render:()=>(0,u.jsx)(x,{children:_.map(e=>(0,u.jsx)(b,{children:v.map(t=>(0,u.jsxs)(l,{variant:e,size:t,children:[(0,u.jsx)(a,{}),g,(0,u.jsx)(a,{})]},t))},e))})},O=e=>{let t=e.querySelector(`path:not([fill=none])`),n=e.querySelector(`path[fill=none]`);return{color:getComputedStyle(e).color,svgFill:getComputedStyle(e).fill,pathFill:getComputedStyle(t).fill,pathStroke:getComputedStyle(t).stroke,strokeWidth:getComputedStyle(t).strokeWidth,maskFill:n?getComputedStyle(n).fill:void 0}},k={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>(0,u.jsx)(x,{children:y.map(e=>(0,u.jsxs)(b,{children:[(0,u.jsxs)(l,{variant:e,children:[(0,u.jsx)(a,{}),`lucide`]}),(0,u.jsxs)(l,{variant:e,children:[(0,u.jsx)(p,{}),`bare path`]}),(0,u.jsxs)(l,{variant:e,children:[(0,u.jsx)(m,{}),`hardcoded fill`]}),(0,u.jsxs)(l,{variant:e,children:[(0,u.jsx)(h,{}),`masked`]})]},e))}),play:async({canvasElement:e})=>{let t=[...e.querySelectorAll(`button svg`)].map(O);await d(t).toHaveLength(y.length*4);for(let e=0;e<t.length;e+=4){let[n,r,i,a]=t.slice(e,e+4);await d(r.color).toBe(n.color),await d(i.color).toBe(n.color),await d(a.color).toBe(n.color),await d(n.pathStroke).toBe(n.color),await d(n.pathFill).toBe(`none`),await d(n.strokeWidth).toBe(`1.5px`),await d(r.pathFill).toBe(n.color),await d(i.pathFill).toBe(n.color),await d(a.pathFill).toBe(n.color),await d(a.maskFill).toBe(`none`)}}},A={render:()=>(0,u.jsx)(x,{children:y.map(e=>(0,u.jsx)(b,{children:v.map(t=>(0,u.jsx)(l,{variant:e,size:t,"aria-label":`Close`,children:(0,u.jsx)(s,{})},t))},e))})},j={render:()=>(0,u.jsx)(x,{children:y.map(e=>(0,u.jsx)(b,{children:v.map(t=>(0,u.jsxs)(`div`,{style:{display:`flex`,gap:`0.5rem`,alignItems:`center`},children:[(0,u.jsx)(l,{variant:e,size:t,loading:!0,"aria-label":`Loading`,children:(0,u.jsx)(a,{})}),(0,u.jsx)(l,{variant:e,size:t,loading:!0,children:g})]},t))},e))})},M={render:()=>(0,u.jsxs)(x,{children:[(0,u.jsx)(b,{children:_.map(e=>(0,u.jsxs)(l,{variant:e,status:`danger`,children:[(0,u.jsx)(a,{}),g,(0,u.jsx)(a,{})]},e))}),(0,u.jsx)(b,{children:_.map(e=>(0,u.jsx)(l,{asChild:!0,variant:e,status:`danger`,disabled:!0,children:(0,u.jsxs)(`a`,{children:[(0,u.jsx)(a,{}),g,(0,u.jsx)(a,{})]})},e))})]})},N={render:()=>(0,u.jsx)(x,{children:y.map(e=>(0,u.jsx)(b,{children:v.map(t=>(0,u.jsxs)(l,{variant:e,size:t,rounded:!0,children:[(0,u.jsx)(a,{}),g,(0,u.jsx)(a,{})]},t))},e))})},P={render:()=>(0,u.jsxs)(b,{children:[(0,u.jsx)(l,{asChild:!0,variant:`primary`,children:(0,u.jsx)(`a`,{href:`/dashboard`,children:`Go to dashboard`})}),(0,u.jsx)(l,{asChild:!0,variant:`secondary`,children:(0,u.jsx)(`a`,{href:`https://agentero.com`,target:`_blank`,rel:`noreferrer`,children:`Visit Agentero`})})]})},F=e=>{let t=document.createElement(`span`);t.style.backgroundColor=`var(${e})`,document.body.append(t);let n=getComputedStyle(t).backgroundColor;return t.remove(),n},I={render:()=>(0,u.jsxs)(x,{children:[(0,u.jsx)(b,{children:y.map(e=>(0,u.jsx)(l,{variant:e,"aria-haspopup":`menu`,"aria-expanded":`true`,children:`${e} menu open`},e))}),(0,u.jsxs)(b,{children:[(0,u.jsx)(l,{variant:`secondary`,"aria-expanded":`true`,children:`Section expanded`}),(0,u.jsx)(l,{variant:`secondary`,status:`danger`,"aria-haspopup":`menu`,"aria-expanded":`true`,children:`Danger menu open`}),(0,u.jsx)(l,{variant:`secondary`,loading:!0,"aria-haspopup":`menu`,"aria-expanded":`true`,children:`Loading menu open`})]})]}),play:async({canvasElement:e})=>{let t=f(e);for(let e of y){let n=t.getByRole(`button`,{name:`${e} menu open`});await d(getComputedStyle(n).backgroundColor).toBe(F(`--color-bg-button-${e}-hover`))}let n=t.getByRole(`button`,{name:`Section expanded`});await d(getComputedStyle(n).backgroundColor).toBe(F(`--color-bg-button-secondary-enable`));let r=t.getByRole(`button`,{name:`Danger menu open`});await d(getComputedStyle(r).backgroundColor).toBe(F(`--color-bg-button-secondary-destructive-hover`));let i=t.getByText(`Loading menu open`).closest(`button`);await d(getComputedStyle(i).backgroundColor).toBe(F(`--color-bg-button-secondary-disable`))}},L=[`Default`,`Variants`,`Sizes`,`Disabled`,`WithIcons`,`LegacyFilledIcon`,`OnlyIcon`,`Loading`,`Status`,`Rounded`,`AsChild`,`OpenTrigger`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{}`,...C.parameters?.docs?.source},description:{story:"Args-controlled playground. Toggle `variant`, `size`, `status`, `loading`,\n`disabled`, and `rounded` from the Controls panel to explore every visual\ncombination of the Button.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Row>
			{VARIANTS.map(variant => (
				<Button key={variant} variant={variant}>
					{TEXT}
				</Button>
			))}
		</Row>
	)
}`,...w.parameters?.docs?.source},description:{story:"All five variants at the default `sm` size. Variants express visual\nhierarchy: `primary` for the main CTA, `secondary` / `tertiary` for\nsupporting actions, `ghost` for low-emphasis inline actions, and `link`\nfor text-only actions.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Row>
			{SIZES.map(size => (
				<Button key={size} size={size}>
					{TEXT}
				</Button>
			))}
		</Row>
	)
}`,...T.parameters?.docs?.source},description:{story:"All four sizes at the default `primary` variant. Sizes scale from `xs`\n(24px) for dense toolbars up to `lg` (48px) for hero CTAs.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Row>
			{VARIANTS.map(variant => (
				<Button asChild key={variant} variant={variant} disabled>
					{/* oxlint-disable-next-line jsx-a11y/anchor-is-valid -- a disabled link has no href */}
					<a>{TEXT}</a>
				</Button>
			))}
		</Row>
	)
}`,...E.parameters?.docs?.source},description:{story:"Disabled state across all variants. Rendered via `asChild` with `<a>`\nchildren to show the disabled treatment applied via className — native\nanchors ignore the `disabled` attribute, so Button emits `aria-disabled`\nand `data-disabled` on the child instead.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Stack>
			{VARIANTS.map(variant => (
				<Row key={variant}>
					{SIZES.map(size => (
						<Button key={size} variant={variant} size={size}>
							<PlusIcon />
							{TEXT}
							<PlusIcon />
						</Button>
					))}
				</Row>
			))}
		</Stack>
	)
}`,...D.parameters?.docs?.source},description:{story:`Variant × size grid with leading and trailing icons.`,...D.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	render: () => (
		<Stack>
			{NON_LINK_VARIANTS.map(variant => (
				<Row key={variant}>
					<Button variant={variant}>
						<PlusIcon />
						lucide
					</Button>
					<Button variant={variant}>
						<LegacyBarePathIcon />
						bare path
					</Button>
					<Button variant={variant}>
						<LegacyHardcodedFillIcon />
						hardcoded fill
					</Button>
					<Button variant={variant}>
						<LegacyMaskedIcon />
						masked
					</Button>
				</Row>
			))}
		</Stack>
	),
	play: async ({ canvasElement }) => {
		const icons = [...canvasElement.querySelectorAll<SVGElement>('button svg')].map(paintedWith);
		await expect(icons).toHaveLength(NON_LINK_VARIANTS.length * 4);
		for (let i = 0; i < icons.length; i += 4) {
			const [lucide, barePath, hardcoded, masked] = icons.slice(i, i + 4) as [
				Paint,
				Paint,
				Paint,
				Paint
			];
			// Each row is one variant: lucide, bare path, hardcoded fill, masked.
			await expect(barePath.color).toBe(lucide.color);
			await expect(hardcoded.color).toBe(lucide.color);
			await expect(masked.color).toBe(lucide.color);
			await expect(lucide.pathStroke).toBe(lucide.color);
			await expect(lucide.pathFill).toBe('none');
			// The library's 1.5 stroke, not lucide's default 2.
			await expect(lucide.strokeWidth).toBe('1.5px');
			await expect(barePath.pathFill).toBe(lucide.color);
			await expect(hardcoded.pathFill).toBe(lucide.color);
			await expect(masked.pathFill).toBe(lucide.color);
			await expect(masked.maskFill).toBe('none');
		}
	}
}`,...k.parameters?.docs?.source},description:{story:"Test only, hidden from the sidebar, the docs and the agents' manifest\n(`!dev`, `!autodocs`, `!manifest`). The\nlegacy shapes must land on the button's color like a lucide icon in every\nvariant; this is what catches the two compatibility rules regressing.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Stack>
			{NON_LINK_VARIANTS.map(variant => (
				<Row key={variant}>
					{SIZES.map(size => (
						<Button key={size} variant={variant} size={size} aria-label="Close">
							<XIcon />
						</Button>
					))}
				</Row>
			))}
		</Stack>
	)
}`,...A.parameters?.docs?.source},description:{story:'Icon-only buttons across the variant × size grid. Excludes `variant="link"`\n— combining `link` with icon-only children logs a dev-only warning because\nthe link treatment has no padding to accommodate an icon alone.',...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Stack>
			{NON_LINK_VARIANTS.map(variant => (
				<Row key={variant}>
					{SIZES.map(size => (
						<div key={size} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
							<Button variant={variant} size={size} loading aria-label="Loading">
								<PlusIcon />
							</Button>
							<Button variant={variant} size={size} loading>
								{TEXT}
							</Button>
						</div>
					))}
				</Row>
			))}
		</Stack>
	)
}`,...j.parameters?.docs?.source},description:{story:'Loading state across the variant × size grid. Each row shows two buttons\nper size: one icon-only, one with text. Loading forces `disabled` and\noverlays a spinner that inherits the variant\'s text color. Excludes\n`variant="link"` — combining `link` with `loading` logs a dev-only warning.',...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Stack>
			<Row>
				{VARIANTS.map(variant => (
					<Button key={variant} variant={variant} status="danger">
						<PlusIcon />
						{TEXT}
						<PlusIcon />
					</Button>
				))}
			</Row>
			<Row>
				{VARIANTS.map(variant => (
					<Button asChild key={variant} variant={variant} status="danger" disabled>
						{/* oxlint-disable-next-line jsx-a11y/anchor-is-valid -- a disabled link has no href */}
						<a>
							<PlusIcon />
							{TEXT}
							<PlusIcon />
						</a>
					</Button>
				))}
			</Row>
		</Stack>
	)
}`,...M.parameters?.docs?.source},description:{story:'Destructive treatment via `status="danger"`. The top row shows every\nvariant enabled; the bottom row shows every variant disabled. Use\n`status="danger"` for delete, remove, or disconnect actions regardless of\nvariant.',...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Stack>
			{NON_LINK_VARIANTS.map(variant => (
				<Row key={variant}>
					{SIZES.map(size => (
						<Button key={size} variant={variant} size={size} rounded>
							<PlusIcon />
							{TEXT}
							<PlusIcon />
						</Button>
					))}
				</Row>
			))}
		</Stack>
	)
}`,...N.parameters?.docs?.source},description:{story:'Fully pill-shaped buttons across the variant × size grid. Excludes\n`variant="link"` since the link treatment has no background to round.',...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Row>
			<Button asChild variant="primary">
				<a href="/dashboard">Go to dashboard</a>
			</Button>
			<Button asChild variant="secondary">
				<a href="https://agentero.com" target="_blank" rel="noreferrer">
					Visit Agentero
				</a>
			</Button>
		</Row>
	)
}`,...P.parameters?.docs?.source},description:{story:"`asChild` renders Button's styles on the nested child element rather than\non a `<button>` — the child receives Button's `className`, `ref`, and\nmerged props via Radix's `Slot` primitive. Use it to turn any anchor or\nframework `Link` into a Button without coupling the design system to a\nrouter. In app code, swap the plain `<a>` below for your framework's Link\n(`next/link`, `react-router`, `@tanstack/react-router`, etc.).",...P.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Stack>
			<Row>
				{NON_LINK_VARIANTS.map(variant => (
					<Button key={variant} variant={variant} aria-haspopup="menu" aria-expanded="true">
						{\`\${variant} menu open\`}
					</Button>
				))}
			</Row>
			<Row>
				<Button variant="secondary" aria-expanded="true">
					Section expanded
				</Button>
				<Button variant="secondary" status="danger" aria-haspopup="menu" aria-expanded="true">
					Danger menu open
				</Button>
				<Button variant="secondary" loading aria-haspopup="menu" aria-expanded="true">
					Loading menu open
				</Button>
			</Row>
		</Stack>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		for (const variant of NON_LINK_VARIANTS) {
			const trigger = canvas.getByRole('button', { name: \`\${variant} menu open\` });
			await expect(getComputedStyle(trigger).backgroundColor).toBe(
				resolveColor(\`--color-bg-button-\${variant}-hover\`)
			);
		}
		const disclosure = canvas.getByRole('button', { name: 'Section expanded' });
		await expect(getComputedStyle(disclosure).backgroundColor).toBe(
			resolveColor('--color-bg-button-secondary-enable')
		);
		const dangerTrigger = canvas.getByRole('button', { name: 'Danger menu open' });
		await expect(getComputedStyle(dangerTrigger).backgroundColor).toBe(
			resolveColor('--color-bg-button-secondary-destructive-hover')
		);
		const loadingTrigger = canvas.getByText('Loading menu open').closest('button')!;
		await expect(getComputedStyle(loadingTrigger).backgroundColor).toBe(
			resolveColor('--color-bg-button-secondary-disable')
		);
	}
}`,...I.parameters?.docs?.source},description:{story:'A Button that opens a menu, popover, select or combobox list keeps its hover\nlook while that overlay is open, so the pointer can leave it for the list\nwithout the trigger looking idle. The open state is read from\n`aria-expanded="true"` together with `aria-haspopup` (or `role="combobox"`),\nwhich Radix and Base UI triggers set for you. A disclosure toggle, such as a\ncollapsible section header, sets only `aria-expanded` and keeps its regular look,\nand a disabled or loading trigger keeps its disabled look.',...I.parameters?.docs?.description}}}})))()}R();export{P as AsChild,C as Default,E as Disabled,k as LegacyFilledIcon,j as Loading,A as OnlyIcon,I as OpenTrigger,N as Rounded,T as Sizes,M as Status,w as Variants,D as WithIcons,L as __namedExportsOrder,S as default};