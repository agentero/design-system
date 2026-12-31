import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{M as t}from"./iframe-DUUNZtW6.js";import{n,t as g}from"./runtime-Cz78-OHl.js";import{t as l}from"./jsx-runtime-CKGfaFLx.js";import{n as a,t as h}from"./select-CQixoFYs.js";import{n as _,t as c}from"./x-BMyc48f9.js";import{i,n as u,r as ee,t as d}from"./dist-PBclbe6O.js";import{n as f,t as p}from"./button-CtACLpKe.js";import{a as te,c as ne,i as re,l as ie,n as m,o,r,s,t as v}from"./dist-TRjXV3Kl.js";import{n as y,t as b}from"./combobox-escape-DChJ57Nd.js";var x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{x=t(),ie(),_(),d(),i(),y(),f(),S=l(),C=x.createContext({modal:!0}),w=({modal:e=!0,...t})=>S.jsx(C.Provider,{value:{modal:e},children:S.jsx(v,{modal:e,...t})}),w.displayName=`Sheet.Root`,T=e=>S.jsx(ne,{"data-slot":`sheet-trigger`,...e}),T.displayName=`Sheet.Trigger`,E=u({slots:{overlay:[`fixed inset-0 z-(--z-index-top-layer) bg-overlay-dark-300`,`data-[state=open]:animate-modal-overlay-in data-[state=closed]:animate-modal-overlay-out`,`motion-reduce:animate-none!`],content:[`fixed inset-y-4 right-4 z-(--z-index-top-layer) flex w-[calc(100vw-2rem)] max-w-152 flex-col overflow-hidden`,`rounded-md border border-border-default-base-primary bg-bg-default-base-primary shadow-lg outline-none`,`data-[state=open]:animate-sheet-in data-[state=closed]:animate-sheet-out`,`motion-reduce:animate-none!`],header:`flex shrink-0 items-start gap-2 border-b border-border-default-base-primary ps-6 pe-3 pt-4 pb-3`,heading:`flex min-w-0 flex-1 flex-col pt-1`,title:`truncate text-base font-semibold text-text-default-base-primary`,description:`truncate text-sm text-text-default-base-secondary`,body:`flex-1 overflow-y-auto px-6 pt-7 pb-6`,footer:`flex shrink-0 items-center justify-end gap-2 border-t border-border-default-base-primary px-6 py-3 empty:hidden`}}),D=E(),O=e=>e.target instanceof Element&&!!e.target.closest(`[data-sonner-toaster]`),k=({className:e,children:t,onEscapeKeyDown:n,onInteractOutside:g,onCloseAutoFocus:l,...a})=>{let{modal:h}=x.useContext(C),_=x.useId(),[c,i]=x.useState(!1);return S.jsx(C.Provider,{value:{modal:h,titleId:_,hasTitle:c,setHasTitle:i},children:S.jsxs(o,{children:[S.jsx(te,{"data-slot":`sheet-overlay`,className:D.overlay()}),S.jsx(r,{"data-slot":`sheet-content`,className:ee(D.content(),e),onEscapeKeyDown:e=>{b(e)||n?.(e)},onInteractOutside:e=>{g?.(e),(!h||O(e))&&e.preventDefault()},onCloseAutoFocus:e=>{l?.(e);let t=document.activeElement;!h&&t&&t!==document.body&&e.preventDefault()},...a,children:t})]})})},k.displayName=`Sheet.Content`,A=({className:e,children:t,...n})=>S.jsxs(`header`,{"data-slot":`sheet-header`,className:D.header({className:e}),...n,children:[S.jsx(`div`,{className:D.heading(),children:t}),S.jsx(m,{asChild:!0,children:S.jsx(p,{variant:`ghost`,size:`sm`,iconOnly:!0,"aria-label":`Close`,children:S.jsx(c,{})})})]}),A.displayName=`Sheet.Header`,j=({className:e,children:t,...n})=>{let{titleId:g,setHasTitle:l}=x.useContext(C);return x.useLayoutEffect(()=>(l?.(!0),()=>l?.(!1)),[l]),S.jsx(s,{"data-slot":`sheet-title`,className:D.title({className:e}),...n,children:S.jsx(`span`,{id:g,children:t})})},j.displayName=`Sheet.Title`,M=({className:e,...t})=>S.jsx(re,{"data-slot":`sheet-description`,className:D.description({className:e}),...t}),M.displayName=`Sheet.Description`,N=({className:e,...t})=>{let{titleId:n,hasTitle:g}=x.useContext(C);return S.jsx(`section`,{"data-slot":`sheet-body`,"aria-labelledby":g?n:void 0,tabIndex:0,className:D.body({className:e}),...t})},N.displayName=`Sheet.Body`,P=({className:e,...t})=>S.jsx(`div`,{"data-slot":`sheet-footer`,className:D.footer({className:e}),...t}),P.displayName=`Sheet.Footer`,F=e=>S.jsx(m,{"data-slot":`sheet-close`,...e}),F.displayName=`Sheet.Close`})))()}var L;function R(){return(R=e((()=>{I(),L={Root:w,Trigger:T,Content:k,Header:A,Title:j,Description:M,Body:N,Footer:P,Close:F}})))()}var z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{g(),z=t(),R(),f(),a(),B=l(),n(),{expect:V,userEvent:H,waitFor:U,within:W}=__STORYBOOK_MODULE_TEST__,G={parameters:{docs:{description:{component:"Sheet is a side panel built on Radix UI Dialog: `Root` owns the open state,\n`Content` is the panel floating 1rem from the right edge, and\n`Header`/`Title`/`Description`/`Body`/`Footer` structure it. Close it with\n`Escape`, the X button in the header, a click on the overlay, or a\n`Sheet.Close asChild` around your own button.\n\n`Root` also takes `modal={false}` for a panel the user works next to: no\noverlay, and the page behind it stays usable."}}},title:`Components/Sheet`,component:L.Root,subcomponents:{"Sheet.Trigger":L.Trigger,"Sheet.Content":L.Content,"Sheet.Header":L.Header,"Sheet.Title":L.Title,"Sheet.Description":L.Description,"Sheet.Body":L.Body,"Sheet.Footer":L.Footer,"Sheet.Close":L.Close},tags:[`autodocs`]},K={render:()=>B.jsxs(L.Root,{children:[B.jsx(L.Trigger,{asChild:!0,children:B.jsx(p,{variant:`secondary`,children:`View contracts`})}),B.jsxs(L.Content,{children:[B.jsxs(L.Header,{children:[B.jsx(L.Title,{children:`Contracts`}),B.jsx(L.Description,{children:`Harbor Insurance Group`})]}),B.jsx(L.Body,{children:B.jsx(`p`,{children:`Three contracts are active for this agency. The oldest renews on March 1.`})}),B.jsxs(L.Footer,{children:[B.jsx(L.Close,{asChild:!0,children:B.jsx(p,{variant:`ghost`,children:`Cancel`})}),B.jsx(p,{variant:`primary`,children:`Add contract`})]})]})]}),play:async({canvasElement:e})=>{let t=W(e),n=W(document.body);await H.click(t.getByRole(`button`,{name:`View contracts`}));let g=await n.findByRole(`dialog`,{name:`Contracts`});await U(()=>V(g).toBeVisible()),await V(g).toHaveAccessibleDescription(`Harbor Insurance Group`),await V(n.getByRole(`region`,{name:`Contracts`})).toBeVisible(),await H.click(n.getByRole(`button`,{name:`Close`})),await U(()=>V(n.queryByRole(`dialog`)).not.toBeInTheDocument())}},q={render:()=>B.jsxs(L.Root,{children:[B.jsx(L.Trigger,{asChild:!0,children:B.jsx(p,{variant:`secondary`,children:`Open changelog`})}),B.jsxs(L.Content,{children:[B.jsx(L.Header,{children:B.jsx(L.Title,{children:`Changelog`})}),B.jsx(L.Body,{children:B.jsx(`p`,{children:`Bulk appointments now support every tier.`})})]})]}),play:async({canvasElement:e})=>{let t=W(e),n=W(document.body);await H.click(t.getByRole(`button`,{name:`Open changelog`}));let g=await n.findByRole(`dialog`,{name:`Changelog`});await U(()=>V(g).toBeVisible()),await H.keyboard(`{Escape}`),await U(()=>V(n.queryByRole(`dialog`)).not.toBeInTheDocument())}},J={render:()=>{let[e,t]=z.useState(null);return B.jsxs(B.Fragment,{children:[B.jsx(p,{variant:`secondary`,onClick:()=>t(`Openly`),children:`Open Openly`}),B.jsx(L.Root,{open:!!e,onOpenChange:e=>!e&&t(null),children:B.jsxs(L.Content,{children:[B.jsxs(L.Header,{children:[B.jsx(L.Title,{children:e}),B.jsx(L.Description,{children:`Appointment status`})]}),B.jsx(L.Body,{children:B.jsx(`p`,{children:`Appointed in California since June.`})})]})})]})},play:async({canvasElement:e})=>{let t=W(e),n=W(document.body);await H.click(t.getByRole(`button`,{name:`Open Openly`}));let g=await n.findByRole(`dialog`,{name:`Openly`});await U(()=>V(g).toBeVisible()),await H.keyboard(`{Escape}`),await U(()=>V(n.queryByRole(`dialog`)).not.toBeInTheDocument())}},Y={render:()=>{let[e,t]=z.useState(0);return B.jsxs(`div`,{className:`flex gap-2`,children:[B.jsxs(L.Root,{modal:!1,children:[B.jsx(L.Trigger,{asChild:!0,children:B.jsx(p,{variant:`secondary`,children:`Open detail`})}),B.jsxs(L.Content,{children:[B.jsx(L.Header,{children:B.jsx(L.Title,{children:`Row detail`})}),B.jsx(L.Body,{children:B.jsx(`p`,{children:`The list behind this panel stays usable.`})})]})]}),B.jsxs(p,{variant:`ghost`,onClick:()=>t(e+1),children:[`Next row (`,e,`)`]})]})},play:async({canvasElement:e})=>{let t=W(e),n=W(document.body);await H.click(t.getByRole(`button`,{name:`Open detail`}));let g=await n.findByRole(`dialog`,{name:`Row detail`});await U(()=>V(g).toBeVisible()),await H.click(t.getByRole(`button`,{name:`Next row (0)`}));let l=t.getByRole(`button`,{name:`Next row (1)`});await V(l).toBeVisible(),await V(g).toBeVisible(),await H.keyboard(`{Escape}`),await U(()=>V(n.queryByRole(`dialog`)).not.toBeInTheDocument()),await V(l).toHaveFocus()}},X={render:()=>B.jsxs(L.Root,{children:[B.jsx(L.Trigger,{asChild:!0,children:B.jsx(p,{variant:`secondary`,children:`View history`})}),B.jsxs(L.Content,{children:[B.jsxs(L.Header,{children:[B.jsx(L.Title,{children:`Status history`}),B.jsx(L.Description,{children:`Openly · California`})]}),B.jsx(L.Body,{className:`flex flex-col gap-4`,children:Array.from({length:30},(e,t)=>B.jsxs(`p`,{children:[`Status changed to `,t%2?`In review`:`Submitted`,` on day `,t+1,`.`]},t))}),B.jsx(L.Footer,{children:B.jsx(L.Close,{asChild:!0,children:B.jsx(p,{variant:`primary`,children:`Done`})})})]})]}),play:async({canvasElement:e})=>{let t=W(e),n=W(document.body);await H.click(t.getByRole(`button`,{name:`View history`}));let g=await n.findByRole(`dialog`,{name:`Status history`});await U(()=>V(g).toBeVisible());let l=n.getByRole(`region`,{name:`Status history`});await V(l.scrollHeight).toBeGreaterThan(l.clientHeight),await V(W(g).getByRole(`button`,{name:`Done`})).toBeVisible()}},Z={render:()=>{let[e,t]=z.useState(!1);return B.jsxs(L.Root,{children:[B.jsx(L.Trigger,{asChild:!0,children:B.jsx(p,{variant:`secondary`,children:`Edit status`})}),B.jsxs(L.Content,{onEscapeKeyDown:n=>{e&&(n.preventDefault(),t(!1))},children:[B.jsx(L.Header,{children:B.jsx(L.Title,{children:`Appointment status`})}),B.jsx(L.Body,{children:e?B.jsxs(h.Root,{defaultValue:`appointed`,children:[B.jsx(h.Trigger,{"aria-label":`Status`}),B.jsxs(h.Content,{children:[B.jsx(h.Item,{value:`appointed`,children:`Appointed`}),B.jsx(h.Item,{value:`declined`,children:`Declined`})]})]}):B.jsx(p,{variant:`secondary`,onClick:()=>t(!0),children:`Change status`})})]})]})},play:async({canvasElement:e})=>{let t=W(e),n=W(document.body);await H.click(t.getByRole(`button`,{name:`Edit status`}));let g=await n.findByRole(`dialog`,{name:`Appointment status`});await U(()=>V(g).toBeVisible()),await H.click(n.getByRole(`button`,{name:`Change status`}));let l=n.getByRole(`combobox`,{name:`Status`});l.focus(),await V(l).toHaveFocus(),await H.keyboard(`{Escape}`),await V(n.getByRole(`button`,{name:`Change status`})).toBeVisible(),await V(g).toHaveAttribute(`data-state`,`open`),await H.keyboard(`{Escape}`),await U(()=>V(n.queryByRole(`dialog`)).not.toBeInTheDocument())}},Q=[`Default`,`TitleOnly`,`Controlled`,`NonModal`,`LongContent`,`EscapeCancelsEdit`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Sheet.Root>
			<Sheet.Trigger asChild>
				<Button variant="secondary">View contracts</Button>
			</Sheet.Trigger>
			<Sheet.Content>
				<Sheet.Header>
					<Sheet.Title>Contracts</Sheet.Title>
					<Sheet.Description>Harbor Insurance Group</Sheet.Description>
				</Sheet.Header>
				<Sheet.Body>
					<p>Three contracts are active for this agency. The oldest renews on March 1.</p>
				</Sheet.Body>
				<Sheet.Footer>
					<Sheet.Close asChild>
						<Button variant="ghost">Cancel</Button>
					</Sheet.Close>
					<Button variant="primary">Add contract</Button>
				</Sheet.Footer>
			</Sheet.Content>
		</Sheet.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);

		await userEvent.click(canvas.getByRole('button', { name: 'View contracts' }));

		const sheet = await body.findByRole('dialog', { name: 'Contracts' });
		await waitFor(() => expect(sheet).toBeVisible());
		await expect(sheet).toHaveAccessibleDescription('Harbor Insurance Group');
		await expect(body.getByRole('region', { name: 'Contracts' })).toBeVisible();

		await userEvent.click(body.getByRole('button', { name: 'Close' }));
		await waitFor(() => expect(body.queryByRole('dialog')).not.toBeInTheDocument());
	}
}`,...K.parameters?.docs?.source},description:{story:`Trigger-driven sheet with a title, a description, content and footer
actions. Open it, then close it with the X button in the header.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Sheet.Root>
			<Sheet.Trigger asChild>
				<Button variant="secondary">Open changelog</Button>
			</Sheet.Trigger>
			<Sheet.Content>
				<Sheet.Header>
					<Sheet.Title>Changelog</Sheet.Title>
				</Sheet.Header>
				<Sheet.Body>
					<p>Bulk appointments now support every tier.</p>
				</Sheet.Body>
			</Sheet.Content>
		</Sheet.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);

		await userEvent.click(canvas.getByRole('button', { name: 'Open changelog' }));
		const sheet = await body.findByRole('dialog', { name: 'Changelog' });
		await waitFor(() => expect(sheet).toBeVisible());

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByRole('dialog')).not.toBeInTheDocument());
	}
}`,...q.parameters?.docs?.source},description:{story:"Without `Sheet.Description` the title sits alone in the header, and without\n`Sheet.Footer` the body runs to the bottom of the panel.",...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [selected, setSelected] = useState<string | null>(null);

		return (
			<>
				<Button variant="secondary" onClick={() => setSelected('Openly')}>
					Open Openly
				</Button>
				<Sheet.Root open={!!selected} onOpenChange={isOpen => !isOpen && setSelected(null)}>
					<Sheet.Content>
						<Sheet.Header>
							<Sheet.Title>{selected}</Sheet.Title>
							<Sheet.Description>Appointment status</Sheet.Description>
						</Sheet.Header>
						<Sheet.Body>
							<p>Appointed in California since June.</p>
						</Sheet.Body>
					</Sheet.Content>
				</Sheet.Root>
			</>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);

		await userEvent.click(canvas.getByRole('button', { name: 'Open Openly' }));
		const sheet = await body.findByRole('dialog', { name: 'Openly' });
		await waitFor(() => expect(sheet).toBeVisible());

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByRole('dialog')).not.toBeInTheDocument());
	}
}`,...J.parameters?.docs?.source},description:{story:"Controlled with `open`/`onOpenChange`, the usual pattern for a sheet showing\nthe detail of a selected row: the selection opens it and closing it clears\nthe selection.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [count, setCount] = useState(0);

		return (
			<div className="flex gap-2">
				<Sheet.Root modal={false}>
					<Sheet.Trigger asChild>
						<Button variant="secondary">Open detail</Button>
					</Sheet.Trigger>
					<Sheet.Content>
						<Sheet.Header>
							<Sheet.Title>Row detail</Sheet.Title>
						</Sheet.Header>
						<Sheet.Body>
							<p>The list behind this panel stays usable.</p>
						</Sheet.Body>
					</Sheet.Content>
				</Sheet.Root>
				<Button variant="ghost" onClick={() => setCount(count + 1)}>
					Next row ({count})
				</Button>
			</div>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);

		await userEvent.click(canvas.getByRole('button', { name: 'Open detail' }));
		const sheet = await body.findByRole('dialog', { name: 'Row detail' });
		await waitFor(() => expect(sheet).toBeVisible());

		await userEvent.click(canvas.getByRole('button', { name: 'Next row (0)' }));
		const nextRow = canvas.getByRole('button', { name: 'Next row (1)' });
		await expect(nextRow).toBeVisible();
		await expect(sheet).toBeVisible();

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByRole('dialog')).not.toBeInTheDocument());
		await expect(nextRow).toHaveFocus();
	}
}`,...Y.parameters?.docs?.source},description:{story:"With `modal={false}` there is no overlay and the page behind the sheet stays\nusable: a click on it reaches the page and leaves the sheet open. It closes\nfrom its X button, `Escape` or the consumer's state, and closing it leaves\nfocus on the page where the user was working.",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Sheet.Root>
			<Sheet.Trigger asChild>
				<Button variant="secondary">View history</Button>
			</Sheet.Trigger>
			<Sheet.Content>
				<Sheet.Header>
					<Sheet.Title>Status history</Sheet.Title>
					<Sheet.Description>Openly · California</Sheet.Description>
				</Sheet.Header>
				<Sheet.Body className="flex flex-col gap-4">
					{Array.from({ length: 30 }, (_, index) => (
						<p key={index}>
							Status changed to {index % 2 ? 'In review' : 'Submitted'} on day {index + 1}.
						</p>
					))}
				</Sheet.Body>
				<Sheet.Footer>
					<Sheet.Close asChild>
						<Button variant="primary">Done</Button>
					</Sheet.Close>
				</Sheet.Footer>
			</Sheet.Content>
		</Sheet.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);

		await userEvent.click(canvas.getByRole('button', { name: 'View history' }));
		const sheet = await body.findByRole('dialog', { name: 'Status history' });
		await waitFor(() => expect(sheet).toBeVisible());

		const region = body.getByRole('region', { name: 'Status history' });
		await expect(region.scrollHeight).toBeGreaterThan(region.clientHeight);
		await expect(within(sheet).getByRole('button', { name: 'Done' })).toBeVisible();
	}
}`,...X.parameters?.docs?.source},description:{story:"Long content scrolls inside `Sheet.Body` while the header and the footer\nactions stay in place.",...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [isEditing, setIsEditing] = useState(false);

		return (
			<Sheet.Root>
				<Sheet.Trigger asChild>
					<Button variant="secondary">Edit status</Button>
				</Sheet.Trigger>
				<Sheet.Content
					onEscapeKeyDown={event => {
						if (!isEditing) return;
						event.preventDefault();
						setIsEditing(false);
					}}>
					<Sheet.Header>
						<Sheet.Title>Appointment status</Sheet.Title>
					</Sheet.Header>
					<Sheet.Body>
						{isEditing ? (
							<Select.Root defaultValue="appointed">
								<Select.Trigger aria-label="Status" />
								<Select.Content>
									<Select.Item value="appointed">Appointed</Select.Item>
									<Select.Item value="declined">Declined</Select.Item>
								</Select.Content>
							</Select.Root>
						) : (
							<Button variant="secondary" onClick={() => setIsEditing(true)}>
								Change status
							</Button>
						)}
					</Sheet.Body>
				</Sheet.Content>
			</Sheet.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);

		await userEvent.click(canvas.getByRole('button', { name: 'Edit status' }));
		const sheet = await body.findByRole('dialog', { name: 'Appointment status' });
		await waitFor(() => expect(sheet).toBeVisible());

		await userEvent.click(body.getByRole('button', { name: 'Change status' }));
		const status = body.getByRole('combobox', { name: 'Status' });
		// A focused combobox takes the Escape first, and the sheet has to be able to cancel the one it hands back.
		status.focus();
		await expect(status).toHaveFocus();

		await userEvent.keyboard('{Escape}');
		await expect(body.getByRole('button', { name: 'Change status' })).toBeVisible();
		// Its state rather than its visibility: a closing sheet stays visible until its animation ends.
		await expect(sheet).toHaveAttribute('data-state', 'open');

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByRole('dialog')).not.toBeInTheDocument());
	}
}`,...Z.parameters?.docs?.source},description:{story:"`onEscapeKeyDown` on `Sheet.Content` can keep `Escape` for the content: here\nit cancels an edit in progress, and only the next `Escape` closes the sheet.",...Z.parameters?.docs?.description}}}})))()}$();export{J as Controlled,K as Default,Z as EscapeCancelsEdit,X as LongContent,Y as NonModal,q as TitleOnly,Q as __namedExportsOrder,G as default};