import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-DXKkSPfJ.js";import{n,t as r}from"./runtime-Bwvn7AEw.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{n as a,t as o}from"./merge-props-5o8zRBC9.js";import{n as s,t as c}from"./button-DnUyCvDN.js";import{n as l,t as u}from"./input-search-4KLruSUN.js";function d(e,t,n,r){var i=this,a=(0,f.useRef)(null),o=(0,f.useRef)(0),s=(0,f.useRef)(0),c=(0,f.useRef)(null),l=(0,f.useRef)([]),u=(0,f.useRef)(),d=(0,f.useRef)(),p=(0,f.useRef)(e),m=(0,f.useRef)(!0),h=(0,f.useRef)(),g=(0,f.useRef)();p.current=e;var _=typeof window<`u`,v=!t&&t!==0&&_;if(typeof e!=`function`)throw TypeError(`Expected a function`);t=+t||0;var y=!!(n||={}).leading,b=!(`trailing`in n)||!!n.trailing,x=!!n.flushOnExit&&b,S=`maxWait`in n,C=`debounceOnServer`in n&&!!n.debounceOnServer,w=S?Math.max(+n.maxWait||0,t):null,T=(0,f.useMemo)(function(){var e=function(e){var t=l.current,n=u.current;return l.current=u.current=null,o.current=e,s.current=s.current||e,d.current=p.current.apply(n,t)},n=function(e,t){v&&cancelAnimationFrame(c.current),c.current=v?requestAnimationFrame(e):setTimeout(e,t)},f=function(e){if(!m.current)return!1;var n=e-a.current;return!a.current||n>=t||n<0||S&&e-o.current>=w},T=function(t){return c.current=null,b&&l.current?e(t):(l.current=u.current=null,d.current)},E=function e(){var r=Date.now();if(y&&s.current===o.current&&D(),f(r))return T(r);if(m.current){var i=t-(r-a.current);n(e,S?Math.min(i,w-(r-o.current)):i)}},D=function(){r&&r({})},O=function(){if(_||C){var r,s=Date.now(),p=f(s);if(l.current=[].slice.call(arguments),u.current=i,a.current=s,x&&!h.current&&(h.current=function(){globalThis.document?.visibilityState===`hidden`&&g.current.flush()},(r=globalThis.document)==null||r.addEventListener==null||r.addEventListener(`visibilitychange`,h.current)),p){if(!c.current&&m.current)return o.current=a.current,n(E,t),y?e(a.current):d.current;if(S)return n(E,t),e(a.current)}return c.current||n(E,t),d.current}};return O.cancel=function(){var e=c.current;e&&(v?cancelAnimationFrame(c.current):clearTimeout(c.current)),o.current=0,l.current=a.current=u.current=c.current=null,e&&r&&r({})},O.isPending=function(){return!!c.current},O.flush=function(){return c.current?T(Date.now()):d.current},O},[y,S,t,w,b,x,v,_,C,r]);return g.current=T,(0,f.useEffect)(function(){return m.current=!0,function(){var e;x&&g.current.flush(),h.current&&=((e=globalThis.document)==null||e.removeEventListener==null||e.removeEventListener(`visibilitychange`,h.current),null),m.current=!1}},[x]),T}var f;function p(){return(p=e((()=>{f=t()})))()}var m,h,g;function _(){return(_=e((()=>{m=t(),p(),a(),l(),h=i(),g=({value:e,onChange:t,onKeyDown:n,...r})=>{let[i,a]=(0,m.useState)(e),[s,c]=(0,m.useState)(e),l=d(t,300);e!==s&&(c(e),l.isPending()||a(e));let f=e=>{a(e.target.value),l(e)},p=e=>{let t=e.nativeEvent.isComposing||e.keyCode===229;e.key===`Enter`&&!t&&l.flush()};return(0,h.jsx)(u,{...r,value:i,onChange:f,onKeyDown:o(p,n)})},g.displayName=`DebouncedInputSearch`})))()}var v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{r(),v=t(),s(),_(),y=i(),n(),{expect:b,fireEvent:x,fn:S,userEvent:C,waitFor:w,within:T}=__STORYBOOK_MODULE_TEST__,E={title:`Components/DebouncedInputSearch`,component:g,tags:[`autodocs`],argTypes:{value:{control:!1},size:{control:`radio`,options:[`sm`,`md`,`lg`]},placeholder:{control:`text`},isLoading:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`},"aria-invalid":{control:`boolean`}},args:{"aria-label":`Search agencies`,value:``,onChange:S(e=>e.target.value)},decorators:[e=>(0,y.jsx)(`div`,{style:{maxWidth:`24rem`},children:(0,y.jsx)(e,{})})],parameters:{docs:{description:{component:"DebouncedInputSearch is an `InputSearch` for filters that are expensive to\nrun. Keystrokes show up at once, but `onChange` fires only once the user\npauses for 300ms, with the last change event. It is always controlled:\n`value` and `onChange` are required, and the field follows a `value`\nchanged from outside."}}}},D=e=>e.mock.results.map(e=>e.value),O={render:function(e){let[t,n]=(0,v.useState)(e.value);return(0,y.jsxs)(`div`,{style:{display:`grid`,gap:`1rem`},children:[(0,y.jsx)(g,{...e,value:t,onChange:t=>{n(t.target.value),e.onChange(t)}}),(0,y.jsxs)(`output`,{children:[`Filtering by: `,t]})]})},play:async({args:e,canvasElement:t})=>{let n=T(t),r=n.getByRole(`searchbox`,{name:`Search agencies`});await C.type(r,`Acme`),await b(r).toHaveValue(`Acme`),await w(()=>b(e.onChange).toHaveBeenCalledTimes(1)),await b(D(e.onChange)).toEqual([`Acme`]),await b(n.getByRole(`status`)).toHaveTextContent(`Filtering by: Acme`),await C.click(n.getByRole(`button`,{name:`Clear search`})),await b(r).toHaveValue(``),await w(()=>b(e.onChange).toHaveBeenCalledTimes(2)),await b(D(e.onChange)).toEqual([`Acme`,``]),await b(n.getByRole(`status`)).toHaveTextContent(/^Filtering by:$/)}},k={render:function(e){let[t,n]=(0,v.useState)(`Acme`);return(0,y.jsxs)(`div`,{style:{display:`grid`,gap:`1rem`},children:[(0,y.jsx)(g,{...e,value:t,onChange:t=>{n(t.target.value),e.onChange(t)}}),(0,y.jsx)(c,{variant:`secondary`,size:`sm`,onClick:()=>n(`Travelers`),children:`Apply saved search`}),(0,y.jsxs)(`output`,{children:[`Filtering by: `,t]})]})},play:async({args:e,canvasElement:t})=>{let n=T(t),r=n.getByRole(`searchbox`,{name:`Search agencies`});await b(r).toHaveValue(`Acme`),await C.click(n.getByRole(`button`,{name:`Apply saved search`})),await b(r).toHaveValue(`Travelers`),await b(n.getByRole(`status`)).toHaveTextContent(`Filtering by: Travelers`),await b(e.onChange).not.toHaveBeenCalled()}},A={tags:[`!dev`,`!autodocs`,`!manifest`],render:function(e){let[t,n]=(0,v.useState)(``);return(0,y.jsxs)(`div`,{style:{display:`grid`,gap:`1rem`},children:[(0,y.jsx)(g,{...e,value:t,onChange:t=>{n(t.target.value),e.onChange(t)}}),(0,y.jsx)(c,{variant:`secondary`,size:`sm`,onClick:()=>n(`Travelers`),children:`Apply saved search`})]})},play:async({args:e,canvasElement:t})=>{let n=T(t),r=n.getByRole(`searchbox`,{name:`Search agencies`});x.change(r,{target:{value:`Acme`}}),n.getByRole(`button`,{name:`Apply saved search`}).click(),await b(r).toHaveValue(`Acme`),await w(()=>b(e.onChange).toHaveBeenCalledTimes(1)),await b(D(e.onChange)).toEqual([`Acme`]),await b(r).toHaveValue(`Acme`)}},j={render:function(e){let[t,n]=(0,v.useState)(e.value);return(0,y.jsxs)(`div`,{style:{display:`grid`,gap:`1rem`},children:[(0,y.jsx)(g,{...e,value:t,onChange:t=>{n(t.target.value),e.onChange(t)}}),(0,y.jsxs)(`output`,{children:[`Filtering by: `,t]})]})},play:async({args:e,canvasElement:t})=>{let n=T(t),r=n.getByRole(`searchbox`,{name:`Search agencies`});await C.type(r,`Acme{Enter}`),await b(D(e.onChange)).toEqual([`Acme`]),await b(n.getByRole(`status`)).toHaveTextContent(`Filtering by: Acme`)}},M={tags:[`!dev`,`!autodocs`,`!manifest`],render:function(e){let[t,n]=(0,v.useState)(!0);return(0,y.jsxs)(`div`,{style:{display:`grid`,gap:`1rem`},children:[t&&(0,y.jsx)(g,{...e}),(0,y.jsx)(c,{variant:`secondary`,size:`sm`,onClick:()=>n(!1),children:`Close filters`})]})},play:async({args:e,canvasElement:t})=>{let n=T(t);await C.type(n.getByRole(`searchbox`,{name:`Search agencies`}),`Acme`),await C.click(n.getByRole(`button`,{name:`Close filters`})),await b(n.queryByRole(`searchbox`)).not.toBeInTheDocument(),await new Promise(e=>setTimeout(e,600)),await b(e.onChange).not.toHaveBeenCalled()}},N=[`Default`,`ExternalValue`,`TypingWins`,`SubmitOnEnter`,`DiscardOnUnmount`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source},description:{story:"A page filtering by a query it owns, shown below the field. Typing shows up\nin the field at once; `onChange` arrives once the user pauses, with the\nwhole text in `event.target.value`, and only then does the query below\nchange. Clearing the field goes through the same delay.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source},description:{story:`The field follows \`value\` when the page changes it from outside, here a
saved search applied with a button: nothing is being typed, so the new
query replaces the text.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source},description:{story:`A \`value\` that changes from outside while the user is still typing does not
overwrite the text. The page gets what was typed once the user pauses, and
the field keeps showing it.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source},description:{story:`Pressing Enter reports the text at once instead of waiting for the pause.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source},description:{story:`When the field unmounts with a call pending, here because the panel holding
it closes, the call is dropped: on a client-side navigation the page is
leaving, and an \`onChange\` that writes the query to the URL would send it back.`,...M.parameters?.docs?.description}}}})))()}P();export{O as Default,M as DiscardOnUnmount,k as ExternalValue,j as SubmitOnEnter,A as TypingWins,N as __namedExportsOrder,E as default};