import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-Bs4aE9nD.js";import{n,t as r}from"./runtime-glbVCfgk.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{i as a,n as o,r as s,t as c}from"./dist-ibwR2ULo.js";import{n as l,t as u}from"./combobox-DP-eEVOp.js";var d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{c(),a(),d=i(),f=o({slots:{root:``,match:`bg-transparent font-semibold text-inherit`}}),p=f(),m=e=>e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`),h=e=>e.normalize(`NFD`).replace(/\p{M}/gu,``),g=e=>{let t=``,n=[];for(let r=0;r<e.length;r++){let i=h(e.charAt(r));t+=i;for(let e=0;e<i.length;e++)n.push(r)}return n.push(e.length),{folded:t,starts:n}},_=(e,t,n)=>{let r=[];if(n)r=n.filter(({offset:t,length:n})=>n>0&&t>=0&&t<e.length);else{let n=h(t??``).split(/\s+/).filter(Boolean);if(n.length===0)return[];let{folded:i,starts:a}=g(e);for(let t of n)for(let n of i.matchAll(new RegExp(m(t),`gi`))){let i=a[n.index]??0,o=a[n.index+t.length]??e.length;r.push({offset:i,length:o-i})}}let i=[];for(let t of[...r].sort((e,t)=>e.offset-t.offset)){let n=Math.min(t.offset+t.length,e.length),r=i.at(-1);r&&t.offset<=r.offset+r.length?r.length=Math.max(r.length,n-r.offset):i.push({offset:t.offset,length:n-t.offset})}return i},v=({text:e,query:t,ranges:n,className:r,...i})=>{let a=_(e,t,n),o=[],c=0;for(let{offset:t,length:n}of a)t>c&&o.push(e.slice(c,t)),o.push((0,d.jsx)(`mark`,{"data-slot":`highlight-text-match`,className:p.match(),children:e.slice(t,t+n)},t)),c=t+n;return c<e.length&&o.push(e.slice(c)),(0,d.jsx)(`span`,{"data-slot":`highlight-text`,className:s(p.root(),r),...i,children:o})}})))()}var b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{r(),b=t(),l(),y(),x=i(),n(),{expect:S,userEvent:C,waitFor:w,within:T}=__STORYBOOK_MODULE_TEST__,E=[`123 Main Street, Springfield, IL`,`456 Maine Avenue, Portland, ME`,`789 Mainsail Drive, Naples, FL`,`12 Ocean Boulevard, Miami, FL`],D=e=>[...e.querySelectorAll(`[data-slot="highlight-text-match"]`)].map(e=>e.textContent),O={parameters:{docs:{description:{component:"HighlightText renders a string with the parts that match the user's search\nin semibold. Pass the `query` to match its words, or the `ranges` a search\nservice already returned. Use it inside Combobox and Autocomplete items."}}},title:`Components/HighlightText`,component:v,tags:[`autodocs`],argTypes:{text:{control:`text`},query:{control:`text`},ranges:{control:`object`}},args:{text:`123 Main Street, Springfield, IL`,query:`main spring`}},k={play:async({canvasElement:e})=>{let t=e.querySelectorAll(`[data-slot="highlight-text-match"]`);await S(D(e)).toEqual([`Main`,`Spring`]),await S(t[0]?.tagName).toBe(`MARK`),await S(getComputedStyle(t[0]).fontWeight).toBe(`600`),await S(getComputedStyle(t[0]).backgroundColor).toBe(`rgba(0, 0, 0, 0)`),await S(e.querySelector(`[data-slot="highlight-text"]`)).toHaveTextContent(`123 Main Street, Springfield, IL`)}},A={args:{text:`123 Main Street`,query:void 0,ranges:[{offset:0,length:3},{offset:4,length:4}]},play:async({canvasElement:e})=>{await S(D(e)).toEqual([`123`,`Main`])}},j={args:{query:`ocean`},play:async({canvasElement:e})=>{await S(D(e)).toEqual([]),await S(e.querySelector(`[data-slot="highlight-text"]`)).toHaveTextContent(`123 Main Street, Springfield, IL`)}},M={render:function(){let[e,t]=(0,b.useState)(``);return(0,x.jsx)(`div`,{className:`w-96`,children:(0,x.jsxs)(u.Root,{items:E,onInputValueChange:t,children:[(0,x.jsx)(u.Input,{placeholder:`Search an address`,"aria-label":`Address`}),(0,x.jsxs)(u.Content,{children:[(0,x.jsx)(u.Empty,{children:`No addresses found`}),(0,x.jsx)(u.List,{children:t=>(0,x.jsx)(u.Item,{value:t,children:(0,x.jsx)(v,{text:t,query:e})},t)})]})]})})},play:async({canvasElement:e})=>{let t=T(document.body);await C.type(T(e).getByRole(`combobox`,{name:`Address`}),`main`),await w(()=>S(t.getAllByRole(`option`)).toHaveLength(3));let n=t.getAllByRole(`option`);await S(n[0]).toHaveAccessibleName(`123 Main Street, Springfield, IL`),await S(D(document.body)).toEqual([`Main`,`Main`,`Main`])}},N=[`Default`,`WithRanges`,`NoMatch`,`InCombobox`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
	play: async ({ canvasElement }) => {
		const matches = canvasElement.querySelectorAll<HTMLElement>(
			'[data-slot="highlight-text-match"]'
		);

		await expect(getMatches(canvasElement)).toEqual(['Main', 'Spring']);
		await expect(matches[0]?.tagName).toBe('MARK');
		await expect(getComputedStyle(matches[0]!).fontWeight).toBe('600');
		await expect(getComputedStyle(matches[0]!).backgroundColor).toBe('rgba(0, 0, 0, 0)');
		await expect(canvasElement.querySelector('[data-slot="highlight-text"]')).toHaveTextContent(
			'123 Main Street, Springfield, IL'
		);
	}
}`,...k.parameters?.docs?.source},description:{story:`Each word of the query is matched on its own and without regard to case,
anywhere in the text.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
	args: {
		text: '123 Main Street',
		query: undefined,
		ranges: [
			{ offset: 0, length: 3 },
			{ offset: 4, length: 4 }
		]
	},
	play: async ({ canvasElement }) => {
		await expect(getMatches(canvasElement)).toEqual(['123', 'Main']);
	}
}`,...A.parameters?.docs?.source},description:{story:"`ranges` marks the exact stretches a search service reports, such as Google\nPlaces' `main_text_matched_substrings`, and takes precedence over `query`.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
	args: { query: 'ocean' },
	play: async ({ canvasElement }) => {
		await expect(getMatches(canvasElement)).toEqual([]);
		await expect(canvasElement.querySelector('[data-slot="highlight-text"]')).toHaveTextContent(
			'123 Main Street, Springfield, IL'
		);
	}
}`,...j.parameters?.docs?.source},description:{story:`With no match, or no query, the text renders as is.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	render: function Render() {
		const [query, setQuery] = useState('');

		return (
			<div className="w-96">
				<Combobox.Root items={ADDRESSES} onInputValueChange={setQuery}>
					<Combobox.Input placeholder="Search an address" aria-label="Address" />
					<Combobox.Content>
						<Combobox.Empty>No addresses found</Combobox.Empty>
						<Combobox.List>
							{(address: string) => (
								<Combobox.Item key={address} value={address}>
									<HighlightText text={address} query={query} />
								</Combobox.Item>
							)}
						</Combobox.List>
					</Combobox.Content>
				</Combobox.Root>
			</div>
		);
	},
	play: async ({ canvasElement }) => {
		const body = within(document.body);

		await userEvent.type(within(canvasElement).getByRole('combobox', { name: 'Address' }), 'main');
		await waitFor(() => expect(body.getAllByRole('option')).toHaveLength(3));

		const options = body.getAllByRole('option');
		await expect(options[0]).toHaveAccessibleName('123 Main Street, Springfield, IL');
		await expect(getMatches(document.body)).toEqual(['Main', 'Main', 'Main']);
	}
}`,...M.parameters?.docs?.source},description:{story:`Inside the items of a Combobox: each suggestion marks what the user typed.`,...M.parameters?.docs?.description}}}})))()}P();export{k as Default,M as InCombobox,j as NoMatch,A as WithRanges,N as __namedExportsOrder,O as default};