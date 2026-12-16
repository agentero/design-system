import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-DUGq-2wK.js";import{n,t as r}from"./runtime-Bwvn7AEw.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{i as a,n as o,r as s,t as c}from"./dist-CgtA2B5b.js";import{n as l,t as u}from"./combobox-BMZL0efX.js";var d,f,p,m,h,g;function _(){return(_=e((()=>{c(),a(),d=i(),f=o({slots:{root:``,match:`bg-transparent font-semibold text-inherit`}}),p=f(),m=e=>e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`),h=(e,t,n)=>{let r=[];if(n)r=n.filter(({offset:t,length:n})=>n>0&&t>=0&&t<e.length);else{let n=t?.split(/\s+/).filter(Boolean)??[];if(n.length===0)return[];let i=new RegExp(n.map(m).join(`|`),`gi`);for(let t of e.matchAll(i))r.push({offset:t.index,length:t[0].length})}let i=[];for(let t of[...r].sort((e,t)=>e.offset-t.offset)){let n=Math.min(t.offset+t.length,e.length),r=i.at(-1);r&&t.offset<=r.offset+r.length?r.length=Math.max(r.length,n-r.offset):i.push({offset:t.offset,length:n-t.offset})}return i},g=({text:e,query:t,ranges:n,className:r,...i})=>{let a=h(e,t,n),o=[],c=0;for(let{offset:t,length:n}of a)t>c&&o.push(e.slice(c,t)),o.push((0,d.jsx)(`mark`,{"data-slot":`highlight-text-match`,className:p.match(),children:e.slice(t,t+n)},t)),c=t+n;return c<e.length&&o.push(e.slice(c)),(0,d.jsx)(`span`,{"data-slot":`highlight-text`,className:s(p.root(),r),...i,children:o})}})))()}var v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{r(),v=t(),l(),_(),y=i(),n(),{expect:b,userEvent:x,waitFor:S,within:C}=__STORYBOOK_MODULE_TEST__,w=[`123 Main Street, Springfield, IL`,`456 Maine Avenue, Portland, ME`,`789 Mainsail Drive, Naples, FL`,`12 Ocean Boulevard, Miami, FL`],T=e=>[...e.querySelectorAll(`[data-slot="highlight-text-match"]`)].map(e=>e.textContent),E={title:`Components/HighlightText`,component:g,tags:[`autodocs`],argTypes:{text:{control:`text`},query:{control:`text`},ranges:{control:`object`}},args:{text:`123 Main Street, Springfield, IL`,query:`main spring`},parameters:{docs:{description:{component:"HighlightText renders a string with the parts that match the user's search\nin semibold. Pass the `query` to match its words, or the `ranges` a search\nservice already returned. Use it inside Combobox and Autocomplete items."}}}},D={play:async({canvasElement:e})=>{let t=e.querySelectorAll(`[data-slot="highlight-text-match"]`);await b(T(e)).toEqual([`Main`,`Spring`]),await b(t[0]?.tagName).toBe(`MARK`),await b(getComputedStyle(t[0]).fontWeight).toBe(`600`),await b(getComputedStyle(t[0]).backgroundColor).toBe(`rgba(0, 0, 0, 0)`),await b(e.querySelector(`[data-slot="highlight-text"]`)).toHaveTextContent(`123 Main Street, Springfield, IL`)}},O={args:{text:`123 Main Street`,query:void 0,ranges:[{offset:0,length:3},{offset:4,length:4}]},play:async({canvasElement:e})=>{await b(T(e)).toEqual([`123`,`Main`])}},k={args:{query:`ocean`},play:async({canvasElement:e})=>{await b(T(e)).toEqual([]),await b(e.querySelector(`[data-slot="highlight-text"]`)).toHaveTextContent(`123 Main Street, Springfield, IL`)}},A={render:function(){let[e,t]=(0,v.useState)(``);return(0,y.jsx)(`div`,{className:`w-96`,children:(0,y.jsxs)(u.Root,{items:w,onInputValueChange:t,children:[(0,y.jsx)(u.Input,{placeholder:`Search an address`,"aria-label":`Address`}),(0,y.jsxs)(u.Content,{children:[(0,y.jsx)(u.Empty,{children:`No addresses found`}),(0,y.jsx)(u.List,{children:t=>(0,y.jsx)(u.Item,{value:t,children:(0,y.jsx)(g,{text:t,query:e})},t)})]})]})})},play:async({canvasElement:e})=>{let t=C(document.body);await x.type(C(e).getByRole(`combobox`,{name:`Address`}),`main`),await S(()=>b(t.getAllByRole(`option`)).toHaveLength(3));let n=t.getAllByRole(`option`);await b(n[0]).toHaveAccessibleName(`123 Main Street, Springfield, IL`),await b(T(document.body)).toEqual([`Main`,`Main`,`Main`])}},j=[`Default`,`WithRanges`,`NoMatch`,`InCombobox`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source},description:{story:`Each word of the query is matched on its own and without regard to case,
anywhere in the text.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source},description:{story:"`ranges` marks the exact stretches a search service reports, such as Google\nPlaces' `main_text_matched_substrings`, and takes precedence over `query`.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
	args: { query: 'ocean' },
	play: async ({ canvasElement }) => {
		await expect(getMatches(canvasElement)).toEqual([]);
		await expect(canvasElement.querySelector('[data-slot="highlight-text"]')).toHaveTextContent(
			'123 Main Street, Springfield, IL'
		);
	}
}`,...k.parameters?.docs?.source},description:{story:`With no match, or no query, the text renders as is.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source},description:{story:`Inside the items of a Combobox: each suggestion marks what the user typed.`,...A.parameters?.docs?.description}}}})))()}M();export{D as Default,A as InCombobox,k as NoMatch,O as WithRanges,j as __namedExportsOrder,E as default};