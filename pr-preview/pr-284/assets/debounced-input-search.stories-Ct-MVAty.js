import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-C9JswSeI.js";import{n,t as r}from"./runtime-DrI35A4S.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{n as a,t as o}from"./merge-props-Cnqv1DI7.js";import{n as s,t as c}from"./button-Dx6EOK5N.js";import{n as l,t as u}from"./input-search-BO-sZo4t.js";function d(e,t,n,r){var i=this,a=f.useRef(null),o=f.useRef(0),s=f.useRef(0),c=f.useRef(null),l=f.useRef([]),u=f.useRef(),d=f.useRef(),p=f.useRef(e),m=f.useRef(!0),h=f.useRef(),g=f.useRef();p.current=e;var _=typeof window<`u`,v=!t&&t!==0&&_;if(typeof e!=`function`)throw TypeError(`Expected a function`);t=+t||0;var y=!!(n||={}).leading,b=!(`trailing`in n)||!!n.trailing,x=!!n.flushOnExit&&b,S=`maxWait`in n,C=`debounceOnServer`in n&&!!n.debounceOnServer,w=S?Math.max(+n.maxWait||0,t):null,T=f.useMemo(function(){var e=function(e){var t=l.current,n=u.current;return l.current=u.current=null,o.current=e,s.current=s.current||e,d.current=p.current.apply(n,t)},n=function(e,t){v&&cancelAnimationFrame(c.current),c.current=v?requestAnimationFrame(e):setTimeout(e,t)},f=function(e){if(!m.current)return!1;var n=e-a.current;return!a.current||n>=t||n<0||S&&e-o.current>=w},T=function(t){return c.current=null,b&&l.current?e(t):(l.current=u.current=null,d.current)},E=function e(){var r=Date.now();if(y&&s.current===o.current&&D(),f(r))return T(r);if(m.current){var i=t-(r-a.current);n(e,S?Math.min(i,w-(r-o.current)):i)}},D=function(){r&&r({})},O=function(){if(_||C){var r,s=Date.now(),p=f(s);if(l.current=[].slice.call(arguments),u.current=i,a.current=s,x&&!h.current&&(h.current=function(){globalThis.document?.visibilityState===`hidden`&&g.current.flush()},(r=globalThis.document)==null||r.addEventListener==null||r.addEventListener(`visibilitychange`,h.current)),p){if(!c.current&&m.current)return o.current=a.current,n(E,t),y?e(a.current):d.current;if(S)return n(E,t),e(a.current)}return c.current||n(E,t),d.current}};return O.cancel=function(){var e=c.current;e&&(v?cancelAnimationFrame(c.current):clearTimeout(c.current)),o.current=0,l.current=a.current=u.current=c.current=null,e&&r&&r({})},O.isPending=function(){return!!c.current},O.flush=function(){return c.current?T(Date.now()):d.current},O},[y,S,t,w,b,x,v,_,C,r]);return g.current=T,f.useEffect(function(){return m.current=!0,function(){var e;x&&g.current.flush(),h.current&&=((e=globalThis.document)==null||e.removeEventListener==null||e.removeEventListener(`visibilitychange`,h.current),null),m.current=!1}},[x]),T}var f;function p(){return(p=e((()=>{f=t()})))()}var m,h,g;function _(){return(_=e((()=>{m=t(),p(),a(),l(),h=i(),g=({value:e,onChange:t,onKeyDown:n,...r})=>{let[i,a]=m.useState(e),[s,c]=m.useState(e),[l,f]=m.useState([]),p=d(e=>{f(t=>[...t,e.target.value]),t(e)},300);if(e!==s){c(e);let t=l.indexOf(e),n=t!==-1&&t<l.length-1;t!==-1&&f(l.slice(t+1)),!p.isPending()&&!n&&(a(e),t===-1&&f([]))}let g=e=>{a(e.target.value),p(e)},_=e=>{let t=e.nativeEvent.isComposing||e.keyCode===229;e.key===`Enter`&&!t&&p.flush()};return h.jsx(u,{...r,value:i,onChange:g,onKeyDown:o(_,n)})},g.displayName=`DebouncedInputSearch`})))()}var v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{r(),v=t(),s(),_(),y=i(),n(),{expect:b,fireEvent:x,fn:S,userEvent:C,waitFor:w,within:T}=__STORYBOOK_MODULE_TEST__,E={parameters:{docs:{description:{component:"DebouncedInputSearch is an `InputSearch` for filters that are expensive to\nrun. Keystrokes show up at once, but `onChange` fires only once the user\npauses for 300ms, with the last change event. It is always controlled:\n`value` and `onChange` are required, and the field follows a `value`\nchanged from outside."}}},title:`Components/DebouncedInputSearch`,component:g,tags:[`autodocs`],argTypes:{value:{control:!1},size:{control:`radio`,options:[`sm`,`md`,`lg`]},placeholder:{control:`text`},isLoading:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`},"aria-invalid":{control:`boolean`}},args:{"aria-label":`Search agencies`,value:``,onChange:S(e=>e.target.value)},decorators:[e=>y.jsx(`div`,{style:{maxWidth:`24rem`},children:y.jsx(e,{})})]},D=e=>e.mock.results.map(e=>e.value),O={render:function(e){let[t,n]=v.useState(e.value);return y.jsxs(`div`,{style:{display:`grid`,gap:`1rem`},children:[y.jsx(g,{...e,value:t,onChange:t=>{n(t.target.value),e.onChange(t)}}),y.jsxs(`output`,{children:[`Filtering by: `,t]})]})},play:async({args:e,canvasElement:t})=>{let n=T(t),r=n.getByRole(`searchbox`,{name:`Search agencies`});await C.type(r,`Acme`),await b(r).toHaveValue(`Acme`),await w(()=>b(e.onChange).toHaveBeenCalledTimes(1)),await b(D(e.onChange)).toEqual([`Acme`]),await b(n.getByRole(`status`)).toHaveTextContent(`Filtering by: Acme`),await C.click(n.getByRole(`button`,{name:`Clear search`})),await b(r).toHaveValue(``),await w(()=>b(e.onChange).toHaveBeenCalledTimes(2)),await b(D(e.onChange)).toEqual([`Acme`,``]),await b(n.getByRole(`status`)).toHaveTextContent(/^Filtering by:$/)}},k={render:function(e){let[t,n]=v.useState(`Acme`);return y.jsxs(`div`,{style:{display:`grid`,gap:`1rem`},children:[y.jsx(g,{...e,value:t,onChange:t=>{n(t.target.value),e.onChange(t)}}),y.jsx(c,{variant:`secondary`,size:`sm`,onClick:()=>n(`Travelers`),children:`Apply saved search`}),y.jsxs(`output`,{children:[`Filtering by: `,t]})]})},play:async({args:e,canvasElement:t})=>{let n=T(t),r=n.getByRole(`searchbox`,{name:`Search agencies`});await b(r).toHaveValue(`Acme`),await C.click(n.getByRole(`button`,{name:`Apply saved search`})),await b(r).toHaveValue(`Travelers`),await b(n.getByRole(`status`)).toHaveTextContent(`Filtering by: Travelers`),await b(e.onChange).not.toHaveBeenCalled()}},A={tags:[`!dev`,`!autodocs`,`!manifest`],render:function(e){let[t,n]=v.useState(``);return y.jsxs(`div`,{style:{display:`grid`,gap:`1rem`},children:[y.jsx(g,{...e,value:t,onChange:t=>{n(t.target.value),e.onChange(t)}}),y.jsx(c,{variant:`secondary`,size:`sm`,onClick:()=>n(`Travelers`),children:`Apply saved search`})]})},play:async({args:e,canvasElement:t})=>{let n=T(t),r=n.getByRole(`searchbox`,{name:`Search agencies`});x.change(r,{target:{value:`Acme`}}),n.getByRole(`button`,{name:`Apply saved search`}).click(),await b(r).toHaveValue(`Acme`),await w(()=>b(e.onChange).toHaveBeenCalledTimes(1)),await b(D(e.onChange)).toEqual([`Acme`]),await b(r).toHaveValue(`Acme`)}},j={tags:[`!dev`,`!autodocs`,`!manifest`],render:function(e){let[t,n]=v.useState(``),[r,i]=v.useState([]);return y.jsxs(`div`,{style:{display:`grid`,gap:`1rem`},children:[y.jsx(g,{...e,value:t,onChange:t=>{let n=t.target.value;i(e=>[...e,n]),e.onChange(t)}}),y.jsx(c,{variant:`secondary`,size:`sm`,onClick:()=>{let[e,...t]=r;e!==void 0&&(i(t),n(e))},children:`Settle next navigation`}),y.jsx(c,{variant:`secondary`,size:`sm`,onClick:()=>i([]),children:`Drop pending navigations`}),y.jsx(c,{variant:`secondary`,size:`sm`,onClick:()=>n(``),children:`Reset filters`}),y.jsx(c,{variant:`secondary`,size:`sm`,onClick:()=>n(`ab`),children:`Apply saved search`})]})},play:async({args:e,canvasElement:t})=>{let n=T(t),r=n.getByRole(`searchbox`,{name:`Search agencies`}),i=n.getByRole(`button`,{name:`Settle next navigation`}),a=n.getByRole(`button`,{name:`Apply saved search`});await C.type(r,`ab{Enter}`),await C.type(r,`c{Enter}`),await b(D(e.onChange)).toEqual([`ab`,`abc`]),await C.click(i),await b(r).toHaveValue(`abc`),await C.click(i),await b(r).toHaveValue(`abc`),await C.click(a),await b(r).toHaveValue(`ab`),await C.type(r,`ab{Enter}`,{initialSelectionStart:0,initialSelectionEnd:2}),await C.type(r,`c{Enter}`),await C.click(n.getByRole(`button`,{name:`Drop pending navigations`})),await C.click(n.getByRole(`button`,{name:`Reset filters`})),await b(r).toHaveValue(``),await C.click(a),await b(r).toHaveValue(`ab`)}},M={render:function(e){let[t,n]=v.useState(e.value);return y.jsxs(`div`,{style:{display:`grid`,gap:`1rem`},children:[y.jsx(g,{...e,value:t,onChange:t=>{n(t.target.value),e.onChange(t)}}),y.jsxs(`output`,{children:[`Filtering by: `,t]})]})},play:async({args:e,canvasElement:t})=>{let n=T(t),r=n.getByRole(`searchbox`,{name:`Search agencies`});await C.type(r,`Acme{Enter}`),await b(D(e.onChange)).toEqual([`Acme`]),await b(n.getByRole(`status`)).toHaveTextContent(`Filtering by: Acme`)}},N={tags:[`!dev`,`!autodocs`,`!manifest`],render:function(e){let[t,n]=v.useState(!0);return y.jsxs(`div`,{style:{display:`grid`,gap:`1rem`},children:[t&&y.jsx(g,{...e}),y.jsx(c,{variant:`secondary`,size:`sm`,onClick:()=>n(!1),children:`Close filters`})]})},play:async({args:e,canvasElement:t})=>{let n=T(t);await C.type(n.getByRole(`searchbox`,{name:`Search agencies`}),`Acme`),await C.click(n.getByRole(`button`,{name:`Close filters`})),await b(n.queryByRole(`searchbox`)).not.toBeInTheDocument(),await new Promise(e=>setTimeout(e,600)),await b(e.onChange).not.toHaveBeenCalled()}},P=[`Default`,`ExternalValue`,`TypingWins`,`LateEcho`,`SubmitOnEnter`,`DiscardOnUnmount`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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

		// Typed over the selection, so no empty text is ever sent: it would echo as the reset below.
		await userEvent.type(input, 'ab{Enter}', { initialSelectionStart: 0, initialSelectionEnd: 2 });
		await userEvent.type(input, 'c{Enter}');
		await userEvent.click(canvas.getByRole('button', { name: 'Drop pending navigations' }));
		await userEvent.click(canvas.getByRole('button', { name: 'Reset filters' }));
		await expect(input).toHaveValue('');

		// Neither navigation settled, and the reset replaced both.
		await userEvent.click(applySaved);
		await expect(input).toHaveValue('ab');
	}
}`,...j.parameters?.docs?.source},description:{story:`A page that keeps the query in the URL answers each \`onChange\` with a
navigation, and an earlier one can settle after the user has sent newer text.
Its \`value\` is the echo of an older query: the field keeps the newer text, and
still follows a value changed from outside once the echoes are in, or once a
value from outside has replaced navigations that never settle.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source},description:{story:`Pressing Enter reports the text at once instead of waiting for the pause.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source},description:{story:`When the field unmounts with a call pending, here because the panel holding
it closes, the call is dropped: on a client-side navigation the page is
leaving, and an \`onChange\` that writes the query to the URL would send it back.`,...N.parameters?.docs?.description}}}})))()}F();export{O as Default,N as DiscardOnUnmount,k as ExternalValue,j as LateEcho,M as SubmitOnEnter,A as TypingWins,P as __namedExportsOrder,E as default};