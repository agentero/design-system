import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-BgP_IogD.js";import{n,t as r}from"./runtime-Bwvn7AEw.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{r as a,t as o}from"./label-DViRO1lW.js";import{n as s,t as c}from"./field-BKPvkfUz.js";import{n as l,t as u}from"./field-text-C5FqZFT5.js";import{a as d,r as f}from"./index.esm-CufWWVV3.js";import{n as p,t as m}from"./input-search-C9bfQeXq.js";var h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{r(),h=t(),f(),s(),l(),a(),p(),g=i(),n(),{expect:_,fn:v,userEvent:y,within:b}=__STORYBOOK_MODULE_TEST__,x={title:`Components/InputSearch`,component:m,tags:[`autodocs`],argTypes:{size:{control:`radio`,options:[`sm`,`md`,`lg`]},placeholder:{control:`text`},isLoading:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`},"aria-invalid":{control:`boolean`}},args:{"aria-label":`Search agencies`,onChange:v(e=>e.target.value)},decorators:[e=>(0,g.jsx)(`div`,{style:{maxWidth:`24rem`},children:(0,g.jsx)(e,{})})],parameters:{docs:{description:{component:'InputSearch is a search field with a magnifier in front and a clear button\nonce there is text. It is an `Input` of `type="search"` inside an\n`InputGroup`: `className` styles the frame and every other prop reaches the\n`<input>`. Clearing reports a real change event with an empty value, and\n`isLoading` swaps the clear button for a spinner.'}}}},S=e=>Array.from(e.querySelectorAll(`[data-slot="input-search"]`)),C=e=>e.mock.results.at(-1)?.value,w={render:function(e){let[t,n]=(0,h.useState)(``);return(0,g.jsx)(m,{...e,value:t,onChange:t=>{n(t.target.value),e.onChange?.(t)}})},play:async({args:e,canvasElement:t})=>{let n=b(t),r=n.getByRole(`searchbox`,{name:`Search agencies`});await _(r).toHaveAttribute(`placeholder`,`Search`),await _(n.queryByRole(`button`,{name:`Clear search`})).not.toBeInTheDocument(),await y.type(r,`Acme`),await y.click(n.getByRole(`button`,{name:`Clear search`})),await _(C(e.onChange)).toBe(``),await _(r).toHaveValue(``),await _(r).toHaveFocus(),await _(n.queryByRole(`button`,{name:`Clear search`})).not.toBeInTheDocument()}},T={args:{isLoading:!0,defaultValue:`Acme`},play:async({canvasElement:e})=>{let t=b(e);await _(t.getByRole(`status`)).toBeInTheDocument(),await _(t.queryByRole(`button`,{name:`Clear search`})).not.toBeInTheDocument()}},E={args:{defaultValue:`Acme Insurance`},play:async({args:e,canvasElement:t})=>{let n=b(t),r=n.getByRole(`searchbox`);await y.click(n.getByRole(`button`,{name:`Clear search`})),await _(r).toHaveValue(``),await _(C(e.onChange)).toBe(``),await _(n.queryByRole(`button`,{name:`Clear search`})).not.toBeInTheDocument(),await y.type(r,`Bay`),await _(n.getByRole(`button`,{name:`Clear search`})).toBeInTheDocument()}},D={render:e=>(0,g.jsxs)(`div`,{style:{display:`grid`,gap:`1rem`},children:[(0,g.jsx)(m,{...e,disabled:!0,defaultValue:`Acme`}),(0,g.jsx)(`fieldset`,{disabled:!0,style:{border:0,margin:0,padding:0},children:(0,g.jsx)(m,{...e,"aria-label":`Search carriers`,defaultValue:`Travelers`})})]}),play:async({canvasElement:e})=>{let t=b(e);await _(t.getByRole(`searchbox`,{name:`Search agencies`})).toBeDisabled(),await _(t.getByRole(`searchbox`,{name:`Search carriers`})).toBeDisabled(),await _(t.queryByRole(`button`)).not.toBeInTheDocument()}},O={render:e=>(0,g.jsxs)(`div`,{style:{display:`grid`,gap:`1rem`},children:[(0,g.jsx)(m,{...e,size:`sm`,"aria-label":`Small`,defaultValue:`Acme`}),(0,g.jsx)(m,{...e,size:`md`,"aria-label":`Medium`,defaultValue:`Acme`}),(0,g.jsx)(m,{...e,size:`lg`,"aria-label":`Large`,defaultValue:`Acme`})]}),play:async({canvasElement:e})=>{let t=S(e).map(e=>e.getBoundingClientRect().height);await _(t).toEqual([32,40,48])}},k={render:()=>(0,g.jsxs)(`div`,{style:{display:`grid`,gap:`1.5rem`},children:[(0,g.jsxs)(u,{children:[(0,g.jsx)(o,{children:`Agency`}),(0,g.jsx)(m,{defaultValue:`Acme`}),(0,g.jsx)(c.Description,{children:`Search by agency name or NPN.`})]}),(0,g.jsxs)(u,{disabled:!0,children:[(0,g.jsx)(o,{children:`Carrier`}),(0,g.jsx)(m,{defaultValue:`Travelers`})]})]}),play:async({canvasElement:e})=>{let t=b(e),n=t.getByRole(`searchbox`,{name:`Agency`});await _(n).toHaveAccessibleDescription(`Search by agency name or NPN.`),await _(t.getByRole(`searchbox`,{name:`Carrier`})).toBeDisabled(),await _(t.getAllByRole(`button`,{name:`Clear search`})).toHaveLength(1)}},A={args:{defaultValue:`Acme`,clearLabel:`Clear agency search`},play:async({canvasElement:e})=>{let t=b(e);await _(t.getByRole(`button`,{name:`Clear agency search`})).toBeInTheDocument()}},M={tags:[`!manifest`],render:function(e){let{register:t,getValues:n}=d({defaultValues:{query:`Acme`}});return j=n,(0,g.jsx)(m,{"aria-label":e[`aria-label`],...t(`query`)})},play:async({canvasElement:e})=>{let t=b(e),n=t.getByRole(`searchbox`);await _(n).toHaveValue(`Acme`),await y.click(t.getByRole(`button`,{name:`Clear search`})),await _(n).toHaveValue(``),await _(j().query).toBe(``)}},N=[`Default`,`Loading`,`Uncontrolled`,`Disabled`,`AllSizes`,`InsideFieldText`,`ClearLabel`,`WithReactHookForm`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	render: function Render(args) {
		const [query, setQuery] = useState('');

		return (
			<InputSearch
				{...args}
				value={query}
				onChange={event => {
					setQuery(event.target.value);
					args.onChange?.(event);
				}}
			/>
		);
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('searchbox', { name: 'Search agencies' });

		await expect(input).toHaveAttribute('placeholder', 'Search');
		await expect(canvas.queryByRole('button', { name: 'Clear search' })).not.toBeInTheDocument();

		await userEvent.type(input, 'Acme');
		await userEvent.click(canvas.getByRole('button', { name: 'Clear search' }));

		await expect(lastValue(args.onChange)).toBe('');
		await expect(input).toHaveValue('');
		await expect(input).toHaveFocus();
		await expect(canvas.queryByRole('button', { name: 'Clear search' })).not.toBeInTheDocument();
	}
}`,...w.parameters?.docs?.source},description:{story:"A controlled search. The clear button appears once there is text; pressing\nit calls `onChange` with an empty `event.target.value`, so the state that\nowns the query empties too, and focus goes back to the input. The browser's\nown cancel button is hidden.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
	args: {
		isLoading: true,
		defaultValue: 'Acme'
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('status')).toBeInTheDocument();
		await expect(canvas.queryByRole('button', { name: 'Clear search' })).not.toBeInTheDocument();
	}
}`,...T.parameters?.docs?.source},description:{story:"While `isLoading` is set a spinner takes the clear button's place, even with\ntext in the field.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	args: {
		defaultValue: 'Acme Insurance'
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('searchbox');

		await userEvent.click(canvas.getByRole('button', { name: 'Clear search' }));
		await expect(input).toHaveValue('');
		await expect(lastValue(args.onChange)).toBe('');
		await expect(canvas.queryByRole('button', { name: 'Clear search' })).not.toBeInTheDocument();

		await userEvent.type(input, 'Bay');
		await expect(canvas.getByRole('button', { name: 'Clear search' })).toBeInTheDocument();
	}
}`,...E.parameters?.docs?.source},description:{story:"An uncontrolled search with a `defaultValue`. The clear button follows what\nis in the field, and clearing still calls `onChange` with an empty value.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
	render: args => (
		<div style={{ display: 'grid', gap: '1rem' }}>
			<InputSearch {...args} disabled defaultValue="Acme" />
			<fieldset disabled style={{ border: 0, margin: 0, padding: 0 }}>
				<InputSearch {...args} aria-label="Search carriers" defaultValue="Travelers" />
			</fieldset>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('searchbox', { name: 'Search agencies' })).toBeDisabled();
		await expect(canvas.getByRole('searchbox', { name: 'Search carriers' })).toBeDisabled();
		await expect(canvas.queryByRole('button')).not.toBeInTheDocument();
	}
}`,...D.parameters?.docs?.source},description:{story:"A disabled search has no clear button, whether `disabled` is set on the\ninput itself or comes from a `<fieldset disabled>` around it.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
	render: args => (
		<div style={{ display: 'grid', gap: '1rem' }}>
			<InputSearch {...args} size="sm" aria-label="Small" defaultValue="Acme" />
			<InputSearch {...args} size="md" aria-label="Medium" defaultValue="Acme" />
			<InputSearch {...args} size="lg" aria-label="Large" defaultValue="Acme" />
		</div>
	),
	play: async ({ canvasElement }) => {
		const heights = getFrames(canvasElement).map(frame => frame.getBoundingClientRect().height);

		await expect(heights).toEqual([32, 40, 48]);
	}
}`,...O.parameters?.docs?.source},description:{story:`The three sizes match Input's: the frame is 32, 40 or 48px tall.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'grid', gap: '1.5rem' }}>
			<FieldText>
				<Label>Agency</Label>
				<InputSearch defaultValue="Acme" />
				<Field.Description>Search by agency name or NPN.</Field.Description>
			</FieldText>
			<FieldText disabled>
				<Label>Carrier</Label>
				<InputSearch defaultValue="Travelers" />
			</FieldText>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('searchbox', { name: 'Agency' });

		await expect(input).toHaveAccessibleDescription('Search by agency name or NPN.');
		await expect(canvas.getByRole('searchbox', { name: 'Carrier' })).toBeDisabled();
		await expect(canvas.getAllByRole('button', { name: 'Clear search' })).toHaveLength(1);
	}
}`,...k.parameters?.docs?.source},description:{story:"Inside a `FieldText` the input takes its label, description and states from\nthe field through the frame. A disabled field removes the clear button too.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
	args: {
		defaultValue: 'Acme',
		clearLabel: 'Clear agency search'
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('button', { name: 'Clear agency search' })).toBeInTheDocument();
	}
}`,...A.parameters?.docs?.source},description:{story:'`clearLabel` names the clear button after what is searched, so a page with\nseveral search fields does not read "Clear search" twice.',...A.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	tags: ['!manifest'],
	render: function Render(args) {
		const { register, getValues } = useForm<FilterValues>({
			defaultValues: { query: 'Acme' }
		});
		readForm = getValues;

		return <InputSearch aria-label={args['aria-label']} {...register('query')} />;
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('searchbox');

		await expect(input).toHaveValue('Acme');
		await userEvent.click(canvas.getByRole('button', { name: 'Clear search' }));
		await expect(input).toHaveValue('');
		await expect(readForm().query).toBe('');
	}
}`,...M.parameters?.docs?.source},description:{story:"Regression check, kept out of the manifest: react-hook-form's `register`\nwrites `defaultValues` straight into the DOM through the ref, with no change\nevent, and the clear button must still show; clearing must reach the form.",...M.parameters?.docs?.description}}}})))()}P();export{O as AllSizes,A as ClearLabel,w as Default,D as Disabled,k as InsideFieldText,T as Loading,E as Uncontrolled,M as WithReactHookForm,N as __namedExportsOrder,x as default};