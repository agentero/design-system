import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./plus-BwtYCYZM.js";import{n as o,t as s}from"./tag-DZ8u9kO-.js";var c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{n(),i(),o(),c=r(),t(),{expect:l,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f=[`neutral`,`positive`,`danger`,`warning`,`informative`,`creative`,`dynamic`,`playful`],p=[`secondary`,`tertiary`,`ghost`,`dashed`,`invisible`],m=({children:e})=>c.jsx(`div`,{style:{display:`flex`,alignItems:`center`,gap:`0.5rem`,flexWrap:`wrap`},children:e}),h=({gap:e=`1rem`,children:t})=>c.jsx(`div`,{style:{display:`flex`,flexDirection:`column`,gap:e},children:t}),g={parameters:{docs:{description:{component:'Tag is a compact semantic label for statuses, categories, counts, and\nattributes. Pick `color` for meaning, `variant` for fill emphasis, and\n`size` for prominence. A plain Tag is a static badge; pass `asChild` to make\nit an interactive link or button, which adds the pointer cursor and hover fill.\nUse `variant="dashed"` for a value the system assumed rather than one that\nwas confirmed, so it reads apart from the solid Tags around it.'}}},title:`Components/Tag`,component:s,tags:[`autodocs`],argTypes:{children:{control:`text`,table:{type:{summary:`React.ReactNode`}}},color:{control:`select`,options:f},variant:{control:`select`,options:p},size:{control:`radio`,options:[`xs`,`sm`,`md`]},pill:{control:`boolean`},truncate:{control:`boolean`}},args:{children:`Default`,color:`neutral`,variant:`secondary`,size:`sm`}},_={},v={render:()=>c.jsx(h,{children:[`xs`,`sm`,`md`].map(e=>c.jsxs(h,{gap:`0.5rem`,children:[c.jsxs(`strong`,{children:[e,`:`]}),c.jsxs(m,{children:[c.jsx(s,{size:e,color:`informative`,variant:`secondary`,role:`img`,"aria-label":`${e} icon only`,children:c.jsx(a,{})}),c.jsxs(s,{size:e,color:`informative`,variant:`secondary`,children:[c.jsx(a,{}),e]}),c.jsx(s,{size:e,color:`informative`,variant:`secondary`,children:e})]})]},e))})},y={render:()=>c.jsxs(h,{gap:`0.5rem`,children:[c.jsx(m,{children:p.map(e=>c.jsx(s,{color:`informative`,variant:e,children:e},e))}),c.jsx(m,{children:p.map(e=>c.jsx(s,{color:`informative`,variant:e,pill:!0,children:e},e))})]})},b={render:()=>c.jsxs(m,{children:[c.jsx(s,{color:`informative`,variant:`secondary`,children:`badge`}),c.jsx(s,{color:`informative`,variant:`secondary`,asChild:!0,children:c.jsx(`button`,{type:`button`,children:`interactive`})}),c.jsx(s,{color:`informative`,variant:`secondary`,asChild:!0,"aria-label":`add`,children:c.jsx(`button`,{type:`button`,children:c.jsx(a,{})})})]}),play:async({canvasElement:e})=>{let t=d(e),n=t.getByText(`badge`),r=t.getByRole(`button`,{name:`interactive`});l(n.className).not.toContain(`hover:bg-bg-tag`),l(r).toHaveAttribute(`data-slot`,`tag`),l(r.className).toContain(`hover:bg-bg-tag-informative-hover`),await u.hover(r)}},x=e=>{let t=document.createElement(`span`);t.style.backgroundColor=`var(${e})`,document.body.append(t);let n=getComputedStyle(t).backgroundColor;return t.remove(),n},S={render:()=>c.jsx(m,{children:c.jsx(s,{color:`informative`,variant:`ghost`,asChild:!0,children:c.jsx(`button`,{type:`button`,"aria-haspopup":`menu`,"aria-expanded":`true`,children:`Status menu open`})})}),play:async({canvasElement:e})=>{let t=d(e).getByRole(`button`,{name:`Status menu open`});await l(getComputedStyle(t).backgroundColor).toBe(x(`--color-bg-tag-informative-hover`))}},C={render:()=>c.jsx(m,{children:f.map(e=>c.jsx(s,{variant:`secondary`,color:e,children:e},e))}),play:({canvasElement:e})=>{let t=d(e).getByText(`positive`);l(getComputedStyle(t).backgroundColor).toBe(`rgb(232, 252, 236)`)}},w={render:()=>c.jsx(m,{children:f.map(e=>c.jsx(s,{variant:`tertiary`,color:e,children:e},e))})},T={render:()=>c.jsx(m,{children:f.map(e=>c.jsx(s,{variant:`ghost`,color:e,children:e},e))})},E={render:()=>c.jsxs(h,{gap:`0.5rem`,children:[c.jsx(m,{children:f.map(e=>c.jsx(s,{variant:`dashed`,color:e,children:e},e))}),c.jsx(m,{children:f.map(e=>c.jsx(s,{variant:`dashed`,color:e,asChild:!0,children:c.jsx(`button`,{type:`button`,children:e})},e))})]}),play:async({canvasElement:e})=>{let t=d(e),n=getComputedStyle(t.getAllByText(`neutral`)[0]);l(n.borderStyle).toBe(`dashed`),l(n.borderTopWidth).toBe(`1px`),l(n.borderColor).toBe(x(`--color-border-tag-neutral`)),l(n.backgroundColor).toBe(`rgba(0, 0, 0, 0)`);let r=t.getByRole(`button`,{name:`informative`});l(r.className).toContain(`hover:bg-bg-tag-informative-hover`),await u.hover(r),await l(getComputedStyle(r).borderStyle).toBe(`dashed`)}},D={render:()=>c.jsxs(m,{children:[c.jsx(s,{variant:`secondary`,children:`Built 1998`}),c.jsx(s,{variant:`secondary`,children:`2,140 sq ft`}),c.jsx(s,{variant:`dashed`,children:`Composite shingle roof`}),c.jsx(s,{variant:`dashed`,children:`1 story`})]})},O={render:()=>c.jsxs(h,{gap:`0.5rem`,children:[c.jsx(m,{children:f.map(e=>c.jsx(s,{variant:`invisible`,color:e,children:e},e))}),c.jsx(m,{children:f.map(e=>c.jsx(s,{variant:`invisible`,color:e,asChild:!0,children:c.jsx(`button`,{type:`button`,children:e})},e))})]}),play:async({canvasElement:e})=>{let t=d(e).getByRole(`button`,{name:`neutral`});l(t).toHaveAttribute(`data-slot`,`tag`),l(t.className).toContain(`hover:opacity-100`),await u.hover(t)}},k={render:()=>c.jsx(h,{children:f.map(e=>c.jsx(m,{children:p.map(t=>c.jsxs(s,{color:e,variant:t,children:[c.jsx(a,{}),`tag`,c.jsx(a,{})]},t))},e))})},A={render:()=>c.jsxs(h,{children:[c.jsx(`div`,{style:{width:`9rem`},children:c.jsx(s,{truncate:!0,title:`Travel insurance limited lines producer`,children:`Travel insurance limited lines producer`})}),c.jsx(`div`,{style:{width:`9rem`},children:c.jsxs(s,{truncate:!0,color:`informative`,children:[c.jsx(a,{}),`Travel insurance limited lines producer`]})})]}),play:({canvasElement:e})=>{let t=d(e).getByTitle(`Travel insurance limited lines producer`),n=t.firstElementChild;l(t.className).toContain(`overflow-hidden`),l(n.scrollWidth).toBeGreaterThan(n.clientWidth),l(getComputedStyle(n).textOverflow).toBe(`ellipsis`),l(getComputedStyle(n).display).toBe(`block`);let r=e.querySelector(`svg`).getBoundingClientRect();l(Math.round(r.width)).toBe(Math.round(r.height))}},j={render:()=>c.jsx(`div`,{style:{width:`9rem`,border:`1px dashed gray`},children:c.jsx(s,{title:`Travel insurance limited lines producer`,children:`Travel insurance limited lines producer`})}),play:({canvasElement:e})=>{let t=d(e).getByTitle(`Travel insurance limited lines producer`);l(getComputedStyle(t).whiteSpace).toBe(`nowrap`);let n=t.getBoundingClientRect();l(Math.round(n.height)).toBe(24),l(n.width).toBeGreaterThan(144)}},M={render:()=>c.jsxs(`div`,{style:{display:`flex`,gap:`4rem`,flexWrap:`wrap`},children:[c.jsx(h,{children:f.map(e=>c.jsxs(h,{gap:`0.5rem`,children:[c.jsxs(`strong`,{children:[e,`:`]}),c.jsx(m,{children:p.map(t=>c.jsx(s,{color:e,variant:t,children:t},t))})]},e))}),c.jsx(h,{children:f.map(e=>c.jsxs(h,{gap:`0.5rem`,children:[c.jsxs(`strong`,{children:[e,` with pill:`]}),c.jsx(m,{children:p.map(t=>c.jsx(s,{color:e,variant:t,pill:!0,children:t},t))})]},e))}),c.jsx(h,{children:f.map(e=>c.jsxs(h,{gap:`0.5rem`,children:[c.jsxs(`strong`,{children:[e,` as button:`]}),c.jsx(m,{children:p.map(t=>c.jsx(s,{color:e,variant:t,asChild:!0,children:c.jsx(`button`,{type:`button`,children:t})},t))})]},e))}),c.jsx(h,{children:f.map(e=>c.jsxs(h,{gap:`0.5rem`,children:[c.jsxs(`strong`,{children:[e,` with icon:`]}),c.jsx(m,{children:p.map(t=>c.jsxs(s,{color:e,variant:t,children:[c.jsx(a,{}),t]},t))})]},e))}),c.jsx(h,{children:f.map(e=>c.jsxs(h,{gap:`0.5rem`,children:[c.jsxs(`strong`,{children:[e,` with icons:`]}),c.jsx(m,{children:p.map(t=>c.jsxs(s,{color:e,variant:t,children:[c.jsx(a,{}),t,c.jsx(a,{})]},t))})]},e))}),c.jsx(h,{children:f.map(e=>c.jsxs(h,{gap:`0.5rem`,children:[c.jsxs(`strong`,{children:[e,` icon only:`]}),c.jsx(m,{children:p.map(t=>c.jsx(s,{color:e,variant:t,role:`img`,"aria-label":`${e} ${t}`,children:c.jsx(a,{})},t))})]},e))})]})},N=[`Default`,`Sizes`,`Styles`,`Interactive`,`OpenTrigger`,`Secondary`,`Tertiary`,`Ghost`,`Dashed`,`AssumedVsConfirmed`,`Invisible`,`WithIcon`,`Truncate`,`OverflowsWithoutWrapping`,`Colors`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source},description:{story:"Args-controlled playground. Toggle `color`, `variant`, `size`, `pill`, and\n`truncate` from the Controls panel to explore every visual combination.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Stack>
			{(['xs', 'sm', 'md'] as const).map(size => (
				<Stack gap="0.5rem" key={size}>
					<strong>{size}:</strong>
					<Row>
						<Tag
							size={size}
							color="informative"
							variant="secondary"
							// oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- an icon-only tag is named as an image; an <img> cannot hold the svg
							role="img"
							aria-label={\`\${size} icon only\`}>
							<PlusIcon />
						</Tag>
						<Tag size={size} color="informative" variant="secondary">
							<PlusIcon />
							{size}
						</Tag>
						<Tag size={size} color="informative" variant="secondary">
							{size}
						</Tag>
					</Row>
				</Stack>
			))}
		</Stack>
	)
}`,...v.parameters?.docs?.source},description:{story:"The three sizes — `xs` (20px), `sm` (24px, default), and `md` (32px) — each\nshown icon-only, icon + text, and text-only so the type and icon scale are\nvisible.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Stack gap="0.5rem">
			<Row>
				{VARIANTS.map(variant => (
					<Tag key={variant} color="informative" variant={variant}>
						{variant}
					</Tag>
				))}
			</Row>
			<Row>
				{VARIANTS.map(variant => (
					<Tag key={variant} color="informative" variant={variant} pill>
						{variant}
					</Tag>
				))}
			</Row>
		</Stack>
	)
}`,...y.parameters?.docs?.source},description:{story:"The `Style` axis: the default rounded corners (top row) versus `pill` fully\nrounded (bottom row), shown across every fill variant.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Row>
			<Tag color="informative" variant="secondary">
				badge
			</Tag>
			<Tag color="informative" variant="secondary" asChild>
				<button type="button">interactive</button>
			</Tag>
			<Tag color="informative" variant="secondary" asChild aria-label="add">
				<button type="button">
					<PlusIcon />
				</button>
			</Tag>
		</Row>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const badge = canvas.getByText('badge');
		const button = canvas.getByRole('button', { name: 'interactive' });

		expect(badge.className).not.toContain('hover:bg-bg-tag');
		expect(button).toHaveAttribute('data-slot', 'tag');
		expect(button.className).toContain('hover:bg-bg-tag-informative-hover');
		await userEvent.hover(button);
	}
}`,...b.parameters?.docs?.source},description:{story:"Static badge vs interactive Tag. A plain `<span>` badge has no hover; pass\n`asChild` with a `<button>` (or `<a>`) to make it interactive — that adds the\npointer cursor and reveals the hover fill on `:hover`. Hover the middle and\nright Tags to see it.",...b.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Row>
			<Tag color="informative" variant="ghost" asChild>
				<button type="button" aria-haspopup="menu" aria-expanded="true">
					Status menu open
				</button>
			</Tag>
		</Row>
	),
	play: async ({ canvasElement }) => {
		const trigger = within(canvasElement).getByRole('button', { name: 'Status menu open' });
		await expect(getComputedStyle(trigger).backgroundColor).toBe(
			resolveColor('--color-bg-tag-informative-hover')
		);
	}
}`,...S.parameters?.docs?.source},description:{story:'An interactive Tag that opens a menu or popover keeps its hover fill while\nthat overlay is open. The open state is read from `aria-expanded="true"`\ntogether with `aria-haspopup`, which Radix and Base UI triggers set for you.',...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Row>
			{COLORS.map(color => (
				<Tag key={color} variant="secondary" color={color}>
					{color}
				</Tag>
			))}
		</Row>
	),
	play: ({ canvasElement }) => {
		const positive = within(canvasElement).getByText('positive');
		expect(getComputedStyle(positive).backgroundColor).toBe('rgb(232, 252, 236)');
	}
}`,...C.parameters?.docs?.source},description:{story:"`secondary` fills with a tinted background plus a matching border, shown\nacross every color.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Row>
			{COLORS.map(color => (
				<Tag key={color} variant="tertiary" color={color}>
					{color}
				</Tag>
			))}
		</Row>
	)
}`,...w.parameters?.docs?.source},description:{story:"`tertiary` (default) fills with a tinted background and no border, shown\nacross every color.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Row>
			{COLORS.map(color => (
				<Tag key={color} variant="ghost" color={color}>
					{color}
				</Tag>
			))}
		</Row>
	)
}`,...T.parameters?.docs?.source},description:{story:"`ghost` shows colored text alone with no background or border, across every\ncolor.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Stack gap="0.5rem">
			<Row>
				{COLORS.map(color => (
					<Tag key={color} variant="dashed" color={color}>
						{color}
					</Tag>
				))}
			</Row>
			<Row>
				{COLORS.map(color => (
					<Tag key={color} variant="dashed" color={color} asChild>
						<button type="button">{color}</button>
					</Tag>
				))}
			</Row>
		</Stack>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		// The first \`neutral\` is the static badge; the second is its button twin.
		const badge = getComputedStyle(canvas.getAllByText('neutral')[0]!);
		expect(badge.borderStyle).toBe('dashed');
		expect(badge.borderTopWidth).toBe('1px');
		expect(badge.borderColor).toBe(resolveColor('--color-border-tag-neutral'));
		expect(badge.backgroundColor).toBe('rgba(0, 0, 0, 0)');

		const button = canvas.getByRole('button', { name: 'informative' });
		expect(button.className).toContain('hover:bg-bg-tag-informative-hover');
		await userEvent.hover(button);
		await expect(getComputedStyle(button).borderStyle).toBe('dashed');
	}
}`,...E.parameters?.docs?.source},description:{story:"`dashed` draws a dashed border in the color's own border token over a\ntransparent background, keeping the color's text. The top row renders plain\n`<span>` Tags; the bottom row renders interactive Tags via `asChild`, which\ntake the color's hover fill like any other variant.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Row>
			<Tag variant="secondary">Built 1998</Tag>
			<Tag variant="secondary">2,140 sq ft</Tag>
			<Tag variant="dashed">Composite shingle roof</Tag>
			<Tag variant="dashed">1 story</Tag>
		</Row>
	)
}`,...D.parameters?.docs?.source},description:{story:`Use \`dashed\` for a value the system assumed and nobody confirmed, next to
solid Tags holding confirmed ones — here, details read from property records
beside two that were filled in by default. The stroke is the only cue, so
keep the color the same on both.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Stack gap="0.5rem">
			<Row>
				{COLORS.map(color => (
					<Tag key={color} variant="invisible" color={color}>
						{color}
					</Tag>
				))}
			</Row>
			<Row>
				{COLORS.map(color => (
					<Tag key={color} variant="invisible" color={color} asChild>
						<button type="button">{color}</button>
					</Tag>
				))}
			</Row>
		</Stack>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const button = canvas.getByRole('button', { name: 'neutral' });
		expect(button).toHaveAttribute('data-slot', 'tag');
		expect(button.className).toContain('hover:opacity-100');
		await userEvent.hover(button);
	}
}`,...O.parameters?.docs?.source},description:{story:"`invisible` stays fully transparent until hovered, then reveals its fill.\nThe top row renders plain `<span>` Tags; the bottom row renders interactive\nTags via `asChild` with a `<button>` child.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Stack>
			{COLORS.map(color => (
				<Row key={color}>
					{VARIANTS.map(variant => (
						<Tag key={variant} color={color} variant={variant}>
							<PlusIcon />
							tag
							<PlusIcon />
						</Tag>
					))}
				</Row>
			))}
		</Stack>
	)
}`,...k.parameters?.docs?.source},description:{story:"Every variant for every color rendered with a leading and trailing icon.\nIcons are tinted with each color's `icon-tag-*` token.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Stack>
			<div style={{ width: '9rem' }}>
				<Tag truncate title="Travel insurance limited lines producer">
					Travel insurance limited lines producer
				</Tag>
			</div>
			<div style={{ width: '9rem' }}>
				<Tag truncate color="informative">
					<PlusIcon />
					Travel insurance limited lines producer
				</Tag>
			</div>
		</Stack>
	),
	play: ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const label = canvas.getByTitle('Travel insurance limited lines producer');
		const textWrapper = label.firstElementChild as HTMLElement;

		expect(label.className).toContain('overflow-hidden');
		expect(textWrapper.scrollWidth).toBeGreaterThan(textWrapper.clientWidth);
		// \`text-overflow\` only ellipsizes a block container — the Tag itself is
		// a flex one, so the resolved value has to land on the text wrapper.
		expect(getComputedStyle(textWrapper).textOverflow).toBe('ellipsis');
		expect(getComputedStyle(textWrapper).display).toBe('block');

		// The label gives way, never the icon: as a flex item it would otherwise
		// shrink along its width and leave a sliver.
		const icon = canvasElement.querySelector('svg')!.getBoundingClientRect();
		expect(Math.round(icon.width)).toBe(Math.round(icon.height));
	}
}`,...A.parameters?.docs?.source},description:{story:`\`truncate\` caps the Tag at its container's width and ellipsizes the label.
The ellipsis sits on a wrapper around each text run, so a Tag that mixes an
icon with a long label clips the label and leaves the icon at full size.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ width: '9rem', border: '1px dashed gray' }}>
			<Tag title="Travel insurance limited lines producer">
				Travel insurance limited lines producer
			</Tag>
		</div>
	),
	play: ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const label = canvas.getByTitle('Travel insurance limited lines producer');

		expect(getComputedStyle(label).whiteSpace).toBe('nowrap');

		// A single line at \`sm\` is 24px (\`h-6\`) tall — if the label had wrapped,
		// the box would be a multiple of that.
		const box = label.getBoundingClientRect();
		expect(Math.round(box.height)).toBe(24);

		// The label keeps its full intrinsic width and overflows the 9rem (144px) container.
		expect(box.width).toBeGreaterThan(144);
	}
}`,...j.parameters?.docs?.source},description:{story:`Without \`truncate\`, a Tag never wraps its label onto multiple lines — a
container narrower than the label just gets overflowed by a single-line
Tag that keeps its intrinsic width, instead of breaking the label across
lines and spilling out of the fixed-height box.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', gap: '4rem', flexWrap: 'wrap' }}>
			<Stack>
				{COLORS.map(color => (
					<Stack gap="0.5rem" key={color}>
						<strong>{color}:</strong>
						<Row>
							{VARIANTS.map(variant => (
								<Tag key={variant} color={color} variant={variant}>
									{variant}
								</Tag>
							))}
						</Row>
					</Stack>
				))}
			</Stack>
			<Stack>
				{COLORS.map(color => (
					<Stack gap="0.5rem" key={color}>
						<strong>{color} with pill:</strong>
						<Row>
							{VARIANTS.map(variant => (
								<Tag key={variant} color={color} variant={variant} pill>
									{variant}
								</Tag>
							))}
						</Row>
					</Stack>
				))}
			</Stack>
			<Stack>
				{COLORS.map(color => (
					<Stack gap="0.5rem" key={color}>
						<strong>{color} as button:</strong>
						<Row>
							{VARIANTS.map(variant => (
								<Tag key={variant} color={color} variant={variant} asChild>
									<button type="button">{variant}</button>
								</Tag>
							))}
						</Row>
					</Stack>
				))}
			</Stack>
			<Stack>
				{COLORS.map(color => (
					<Stack gap="0.5rem" key={color}>
						<strong>{color} with icon:</strong>
						<Row>
							{VARIANTS.map(variant => (
								<Tag key={variant} color={color} variant={variant}>
									<PlusIcon />
									{variant}
								</Tag>
							))}
						</Row>
					</Stack>
				))}
			</Stack>
			<Stack>
				{COLORS.map(color => (
					<Stack gap="0.5rem" key={color}>
						<strong>{color} with icons:</strong>
						<Row>
							{VARIANTS.map(variant => (
								<Tag key={variant} color={color} variant={variant}>
									<PlusIcon />
									{variant}
									<PlusIcon />
								</Tag>
							))}
						</Row>
					</Stack>
				))}
			</Stack>
			<Stack>
				{COLORS.map(color => (
					<Stack gap="0.5rem" key={color}>
						<strong>{color} icon only:</strong>
						<Row>
							{VARIANTS.map(variant => (
								<Tag
									key={variant}
									color={color}
									variant={variant}
									// oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- an icon-only tag is named as an image; an <img> cannot hold the svg
									role="img"
									aria-label={\`\${color} \${variant}\`}>
									<PlusIcon />
								</Tag>
							))}
						</Row>
					</Stack>
				))}
			</Stack>
		</div>
	)
}`,...M.parameters?.docs?.source},description:{story:"Full matrix: every variant for every color, repeated as default, as `pill`,\nas an interactive `asChild` `<button>`, with a single leading icon, with\nleading + trailing icons, and icon-only.",...M.parameters?.docs?.description}}}})))()}P();export{D as AssumedVsConfirmed,M as Colors,E as Dashed,_ as Default,T as Ghost,b as Interactive,O as Invisible,S as OpenTrigger,j as OverflowsWithoutWrapping,C as Secondary,v as Sizes,y as Styles,w as Tertiary,A as Truncate,k as WithIcon,N as __namedExportsOrder,g as default};