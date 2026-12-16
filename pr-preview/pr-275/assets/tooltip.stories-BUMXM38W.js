import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-Bwvn7AEw.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{n as i,t as a}from"./button-DVo63uCW.js";import{n as o,r as s,t as c}from"./tooltip-C0mxfdIU.js";var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{n(),i(),s(),l=r(),t(),{expect:u,fn:d,userEvent:f,waitFor:p,within:m}=__STORYBOOK_MODULE_TEST__,h={title:`Components/Tooltip`,component:c,tags:[`autodocs`],argTypes:{content:{control:`text`},side:{control:`radio`,options:[`top`,`right`,`bottom`,`left`]},align:{control:`radio`,options:[`start`,`center`,`end`]},sideOffset:{control:`number`},delayDuration:{control:`number`},asChild:{control:`boolean`},children:{table:{disable:!0}}},args:{content:`Archive this carrier`,side:`top`,asChild:!0,children:(0,l.jsx)(a,{variant:`secondary`,children:`Hover me`})},decorators:[e=>(0,l.jsx)(`div`,{className:`flex min-h-40 items-center justify-center p-10`,children:(0,l.jsx)(e,{})})],parameters:{docs:{description:{component:`Tooltip reveals a short, non-essential hint anchored to a trigger element
on hover or focus.`}}}},g={render:e=>(0,l.jsx)(c,{...e,children:(0,l.jsx)(a,{variant:`secondary`,children:`Hover me`})}),play:async({canvasElement:e,args:t})=>{let n=m(e),r=m(document.body),i=n.getByRole(`button`,{name:/hover me/i});await u(r.queryByText(t.content)).not.toBeInTheDocument(),await f.hover(i);let a=await r.findAllByText(t.content);await u(a.length).toBeGreaterThan(0),await u(i).toHaveAttribute(`aria-describedby`),await f.unhover(i),await p(()=>u(r.queryByText(t.content)).not.toBeInTheDocument())}},_={render:e=>(0,l.jsx)(c,{...e,children:(0,l.jsx)(a,{variant:`secondary`,children:`Focus me`})}),play:async({canvasElement:e,args:t})=>{let n=m(e),r=m(document.body),i=n.getByRole(`button`,{name:/focus me/i});await f.tab(),await u(i).toHaveFocus();let a=await r.findAllByText(t.content);await u(a.length).toBeGreaterThan(0),await u(i).toHaveAttribute(`aria-describedby`)}},v={render:()=>(0,l.jsx)(o,{children:(0,l.jsxs)(`div`,{className:`flex gap-2`,children:[(0,l.jsx)(c,{content:`Edit carrier`,asChild:!0,children:(0,l.jsx)(a,{variant:`secondary`,children:`Edit`})}),(0,l.jsx)(c,{content:`Archive carrier`,asChild:!0,children:(0,l.jsx)(a,{variant:`secondary`,children:`Archive`})})]})}),play:async({canvasElement:e})=>{let t=m(e),n=t.getByRole(`button`,{name:`Edit`}),r=t.getByRole(`button`,{name:`Archive`});await f.hover(n),await p(()=>u(n).toHaveAttribute(`data-state`,`delayed-open`)),await f.unhover(n),await f.hover(r),await p(()=>u(r).toHaveAttribute(`data-state`,`instant-open`))}},y={render:()=>(0,l.jsxs)(`div`,{className:`grid grid-cols-2 gap-6`,children:[(0,l.jsx)(c,{content:`Tooltip on top`,side:`top`,asChild:!0,children:(0,l.jsx)(a,{variant:`secondary`,children:`Top`})}),(0,l.jsx)(c,{content:`Tooltip on the right`,side:`right`,asChild:!0,children:(0,l.jsx)(a,{variant:`secondary`,children:`Right`})}),(0,l.jsx)(c,{content:`Tooltip on the bottom`,side:`bottom`,asChild:!0,children:(0,l.jsx)(a,{variant:`secondary`,children:`Bottom`})}),(0,l.jsx)(c,{content:`Tooltip on the left`,side:`left`,asChild:!0,children:(0,l.jsx)(a,{variant:`secondary`,children:`Left`})})]})},b={render:e=>(0,l.jsx)(c,{...e,content:`Opens in a new tab`,side:`bottom`,asChild:!0,children:(0,l.jsx)(`a`,{href:`https://agentero.com`,target:`_blank`,rel:`noreferrer`,className:`text-text-default-base-primary underline`,children:`Docs`})}),play:async({canvasElement:e})=>{let t=m(e),n=m(document.body),r=t.getByRole(`link`,{name:/docs/i});await f.hover(r);let i=await n.findAllByText(/opens in a new tab/i);await u(i.length).toBeGreaterThan(0)}},x=d(e=>e.preventDefault()),S={args:{asChild:!1},render:e=>(0,l.jsx)(`form`,{onSubmit:x,children:(0,l.jsx)(c,{...e,content:`Rated through ITC`,children:(0,l.jsx)(`span`,{className:`rounded-sm border border-border-default-base-primary px-1.5 text-xs`,children:`RATER`})})}),play:async({canvasElement:e})=>{let t=m(e).getByRole(`button`,{name:/rater/i});await u(t).toHaveAttribute(`type`,`button`),await f.click(t),await u(x).not.toHaveBeenCalled()}},C={args:{content:`Merged into a regional carrier network.`},render:e=>(0,l.jsx)(c,{...e,children:(0,l.jsx)(a,{variant:`secondary`,children:`Retired`})})},w={args:{content:`This carrier requires a completed appointment before you can request quotes for this line of business.`},render:e=>(0,l.jsx)(c,{...e,children:(0,l.jsx)(a,{variant:`secondary`,children:`Why is this disabled?`})})},T=[`Default`,`OpensOnFocus`,`SharedProvider`,`Sides`,`AsChild`,`InsideAForm`,`TwoLineContent`,`LongContent`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
	render: args => (
		<Tooltip {...args}>
			<Button variant="secondary">Hover me</Button>
		</Tooltip>
	),
	play: async ({ canvasElement, args }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const trigger = canvas.getByRole('button', { name: /hover me/i });

		await expect(body.queryByText(args.content as string)).not.toBeInTheDocument();

		await userEvent.hover(trigger);

		const tooltips = await body.findAllByText(args.content as string);
		await expect(tooltips.length).toBeGreaterThan(0);
		await expect(trigger).toHaveAttribute('aria-describedby');

		await userEvent.unhover(trigger);
		await waitFor(() => expect(body.queryByText(args.content as string)).not.toBeInTheDocument());
	}
}`,...g.parameters?.docs?.source},description:{story:`Default hint revealed on hover; hides again on unhover.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
	render: args => (
		<Tooltip {...args}>
			<Button variant="secondary">Focus me</Button>
		</Tooltip>
	),
	play: async ({ canvasElement, args }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const trigger = canvas.getByRole('button', { name: /focus me/i });

		await userEvent.tab();
		await expect(trigger).toHaveFocus();

		const tooltips = await body.findAllByText(args.content as string);
		await expect(tooltips.length).toBeGreaterThan(0);
		await expect(trigger).toHaveAttribute('aria-describedby');
	}
}`,..._.parameters?.docs?.source},description:{story:"Opens on keyboard focus too, wiring `aria-describedby` on the trigger.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
	render: () => (
		<TooltipProvider>
			<div className="flex gap-2">
				<Tooltip content="Edit carrier" asChild>
					<Button variant="secondary">Edit</Button>
				</Tooltip>
				<Tooltip content="Archive carrier" asChild>
					<Button variant="secondary">Archive</Button>
				</Tooltip>
			</div>
		</TooltipProvider>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const edit = canvas.getByRole('button', { name: 'Edit' });
		const archive = canvas.getByRole('button', { name: 'Archive' });

		await userEvent.hover(edit);
		await waitFor(() => expect(edit).toHaveAttribute('data-state', 'delayed-open'));

		await userEvent.unhover(edit);
		await userEvent.hover(archive);
		await waitFor(() => expect(archive).toHaveAttribute('data-state', 'instant-open'));
	}
}`,...v.parameters?.docs?.source},description:{story:"Inside a `TooltipProvider`, the first tooltip waits for the hover delay; the next one opens at once.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="grid grid-cols-2 gap-6">
			<Tooltip content="Tooltip on top" side="top" asChild>
				<Button variant="secondary">Top</Button>
			</Tooltip>
			<Tooltip content="Tooltip on the right" side="right" asChild>
				<Button variant="secondary">Right</Button>
			</Tooltip>
			<Tooltip content="Tooltip on the bottom" side="bottom" asChild>
				<Button variant="secondary">Bottom</Button>
			</Tooltip>
			<Tooltip content="Tooltip on the left" side="left" asChild>
				<Button variant="secondary">Left</Button>
			</Tooltip>
		</div>
	)
}`,...y.parameters?.docs?.source},description:{story:"`side` sets the preferred placement; it flips on viewport collision.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	render: args => (
		<Tooltip {...args} content="Opens in a new tab" side="bottom" asChild>
			<a
				href="https://agentero.com"
				target="_blank"
				rel="noreferrer"
				className="text-text-default-base-primary underline">
				Docs
			</a>
		</Tooltip>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const link = canvas.getByRole('link', { name: /docs/i });

		await userEvent.hover(link);
		const tooltips = await body.findAllByText(/opens in a new tab/i);
		await expect(tooltips.length).toBeGreaterThan(0);
	}
}`,...b.parameters?.docs?.source},description:{story:"`asChild` decorates an already-interactive trigger instead of wrapping it in a `<button>`.",...b.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	args: { asChild: false },
	render: args => (
		<form onSubmit={onSubmit}>
			<Tooltip {...args} content="Rated through ITC">
				<span className="rounded-sm border border-border-default-base-primary px-1.5 text-xs">
					RATER
				</span>
			</Tooltip>
		</form>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const trigger = canvas.getByRole('button', { name: /rater/i });

		await expect(trigger).toHaveAttribute('type', 'button');
		await userEvent.click(trigger);
		await expect(onSubmit).not.toHaveBeenCalled();
	}
}`,...S.parameters?.docs?.source},description:{story:'Without `asChild` the trigger is a `type="button"`, so a tooltip inside a form never submits it.',...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	args: {
		content: 'Merged into a regional carrier network.'
	},
	render: args => (
		<Tooltip {...args}>
			<Button variant="secondary">Retired</Button>
		</Tooltip>
	)
}`,...C.parameters?.docs?.source},description:{story:`Content that wraps onto two lines puts every word that fits on the first line, so the gap on its right is narrower than the next word.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	args: {
		content:
			'This carrier requires a completed appointment before you can request quotes for this line of business.'
	},
	render: args => (
		<Tooltip {...args}>
			<Button variant="secondary">Why is this disabled?</Button>
		</Tooltip>
	)
}`,...w.parameters?.docs?.source},description:{story:"Content wraps at the `32ch` max width.",...w.parameters?.docs?.description}}}})))()}E();export{b as AsChild,g as Default,S as InsideAForm,w as LongContent,_ as OpensOnFocus,v as SharedProvider,y as Sides,C as TwoLineContent,T as __namedExportsOrder,h as default};