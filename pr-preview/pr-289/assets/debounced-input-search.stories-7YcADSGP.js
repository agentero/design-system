import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{M as t}from"./iframe-CnCNwqEy.js";import{n,t as r}from"./runtime-BO5rn7dc.js";import{t as i}from"./jsx-runtime-CKGfaFLx.js";import{n as a,t as o}from"./merge-props-KaXXf403.js";import{n as s,t as c}from"./button-CfFtiRHb.js";import{n as l,t as u}from"./input-search-m_QFZUJv.js";var d;function f(){return(f=e((()=>{d=t()})))()}var p,m,h;function g(){return(g=e((()=>{p=t(),f(),a(),l(),m=i(),h=({value:e,onChange:t,onKeyDown:n,...r})=>{let[i,a]=p.useState(e),[s,c]=p.useState(e),[l,f]=p.useState([]),h=function(e,t,n,r){var i=d.useRef(null),a=d.useRef(0),o=d.useRef(null),s=d.useRef(!1),c=d.useRef([]),l=d.useRef(),u=d.useRef(),f=d.useRef(e),p=d.useRef(!0),m=d.useRef(),h=d.useRef();f.current=e;var g=typeof window<`u`,_=!t&&t!==0&&g;if(typeof e!=`function`)throw TypeError(`Expected a function`);t=+t||0;var v=!!(n||={}).leading,y=!(`trailing`in n)||!!n.trailing,b=!!n.flushOnExit&&y,x=d.useRef(b),S=`maxWait`in n,C=`debounceOnServer`in n&&!!n.debounceOnServer,w=S?Math.max(+n.maxWait||0,t):null,T=d.useMemo(function(){var e=function(e){var t=c.current,n=l.current;return c.current=l.current=null,a.current=e,u.current=f.current.apply(n,t)},n=function(){o.current&&(s.current?cancelAnimationFrame(o.current):clearTimeout(o.current))},r=function(e,t){n(),s.current=_,o.current=_?requestAnimationFrame(e):setTimeout(e,t)},d=function(e){if(!p.current)return!1;var n=e-i.current;return!i.current||n>=t||n<0||S&&e-a.current>=w},T=function(t){return o.current=null,y&&c.current?e(t):(c.current=l.current=null,u.current)},E=function e(){var n=Date.now();if(d(n))return T(n);if(p.current){var o=t-(n-i.current);r(e,S?Math.min(o,w-(n-a.current)):o)}},D=function(){if(g||C){var n,s=Date.now(),f=d(s);if(c.current=[].slice.call(arguments),l.current=this,i.current=s,b&&!m.current&&(m.current=function(){x.current&&globalThis.document?.visibilityState===`hidden`&&h.current.flush()},(n=globalThis.document)==null||n.addEventListener==null||n.addEventListener(`visibilitychange`,m.current)),f){if(!o.current&&p.current)return a.current=i.current,r(E,t),v?e(i.current):u.current;if(S)return r(E,t),e(i.current)}return o.current||r(E,t),u.current}};return D.cancel=function(){o.current,n(),a.current=0,c.current=i.current=l.current=o.current=null},D.isPending=function(){return!!o.current},D.flush=function(){return o.current?(n(),T(Date.now())):u.current},D},[v,S,t,w,y,b,_,g,C,r]);return h.current=T,x.current=b,d.useEffect(function(){return p.current=!0,function(){var e;x.current&&h.current.flush(),m.current&&=((e=globalThis.document)==null||e.removeEventListener==null||e.removeEventListener(`visibilitychange`,m.current),null),p.current=!1}},[]),T}(e=>{f(t=>[...t,e.target.value]),t(e)},300);if(e!==s){c(e);let t=l.indexOf(e),n=t!==-1&&t<l.length-1;t!==-1&&f(l.slice(t+1)),!h.isPending()&&!n&&(a(e),t===-1&&f([]))}let g=e=>{a(e.target.value),h(e)},_=e=>{let t=e.nativeEvent.isComposing||e.keyCode===229;e.key===`Enter`&&!t&&h.flush()};return m.jsx(u,{...r,value:i,onChange:g,onKeyDown:o(_,n)})},h.displayName=`DebouncedInputSearch`})))()}var _,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{r(),_=t(),s(),g(),v=i(),n(),{expect:y,fireEvent:b,fn:x,userEvent:S,waitFor:C,within:w}=__STORYBOOK_MODULE_TEST__,T={parameters:{docs:{description:{component:"DebouncedInputSearch is an `InputSearch` for filters that are expensive to\nrun. Keystrokes show up at once, but `onChange` fires only once the user\npauses for 300ms, with the last change event. It is always controlled:\n`value` and `onChange` are required, and the field follows a `value`\nchanged from outside."}}},title:`Components/DebouncedInputSearch`,component:h,tags:[`autodocs`],argTypes:{value:{control:!1},size:{control:`radio`,options:[`sm`,`md`,`lg`]},placeholder:{control:`text`},isLoading:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`},"aria-invalid":{control:`boolean`}},args:{"aria-label":`Search agencies`,value:``,onChange:x(e=>e.target.value)},decorators:[e=>v.jsx(`div`,{style:{maxWidth:`24rem`},children:v.jsx(e,{})})]},E=e=>e.mock.results.map(e=>e.value),D={render:function(e){let[t,n]=_.useState(e.value);return v.jsxs(`div`,{style:{display:`grid`,gap:`1rem`},children:[v.jsx(h,{...e,value:t,onChange:t=>{n(t.target.value),e.onChange(t)}}),v.jsxs(`output`,{children:[`Filtering by: `,t]})]})},play:async({args:e,canvasElement:t})=>{let n=w(t),r=n.getByRole(`searchbox`,{name:`Search agencies`});await S.type(r,`Acme`),await y(r).toHaveValue(`Acme`),await C(()=>y(e.onChange).toHaveBeenCalledTimes(1)),await y(E(e.onChange)).toEqual([`Acme`]),await y(n.getByRole(`status`)).toHaveTextContent(`Filtering by: Acme`),await S.click(n.getByRole(`button`,{name:`Clear search`})),await y(r).toHaveValue(``),await C(()=>y(e.onChange).toHaveBeenCalledTimes(2)),await y(E(e.onChange)).toEqual([`Acme`,``]),await y(n.getByRole(`status`)).toHaveTextContent(/^Filtering by:$/)}},O={render:function(e){let[t,n]=_.useState(`Acme`);return v.jsxs(`div`,{style:{display:`grid`,gap:`1rem`},children:[v.jsx(h,{...e,value:t,onChange:t=>{n(t.target.value),e.onChange(t)}}),v.jsx(c,{variant:`secondary`,size:`sm`,onClick:()=>n(`Travelers`),children:`Apply saved search`}),v.jsxs(`output`,{children:[`Filtering by: `,t]})]})},play:async({args:e,canvasElement:t})=>{let n=w(t),r=n.getByRole(`searchbox`,{name:`Search agencies`});await y(r).toHaveValue(`Acme`),await S.click(n.getByRole(`button`,{name:`Apply saved search`})),await y(r).toHaveValue(`Travelers`),await y(n.getByRole(`status`)).toHaveTextContent(`Filtering by: Travelers`),await y(e.onChange).not.toHaveBeenCalled()}},k={tags:[`!dev`,`!autodocs`,`!manifest`],render:function(e){let[t,n]=_.useState(``);return v.jsxs(`div`,{style:{display:`grid`,gap:`1rem`},children:[v.jsx(h,{...e,value:t,onChange:t=>{n(t.target.value),e.onChange(t)}}),v.jsx(c,{variant:`secondary`,size:`sm`,onClick:()=>n(`Travelers`),children:`Apply saved search`})]})},play:async({args:e,canvasElement:t})=>{let n=w(t),r=n.getByRole(`searchbox`,{name:`Search agencies`});b.change(r,{target:{value:`Acme`}}),n.getByRole(`button`,{name:`Apply saved search`}).click(),await y(r).toHaveValue(`Acme`),await C(()=>y(e.onChange).toHaveBeenCalledTimes(1)),await y(E(e.onChange)).toEqual([`Acme`]),await y(r).toHaveValue(`Acme`)}},A={tags:[`!dev`,`!autodocs`,`!manifest`],render:function(e){let[t,n]=_.useState(``),[r,i]=_.useState([]);return v.jsxs(`div`,{style:{display:`grid`,gap:`1rem`},children:[v.jsx(h,{...e,value:t,onChange:t=>{let n=t.target.value;i(e=>[...e,n]),e.onChange(t)}}),v.jsx(c,{variant:`secondary`,size:`sm`,onClick:()=>{let[e,...t]=r;e!==void 0&&(i(t),n(e))},children:`Settle next navigation`}),v.jsx(c,{variant:`secondary`,size:`sm`,onClick:()=>i([]),children:`Drop pending navigations`}),v.jsx(c,{variant:`secondary`,size:`sm`,onClick:()=>n(``),children:`Reset filters`}),v.jsx(c,{variant:`secondary`,size:`sm`,onClick:()=>n(`ab`),children:`Apply saved search`})]})},play:async({args:e,canvasElement:t})=>{let n=w(t),r=n.getByRole(`searchbox`,{name:`Search agencies`}),i=n.getByRole(`button`,{name:`Settle next navigation`}),a=n.getByRole(`button`,{name:`Apply saved search`});await S.type(r,`ab{Enter}`),await S.type(r,`c{Enter}`),await y(E(e.onChange)).toEqual([`ab`,`abc`]),await S.click(i),await y(r).toHaveValue(`abc`),await S.click(i),await y(r).toHaveValue(`abc`),await S.click(a),await y(r).toHaveValue(`ab`),await S.type(r,`ab{Enter}`,{initialSelectionStart:0,initialSelectionEnd:2}),await S.type(r,`c{Enter}`),await S.click(n.getByRole(`button`,{name:`Drop pending navigations`})),await S.click(n.getByRole(`button`,{name:`Reset filters`})),await y(r).toHaveValue(``),await S.click(a),await y(r).toHaveValue(`ab`)}},j={render:function(e){let[t,n]=_.useState(e.value);return v.jsxs(`div`,{style:{display:`grid`,gap:`1rem`},children:[v.jsx(h,{...e,value:t,onChange:t=>{n(t.target.value),e.onChange(t)}}),v.jsxs(`output`,{children:[`Filtering by: `,t]})]})},play:async({args:e,canvasElement:t})=>{let n=w(t),r=n.getByRole(`searchbox`,{name:`Search agencies`});await S.type(r,`Acme{Enter}`),await y(E(e.onChange)).toEqual([`Acme`]),await y(n.getByRole(`status`)).toHaveTextContent(`Filtering by: Acme`)}},M={tags:[`!dev`,`!autodocs`,`!manifest`],render:function(e){let[t,n]=_.useState(!0);return v.jsxs(`div`,{style:{display:`grid`,gap:`1rem`},children:[t&&v.jsx(h,{...e}),v.jsx(c,{variant:`secondary`,size:`sm`,onClick:()=>n(!1),children:`Close filters`})]})},play:async({args:e,canvasElement:t})=>{let n=w(t);await S.type(n.getByRole(`searchbox`,{name:`Search agencies`}),`Acme`),await S.click(n.getByRole(`button`,{name:`Close filters`})),await y(n.queryByRole(`searchbox`)).not.toBeInTheDocument(),await new Promise(e=>setTimeout(e,600)),await y(e.onChange).not.toHaveBeenCalled()}},N=[`Default`,`ExternalValue`,`TypingWins`,`LateEcho`,`SubmitOnEnter`,`DiscardOnUnmount`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source},description:{story:"A page filtering by a query it owns, shown below the field. Typing shows up\nin the field at once; `onChange` arrives once the user pauses, with the\nwhole text in `event.target.value`, and only then does the query below\nchange. Clearing the field goes through the same delay.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source},description:{story:`The field follows \`value\` when the page changes it from outside, here a
saved search applied with a button: nothing is being typed, so the new
query replaces the text.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source},description:{story:`A \`value\` that changes from outside while the user is still typing does not
overwrite the text. The page gets what was typed once the user pauses, and
the field keeps showing it.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source},description:{story:`A page that keeps the query in the URL answers each \`onChange\` with a
navigation, and an earlier one can settle after the user has sent newer text.
Its \`value\` is the echo of an older query: the field keeps the newer text, and
still follows a value changed from outside once the echoes are in, or once a
value from outside has replaced navigations that never settle.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
leaving, and an \`onChange\` that writes the query to the URL would send it back.`,...M.parameters?.docs?.description}}}})))()}P();export{D as Default,M as DiscardOnUnmount,O as ExternalValue,A as LateEcho,j as SubmitOnEnter,k as TypingWins,N as __namedExportsOrder,T as default};