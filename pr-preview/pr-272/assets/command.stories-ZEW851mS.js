import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-Bwvn7AEw.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{n as i,t as a}from"./button-Cj5VTrwq.js";import{n as o,t as s}from"./popover-J9vLJ3av.js";import{i as c,n as l,t as u}from"./command-DjTNXIIX.js";var d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{n(),l(),i(),o(),d=r(),t(),{expect:f,fn:p,userEvent:m,waitFor:h,within:g}=__STORYBOOK_MODULE_TEST__,_={title:`Components/Command`,component:u.Root,subcomponents:{"Command.Input":u.Input,"Command.List":u.List,"Command.Empty":u.Empty,"Command.Group":u.Group,"Command.Item":u.Item},tags:[`autodocs`],parameters:{docs:{description:{component:"Command is a filterable list built on `cmdk`. Type to narrow the options,\nnavigate with the arrow keys, select with Enter. It carries its own panel\nchrome, so dropping it inside a `Popover.Content` yields a combobox.\n`useCommandState` reads the search text and results of the surrounding\n`Command.Root` from any component rendered inside it."}}}},v=[`Profile`,`Documentation`,`Projects`],y=`**:[[cmdk-group-heading]]:px-3 **:[[cmdk-group-heading]]:py-1.5 **:[[cmdk-group-heading]]:text-xs **:[[cmdk-group-heading]]:text-text-default-base-tertiary`,b={render:()=>(0,d.jsxs)(u.Root,{label:`Search commands`,children:[(0,d.jsx)(u.Input,{placeholder:`Type a command or search...`}),(0,d.jsx)(u.List,{children:v.map(e=>(0,d.jsx)(u.Item,{children:e},e))}),(0,d.jsx)(u.Empty,{children:`No results found.`})]}),play:async({canvasElement:e})=>{let t=g(e),n=t.getByRole(`combobox`,{name:/search commands/i});await f(n.closest(`[data-slot="command-search"]`)).toBeInTheDocument(),await f(t.getAllByRole(`option`)).toHaveLength(3),await m.type(n,`pro`),await h(()=>f(t.getAllByRole(`option`)).toHaveLength(2)),await f(t.getByText(`Profile`)).toBeInTheDocument(),await f(t.queryByText(`Documentation`)).not.toBeInTheDocument()}},x={render:()=>(0,d.jsxs)(u.Root,{label:`Search commands`,children:[(0,d.jsx)(u.Input,{placeholder:`Search...`}),(0,d.jsx)(u.List,{children:v.map(e=>(0,d.jsx)(u.Item,{children:e},e))}),(0,d.jsx)(u.Empty,{children:`No results found for your search.`})]}),play:async({canvasElement:e})=>{let t=g(e),n=t.getByRole(`combobox`,{name:/search commands/i});await f(t.queryByText(/no results found/i)).not.toBeInTheDocument(),await m.type(n,`zzzzz`),await f(await t.findByText(/no results found/i)).toBeInTheDocument(),await f(t.queryAllByRole(`option`)).toHaveLength(0);let r=t.getByRole(`listbox`);await f(r.getBoundingClientRect().height).toBe(0)}},S={render:()=>(0,d.jsxs)(u.Root,{label:`Search commands`,children:[(0,d.jsx)(u.Input,{placeholder:`Search...`}),(0,d.jsxs)(u.List,{children:[(0,d.jsxs)(u.Group,{heading:`Account`,className:y,children:[(0,d.jsx)(u.Item,{children:`Profile`}),(0,d.jsx)(u.Item,{children:`Billing`})]}),(0,d.jsxs)(u.Group,{heading:`Workspace`,className:y,children:[(0,d.jsx)(u.Item,{children:`Projects`}),(0,d.jsx)(u.Item,{children:`Members`})]})]}),(0,d.jsx)(u.Empty,{children:`No results found.`})]}),play:async({canvasElement:e})=>{let t=g(e);await f(t.getByText(`Account`)).toBeVisible(),await f(t.getByText(`Workspace`)).toBeInTheDocument(),await m.type(t.getByRole(`combobox`,{name:/search commands/i}),`proj`),await h(()=>f(t.getByText(`Account`)).not.toBeVisible()),await f(t.getByText(`Workspace`)).toBeVisible()}},C=`Alabama.Alaska.Arizona.Arkansas.California.Colorado.Connecticut.Delaware.Florida.Georgia.Hawaii.Idaho.Illinois.Indiana.Iowa.Kansas.Kentucky.Louisiana.Maine.Maryland.Massachusetts.Michigan.Minnesota.Mississippi.Missouri.Montana.Nebraska.Nevada.New Hampshire.New Jersey.New Mexico.New York.North Carolina.North Dakota.Ohio.Oklahoma.Oregon.Pennsylvania.Rhode Island.South Carolina.South Dakota.Tennessee.Texas.Utah.Vermont.Virginia.Washington.West Virginia.Wisconsin.Wyoming`.split(`.`),w={render:()=>(0,d.jsxs)(u.Root,{label:`Search states`,children:[(0,d.jsx)(u.Input,{placeholder:`Search states...`}),(0,d.jsx)(u.List,{children:C.map(e=>(0,d.jsx)(u.Item,{children:e},e))}),(0,d.jsx)(u.Empty,{children:`No states found.`})]}),play:async({canvasElement:e})=>{let t=g(e),n=t.getByRole(`listbox`);await f(t.getAllByRole(`option`)).toHaveLength(50),await f(n.scrollHeight).toBeGreaterThan(n.clientHeight),await f(n.scrollTop).toBe(0),await m.click(t.getByRole(`combobox`,{name:/search states/i})),await m.keyboard(`{End}`);let r=t.getByRole(`option`,{name:`Wyoming`});await h(()=>f(r).toHaveAttribute(`data-selected`,`true`)),await h(()=>f(n.scrollTop).toBeGreaterThan(0));let i=n.getBoundingClientRect(),a=r.getBoundingClientRect();await f(a.top).toBeGreaterThanOrEqual(i.top),await f(a.bottom).toBeLessThanOrEqual(i.bottom)}},T=p(),E={args:{label:`Search commands`},render:e=>(0,d.jsxs)(u.Root,{...e,children:[(0,d.jsx)(u.Input,{placeholder:`Search...`}),(0,d.jsxs)(u.List,{children:[(0,d.jsx)(u.Item,{value:`home`,keywords:[`Homeowners`],onSelect:T,children:`Homeowners`}),(0,d.jsx)(u.Item,{value:`auto`,keywords:[`Auto`],onSelect:T,children:`Auto`})]}),(0,d.jsx)(u.Empty,{children:`No results found.`})]}),play:async({canvasElement:e})=>{T.mockClear();let t=g(e),n=t.getAllByRole(`option`);await f(n[0]).toHaveAttribute(`data-selected`,`true`),await f(n[1]).toHaveAttribute(`data-selected`,`false`),await m.click(t.getByRole(`combobox`,{name:/search commands/i})),await m.keyboard(`{ArrowDown}`),await h(()=>f(n[1]).toHaveAttribute(`data-selected`,`true`)),await f(n[0]).toHaveAttribute(`data-selected`,`false`),await m.keyboard(`{Enter}`),await f(T).toHaveBeenCalledTimes(1),await f(T).toHaveBeenCalledWith(`auto`)}},D=p(),O={args:{label:`Search agencies`},render:e=>(0,d.jsxs)(u.Root,{...e,children:[(0,d.jsx)(u.Input,{placeholder:`Search...`}),(0,d.jsxs)(u.List,{children:[(0,d.jsx)(u.Item,{value:`pinnacle`,onSelect:D,children:`Pinnacle Shield Insurance`}),(0,d.jsx)(u.Item,{value:`horizon`,disabled:!0,onSelect:D,children:`Horizon Risk Solutions`})]}),(0,d.jsx)(u.Empty,{children:`No results found.`})]}),play:async({canvasElement:e})=>{D.mockClear();let t=g(e).getByRole(`option`,{name:`Horizon Risk Solutions`});await f(t).toHaveAttribute(`data-disabled`,`true`),await f(t).toHaveAttribute(`aria-disabled`,`true`),await m.click(t),await f(D).not.toHaveBeenCalled()}},k=p(),A=()=>{let e=c(e=>e.search),t=c(e=>e.filtered.count);return!e||t>0?null:(0,d.jsxs)(u.Item,{value:`create-${e}`,forceMount:!0,onSelect:()=>k(e),children:[`Create agency "`,e,`"`]})},j={args:{label:`Search agencies`},render:e=>(0,d.jsxs)(u.Root,{...e,children:[(0,d.jsx)(u.Input,{placeholder:`Search agencies...`}),(0,d.jsxs)(u.List,{children:[(0,d.jsx)(u.Item,{children:`Pinnacle Shield Insurance`}),(0,d.jsx)(u.Item,{children:`Horizon Risk Solutions`}),(0,d.jsx)(A,{})]})]}),play:async({canvasElement:e})=>{k.mockClear();let t=g(e),n=t.getByRole(`combobox`,{name:/search agencies/i});await f(t.queryByText(/create agency/i)).not.toBeInTheDocument(),await m.type(n,`Summit`);let r=await t.findByRole(`option`,{name:`Create agency "Summit"`});await m.click(r),await f(k).toHaveBeenCalledWith(`Summit`)}},M={render:()=>(0,d.jsxs)(s.Root,{children:[(0,d.jsx)(s.Trigger,{asChild:!0,children:(0,d.jsx)(a,{variant:`secondary`,children:`Open commands`})}),(0,d.jsx)(s.Content,{"aria-label":`Commands`,children:(0,d.jsxs)(u.Root,{label:`Search commands`,children:[(0,d.jsx)(u.Input,{placeholder:`Search...`}),(0,d.jsx)(u.List,{children:v.map(e=>(0,d.jsx)(u.Item,{children:e},e))})]})})]}),play:async({canvasElement:e})=>{let t=g(document.body),n=g(e).getByRole(`button`,{name:/open commands/i});await m.click(n);let r=await t.findByRole(`combobox`,{name:/search commands/i});await h(()=>f(r).toHaveFocus());let i=getComputedStyle(t.getByRole(`dialog`,{name:/commands/i}));await f(i.borderTopWidth).toBe(`0px`),await f(i.boxShadow).toMatch(/^rgba\(0, 0, 0, 0\) 0px 0px 0px 0px(, rgba\(0, 0, 0, 0\) 0px 0px 0px 0px)*$/),await f(i.paddingTop).toBe(`0px`),await m.keyboard(`{Escape}`),await h(()=>f(n).toHaveAttribute(`data-state`,`closed`))}},N=[`Default`,`EmptyState`,`Grouped`,`ScrollingList`,`KeyboardNavigation`,`DisabledItem`,`ReadingState`,`InsidePopover`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Command.Root label="Search commands">
			<Command.Input placeholder="Type a command or search..." />
			<Command.List>
				{OPTIONS.map(option => (
					<Command.Item key={option}>{option}</Command.Item>
				))}
			</Command.List>
			<Command.Empty>No results found.</Command.Empty>
		</Command.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('combobox', { name: /search commands/i });

		await expect(input.closest('[data-slot="command-search"]')).toBeInTheDocument();
		await expect(canvas.getAllByRole('option')).toHaveLength(3);

		// "pro" fuzzy-matches Profile and Projects but not Documentation, which has no "p".
		await userEvent.type(input, 'pro');

		await waitFor(() => expect(canvas.getAllByRole('option')).toHaveLength(2));
		await expect(canvas.getByText('Profile')).toBeInTheDocument();
		await expect(canvas.queryByText('Documentation')).not.toBeInTheDocument();
	}
}`,...b.parameters?.docs?.source},description:{story:`Search field over a flat list. Typing filters the rows through cmdk's default scorer.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Command.Root label="Search commands">
			<Command.Input placeholder="Search..." />
			<Command.List>
				{OPTIONS.map(option => (
					<Command.Item key={option}>{option}</Command.Item>
				))}
			</Command.List>
			<Command.Empty>No results found for your search.</Command.Empty>
		</Command.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('combobox', { name: /search commands/i });

		await expect(canvas.queryByText(/no results found/i)).not.toBeInTheDocument();

		await userEvent.type(input, 'zzzzz');

		await expect(await canvas.findByText(/no results found/i)).toBeInTheDocument();
		await expect(canvas.queryAllByRole('option')).toHaveLength(0);

		// The itemless listbox stays mounted; it must collapse instead of leaving its py-2 as a gap.
		const list = canvas.getByRole('listbox');
		await expect(list.getBoundingClientRect().height).toBe(0);
	}
}`,...x.parameters?.docs?.source},description:{story:"`Empty` renders only while nothing matches, so it can live permanently in the list.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Command.Root label="Search commands">
			<Command.Input placeholder="Search..." />
			<Command.List>
				<Command.Group heading="Account" className={GROUP_HEADING}>
					<Command.Item>Profile</Command.Item>
					<Command.Item>Billing</Command.Item>
				</Command.Group>
				<Command.Group heading="Workspace" className={GROUP_HEADING}>
					<Command.Item>Projects</Command.Item>
					<Command.Item>Members</Command.Item>
				</Command.Group>
			</Command.List>
			<Command.Empty>No results found.</Command.Empty>
		</Command.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByText('Account')).toBeVisible();
		await expect(canvas.getByText('Workspace')).toBeInTheDocument();

		// cmdk hides an unmatched group with \`hidden\`, leaving its children mounted.
		await userEvent.type(canvas.getByRole('combobox', { name: /search commands/i }), 'proj');

		await waitFor(() => expect(canvas.getByText('Account')).not.toBeVisible());
		await expect(canvas.getByText('Workspace')).toBeVisible();
	}
}`,...S.parameters?.docs?.source},description:{story:"`Group` sections related options. It ships unstyled, so the heading is styled\nper usage through the `[cmdk-group-heading]` hook.",...S.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Command.Root label="Search states">
			<Command.Input placeholder="Search states..." />
			<Command.List>
				{US_STATES.map(state => (
					<Command.Item key={state}>{state}</Command.Item>
				))}
			</Command.List>
			<Command.Empty>No states found.</Command.Empty>
		</Command.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const list = canvas.getByRole('listbox');

		await expect(canvas.getAllByRole('option')).toHaveLength(50);
		await expect(list.scrollHeight).toBeGreaterThan(list.clientHeight);
		await expect(list.scrollTop).toBe(0);

		await userEvent.click(canvas.getByRole('combobox', { name: /search states/i }));
		await userEvent.keyboard('{End}');

		const last = canvas.getByRole('option', { name: 'Wyoming' });
		await waitFor(() => expect(last).toHaveAttribute('data-selected', 'true'));
		await waitFor(() => expect(list.scrollTop).toBeGreaterThan(0));

		// The active row must sit fully inside the list viewport after the scroll.
		const listRect = list.getBoundingClientRect();
		const lastRect = last.getBoundingClientRect();
		await expect(lastRect.top).toBeGreaterThanOrEqual(listRect.top);
		await expect(lastRect.bottom).toBeLessThanOrEqual(listRect.bottom);
	}
}`,...w.parameters?.docs?.source},description:{story:`With more rows than the list cap fits, the list scrolls — by wheel, or by
keyboard: cmdk scrolls the active row into view as the arrow keys move it,
and \`scroll-py-2\` keeps that row off the container edges.`,...w.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	args: { label: 'Search commands' },
	render: args => (
		<Command.Root {...args}>
			<Command.Input placeholder="Search..." />
			<Command.List>
				<Command.Item value="home" keywords={['Homeowners']} onSelect={handleSelect}>
					Homeowners
				</Command.Item>
				<Command.Item value="auto" keywords={['Auto']} onSelect={handleSelect}>
					Auto
				</Command.Item>
			</Command.List>
			<Command.Empty>No results found.</Command.Empty>
		</Command.Root>
	),
	play: async ({ canvasElement }) => {
		handleSelect.mockClear();
		const canvas = within(canvasElement);
		const options = canvas.getAllByRole('option');

		// cmdk activates the first row on mount.
		await expect(options[0]).toHaveAttribute('data-selected', 'true');
		await expect(options[1]).toHaveAttribute('data-selected', 'false');

		await userEvent.click(canvas.getByRole('combobox', { name: /search commands/i }));
		await userEvent.keyboard('{ArrowDown}');

		await waitFor(() => expect(options[1]).toHaveAttribute('data-selected', 'true'));
		await expect(options[0]).toHaveAttribute('data-selected', 'false');

		await userEvent.keyboard('{Enter}');
		await expect(handleSelect).toHaveBeenCalledTimes(1);
		await expect(handleSelect).toHaveBeenCalledWith('auto');
	}
}`,...E.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
	args: { label: 'Search agencies' },
	render: args => (
		<Command.Root {...args}>
			<Command.Input placeholder="Search..." />
			<Command.List>
				<Command.Item value="pinnacle" onSelect={handleDisabledSelect}>
					Pinnacle Shield Insurance
				</Command.Item>
				<Command.Item value="horizon" disabled onSelect={handleDisabledSelect}>
					Horizon Risk Solutions
				</Command.Item>
			</Command.List>
			<Command.Empty>No results found.</Command.Empty>
		</Command.Root>
	),
	play: async ({ canvasElement }) => {
		handleDisabledSelect.mockClear();
		const canvas = within(canvasElement);
		const disabledOption = canvas.getByRole('option', { name: 'Horizon Risk Solutions' });

		await expect(disabledOption).toHaveAttribute('data-disabled', 'true');
		await expect(disabledOption).toHaveAttribute('aria-disabled', 'true');

		await userEvent.click(disabledOption);

		await expect(handleDisabledSelect).not.toHaveBeenCalled();
	}
}`,...O.parameters?.docs?.source},description:{story:`A \`disabled\` row stays visible and searchable but cannot be chosen. cmdk skips it with the
arrow keys and swallows the click, and the row drops its hover and active styling so the
list does not invite the pointer.`,...O.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
	args: { label: 'Search agencies' },
	render: args => (
		<Command.Root {...args}>
			<Command.Input placeholder="Search agencies..." />
			<Command.List>
				<Command.Item>Pinnacle Shield Insurance</Command.Item>
				<Command.Item>Horizon Risk Solutions</Command.Item>
				<CreateItem />
			</Command.List>
		</Command.Root>
	),
	play: async ({ canvasElement }) => {
		handleCreate.mockClear();
		const canvas = within(canvasElement);
		const input = canvas.getByRole('combobox', { name: /search agencies/i });

		await expect(canvas.queryByText(/create agency/i)).not.toBeInTheDocument();

		await userEvent.type(input, 'Summit');

		const create = await canvas.findByRole('option', { name: 'Create agency "Summit"' });
		await userEvent.click(create);
		await expect(handleCreate).toHaveBeenCalledWith('Summit');
	}
}`,...j.parameters?.docs?.source},description:{story:"`useCommandState` reads the surrounding `Root` from a component inside it. Here the row\noffering to create an agency appears only when the search text matches no existing one.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Popover.Root>
			<Popover.Trigger asChild>
				<Button variant="secondary">Open commands</Button>
			</Popover.Trigger>
			<Popover.Content aria-label="Commands">
				<Command.Root label="Search commands">
					<Command.Input placeholder="Search..." />
					<Command.List>
						{OPTIONS.map(option => (
							<Command.Item key={option}>{option}</Command.Item>
						))}
					</Command.List>
				</Command.Root>
			</Popover.Content>
		</Popover.Root>
	),
	play: async ({ canvasElement }) => {
		const body = within(document.body);
		const trigger = within(canvasElement).getByRole('button', { name: /open commands/i });

		await userEvent.click(trigger);
		const input = await body.findByRole('combobox', { name: /search commands/i });
		await waitFor(() => expect(input).toHaveFocus());

		const popover = getComputedStyle(body.getByRole('dialog', { name: /commands/i }));
		await expect(popover.borderTopWidth).toBe('0px');
		// Tailwind composes box-shadow from several layers; \`shadow-none\` leaves each one transparent.
		await expect(popover.boxShadow).toMatch(
			/^rgba\\(0, 0, 0, 0\\) 0px 0px 0px 0px(, rgba\\(0, 0, 0, 0\\) 0px 0px 0px 0px)*$/
		);
		await expect(popover.paddingTop).toBe('0px');

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(trigger).toHaveAttribute('data-state', 'closed'));
	}
}`,...M.parameters?.docs?.source},description:{story:"Inside a `Popover`. The popover hands its border, shadow and padding to the `Command`, so the\npicker draws a single panel. cmdk's list is always on screen, so Escape closes the popover.",...M.parameters?.docs?.description}}}})))()}P();export{b as Default,O as DisabledItem,x as EmptyState,S as Grouped,M as InsidePopover,E as KeyboardNavigation,j as ReadingState,w as ScrollingList,N as __namedExportsOrder,_ as default};