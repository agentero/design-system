import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-DZPt-ZTM.js";import{n,t as r}from"./runtime-glbVCfgk.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{n as a,t as o}from"./button-BopNcdqk.js";import{n as s,t as c}from"./modal-DFdnSvYx.js";var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{r(),l=t(),s(),a(),u=i(),n(),{expect:d,userEvent:f,waitFor:p,within:m}=__STORYBOOK_MODULE_TEST__,h={parameters:{docs:{description:{component:'Modal is a compound dialog built on Radix UI: `Root` owns the open state,\n`Content` is the centered surface (`size` md/lg), and `Title`/`Body`/`Footer`\nstructure it. Close it with `Escape`, the overlay, the X button, or a\n`Modal.Close asChild` around your own button.\n\n`Content` also takes `variant="alert"` for the modal the user has to answer:\nit drops all three implicit ways out and is announced as an `alertdialog`.'}}},title:`Components/Modal`,component:c.Root,subcomponents:{"Modal.Trigger":c.Trigger,"Modal.Content":c.Content,"Modal.Title":c.Title,"Modal.Description":c.Description,"Modal.Body":c.Body,"Modal.Footer":c.Footer,"Modal.Close":c.Close},tags:[`autodocs`]},g={render:()=>(0,u.jsxs)(c.Root,{children:[(0,u.jsx)(c.Trigger,{asChild:!0,children:(0,u.jsx)(o,{variant:`secondary`,children:`Delete carrier`})}),(0,u.jsxs)(c.Content,{children:[(0,u.jsx)(c.Title,{children:`Delete carrier`}),(0,u.jsx)(c.Body,{children:(0,u.jsx)(`p`,{children:`This will remove the carrier from your agency. This action cannot be undone.`})}),(0,u.jsxs)(c.Footer,{children:[(0,u.jsx)(c.Close,{asChild:!0,children:(0,u.jsx)(o,{variant:`ghost`,children:`Cancel`})}),(0,u.jsx)(o,{variant:`primary`,children:`Delete`})]})]})]}),play:async({canvasElement:e})=>{let t=m(e),n=m(document.body);await f.click(t.getByRole(`button`,{name:/delete carrier/i}));let r=await n.findByRole(`dialog`,{name:/delete carrier/i});await p(()=>d(r).toBeVisible()),await d(n.getByText(/cannot be undone/i)).toBeVisible(),await f.click(n.getByRole(`button`,{name:/cancel/i})),await p(()=>d(n.queryByRole(`dialog`)).not.toBeInTheDocument())}},_={render:()=>(0,u.jsxs)(c.Root,{children:[(0,u.jsx)(c.Trigger,{asChild:!0,children:(0,u.jsx)(o,{variant:`secondary`,children:`Delete carrier`})}),(0,u.jsxs)(c.Content,{children:[(0,u.jsx)(c.Title,{children:`Delete carrier`}),(0,u.jsx)(c.Description,{children:`This action cannot be undone.`}),(0,u.jsxs)(c.Footer,{children:[(0,u.jsx)(c.Close,{asChild:!0,children:(0,u.jsx)(o,{variant:`ghost`,children:`Cancel`})}),(0,u.jsx)(o,{variant:`primary`,children:`Delete`})]})]})]}),play:async({canvasElement:e})=>{let t=m(e),n=m(document.body);await f.click(t.getByRole(`button`,{name:/delete carrier/i}));let r=await n.findByRole(`dialog`,{name:/delete carrier/i});await p(()=>d(r).toBeVisible()),await d(r).toHaveAccessibleDescription(/cannot be undone/i)}},v={render:()=>{let[e,t]=(0,l.useState)(!1);return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(o,{variant:`secondary`,onClick:()=>t(!0),children:`Open controlled`}),(0,u.jsx)(c.Root,{open:e,onOpenChange:t,children:(0,u.jsxs)(c.Content,{children:[(0,u.jsx)(c.Title,{children:`Controlled modal`}),(0,u.jsx)(c.Body,{children:(0,u.jsx)(`p`,{children:`The open state lives in the consumer.`})}),(0,u.jsx)(c.Footer,{children:(0,u.jsx)(o,{variant:`primary`,onClick:()=>t(!1),children:`Done`})})]})})]})},play:async({canvasElement:e})=>{let t=m(e),n=m(document.body);await f.click(t.getByRole(`button`,{name:/open controlled/i}));let r=await n.findByRole(`dialog`,{name:/controlled modal/i});await p(()=>d(r).toBeVisible()),await f.keyboard(`{Escape}`),await p(()=>d(n.queryByRole(`dialog`)).not.toBeInTheDocument())}},y={render:()=>(0,u.jsxs)(c.Root,{children:[(0,u.jsx)(c.Trigger,{asChild:!0,children:(0,u.jsx)(o,{variant:`secondary`,children:`Open large`})}),(0,u.jsxs)(c.Content,{size:`lg`,children:[(0,u.jsx)(c.Title,{children:`Large modal`}),(0,u.jsx)(c.Body,{children:(0,u.jsx)(`p`,{children:"Use `lg` for wide content like tables or side-by-side forms."})})]})]})},b={render:()=>(0,u.jsxs)(c.Root,{children:[(0,u.jsx)(c.Trigger,{asChild:!0,children:(0,u.jsx)(o,{variant:`secondary`,children:`Open scrollable`})}),(0,u.jsxs)(c.Content,{children:[(0,u.jsx)(c.Title,{children:`Terms and conditions`}),(0,u.jsx)(c.Body,{children:Array.from({length:24},(e,t)=>(0,u.jsxs)(`p`,{className:`mb-4`,children:[`Section `,t+1,`: agents shall maintain active licensure in every state where they transact business, and notify the marketplace of any change in appointment status.`]},t))}),(0,u.jsx)(c.Footer,{children:(0,u.jsx)(c.Close,{asChild:!0,children:(0,u.jsx)(o,{variant:`primary`,children:`Accept`})})})]})]}),play:async({canvasElement:e})=>{let t=m(e),n=m(document.body);await f.click(t.getByRole(`button`,{name:`Open scrollable`})),await n.findByRole(`dialog`,{name:`Terms and conditions`}),await f.tab(),await d(n.getByRole(`region`,{name:`Terms and conditions`})).toHaveFocus(),await f.click(n.getByRole(`button`,{name:`Accept`})),await p(()=>d(n.queryByRole(`dialog`)).not.toBeInTheDocument())}},x={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>(0,u.jsxs)(c.Root,{children:[(0,u.jsx)(c.Trigger,{asChild:!0,children:(0,u.jsx)(o,{variant:`secondary`,children:`Open untitled`})}),(0,u.jsx)(c.Content,{"aria-label":`Carrier details`,"aria-describedby":void 0,children:(0,u.jsx)(c.Body,{children:(0,u.jsx)(`p`,{children:`Appointed in 12 states.`})})})]}),play:async({canvasElement:e})=>{let t=m(e),n=m(document.body);await f.click(t.getByRole(`button`,{name:`Open untitled`})),await n.findByRole(`dialog`,{name:`Carrier details`});let r=n.getByText(`Appointed in 12 states.`).closest(`[data-slot="modal-body"]`);await d(r).not.toHaveAttribute(`aria-labelledby`)}},S={render:()=>(0,u.jsxs)(c.Root,{children:[(0,u.jsx)(c.Trigger,{asChild:!0,children:(0,u.jsx)(o,{variant:`secondary`,children:`Open alert`})}),(0,u.jsxs)(c.Content,{variant:`alert`,children:[(0,u.jsx)(c.Title,{children:`Complete your Docusign integration`}),(0,u.jsx)(c.Body,{children:(0,u.jsx)(`p`,{children:`To enable your integration, please authorize access to your Docusign account.`})}),(0,u.jsxs)(c.Footer,{children:[(0,u.jsx)(c.Close,{asChild:!0,children:(0,u.jsx)(o,{variant:`ghost`,children:`Not now`})}),(0,u.jsx)(o,{variant:`primary`,children:`Authorize`})]})]})]}),play:async({canvasElement:e})=>{let t=m(e),n=m(document.body);await f.click(t.getByRole(`button`,{name:`Open alert`}));let r=await n.findByRole(`alertdialog`,{name:`Complete your Docusign integration`});await p(()=>d(r).toBeVisible()),await d(n.queryByRole(`button`,{name:`Close`})).not.toBeInTheDocument(),await f.keyboard(`{Escape}`),await d(r).toBeVisible(),await f.click(document.querySelector(`[data-slot="modal-overlay"]`)),await d(r).toBeVisible(),await f.click(n.getByRole(`button`,{name:`Not now`})),await p(()=>d(n.queryByRole(`alertdialog`)).not.toBeInTheDocument())}},C=[`Default`,`WithDescription`,`Controlled`,`Large`,`ScrollableBody`,`WithoutTitle`,`Alert`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Modal.Root>
			<Modal.Trigger asChild>
				<Button variant="secondary">Delete carrier</Button>
			</Modal.Trigger>
			<Modal.Content>
				<Modal.Title>Delete carrier</Modal.Title>
				<Modal.Body>
					<p>This will remove the carrier from your agency. This action cannot be undone.</p>
				</Modal.Body>
				<Modal.Footer>
					<Modal.Close asChild>
						<Button variant="ghost">Cancel</Button>
					</Modal.Close>
					<Button variant="primary">Delete</Button>
				</Modal.Footer>
			</Modal.Content>
		</Modal.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);

		await userEvent.click(canvas.getByRole('button', { name: /delete carrier/i }));

		const dialog = await body.findByRole('dialog', { name: /delete carrier/i });
		await waitFor(() => expect(dialog).toBeVisible());
		await expect(body.getByText(/cannot be undone/i)).toBeVisible();

		await userEvent.click(body.getByRole('button', { name: /cancel/i }));
		await waitFor(() => expect(body.queryByRole('dialog')).not.toBeInTheDocument());
	}
}`,...g.parameters?.docs?.source},description:{story:`Trigger-driven modal: open it, then dismiss with the footer's Cancel.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Modal.Root>
			<Modal.Trigger asChild>
				<Button variant="secondary">Delete carrier</Button>
			</Modal.Trigger>
			<Modal.Content>
				<Modal.Title>Delete carrier</Modal.Title>
				<Modal.Description>This action cannot be undone.</Modal.Description>
				<Modal.Footer>
					<Modal.Close asChild>
						<Button variant="ghost">Cancel</Button>
					</Modal.Close>
					<Button variant="primary">Delete</Button>
				</Modal.Footer>
			</Modal.Content>
		</Modal.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);

		await userEvent.click(canvas.getByRole('button', { name: /delete carrier/i }));

		const dialog = await body.findByRole('dialog', { name: /delete carrier/i });
		await waitFor(() => expect(dialog).toBeVisible());
		await expect(dialog).toHaveAccessibleDescription(/cannot be undone/i);
	}
}`,..._.parameters?.docs?.source},description:{story:"`Modal.Description` sits 0.5rem below `Modal.Title` and doubles as the accessible description.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [isOpen, setIsOpen] = useState(false);

		return (
			<>
				<Button variant="secondary" onClick={() => setIsOpen(true)}>
					Open controlled
				</Button>
				<Modal.Root open={isOpen} onOpenChange={setIsOpen}>
					<Modal.Content>
						<Modal.Title>Controlled modal</Modal.Title>
						<Modal.Body>
							<p>The open state lives in the consumer.</p>
						</Modal.Body>
						<Modal.Footer>
							<Button variant="primary" onClick={() => setIsOpen(false)}>
								Done
							</Button>
						</Modal.Footer>
					</Modal.Content>
				</Modal.Root>
			</>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);

		await userEvent.click(canvas.getByRole('button', { name: /open controlled/i }));
		const dialog = await body.findByRole('dialog', { name: /controlled modal/i });
		await waitFor(() => expect(dialog).toBeVisible());

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByRole('dialog')).not.toBeInTheDocument());
	}
}`,...v.parameters?.docs?.source},description:{story:"Controlled with `open`/`onOpenChange` — the dominant pattern in both apps. Also closes on `Escape`.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Modal.Root>
			<Modal.Trigger asChild>
				<Button variant="secondary">Open large</Button>
			</Modal.Trigger>
			<Modal.Content size="lg">
				<Modal.Title>Large modal</Modal.Title>
				<Modal.Body>
					<p>Use \`lg\` for wide content like tables or side-by-side forms.</p>
				</Modal.Body>
			</Modal.Content>
		</Modal.Root>
	)
}`,...y.parameters?.docs?.source},description:{story:'`size="lg"` widens the surface to 720px; `md` (default) is 540px.',...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Modal.Root>
			<Modal.Trigger asChild>
				<Button variant="secondary">Open scrollable</Button>
			</Modal.Trigger>
			<Modal.Content>
				<Modal.Title>Terms and conditions</Modal.Title>
				<Modal.Body>
					{Array.from({ length: 24 }, (_, i) => (
						<p key={i} className="mb-4">
							Section {i + 1}: agents shall maintain active licensure in every state where they
							transact business, and notify the marketplace of any change in appointment status.
						</p>
					))}
				</Modal.Body>
				<Modal.Footer>
					<Modal.Close asChild>
						<Button variant="primary">Accept</Button>
					</Modal.Close>
				</Modal.Footer>
			</Modal.Content>
		</Modal.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);

		await userEvent.click(canvas.getByRole('button', { name: 'Open scrollable' }));
		await body.findByRole('dialog', { name: 'Terms and conditions' });

		// Focus starts on the X button; the next stop is the body, announced by the title.
		await userEvent.tab();
		await expect(body.getByRole('region', { name: 'Terms and conditions' })).toHaveFocus();

		await userEvent.click(body.getByRole('button', { name: 'Accept' }));
		await waitFor(() => expect(body.queryByRole('dialog')).not.toBeInTheDocument());
	}
}`,...b.parameters?.docs?.source},description:{story:"Long content scrolls inside `Body` while title and footer stay pinned.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	render: () => (
		<Modal.Root>
			<Modal.Trigger asChild>
				<Button variant="secondary">Open untitled</Button>
			</Modal.Trigger>
			<Modal.Content aria-label="Carrier details" aria-describedby={undefined}>
				<Modal.Body>
					<p>Appointed in 12 states.</p>
				</Modal.Body>
			</Modal.Content>
		</Modal.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);

		await userEvent.click(canvas.getByRole('button', { name: 'Open untitled' }));
		await body.findByRole('dialog', { name: 'Carrier details' });

		const section = body.getByText('Appointed in 12 states.').closest('[data-slot="modal-body"]');
		await expect(section).not.toHaveAttribute('aria-labelledby');
	}
}`,...x.parameters?.docs?.source},description:{story:"A modal named by `aria-label` on `Content`, with no `Modal.Title`: the body\nstays an unnamed focus stop instead of pointing at a title that isn't there.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Modal.Root>
			<Modal.Trigger asChild>
				<Button variant="secondary">Open alert</Button>
			</Modal.Trigger>
			<Modal.Content variant="alert">
				<Modal.Title>Complete your Docusign integration</Modal.Title>
				<Modal.Body>
					<p>To enable your integration, please authorize access to your Docusign account.</p>
				</Modal.Body>
				<Modal.Footer>
					<Modal.Close asChild>
						<Button variant="ghost">Not now</Button>
					</Modal.Close>
					<Button variant="primary">Authorize</Button>
				</Modal.Footer>
			</Modal.Content>
		</Modal.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);

		await userEvent.click(canvas.getByRole('button', { name: 'Open alert' }));

		const dialog = await body.findByRole('alertdialog', {
			name: 'Complete your Docusign integration'
		});
		await waitFor(() => expect(dialog).toBeVisible());

		await expect(body.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument();

		await userEvent.keyboard('{Escape}');
		await expect(dialog).toBeVisible();

		await userEvent.click(document.querySelector('[data-slot="modal-overlay"]')!);
		await expect(dialog).toBeVisible();

		await userEvent.click(body.getByRole('button', { name: 'Not now' }));
		await waitFor(() => expect(body.queryByRole('alertdialog')).not.toBeInTheDocument());
	}
}`,...S.parameters?.docs?.source},description:{story:'`variant="alert"` for a decision the user cannot skip: `Escape` and overlay\nclicks are ignored, `Modal.Title` renders no X button, and the surface is\nannounced as an `alertdialog`. Only the footer actions close it.',...S.parameters?.docs?.description}}}})))()}w();export{S as Alert,v as Controlled,g as Default,y as Large,b as ScrollableBody,_ as WithDescription,x as WithoutTitle,C as __namedExportsOrder,h as default};