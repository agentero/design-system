import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-Bbf96fTy.js";import{n,t as r}from"./runtime-DrI35A4S.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{n as a,t as o}from"./button-EuEsTAx0.js";import{a as s,i as c,n as l,r as u,t as d}from"./debounced-input-search-B4PAxFD6.js";var f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{r(),f=t(),a(),l(),c(),p=i(),n(),{expect:m,fireEvent:h,fn:g,userEvent:_,waitFor:v,within:y}=__STORYBOOK_MODULE_TEST__,b={parameters:{docs:{description:{component:"DebouncedInputSearch is an `InputSearch` for filters that are expensive to\nrun. Keystrokes show up at once, but `onChange` fires only once the user\npauses for 300ms, with the last change event. It is always controlled:\n`value` and `onChange` are required, and the field follows a `value`\nchanged from outside."}}},title:`Components/DebouncedInputSearch`,component:d,subcomponents:{PendingSearchProvider:u},tags:[`autodocs`],argTypes:{value:{control:!1},size:{control:`radio`,options:[`sm`,`md`,`lg`]},placeholder:{control:`text`},isLoading:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`},"aria-invalid":{control:`boolean`}},args:{"aria-label":`Search agencies`,value:``,onChange:g(e=>e.target.value)},decorators:[e=>p.jsx(`div`,{style:{maxWidth:`24rem`},children:p.jsx(e,{})})]},x=e=>e.mock.results.map(e=>e.value),S={render:function(e){let[t,n]=f.useState(e.value);return p.jsxs(`div`,{style:{display:`grid`,gap:`1rem`},children:[p.jsx(d,{...e,value:t,onChange:t=>{n(t.target.value),e.onChange(t)}}),p.jsxs(`output`,{children:[`Filtering by: `,t]})]})},play:async({args:e,canvasElement:t})=>{let n=y(t),r=n.getByRole(`searchbox`,{name:`Search agencies`});await _.type(r,`Acme`),await m(r).toHaveValue(`Acme`),await v(()=>m(e.onChange).toHaveBeenCalledTimes(1)),await m(x(e.onChange)).toEqual([`Acme`]),await m(n.getByRole(`status`)).toHaveTextContent(`Filtering by: Acme`),await _.click(n.getByRole(`button`,{name:`Clear search`})),await m(r).toHaveValue(``),await v(()=>m(e.onChange).toHaveBeenCalledTimes(2)),await m(x(e.onChange)).toEqual([`Acme`,``]),await m(n.getByRole(`status`)).toHaveTextContent(/^Filtering by:$/)}},C={render:function(e){let[t,n]=f.useState(`Acme`);return p.jsxs(`div`,{style:{display:`grid`,gap:`1rem`},children:[p.jsx(d,{...e,value:t,onChange:t=>{n(t.target.value),e.onChange(t)}}),p.jsx(o,{variant:`secondary`,size:`sm`,onClick:()=>n(`Travelers`),children:`Apply saved search`}),p.jsxs(`output`,{children:[`Filtering by: `,t]})]})},play:async({args:e,canvasElement:t})=>{let n=y(t),r=n.getByRole(`searchbox`,{name:`Search agencies`});await m(r).toHaveValue(`Acme`),await _.click(n.getByRole(`button`,{name:`Apply saved search`})),await m(r).toHaveValue(`Travelers`),await m(n.getByRole(`status`)).toHaveTextContent(`Filtering by: Travelers`),await m(e.onChange).not.toHaveBeenCalled()}},w={tags:[`!dev`,`!autodocs`,`!manifest`],render:function(e){let[t,n]=f.useState(``);return p.jsxs(`div`,{style:{display:`grid`,gap:`1rem`},children:[p.jsx(d,{...e,value:t,onChange:t=>{n(t.target.value),e.onChange(t)}}),p.jsx(o,{variant:`secondary`,size:`sm`,onClick:()=>n(`Travelers`),children:`Apply saved search`})]})},play:async({args:e,canvasElement:t})=>{let n=y(t),r=n.getByRole(`searchbox`,{name:`Search agencies`});h.change(r,{target:{value:`Acme`}}),n.getByRole(`button`,{name:`Apply saved search`}).click(),await m(r).toHaveValue(`Acme`),await v(()=>m(e.onChange).toHaveBeenCalledTimes(1)),await m(x(e.onChange)).toEqual([`Acme`]),await m(r).toHaveValue(`Acme`)}},T=({onApply:e})=>{let t=s();return p.jsx(o,{variant:`secondary`,size:`sm`,onClick:()=>{t(),e()},children:`Apply saved view`})},E={render:function(e){let[t,n]=f.useState(``);return p.jsx(u,{children:p.jsxs(`div`,{style:{display:`grid`,gap:`1rem`},children:[p.jsx(d,{...e,value:t,onChange:t=>{n(t.target.value),e.onChange(t)}}),p.jsx(T,{onApply:()=>n(`Travelers`)}),p.jsxs(`output`,{children:[`Filtering by: `,t]})]})})},play:async({args:e,canvasElement:t})=>{let n=y(t),r=n.getByRole(`searchbox`,{name:`Search agencies`}),i=n.getByRole(`button`,{name:`Apply saved view`});h.change(r,{target:{value:`Acme`}}),i.click(),await v(()=>m(r).toHaveValue(`Travelers`)),h.change(r,{target:{value:`Acme`}}),i.click(),await v(()=>m(r).toHaveValue(`Travelers`)),await new Promise(e=>setTimeout(e,600)),await m(e.onChange).not.toHaveBeenCalled(),await m(n.getByRole(`status`)).toHaveTextContent(`Filtering by: Travelers`)}},D={tags:[`!dev`,`!autodocs`,`!manifest`],render:function(e){let[t,n]=f.useState(``);return p.jsx(u,{children:p.jsxs(`div`,{style:{display:`grid`,gap:`1rem`},children:[p.jsx(d,{...e,value:t}),p.jsx(T,{onApply:()=>{}}),p.jsx(o,{variant:`secondary`,size:`sm`,onClick:()=>n(`ab`),children:`Settle on the view`})]})})},play:async({args:e,canvasElement:t})=>{let n=y(t),r=n.getByRole(`searchbox`,{name:`Search agencies`}),i=n.getByRole(`button`,{name:`Apply saved view`});await _.type(r,`ab{Enter}`),await _.type(r,`c{Enter}`),await _.click(i),await m(r).toHaveValue(`abc`),h.change(r,{target:{value:`abcd`}}),i.click(),await v(()=>m(r).toHaveValue(``)),await _.click(n.getByRole(`button`,{name:`Settle on the view`})),await m(r).toHaveValue(`ab`),await new Promise(e=>setTimeout(e,600)),await m(x(e.onChange)).toEqual([`ab`,`abc`])}},O={tags:[`!dev`,`!autodocs`,`!manifest`],render:function(e){let[t,n]=f.useState(``),[r,i]=f.useState([]);return p.jsxs(`div`,{style:{display:`grid`,gap:`1rem`},children:[p.jsx(d,{...e,value:t,onChange:t=>{let n=t.target.value;i(e=>[...e,n]),e.onChange(t)}}),p.jsx(o,{variant:`secondary`,size:`sm`,onClick:()=>{let[e,...t]=r;e!==void 0&&(i(t),n(e))},children:`Settle next navigation`}),p.jsx(o,{variant:`secondary`,size:`sm`,onClick:()=>i([]),children:`Drop pending navigations`}),p.jsx(o,{variant:`secondary`,size:`sm`,onClick:()=>n(``),children:`Reset filters`}),p.jsx(o,{variant:`secondary`,size:`sm`,onClick:()=>n(`ab`),children:`Apply saved search`})]})},play:async({args:e,canvasElement:t})=>{let n=y(t),r=n.getByRole(`searchbox`,{name:`Search agencies`}),i=n.getByRole(`button`,{name:`Settle next navigation`}),a=n.getByRole(`button`,{name:`Apply saved search`});await _.type(r,`ab{Enter}`),await _.type(r,`c{Enter}`),await m(x(e.onChange)).toEqual([`ab`,`abc`]),await _.click(i),await m(r).toHaveValue(`abc`),await _.click(i),await m(r).toHaveValue(`abc`),await _.click(a),await m(r).toHaveValue(`ab`),await _.clear(r),await _.type(r,`ab{Enter}`),await _.type(r,`c{Enter}`),await _.click(n.getByRole(`button`,{name:`Drop pending navigations`})),await _.click(n.getByRole(`button`,{name:`Reset filters`})),await m(r).toHaveValue(``),await _.click(a),await m(r).toHaveValue(`ab`)}},k={render:function(e){let[t,n]=f.useState(e.value);return p.jsxs(`div`,{style:{display:`grid`,gap:`1rem`},children:[p.jsx(d,{...e,value:t,onChange:t=>{n(t.target.value),e.onChange(t)}}),p.jsxs(`output`,{children:[`Filtering by: `,t]})]})},play:async({args:e,canvasElement:t})=>{let n=y(t),r=n.getByRole(`searchbox`,{name:`Search agencies`});await _.type(r,`Acme{Enter}`),await m(x(e.onChange)).toEqual([`Acme`]),await m(n.getByRole(`status`)).toHaveTextContent(`Filtering by: Acme`)}},A={tags:[`!dev`,`!autodocs`,`!manifest`],render:function(e){let[t,n]=f.useState(!0);return p.jsxs(`div`,{style:{display:`grid`,gap:`1rem`},children:[t&&p.jsx(d,{...e}),p.jsx(o,{variant:`secondary`,size:`sm`,onClick:()=>n(!1),children:`Close filters`})]})},play:async({args:e,canvasElement:t})=>{let n=y(t);await _.type(n.getByRole(`searchbox`,{name:`Search agencies`}),`Acme`),await _.click(n.getByRole(`button`,{name:`Close filters`})),await m(n.queryByRole(`searchbox`)).not.toBeInTheDocument(),await new Promise(e=>setTimeout(e,600)),await m(e.onChange).not.toHaveBeenCalled()}},j=[`Default`,`ExternalValue`,`TypingWins`,`DiscardPendingSearch`,`DiscardWithQueriesInFlight`,`LateEcho`,`SubmitOnEnter`,`DiscardOnUnmount`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	render: function Render(args) {
		const [query, setQuery] = useState(args.value);

		return (
			<div style={{ display: 'grid', gap: '1rem' }}>
				<DebouncedInputSearch
					{...args}
					value={query}
					onChange={event => {
						setQuery(event.target.value);
						args.onChange(event);
					}}
				/>
				<output>Filtering by: {query}</output>
			</div>
		);
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('searchbox', { name: 'Search agencies' });

		// Four keystrokes, one call: only the gap between keys has to stay under
		// the delay, not the whole sequence.
		await userEvent.type(input, 'Acme');
		await expect(input).toHaveValue('Acme');

		await waitFor(() => expect(args.onChange).toHaveBeenCalledTimes(1));
		await expect(calls(args.onChange)).toEqual(['Acme']);
		await expect(canvas.getByRole('status')).toHaveTextContent('Filtering by: Acme');

		await userEvent.click(canvas.getByRole('button', { name: 'Clear search' }));
		await expect(input).toHaveValue('');

		await waitFor(() => expect(args.onChange).toHaveBeenCalledTimes(2));
		await expect(calls(args.onChange)).toEqual(['Acme', '']);
		await expect(canvas.getByRole('status')).toHaveTextContent(/^Filtering by:$/);
	}
}`,...S.parameters?.docs?.source},description:{story:"A page filtering by a query it owns, shown below the field. Typing shows up\nin the field at once; `onChange` arrives once the user pauses, with the\nwhole text in `event.target.value`, and only then does the query below\nchange. Clearing the field goes through the same delay.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	render: function Render(args) {
		const [query, setQuery] = useState('Acme');

		return (
			<div style={{ display: 'grid', gap: '1rem' }}>
				<DebouncedInputSearch
					{...args}
					value={query}
					onChange={event => {
						setQuery(event.target.value);
						args.onChange(event);
					}}
				/>
				<Button variant="secondary" size="sm" onClick={() => setQuery('Travelers')}>
					Apply saved search
				</Button>
				<output>Filtering by: {query}</output>
			</div>
		);
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('searchbox', { name: 'Search agencies' });

		await expect(input).toHaveValue('Acme');
		await userEvent.click(canvas.getByRole('button', { name: 'Apply saved search' }));
		await expect(input).toHaveValue('Travelers');
		await expect(canvas.getByRole('status')).toHaveTextContent('Filtering by: Travelers');
		await expect(args.onChange).not.toHaveBeenCalled();
	}
}`,...C.parameters?.docs?.source},description:{story:`The field follows \`value\` when the page changes it from outside, here a
saved search applied with a button: nothing is being typed, so the new
query replaces the text.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	// Runs as a test only: by hand, clicking the button always takes longer than
	// the delay, so nothing is pending and the field follows the new value.
	tags: ['!dev', '!autodocs', '!manifest'],
	render: function Render(args) {
		const [query, setQuery] = useState('');

		return (
			<div style={{ display: 'grid', gap: '1rem' }}>
				<DebouncedInputSearch
					{...args}
					value={query}
					onChange={event => {
						setQuery(event.target.value);
						args.onChange(event);
					}}
				/>
				<Button variant="secondary" size="sm" onClick={() => setQuery('Travelers')}>
					Apply saved search
				</Button>
			</div>
		);
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('searchbox', { name: 'Search agencies' });

		// Typing and the outside change run in the same task, so the delay cannot
		// run out between them however slow the runner is.
		fireEvent.change(input, { target: { value: 'Acme' } });
		canvas.getByRole('button', { name: 'Apply saved search' }).click();
		await expect(input).toHaveValue('Acme');

		await waitFor(() => expect(args.onChange).toHaveBeenCalledTimes(1));
		await expect(calls(args.onChange)).toEqual(['Acme']);
		await expect(input).toHaveValue('Acme');
	}
}`,...w.parameters?.docs?.source},description:{story:`A \`value\` that changes from outside while the user is still typing does not
overwrite the text. The page gets what was typed once the user pauses, and
the field keeps showing it.`,...w.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	render: function Render(args) {
		const [query, setQuery] = useState('');

		return (
			<PendingSearchProvider>
				<div style={{ display: 'grid', gap: '1rem' }}>
					<DebouncedInputSearch
						{...args}
						value={query}
						onChange={event => {
							setQuery(event.target.value);
							args.onChange(event);
						}}
					/>
					<ApplyViewButton onApply={() => setQuery('Travelers')} />
					<output>Filtering by: {query}</output>
				</div>
			</PendingSearchProvider>
		);
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('searchbox', { name: 'Search agencies' });
		const applyView = canvas.getByRole('button', { name: 'Apply saved view' });

		// Typing and the click run in the same task, so the delay cannot run out
		// between them however slow the runner is.
		fireEvent.change(input, { target: { value: 'Acme' } });
		applyView.click();
		await waitFor(() => expect(input).toHaveValue('Travelers'));

		// The view's search is already the query, so \`value\` does not change.
		fireEvent.change(input, { target: { value: 'Acme' } });
		applyView.click();
		await waitFor(() => expect(input).toHaveValue('Travelers'));

		await new Promise(resolve => setTimeout(resolve, DEBOUNCE_TIME * 2));
		await expect(args.onChange).not.toHaveBeenCalled();
		await expect(canvas.getByRole('status')).toHaveTextContent('Filtering by: Travelers');
	}
}`,...E.parameters?.docs?.source},description:{story:"A saved view replaces the whole filter, so the button that applies it calls\n`useDiscardPendingSearch` first. A query typed right before the click is\ndropped: `onChange` never fires for it and the field shows the view's search.\nThe button and the field share a `PendingSearchProvider`, which a\n`DataTable.ToolBar` already includes.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	render: function Render(args) {
		const [query, setQuery] = useState('');

		return (
			<PendingSearchProvider>
				<div style={{ display: 'grid', gap: '1rem' }}>
					<DebouncedInputSearch {...args} value={query} />
					<ApplyViewButton onApply={() => {}} />
					<Button variant="secondary" size="sm" onClick={() => setQuery('ab')}>
						Settle on the view
					</Button>
				</div>
			</PendingSearchProvider>
		);
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('searchbox', { name: 'Search agencies' });
		const applyView = canvas.getByRole('button', { name: 'Apply saved view' });

		await userEvent.type(input, 'ab{Enter}');
		await userEvent.type(input, 'c{Enter}');
		await userEvent.click(applyView);
		await expect(input).toHaveValue('abc');

		fireEvent.change(input, { target: { value: 'abcd' } });
		applyView.click();
		await waitFor(() => expect(input).toHaveValue(''));

		await userEvent.click(canvas.getByRole('button', { name: 'Settle on the view' }));
		await expect(input).toHaveValue('ab');

		await new Promise(resolve => setTimeout(resolve, DEBOUNCE_TIME * 2));
		await expect(calls(args.onChange)).toEqual(['ab', 'abc']);
	}
}`,...D.parameters?.docs?.source},description:{story:`Discarding while the page has not caught up with earlier queries. With
nothing pending the field keeps the text it already sent; with a query
pending it goes back to \`value\`, and a view that searches for one of the
texts in flight still shows.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	render: function Render(args) {
		const [query, setQuery] = useState('');
		// The navigations started by \`onChange\`, oldest first, settled by hand.
		const [navigations, setNavigations] = useState<string[]>([]);

		return (
			<div style={{ display: 'grid', gap: '1rem' }}>
				<DebouncedInputSearch
					{...args}
					value={query}
					onChange={event => {
						const text = event.target.value;
						setNavigations(pending => [...pending, text]);
						args.onChange(event);
					}}
				/>
				<Button
					variant="secondary"
					size="sm"
					onClick={() => {
						const [next, ...rest] = navigations;
						if (next === undefined) return;
						setNavigations(rest);
						setQuery(next);
					}}>
					Settle next navigation
				</Button>
				<Button variant="secondary" size="sm" onClick={() => setNavigations([])}>
					Drop pending navigations
				</Button>
				<Button variant="secondary" size="sm" onClick={() => setQuery('')}>
					Reset filters
				</Button>
				<Button variant="secondary" size="sm" onClick={() => setQuery('ab')}>
					Apply saved search
				</Button>
			</div>
		);
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('searchbox', { name: 'Search agencies' });
		const settle = canvas.getByRole('button', { name: 'Settle next navigation' });
		const applySaved = canvas.getByRole('button', { name: 'Apply saved search' });

		await userEvent.type(input, 'ab{Enter}');
		await userEvent.type(input, 'c{Enter}');
		await expect(calls(args.onChange)).toEqual(['ab', 'abc']);

		await userEvent.click(settle);
		await expect(input).toHaveValue('abc');

		await userEvent.click(settle);
		await expect(input).toHaveValue('abc');

		// The saved search equals a text sent earlier, so it only shows once that echo is answered.
		await userEvent.click(applySaved);
		await expect(input).toHaveValue('ab');

		await userEvent.clear(input);
		await userEvent.type(input, 'ab{Enter}');
		await userEvent.type(input, 'c{Enter}');
		await userEvent.click(canvas.getByRole('button', { name: 'Drop pending navigations' }));
		await userEvent.click(canvas.getByRole('button', { name: 'Reset filters' }));
		await expect(input).toHaveValue('');

		// Neither navigation settled, and the reset replaced both.
		await userEvent.click(applySaved);
		await expect(input).toHaveValue('ab');
	}
}`,...O.parameters?.docs?.source},description:{story:`A page that keeps the query in the URL answers each \`onChange\` with a
navigation, and an earlier one can settle after the user has sent newer text.
Its \`value\` is the echo of an older query: the field keeps the newer text, and
still follows a value changed from outside once the echoes are in, or once a
value from outside has replaced navigations that never settle.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
	render: function Render(args) {
		const [query, setQuery] = useState(args.value);

		return (
			<div style={{ display: 'grid', gap: '1rem' }}>
				<DebouncedInputSearch
					{...args}
					value={query}
					onChange={event => {
						setQuery(event.target.value);
						args.onChange(event);
					}}
				/>
				<output>Filtering by: {query}</output>
			</div>
		);
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('searchbox', { name: 'Search agencies' });

		await userEvent.type(input, 'Acme{Enter}');
		await expect(calls(args.onChange)).toEqual(['Acme']);
		await expect(canvas.getByRole('status')).toHaveTextContent('Filtering by: Acme');
	}
}`,...k.parameters?.docs?.source},description:{story:`Pressing Enter reports the text at once instead of waiting for the pause.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	render: function Render(args) {
		const [open, setOpen] = useState(true);

		return (
			<div style={{ display: 'grid', gap: '1rem' }}>
				{open && <DebouncedInputSearch {...args} />}
				<Button variant="secondary" size="sm" onClick={() => setOpen(false)}>
					Close filters
				</Button>
			</div>
		);
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);

		await userEvent.type(canvas.getByRole('searchbox', { name: 'Search agencies' }), 'Acme');
		await userEvent.click(canvas.getByRole('button', { name: 'Close filters' }));
		await expect(canvas.queryByRole('searchbox')).not.toBeInTheDocument();

		await new Promise(resolve => setTimeout(resolve, DEBOUNCE_TIME * 2));
		await expect(args.onChange).not.toHaveBeenCalled();
	}
}`,...A.parameters?.docs?.source},description:{story:`When the field unmounts with a call pending, here because the panel holding
it closes, the call is dropped: on a client-side navigation the page is
leaving, and an \`onChange\` that writes the query to the URL would send it back.`,...A.parameters?.docs?.description}}}})))()}M();export{S as Default,A as DiscardOnUnmount,E as DiscardPendingSearch,D as DiscardWithQueriesInFlight,C as ExternalValue,O as LateEcho,k as SubmitOnEnter,w as TypingWins,j as __namedExportsOrder,b as default};