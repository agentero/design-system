import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-Bwvn7AEw.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{a as i,t as a}from"./dist-BLGqX-N2.js";import{i as o,n as s,r as c,t as l}from"./dist-CgtA2B5b.js";import{n as u,t as d}from"./button-Bv9uJuR0.js";import{n as f,t as p}from"./tag-BIS-TG5v.js";import{n as m,t as h}from"./divider-BHlo835o.js";var g,_,v,y;function b(){return(b=e((()=>{i(),l(),o(),g=r(),_=s({slots:{root:[`relative flex flex-col gap-(--card-gap) overflow-clip p-(--card-padding)`,`rounded-md border border-border-default-base-primary bg-bg-default-base-primary shadow-xs`],actionArea:[`-m-(--card-padding) flex h-[calc(100%+var(--card-padding)*2)] flex-col gap-(--card-gap) p-(--card-padding)`,`cursor-pointer rounded-[inherit] text-start text-inherit no-underline`,`transition-colors duration-150 hover:bg-bg-button-ghost-hover`,`focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring-button-primary focus-visible:outline-solid`]},variants:{spacing:{none:{root:`[--card-gap:0] [--card-padding:0]`},sm:{root:`[--card-gap:--spacing(3)] [--card-padding:--spacing(4)]`},md:{root:`[--card-gap:--spacing(4)] [--card-padding:--spacing(6)]`},lg:{root:`[--card-gap:--spacing(6)] [--card-padding:--spacing(10)]`}}},defaultVariants:{spacing:`md`}}),v=({spacing:e,asChild:t=!1,className:n,...r})=>(0,g.jsx)(t?a:`div`,{"data-slot":`card`,className:c(_({spacing:e}).root(),n),...r}),y=({asChild:e=!1,className:t,...n})=>(0,g.jsx)(e?a:`button`,{"data-slot":`card-action-area`,...e?{}:{type:`button`},className:c(_().actionArea(),t),...n}),v.ActionArea=y,v.displayName=`Card`,y.displayName=`Card.ActionArea`})))()}var x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{n(),u(),m(),f(),b(),x=r(),t(),{expect:S,fn:C,userEvent:w,within:T}=__STORYBOOK_MODULE_TEST__,E=()=>(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`div`,{className:`flex items-center justify-between gap-4`,children:[(0,x.jsx)(`h3`,{className:`text-base font-semibold text-text-default-base-primary`,children:`Branch`}),(0,x.jsx)(p,{color:`positive`,size:`sm`,children:`Appointed`})]}),(0,x.jsx)(`p`,{className:`text-sm text-text-default-base-secondary`,children:`Homeowners and Personal Auto in 24 states, quoted through the rater.`})]}),D={title:`Components/Card`,component:v,subcomponents:{"Card.ActionArea":v.ActionArea},tags:[`autodocs`],argTypes:{spacing:{control:`radio`,options:[`none`,`sm`,`md`,`lg`]},asChild:{control:!1}},args:{spacing:`md`,className:`w-100`,children:(0,x.jsx)(E,{})},parameters:{docs:{description:{component:"Card is a bordered surface that groups related content. It draws the\nsurface and spaces its children in a column; the content is the app's.\n`spacing` sets the padding and the gap, `asChild` renders your own element,\nand `Card.ActionArea` makes the whole card a button or a link."}}}},O={play:async({canvasElement:e})=>{let t=e.querySelector(`[data-slot="card"]`);await S(t?.tagName).toBe(`DIV`),await S(getComputedStyle(t).padding).toBe(`24px`),await S(getComputedStyle(t).rowGap).toBe(`16px`),await S(getComputedStyle(t).borderTopWidth).toBe(`1px`)}},k={args:{spacing:`sm`},play:async({canvasElement:e})=>{let t=e.querySelector(`[data-slot="card"]`);await S(getComputedStyle(t).padding).toBe(`16px`),await S(getComputedStyle(t).rowGap).toBe(`12px`)}},A={args:{spacing:`lg`},play:async({canvasElement:e})=>{let t=e.querySelector(`[data-slot="card"]`);await S(getComputedStyle(t).padding).toBe(`40px`),await S(getComputedStyle(t).rowGap).toBe(`24px`)}},j={args:{spacing:`none`,children:(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`div`,{className:`flex items-center justify-between gap-4 px-6 py-4`,children:[(0,x.jsx)(`h3`,{className:`text-base font-semibold text-text-default-base-primary`,children:`Branch`}),(0,x.jsx)(p,{color:`positive`,size:`sm`,children:`Appointed`})]}),(0,x.jsx)(h,{}),(0,x.jsx)(`p`,{className:`p-6 text-sm text-text-default-base-secondary`,children:`Homeowners and Personal Auto in 24 states, quoted through the rater.`}),(0,x.jsx)(h,{}),(0,x.jsxs)(`div`,{className:`flex gap-3 px-6 py-4`,children:[(0,x.jsx)(d,{variant:`primary`,children:`Get quotes`}),(0,x.jsx)(d,{variant:`secondary`,children:`View details`})]})]})},play:async({canvasElement:e})=>{let t=e.querySelector(`[data-slot="card"]`);await S(getComputedStyle(t).padding).toBe(`0px`),await S(getComputedStyle(t).rowGap).toBe(`0px`)}},M={render:e=>(0,x.jsxs)(`ul`,{"aria-label":`Carriers`,className:`grid w-180 grid-cols-2 gap-4`,children:[(0,x.jsx)(v,{...e,asChild:!0,className:`w-auto`,children:(0,x.jsx)(`li`,{children:(0,x.jsx)(E,{})})}),(0,x.jsx)(v,{...e,asChild:!0,className:`w-auto`,children:(0,x.jsxs)(`li`,{children:[(0,x.jsx)(`h3`,{className:`text-base font-semibold text-text-default-base-primary`,children:`Openly`}),(0,x.jsx)(`p`,{className:`text-sm text-text-default-base-secondary`,children:`Homeowners in 19 states.`})]})})]}),play:async({canvasElement:e})=>{let t=T(e),n=T(t.getByRole(`list`,{name:`Carriers`})).getAllByRole(`listitem`);await S(n).toHaveLength(2),await S(n[0]).toHaveAttribute(`data-slot`,`card`)}},N={args:{children:(0,x.jsx)(v.ActionArea,{onClick:C(),children:(0,x.jsx)(E,{})})},play:async({canvasElement:e})=>{let t=T(e),n=e.querySelector(`[data-slot="card"]`),r=t.getByRole(`button`,{name:/^Branch/});await S(r).toHaveAttribute(`type`,`button`),await S(r.getBoundingClientRect().width).toBe(n.clientWidth),await S(r.getBoundingClientRect().height).toBe(n.clientHeight),await w.tab(),await S(r).toHaveFocus()}},P={args:{children:(0,x.jsx)(v.ActionArea,{asChild:!0,children:(0,x.jsx)(`a`,{href:`#branch`,children:(0,x.jsx)(E,{})})})},play:async({canvasElement:e})=>{let t=T(e).getByRole(`link`,{name:/Branch/});await S(t).toHaveAttribute(`href`,`#branch`),await S(t).not.toHaveAttribute(`type`),await S(t).toHaveAttribute(`data-slot`,`card-action-area`)}},F={render:e=>(0,x.jsx)(`div`,{className:`flex flex-wrap items-start gap-6`,children:[`none`,`sm`,`md`,`lg`].map(t=>(0,x.jsxs)(v,{...e,spacing:t,className:`w-72`,children:[(0,x.jsx)(`p`,{className:`text-sm font-semibold text-text-default-base-primary`,children:t}),(0,x.jsx)(`p`,{className:`text-sm text-text-default-base-secondary`,children:`Homeowners and Personal Auto in 24 states.`})]},t))})},I=[`Default`,`Small`,`Large`,`NoSpacing`,`AsChild`,`ActionArea`,`ActionAreaAsLink`,`AllSpacings`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
	play: async ({ canvasElement }) => {
		const card = canvasElement.querySelector<HTMLElement>('[data-slot="card"]');

		await expect(card?.tagName).toBe('DIV');
		await expect(getComputedStyle(card!).padding).toBe('24px');
		await expect(getComputedStyle(card!).rowGap).toBe('16px');
		await expect(getComputedStyle(card!).borderTopWidth).toBe('1px');
	}
}`,...O.parameters?.docs?.source},description:{story:`The standard card: 24px of padding and 16px between its children.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
	args: { spacing: 'sm' },
	play: async ({ canvasElement }) => {
		const card = canvasElement.querySelector<HTMLElement>('[data-slot="card"]');

		await expect(getComputedStyle(card!).padding).toBe('16px');
		await expect(getComputedStyle(card!).rowGap).toBe('12px');
	}
}`,...k.parameters?.docs?.source},description:{story:'`spacing="sm"`, 16px of padding and 12px of gap, for dense grids of small\ncards.',...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
	args: { spacing: 'lg' },
	play: async ({ canvasElement }) => {
		const card = canvasElement.querySelector<HTMLElement>('[data-slot="card"]');

		await expect(getComputedStyle(card!).padding).toBe('40px');
		await expect(getComputedStyle(card!).rowGap).toBe('24px');
	}
}`,...A.parameters?.docs?.source},description:{story:'`spacing="lg"`, 40px of padding and 24px of gap, for a prominent card that\nstands alone on the page.',...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
	args: {
		spacing: 'none',
		children: (
			<>
				<div className="flex items-center justify-between gap-4 px-6 py-4">
					<h3 className="text-base font-semibold text-text-default-base-primary">Branch</h3>
					<Tag color="positive" size="sm">
						Appointed
					</Tag>
				</div>
				<Divider />
				<p className="p-6 text-sm text-text-default-base-secondary">
					Homeowners and Personal Auto in 24 states, quoted through the rater.
				</p>
				<Divider />
				<div className="flex gap-3 px-6 py-4">
					<Button variant="primary">Get quotes</Button>
					<Button variant="secondary">View details</Button>
				</div>
			</>
		)
	},
	play: async ({ canvasElement }) => {
		const card = canvasElement.querySelector<HTMLElement>('[data-slot="card"]');

		await expect(getComputedStyle(card!).padding).toBe('0px');
		await expect(getComputedStyle(card!).rowGap).toBe('0px');
	}
}`,...j.parameters?.docs?.source},description:{story:'`spacing="none"` leaves the content at the edges. Each band pads itself,\nand a `Divider` between them splits the card into a header, a body and\na footer.',...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	render: args => (
		<ul aria-label="Carriers" className="grid w-180 grid-cols-2 gap-4">
			<Card {...args} asChild className="w-auto">
				<li>
					<CarrierSummary />
				</li>
			</Card>
			<Card {...args} asChild className="w-auto">
				<li>
					<h3 className="text-base font-semibold text-text-default-base-primary">Openly</h3>
					<p className="text-sm text-text-default-base-secondary">Homeowners in 19 states.</p>
				</li>
			</Card>
		</ul>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const items = within(canvas.getByRole('list', { name: 'Carriers' })).getAllByRole('listitem');

		await expect(items).toHaveLength(2);
		await expect(items[0]).toHaveAttribute('data-slot', 'card');
	}
}`,...M.parameters?.docs?.source},description:{story:"`asChild` renders your own element as the card. Here each card is an `<li>`\nof a list, so a screen reader announces how many there are.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
	args: {
		children: (
			<Card.ActionArea onClick={fn()}>
				<CarrierSummary />
			</Card.ActionArea>
		)
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const card = canvasElement.querySelector<HTMLElement>('[data-slot="card"]')!;
		const button = canvas.getByRole('button', { name: /^Branch/ });

		await expect(button).toHaveAttribute('type', 'button');
		await expect(button.getBoundingClientRect().width).toBe(card.clientWidth);
		await expect(button.getBoundingClientRect().height).toBe(card.clientHeight);

		await userEvent.tab();
		await expect(button).toHaveFocus();
	}
}`,...N.parameters?.docs?.source},description:{story:"`Card.ActionArea` makes the whole card a button: it covers the card up to\nits border and shows the hover and focus states.",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
	args: {
		children: (
			<Card.ActionArea asChild>
				<a href="#branch">
					<CarrierSummary />
				</a>
			</Card.ActionArea>
		)
	},
	play: async ({ canvasElement }) => {
		const link = within(canvasElement).getByRole('link', { name: /Branch/ });

		await expect(link).toHaveAttribute('href', '#branch');
		await expect(link).not.toHaveAttribute('type');
		await expect(link).toHaveAttribute('data-slot', 'card-action-area');
	}
}`,...P.parameters?.docs?.source},description:{story:"`Card.ActionArea` with `asChild` and an `<a>` makes the whole card a link.\nPass your router's link the same way.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	render: args => (
		<div className="flex flex-wrap items-start gap-6">
			{(['none', 'sm', 'md', 'lg'] as const).map(spacing => (
				<Card key={spacing} {...args} spacing={spacing} className="w-72">
					<p className="text-sm font-semibold text-text-default-base-primary">{spacing}</p>
					<p className="text-sm text-text-default-base-secondary">
						Homeowners and Personal Auto in 24 states.
					</p>
				</Card>
			))}
		</div>
	)
}`,...F.parameters?.docs?.source},description:{story:`Every spacing side by side.`,...F.parameters?.docs?.description}}}})))()}L();export{N as ActionArea,P as ActionAreaAsLink,F as AllSpacings,M as AsChild,O as Default,A as Large,j as NoSpacing,k as Small,I as __namedExportsOrder,D as default};