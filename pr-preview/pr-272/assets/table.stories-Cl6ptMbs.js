import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-29IBF4xo.js";import{n,t as r}from"./runtime-glbVCfgk.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{n as a,t as o}from"./createLucideIcon-DE925a3a.js";import{n as s,t as c}from"./trash-BJLnOlC5.js";import{n as l,t as u}from"./button-BGfG3GW-.js";import{n as d,t as f}from"./table-CpGEuT-2.js";import{n as p,t as m}from"./dropdown-menu-Cge-lWtu.js";import{n as h,t as g}from"./switch-B39g-tjB.js";var _,v;function y(){return(y=e((()=>{a(),_={name:`pencil`,size:24,node:[[`path`,{d:`M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`,key:`1a8usu`}],[`path`,{d:`m15 5 4 4`,key:`1mk7zo`}]]},_.node,v=o(_)})))()}var b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{r(),b=t(),y(),s(),d(),l(),p(),h(),x=i(),n(),{expect:S,userEvent:C,waitFor:w,within:T}=__STORYBOOK_MODULE_TEST__,E=e=>e.getAnimations({subtree:!0}).filter(e=>e instanceof CSSTransition),D=[{id:`1`,name:`Alice Williams`,email:`alice@example.com`,role:`Admin`,amount:`$1,200`},{id:`2`,name:`Bob Johnson`,email:`bob@example.com`,role:`User`,amount:`$340`},{id:`3`,name:`Charlie Brown`,email:`charlie@example.com`,role:`User`,amount:`$980`},{id:`4`,name:`Diana Prince`,email:`diana@example.com`,role:`Editor`,amount:`$2,450`},{id:`5`,name:`Evan Davis`,email:`evan@example.com`,role:`User`,amount:`$75`},{id:`6`,name:`Fiona Clark`,email:`fiona@example.com`,role:`Admin`,amount:`$610`},{id:`7`,name:`George Hill`,email:`george@example.com`,role:`User`,amount:`$1,890`},{id:`8`,name:`Hannah Scott`,email:`hannah@example.com`,role:`Editor`,amount:`$430`}],O=(e,t={})=>(0,x.jsxs)(f.Root,{...e,children:[(0,x.jsx)(f.Head,{children:(0,x.jsxs)(f.Row,{children:[t.checkbox&&(0,x.jsx)(f.Header,{children:(0,x.jsx)(`input`,{type:`checkbox`,"aria-label":`Select all rows`})}),(0,x.jsx)(f.Header,{children:`Name`}),(0,x.jsx)(f.Header,{children:`Email`}),(0,x.jsx)(f.Header,{children:`Role`}),(0,x.jsx)(f.Header,{style:{textAlign:`right`},children:`Amount`}),t.actions&&(0,x.jsx)(f.Header,{children:(0,x.jsx)(`span`,{className:`sr-only`,children:`Actions`})})]})}),(0,x.jsxs)(f.Body,{children:[D.map(e=>(0,x.jsxs)(f.Row,{children:[t.checkbox&&(0,x.jsx)(f.Cell,{children:(0,x.jsx)(`input`,{type:`checkbox`,"aria-label":`Select ${e.name}`})}),(0,x.jsx)(f.Cell,{className:`font-bold`,children:e.name}),(0,x.jsx)(f.Cell,{className:`text-text-default-base-secondary`,children:e.email}),(0,x.jsx)(f.Cell,{children:e.role}),(0,x.jsx)(f.Cell,{style:{textAlign:`right`},children:e.amount}),t.actions&&(0,x.jsx)(f.Cell,{style:{width:`0.0625rem`,position:`sticky`,right:0},children:(0,x.jsxs)(f.RowActions,{children:[(0,x.jsx)(u,{variant:`ghost`,size:`sm`,iconOnly:!0,"aria-label":`Edit ${e.name}`,children:(0,x.jsx)(v,{})}),(0,x.jsx)(u,{variant:`ghost`,size:`sm`,iconOnly:!0,"aria-label":`Delete ${e.name}`,children:(0,x.jsx)(c,{})})]})})]},e.id)),t.totals&&(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Cell,{className:`font-bold`,children:`Total`}),(0,x.jsx)(f.Cell,{}),(0,x.jsx)(f.Cell,{}),(0,x.jsx)(f.Cell,{className:`font-bold`,style:{textAlign:`right`},children:`$8,375`})]})]})]}),k={title:`Components/Table`,component:f.Root,subcomponents:{"Table.Head":f.Head,"Table.Body":f.Body,"Table.Row":f.Row,"Table.Header":f.Header,"Table.Cell":f.Cell,"Table.ExpandButton":f.ExpandButton,"Table.ExpandedRow":f.ExpandedRow,"Table.RowActions":f.RowActions},tags:[`autodocs`],parameters:{docs:{description:{component:"Low-level presentational table primitive: native `<table>` markup themed for\nscrolling, sticky rows, cell padding, dividers, hover, and expandable rows.\nFor sorting/toolbar/pagination, prefer `DataTable`."}},layout:`fullscreen`},decorators:[e=>(0,x.jsx)(`div`,{className:`p-4`,children:(0,x.jsx)(e,{})})],argTypes:{size:{control:`inline-radio`,options:[`sm`,`md`,`lg`]},embed:{control:`boolean`},enclosed:{control:`boolean`},sticky:{control:`inline-radio`,options:[void 0,`header`,`headerAndFooter`]}},args:{size:`md`,embed:!1,"aria-label":`Team members`},render:e=>O(e)},A={parameters:{a11y:{test:`error`}},play:async({canvasElement:e})=>{let t=T(e);await S(t.getByText(`Alice Williams`)).toBeInTheDocument(),await S(t.getByRole(`columnheader`,{name:`Name`})).toBeInTheDocument();let n=t.getByRole(`region`,{name:`Team members`}),r=()=>getComputedStyle(n.parentElement,`::after`);await S(r().outlineStyle).toBe(`none`),await C.tab(),await S(n).toHaveFocus(),await S(r().outlineStyle).toBe(`solid`),await S(r().outlineOffset).toBe(`-2px`)}},j={render:()=>(0,x.jsx)(`div`,{className:`flex flex-col gap-6`,children:[`sm`,`md`,`lg`].map(e=>(0,x.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[(0,x.jsxs)(`span`,{className:`text-xs text-text-default-base-tertiary`,children:[`size="`,e,`"`]}),O({size:e})]},e))})},M={args:{sticky:`header`},decorators:[e=>(0,x.jsx)(`div`,{className:`flex h-55 flex-col`,children:(0,x.jsx)(e,{})})],play:async({canvasElement:e})=>{let t=T(e).getByRole(`columnheader`,{name:`Name`});e.querySelector(`[data-slot=table-scroll]`)?.scrollTo({top:120}),await S(t).toHaveStyle({borderBottomWidth:`0px`}),await S(getComputedStyle(t).boxShadow).not.toBe(`none`)}},N={args:{sticky:`headerAndFooter`},render:e=>O(e,{totals:!0}),decorators:[e=>(0,x.jsx)(`div`,{className:`flex h-55 flex-col`,children:(0,x.jsx)(e,{})})]},P={args:{embed:!0}},F={args:{enclosed:!0}},I={render:e=>O(e,{checkbox:!0}),play:async({canvasElement:e})=>{let t=T(e).getByLabelText(`Select Alice Williams`).closest(`td`);await S(getComputedStyle(t).paddingInlineEnd).toBe(`0px`)}},L={render:e=>(0,x.jsx)(`form`,{children:(0,x.jsx)(f.Root,{...e,children:(0,x.jsx)(f.Body,{children:D.slice(0,3).map(e=>(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Cell,{children:e.name}),(0,x.jsx)(f.Cell,{children:(0,x.jsx)(g,{size:`sm`,defaultChecked:!0,"aria-label":`Notify ${e.name}`})})]},e.id))})})}),play:async({canvasElement:e})=>{let t=T(e).getByRole(`switch`,{name:`Notify Alice Williams`}).closest(`td`);await S(t.querySelector(`input[type="checkbox"][aria-hidden]`)).not.toBeNull(),await S(getComputedStyle(t).paddingInlineEnd).not.toBe(`0px`)}},R={render:e=>O(e,{actions:!0}),play:async({canvasElement:e})=>{let t=T(e);await S(t.getAllByRole(`button`,{name:/Edit /})).toHaveLength(D.length),await S(t.getAllByRole(`button`,{name:/Delete /})).toHaveLength(D.length)}},z={render:e=>(0,x.jsxs)(f.Root,{...e,children:[(0,x.jsx)(f.Head,{children:(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Header,{children:`Name`}),(0,x.jsx)(f.Header,{children:`Email`}),(0,x.jsx)(f.Header,{children:(0,x.jsx)(`span`,{className:`sr-only`,children:`Actions`})})]})}),(0,x.jsx)(f.Body,{children:D.slice(0,3).map(e=>(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Cell,{className:`font-bold`,children:e.name}),(0,x.jsx)(f.Cell,{className:`text-text-default-base-secondary`,children:e.email}),(0,x.jsx)(f.Cell,{style:{width:`0.0625rem`,position:`sticky`,right:0},children:(0,x.jsx)(f.RowActions,{children:(0,x.jsxs)(m.Root,{children:[(0,x.jsx)(m.Trigger,{asChild:!0,children:(0,x.jsx)(u,{variant:`ghost`,size:`sm`,iconOnly:!0,"aria-label":`Actions for ${e.name}`,children:(0,x.jsx)(v,{})})}),(0,x.jsx)(m.Portal,{children:(0,x.jsxs)(m.Content,{align:`end`,children:[(0,x.jsx)(m.Item,{children:`Edit`}),(0,x.jsx)(m.Item,{children:`Delete`})]})})]})})})]},e.id))})]}),play:async({canvasElement:e})=>{let t=T(e),n=t.getByRole(`button`,{name:`Actions for ${D[0].name}`}),r=n.closest(`[data-slot=table-row-actions]`),i=n.closest(`tr`),a=t.getByRole(`button`,{name:`Actions for ${D[1].name}`}).closest(`tr`);await S(getComputedStyle(r).opacity).toBe(`0`),await C.click(n),await T(document.body).findByRole(`menu`),await w(()=>S(E(i)).toHaveLength(0)),await S(getComputedStyle(r).opacity).toBe(`1`);let o=getComputedStyle(i).backgroundColor;await S(o).not.toBe(getComputedStyle(a).backgroundColor),await C.keyboard(`{Escape}`),await w(()=>S(T(document.body).queryByRole(`menu`)).not.toBeInTheDocument()),await S(n).toHaveFocus(),await w(()=>S(E(i)).toHaveLength(0)),await S(getComputedStyle(r).opacity).toBe(`1`),await S(getComputedStyle(i).backgroundColor).toBe(o)}},B=({name:e})=>{let[t,n]=(0,b.useState)(!1);return(0,x.jsx)(f.RowActions,{children:(0,x.jsxs)(m.Root,{children:[(0,x.jsx)(m.Trigger,{asChild:!0,children:(0,x.jsx)(u,{variant:`ghost`,size:`sm`,iconOnly:!0,loading:t,"aria-label":`Actions for ${e}`,children:(0,x.jsx)(v,{})})}),(0,x.jsx)(m.Portal,{children:(0,x.jsx)(m.Content,{align:`end`,children:(0,x.jsx)(m.Item,{onSelect:e=>{e.preventDefault(),n(!0)},children:`Archive`})})})]})})},V={render:e=>(0,x.jsxs)(f.Root,{...e,children:[(0,x.jsx)(f.Head,{children:(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Header,{children:`Name`}),(0,x.jsx)(f.Header,{children:(0,x.jsx)(`span`,{className:`sr-only`,children:`Actions`})})]})}),(0,x.jsx)(f.Body,{children:D.slice(0,2).map(e=>(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Cell,{className:`font-bold`,children:e.name}),(0,x.jsx)(f.Cell,{style:{width:`0.0625rem`,position:`sticky`,right:0},children:(0,x.jsx)(B,{name:e.name})})]},e.id))})]}),play:async({canvasElement:e})=>{let t=T(e),n=T(document.body),r=t.getByRole(`button`,{name:`Actions for ${D[0].name}`}),i=r.closest(`[data-slot=table-row-actions]`),a=r.closest(`tr`),o=t.getByRole(`button`,{name:`Actions for ${D[1].name}`}).closest(`tr`);await C.click(r),await C.click(await n.findByRole(`menuitem`,{name:`Archive`})),await w(()=>S(r).toBeDisabled()),await S(n.getByRole(`menu`)).toBeInTheDocument(),await w(()=>S(E(a)).toHaveLength(0)),await S(getComputedStyle(i).opacity).toBe(`1`),await S(getComputedStyle(a).backgroundColor).not.toBe(getComputedStyle(o).backgroundColor),await C.keyboard(`{Escape}`),await w(()=>S(n.queryByRole(`menu`)).not.toBeInTheDocument())}},H={render:e=>{let[t,n]=(0,b.useState)(D[0].id);return(0,x.jsxs)(f.Root,{...e,children:[(0,x.jsx)(f.Head,{children:(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Header,{children:(0,x.jsx)(`span`,{className:`sr-only`,children:`Expand`})}),(0,x.jsx)(f.Header,{children:`Name`}),(0,x.jsx)(f.Header,{children:`Email`}),(0,x.jsx)(f.Header,{children:`Role`})]})}),(0,x.jsx)(f.Body,{children:D.slice(0,4).map(e=>(0,x.jsxs)(b.Fragment,{children:[(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Cell,{children:(0,x.jsx)(f.ExpandButton,{isExpanded:t===e.id,toggleExpanded:()=>n(t===e.id?null:e.id),"aria-label":`Toggle ${e.name}`})}),(0,x.jsx)(f.Cell,{className:`font-bold`,children:e.name}),(0,x.jsx)(f.Cell,{className:`text-text-default-base-secondary`,children:e.email}),(0,x.jsx)(f.Cell,{children:e.role})]}),t===e.id&&(0,x.jsx)(f.ExpandedRow,{children:(0,x.jsx)(f.Cell,{colSpan:4,children:(0,x.jsxs)(`div`,{className:`py-2 text-text-default-base-secondary`,children:[`Extended details for `,e.name,` — `,e.amount,` lifetime value.`]})})})]},e.id))})]})}},U=[`Default`,`Sizes`,`StickyHeader`,`StickyHeaderAndFooter`,`Embed`,`Enclosed`,`WithCheckbox`,`WithSwitch`,`WithRowActions`,`WithRowActionsMenu`,`WithLoadingRowActionsMenu`,`ExpandableRows`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
	parameters: { a11y: { test: 'error' } },
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await expect(canvas.getByText('Alice Williams')).toBeInTheDocument();
		await expect(canvas.getByRole('columnheader', { name: 'Name' })).toBeInTheDocument();

		// The scroll viewport takes keyboard focus, so it needs a name and a visible
		// ring, which an overlay on the root draws above the sticky rows.
		const region = canvas.getByRole('region', { name: 'Team members' });
		const ring = () => getComputedStyle(region.parentElement!, '::after');
		await expect(ring().outlineStyle).toBe('none');
		await userEvent.tab();
		await expect(region).toHaveFocus();
		await expect(ring().outlineStyle).toBe('solid');
		await expect(ring().outlineOffset).toBe('-2px');
	}
}`,...A.parameters?.docs?.source},description:{story:`Default args playground.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="flex flex-col gap-6">
			{(['sm', 'md', 'lg'] as const).map(size => (
				<div key={size} className="flex flex-col gap-1">
					<span className="text-xs text-text-default-base-tertiary">size=&quot;{size}&quot;</span>
					{renderTable({ size })}
				</div>
			))}
		</div>
	)
}`,...j.parameters?.docs?.source},description:{story:"The three row densities. `size` sets row min-height: sm 48 / md 64 / lg 88px.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	args: { sticky: 'header' },
	decorators: [
		Story => (
			<div className="flex h-55 flex-col">
				<Story />
			</div>
		)
	],
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const header = canvas.getByRole('columnheader', { name: 'Name' });
		const scroll = canvasElement.querySelector('[data-slot=table-scroll]');

		scroll?.scrollTo({ top: 120 });

		// The separator must survive scrolling — a \`border-b\` would not, since
		// \`border-collapse: collapse\` leaves it behind when the cell pins.
		await expect(header).toHaveStyle({ borderBottomWidth: '0px' });
		await expect(getComputedStyle(header).boxShadow).not.toBe('none');
	}
}`,...M.parameters?.docs?.source},description:{story:'`sticky="header"` pins the header while the body scrolls. Needs a bounded-height parent.',...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
	args: { sticky: 'headerAndFooter' },
	render: args => renderTable(args, { totals: true }),
	decorators: [
		Story => (
			<div className="flex h-55 flex-col">
				<Story />
			</div>
		)
	]
}`,...N.parameters?.docs?.source},description:{story:'`sticky="headerAndFooter"` pins the header and the last body row (totals here).',...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
	args: { embed: true }
}`,...P.parameters?.docs?.source},description:{story:"`embed` drops the per-row dividers and tightens the edge gutter to 1rem.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	args: { enclosed: true }
}`,...F.parameters?.docs?.source},description:{story:'`enclosed` wraps the table in a bordered, rounded container — the standalone\n"card" look, as opposed to a full-bleed page table.',...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
	render: args => renderTable(args, { checkbox: true }),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const cell = canvas.getByLabelText('Select Alice Williams').closest('td')!;

		await expect(getComputedStyle(cell).paddingInlineEnd).toBe('0px');
	}
}`,...I.parameters?.docs?.source},description:{story:`A leading checkbox column; checkbox cells collapse to zero width.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
	render: args => (
		<form>
			<Table.Root {...args}>
				<Table.Body>
					{ROWS.slice(0, 3).map(row => (
						<Table.Row key={row.id}>
							<Table.Cell>{row.name}</Table.Cell>
							<Table.Cell>
								<Switch size="sm" defaultChecked aria-label={\`Notify \${row.name}\`} />
							</Table.Cell>
						</Table.Row>
					))}
				</Table.Body>
			</Table.Root>
		</form>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const cell = canvas.getByRole('switch', { name: 'Notify Alice Williams' }).closest('td')!;

		await expect(cell.querySelector('input[type="checkbox"][aria-hidden]')).not.toBeNull();
		await expect(getComputedStyle(cell).paddingInlineEnd).not.toBe('0px');
	}
}`,...L.parameters?.docs?.source},description:{story:`A Switch renders a hidden checkbox so a form can read its value without JS.
Radix keeps it while the Switch sits in a form, and on the server render
before hydration. A cell holding a Switch is not a selection column, so it
keeps its padding.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
	render: args => renderTable(args, { actions: true }),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		// Controls are present in the DOM (hidden until row hover, a visual-only behavior).
		await expect(canvas.getAllByRole('button', { name: /Edit / })).toHaveLength(ROWS.length);
		await expect(canvas.getAllByRole('button', { name: /Delete / })).toHaveLength(ROWS.length);
	}
}`,...R.parameters?.docs?.source},description:{story:`Hover-revealed row actions pinned to the trailing edge.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
	render: args => (
		<Table.Root {...args}>
			<Table.Head>
				<Table.Row>
					<Table.Header>Name</Table.Header>
					<Table.Header>Email</Table.Header>
					<Table.Header>
						<span className="sr-only">Actions</span>
					</Table.Header>
				</Table.Row>
			</Table.Head>
			<Table.Body>
				{ROWS.slice(0, 3).map(row => (
					<Table.Row key={row.id}>
						<Table.Cell className="font-bold">{row.name}</Table.Cell>
						<Table.Cell className="text-text-default-base-secondary">{row.email}</Table.Cell>
						<Table.Cell style={{ width: '0.0625rem', position: 'sticky', right: 0 }}>
							<Table.RowActions>
								<DropdownMenu.Root>
									<DropdownMenu.Trigger asChild>
										<Button
											variant="ghost"
											size="sm"
											iconOnly
											aria-label={\`Actions for \${row.name}\`}>
											<PencilIcon />
										</Button>
									</DropdownMenu.Trigger>
									<DropdownMenu.Portal>
										<DropdownMenu.Content align="end">
											<DropdownMenu.Item>Edit</DropdownMenu.Item>
											<DropdownMenu.Item>Delete</DropdownMenu.Item>
										</DropdownMenu.Content>
									</DropdownMenu.Portal>
								</DropdownMenu.Root>
							</Table.RowActions>
						</Table.Cell>
					</Table.Row>
				))}
			</Table.Body>
		</Table.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const trigger = canvas.getByRole('button', { name: \`Actions for \${ROWS[0]!.name}\` });
		const actions = trigger.closest<HTMLElement>('[data-slot=table-row-actions]')!;
		const row = trigger.closest('tr')!;
		const idleRow = canvas
			.getByRole('button', { name: \`Actions for \${ROWS[1]!.name}\` })
			.closest('tr')!;
		await expect(getComputedStyle(actions).opacity).toBe('0');

		await userEvent.click(trigger);
		await within(document.body).findByRole('menu');

		await waitFor(() => expect(runningTransitions(row)).toHaveLength(0));
		await expect(getComputedStyle(actions).opacity).toBe('1');
		const rowOpenBackground = getComputedStyle(row).backgroundColor;
		await expect(rowOpenBackground).not.toBe(getComputedStyle(idleRow).backgroundColor);
		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(within(document.body).queryByRole('menu')).not.toBeInTheDocument());
		await expect(trigger).toHaveFocus();
		await waitFor(() => expect(runningTransitions(row)).toHaveLength(0));
		await expect(getComputedStyle(actions).opacity).toBe('1');
		await expect(getComputedStyle(row).backgroundColor).toBe(rowOpenBackground);
	}
}`,...z.parameters?.docs?.source},description:{story:`A row keeps its hover look, and its actions stay visible, while a menu
opened from one of those actions is open. The pointer leaves the row for the
menu, so without it the actions would fade out under the open menu. Escape
hands keyboard focus back to the action, so the row keeps that look.`,...z.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
	render: args => (
		<Table.Root {...args}>
			<Table.Head>
				<Table.Row>
					<Table.Header>Name</Table.Header>
					<Table.Header>
						<span className="sr-only">Actions</span>
					</Table.Header>
				</Table.Row>
			</Table.Head>
			<Table.Body>
				{ROWS.slice(0, 2).map(row => (
					<Table.Row key={row.id}>
						<Table.Cell className="font-bold">{row.name}</Table.Cell>
						<Table.Cell style={{ width: '0.0625rem', position: 'sticky', right: 0 }}>
							<ArchiveRowActions name={row.name} />
						</Table.Cell>
					</Table.Row>
				))}
			</Table.Body>
		</Table.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = within(document.body);
		const trigger = canvas.getByRole('button', { name: \`Actions for \${ROWS[0]!.name}\` });
		const actions = trigger.closest<HTMLElement>('[data-slot=table-row-actions]')!;
		const row = trigger.closest('tr')!;
		const idleRow = canvas
			.getByRole('button', { name: \`Actions for \${ROWS[1]!.name}\` })
			.closest('tr')!;

		await userEvent.click(trigger);
		await userEvent.click(await body.findByRole('menuitem', { name: 'Archive' }));

		await waitFor(() => expect(trigger).toBeDisabled());
		await expect(body.getByRole('menu')).toBeInTheDocument();
		await waitFor(() => expect(runningTransitions(row)).toHaveLength(0));
		await expect(getComputedStyle(actions).opacity).toBe('1');
		await expect(getComputedStyle(row).backgroundColor).not.toBe(
			getComputedStyle(idleRow).backgroundColor
		);

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());
	}
}`,...V.parameters?.docs?.source},description:{story:`The row stays highlighted while its menu is open even when the trigger turns
\`loading\`, and with it disabled, because the menu item that started the work
keeps the menu open.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
	render: args => {
		const [openId, setOpenId] = useState<string | null>(ROWS[0]!.id);
		return (
			<Table.Root {...args}>
				<Table.Head>
					<Table.Row>
						<Table.Header>
							<span className="sr-only">Expand</span>
						</Table.Header>
						<Table.Header>Name</Table.Header>
						<Table.Header>Email</Table.Header>
						<Table.Header>Role</Table.Header>
					</Table.Row>
				</Table.Head>
				<Table.Body>
					{ROWS.slice(0, 4).map(row => (
						<Fragment key={row.id}>
							<Table.Row>
								<Table.Cell>
									<Table.ExpandButton
										isExpanded={openId === row.id}
										toggleExpanded={() => setOpenId(openId === row.id ? null : row.id)}
										aria-label={\`Toggle \${row.name}\`}
									/>
								</Table.Cell>
								<Table.Cell className="font-bold">{row.name}</Table.Cell>
								<Table.Cell className="text-text-default-base-secondary">{row.email}</Table.Cell>
								<Table.Cell>{row.role}</Table.Cell>
							</Table.Row>
							{openId === row.id && (
								<Table.ExpandedRow>
									<Table.Cell colSpan={4}>
										<div className="py-2 text-text-default-base-secondary">
											Extended details for {row.name} — {row.amount} lifetime value.
										</div>
									</Table.Cell>
								</Table.ExpandedRow>
							)}
						</Fragment>
					))}
				</Table.Body>
			</Table.Root>
		);
	}
}`,...H.parameters?.docs?.source},description:{story:"`Table.ExpandButton` toggles a `Table.ExpandedRow` detail panel under its row.",...H.parameters?.docs?.description}}}})))()}W();export{A as Default,P as Embed,F as Enclosed,H as ExpandableRows,j as Sizes,M as StickyHeader,N as StickyHeaderAndFooter,I as WithCheckbox,V as WithLoadingRowActionsMenu,R as WithRowActions,z as WithRowActionsMenu,L as WithSwitch,U as __namedExportsOrder,k as default};