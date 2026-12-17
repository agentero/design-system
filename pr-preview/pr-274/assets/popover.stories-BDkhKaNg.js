import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-cJSP2ztk.js";import{n,t as r}from"./runtime-Bwvn7AEw.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{n as a,t as o}from"./button-CICZlm1H.js";import{n as s,t as c}from"./modal-DxA-vdK8.js";import{n as l,t as u}from"./popover-BEu-bcFT.js";var d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{r(),d=t(),l(),a(),s(),f=i(),n(),{expect:p,userEvent:m,waitFor:h,within:g}=__STORYBOOK_MODULE_TEST__,_={title:`Components/Popover`,component:u.Root,subcomponents:{"Popover.Trigger":u.Trigger,"Popover.Anchor":u.Anchor,"Popover.Close":u.Close,"Popover.Portal":u.Portal,"Popover.Content":u.Content},tags:[`autodocs`],decorators:[e=>(0,f.jsx)(`div`,{className:`flex min-h-60 items-center justify-center p-10`,children:(0,f.jsx)(e,{})})],parameters:{docs:{description:{component:"Popover is a non-modal floating surface anchored to a trigger, used for\nrich interactive overlays such as forms, filters, and pickers. Compose it\nfrom `Root` / `Trigger` / `Content`, plus optional `Anchor` and `Close`.\nBuilt on Radix UI's Popover primitive, so focus management, dismissal, and\ncollision detection come for free."}}}},v={render:()=>(0,f.jsxs)(u.Root,{children:[(0,f.jsx)(u.Trigger,{asChild:!0,children:(0,f.jsx)(o,{variant:`secondary`,children:`Open popover`})}),(0,f.jsx)(u.Content,{children:(0,f.jsx)(`p`,{className:`text-sm text-text-default-base-primary`,children:`This carrier is appointed for 3 lines of business.`})})]}),play:async({canvasElement:e})=>{let t=g(e),n=g(document.body),r=t.getByRole(`button`,{name:/open popover/i});await p(n.queryByText(/3 lines of business/i)).not.toBeInTheDocument(),await m.click(r);let i=await n.findByText(/3 lines of business/i);await p(i).toBeInTheDocument(),await p(i.closest(`[data-slot="popover-content"]`)).toHaveAttribute(`data-state`,`open`),await m.keyboard(`{Escape}`),await h(()=>p(n.queryByText(/3 lines of business/i)).not.toBeInTheDocument())}},y={render:()=>(0,f.jsx)(`div`,{className:`flex gap-4`,children:(0,f.jsxs)(u.Root,{children:[(0,f.jsx)(u.Trigger,{asChild:!0,children:(0,f.jsx)(o,{variant:`secondary`,children:`Carrier details`})}),(0,f.jsx)(u.Content,{children:(0,f.jsxs)(`div`,{className:`flex flex-col items-start gap-2`,children:[(0,f.jsx)(`p`,{className:`text-sm text-text-default-base-primary`,children:`Appointed in 12 states.`}),(0,f.jsx)(u.Close,{asChild:!0,children:(0,f.jsx)(o,{size:`xs`,variant:`tertiary`,children:`Done`})})]})})]})}),play:async({canvasElement:e})=>{let t=g(e),n=g(document.body),r=t.getByRole(`button`,{name:`Carrier details`});await m.click(r),await n.findByText(`Appointed in 12 states.`),await m.click(n.getByRole(`button`,{name:`Done`})),await h(()=>p(n.queryByText(`Appointed in 12 states.`)).not.toBeInTheDocument()),await p(r).toHaveFocus(),await p(r.matches(`:focus-visible`)).toBe(!1),await m.keyboard(`{Enter}`),await n.findByText(`Appointed in 12 states.`),await m.keyboard(`{Escape}`),await h(()=>p(n.queryByText(`Appointed in 12 states.`)).not.toBeInTheDocument()),await p(r).toHaveFocus(),await p(r.matches(`:focus-visible`)).toBe(!0)}},b={render:()=>{let[e,t]=(0,d.useState)(0);return(0,f.jsxs)(`div`,{className:`flex items-center gap-4`,children:[(0,f.jsxs)(u.Root,{children:[(0,f.jsx)(u.Trigger,{asChild:!0,children:(0,f.jsx)(o,{variant:`secondary`,children:`Carrier details`})}),(0,f.jsx)(u.Content,{children:(0,f.jsx)(`p`,{className:`text-sm text-text-default-base-primary`,children:`Appointed in 12 states.`})})]}),(0,f.jsx)(`input`,{"aria-label":`Agency name`,onBlur:()=>t(e=>e+1)}),(0,f.jsxs)(`span`,{children:[`Blurred `,e,` times`]})]})},play:async({canvasElement:e})=>{let t=g(e),n=g(document.body),r=t.getByRole(`textbox`,{name:`Agency name`});await m.click(t.getByRole(`button`,{name:`Carrier details`})),await n.findByText(`Appointed in 12 states.`),await m.click(r),await h(()=>p(n.queryByText(`Appointed in 12 states.`)).not.toBeInTheDocument()),await new Promise(e=>setTimeout(e,50)),await p(r).toHaveFocus(),await p(t.getByText(`Blurred 0 times`)).toBeInTheDocument()}},x={render:()=>(0,f.jsx)(`div`,{className:`grid grid-cols-2 gap-6`,children:[`top`,`right`,`bottom`,`left`].map(e=>(0,f.jsxs)(u.Root,{children:[(0,f.jsx)(u.Trigger,{asChild:!0,children:(0,f.jsx)(o,{variant:`secondary`,children:e})}),(0,f.jsx)(u.Content,{side:e,children:(0,f.jsxs)(`p`,{className:`text-sm text-text-default-base-primary`,children:[`Opens on `,e]})})]},e))})},S={render:()=>(0,f.jsxs)(u.Root,{children:[(0,f.jsx)(u.Trigger,{asChild:!0,children:(0,f.jsx)(o,{variant:`secondary`,children:`Rename`})}),(0,f.jsx)(u.Content,{align:`start`,children:(0,f.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,f.jsxs)(`label`,{className:`flex flex-col gap-1 text-sm text-text-default-base-primary`,children:[`New name`,(0,f.jsx)(`input`,{type:`text`,defaultValue:`Untitled`,className:`rounded-md border border-border-default-base-primary px-2 py-1 text-sm`})]}),(0,f.jsx)(u.Close,{asChild:!0,children:(0,f.jsx)(o,{variant:`primary`,size:`sm`,children:`Save`})})]})})]}),play:async({canvasElement:e})=>{let t=g(e),n=g(document.body);await m.click(t.getByRole(`button`,{name:/rename/i}));let r=await n.findByRole(`textbox`);await p(r).toBeInTheDocument(),await m.click(n.getByRole(`button`,{name:/save/i})),await h(()=>p(n.queryByRole(`textbox`)).not.toBeInTheDocument())}},C={render:()=>(0,f.jsxs)(u.Root,{children:[(0,f.jsxs)(`div`,{className:`flex flex-col items-center gap-4`,children:[(0,f.jsx)(u.Anchor,{className:`rounded-md border border-border-default-base-primary px-4 py-2 text-sm text-text-default-base-secondary`,children:`Anchored here`}),(0,f.jsx)(u.Trigger,{asChild:!0,children:(0,f.jsx)(o,{variant:`secondary`,children:`Toggle from below`})})]}),(0,f.jsx)(u.Content,{side:`top`,children:(0,f.jsx)(`p`,{className:`text-sm text-text-default-base-primary`,children:`Positioned against the anchor`})})]})},w=e=>[...document.body.children].findIndex(t=>t.contains(e)),T=e=>getComputedStyle(document.body.children[w(e)]).zIndex,E={render:()=>(0,f.jsxs)(u.Root,{children:[(0,f.jsx)(u.Trigger,{asChild:!0,children:(0,f.jsx)(o,{variant:`secondary`,children:`Renewal 2026`})}),(0,f.jsx)(u.Content,{align:`start`,children:(0,f.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,f.jsx)(`p`,{className:`text-sm text-text-default-base-primary`,children:`Applied to 12 contracts across 3 carriers.`}),(0,f.jsxs)(c.Root,{children:[(0,f.jsx)(c.Trigger,{asChild:!0,children:(0,f.jsx)(o,{variant:`secondary`,size:`sm`,children:`Delete tag`})}),(0,f.jsxs)(c.Content,{children:[(0,f.jsx)(c.Title,{children:`Delete this tag?`}),(0,f.jsx)(c.Description,{children:`It will be removed from the 12 contracts that carry it.`}),(0,f.jsxs)(c.Footer,{children:[(0,f.jsx)(c.Close,{asChild:!0,children:(0,f.jsx)(o,{variant:`ghost`,children:`Cancel`})}),(0,f.jsx)(o,{variant:`primary`,children:`Delete`})]})]})]})]})})]}),play:async({canvasElement:e})=>{let t=g(e),n=g(document.body);await m.click(t.getByRole(`button`,{name:`Renewal 2026`}));let r=await n.findByText(/12 contracts across 3 carriers/i);await m.click(n.getByRole(`button`,{name:`Delete tag`}));let i=await n.findByRole(`dialog`,{name:`Delete this tag?`});await h(()=>p(i).toBeVisible()),await p(r).toBeInTheDocument(),await p(T(i)).toBe(T(r)),await p(w(i)).toBeGreaterThan(w(r))}},D=[`Default`,`FocusReturn`,`CloseIntoField`,`Sides`,`WithForm`,`WithAnchor`,`ModalFromInsidePopover`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Popover.Root>
			<Popover.Trigger asChild>
				<Button variant="secondary">Open popover</Button>
			</Popover.Trigger>
			<Popover.Content>
				<p className="text-sm text-text-default-base-primary">
					This carrier is appointed for 3 lines of business.
				</p>
			</Popover.Content>
		</Popover.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const trigger = canvas.getByRole('button', { name: /open popover/i });

		await expect(body.queryByText(/3 lines of business/i)).not.toBeInTheDocument();

		await userEvent.click(trigger);

		const content = await body.findByText(/3 lines of business/i);
		await expect(content).toBeInTheDocument();
		await expect(content.closest('[data-slot="popover-content"]')).toHaveAttribute(
			'data-state',
			'open'
		);

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByText(/3 lines of business/i)).not.toBeInTheDocument());
	}
}`,...v.parameters?.docs?.source},description:{story:`A minimal Popover: a trigger button that reveals a short text surface on
click and dismisses on outside click or Escape.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="flex gap-4">
			<Popover.Root>
				<Popover.Trigger asChild>
					<Button variant="secondary">Carrier details</Button>
				</Popover.Trigger>
				<Popover.Content>
					<div className="flex flex-col items-start gap-2">
						<p className="text-sm text-text-default-base-primary">Appointed in 12 states.</p>
						<Popover.Close asChild>
							<Button size="xs" variant="tertiary">
								Done
							</Button>
						</Popover.Close>
					</div>
				</Popover.Content>
			</Popover.Root>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const trigger = canvas.getByRole('button', { name: 'Carrier details' });

		await userEvent.click(trigger);
		await body.findByText('Appointed in 12 states.');
		await userEvent.click(body.getByRole('button', { name: 'Done' }));
		await waitFor(() =>
			expect(body.queryByText('Appointed in 12 states.')).not.toBeInTheDocument()
		);
		await expect(trigger).toHaveFocus();
		await expect(trigger.matches(':focus-visible')).toBe(false);

		await userEvent.keyboard('{Enter}');
		await body.findByText('Appointed in 12 states.');
		await userEvent.keyboard('{Escape}');
		await waitFor(() =>
			expect(body.queryByText('Appointed in 12 states.')).not.toBeInTheDocument()
		);
		await expect(trigger).toHaveFocus();
		await expect(trigger.matches(':focus-visible')).toBe(true);
	}
}`,...y.parameters?.docs?.source},description:{story:`Closing the popover from inside hands focus back to its trigger. After a
pointer close the trigger takes focus without a focus ring; after Escape the
ring shows, so a keyboard user can see where focus went.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [blurCount, setBlurCount] = useState(0);
		return (
			<div className="flex items-center gap-4">
				<Popover.Root>
					<Popover.Trigger asChild>
						<Button variant="secondary">Carrier details</Button>
					</Popover.Trigger>
					<Popover.Content>
						<p className="text-sm text-text-default-base-primary">Appointed in 12 states.</p>
					</Popover.Content>
				</Popover.Root>
				<input aria-label="Agency name" onBlur={() => setBlurCount(count => count + 1)} />
				<span>Blurred {blurCount} times</span>
			</div>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const field = canvas.getByRole('textbox', { name: 'Agency name' });

		await userEvent.click(canvas.getByRole('button', { name: 'Carrier details' }));
		await body.findByText('Appointed in 12 states.');
		await userEvent.click(field);
		await waitFor(() =>
			expect(body.queryByText('Appointed in 12 states.')).not.toBeInTheDocument()
		);
		await new Promise(resolve => setTimeout(resolve, 50));
		await expect(field).toHaveFocus();
		await expect(canvas.getByText('Blurred 0 times')).toBeInTheDocument();
	}
}`,...b.parameters?.docs?.source},description:{story:`Clicking a field outside closes the popover and leaves focus in that field:
Radix does not move focus back to the trigger, and the field gets no extra
blur.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="grid grid-cols-2 gap-6">
			{(['top', 'right', 'bottom', 'left'] as const).map(side => (
				<Popover.Root key={side}>
					<Popover.Trigger asChild>
						<Button variant="secondary">{side}</Button>
					</Popover.Trigger>
					<Popover.Content side={side}>
						<p className="text-sm text-text-default-base-primary">Opens on {side}</p>
					</Popover.Content>
				</Popover.Root>
			))}
		</div>
	)
}`,...x.parameters?.docs?.source},description:{story:"`side` sets the preferred placement; Radix flips it on viewport collision.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Popover.Root>
			<Popover.Trigger asChild>
				<Button variant="secondary">Rename</Button>
			</Popover.Trigger>
			<Popover.Content align="start">
				<div className="flex flex-col gap-3">
					<label className="flex flex-col gap-1 text-sm text-text-default-base-primary">
						New name
						<input
							type="text"
							defaultValue="Untitled"
							className="rounded-md border border-border-default-base-primary px-2 py-1 text-sm"
						/>
					</label>
					<Popover.Close asChild>
						<Button variant="primary" size="sm">
							Save
						</Button>
					</Popover.Close>
				</div>
			</Popover.Content>
		</Popover.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);

		await userEvent.click(canvas.getByRole('button', { name: /rename/i }));

		const input = await body.findByRole('textbox');
		await expect(input).toBeInTheDocument();

		await userEvent.click(body.getByRole('button', { name: /save/i }));
		await waitFor(() => expect(body.queryByRole('textbox')).not.toBeInTheDocument());
	}
}`,...S.parameters?.docs?.source},description:{story:"Rich interactive content — the primary reason to reach for a Popover over a\nTooltip. A `Close` inside the surface dismisses it after submitting.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Popover.Root>
			<div className="flex flex-col items-center gap-4">
				<Popover.Anchor className="rounded-md border border-border-default-base-primary px-4 py-2 text-sm text-text-default-base-secondary">
					Anchored here
				</Popover.Anchor>
				<Popover.Trigger asChild>
					<Button variant="secondary">Toggle from below</Button>
				</Popover.Trigger>
			</div>
			<Popover.Content side="top">
				<p className="text-sm text-text-default-base-primary">Positioned against the anchor</p>
			</Popover.Content>
		</Popover.Root>
	)
}`,...C.parameters?.docs?.source},description:{story:"`Anchor` positions the Content against an element other than the Trigger —\nuseful when the visual anchor differs from the toggle button.",...C.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Popover.Root>
			<Popover.Trigger asChild>
				<Button variant="secondary">Renewal 2026</Button>
			</Popover.Trigger>
			<Popover.Content align="start">
				<div className="flex flex-col gap-3">
					<p className="text-sm text-text-default-base-primary">
						Applied to 12 contracts across 3 carriers.
					</p>
					<Modal.Root>
						<Modal.Trigger asChild>
							<Button variant="secondary" size="sm">
								Delete tag
							</Button>
						</Modal.Trigger>
						<Modal.Content>
							<Modal.Title>Delete this tag?</Modal.Title>
							<Modal.Description>
								It will be removed from the 12 contracts that carry it.
							</Modal.Description>
							<Modal.Footer>
								<Modal.Close asChild>
									<Button variant="ghost">Cancel</Button>
								</Modal.Close>
								<Button variant="primary">Delete</Button>
							</Modal.Footer>
						</Modal.Content>
					</Modal.Root>
				</div>
			</Popover.Content>
		</Popover.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);

		await userEvent.click(canvas.getByRole('button', { name: 'Renewal 2026' }));
		const popover = await body.findByText(/12 contracts across 3 carriers/i);

		await userEvent.click(body.getByRole('button', { name: 'Delete tag' }));
		const dialog = await body.findByRole('dialog', { name: 'Delete this tag?' });
		await waitFor(() => expect(dialog).toBeVisible());

		// The popover is still there — the modal covers it rather than replacing it.
		await expect(popover).toBeInTheDocument();

		await expect(zIndexOf(dialog)).toBe(zIndexOf(popover));
		await expect(layerOf(dialog)).toBeGreaterThan(layerOf(popover));
	}
}`,...E.parameters?.docs?.source},description:{story:`A Modal opened from a button inside the Popover. Both share
\`--z-index-top-layer\`, so the modal opens last and paints over the popover
while the overlay dims it. The popover stays mounted underneath, which keeps
focus returning to its trigger once the modal closes.`,...E.parameters?.docs?.description}}}})))()}O();export{b as CloseIntoField,v as Default,y as FocusReturn,E as ModalFromInsidePopover,x as Sides,C as WithAnchor,S as WithForm,D as __namedExportsOrder,_ as default};