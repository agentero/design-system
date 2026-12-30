import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as e,t}from"./runtime-Cz78-OHl.js";import{t as r}from"./jsx-runtime-CKGfaFLx.js";import{n as i,t as a}from"./check-B7wEkOJX.js";import{n as o,t as s}from"./dist-PBclbe6O.js";var c,l,u,d,f;function p(){return(p=n((()=>{i(),s(),c=r(),l=o({slots:{root:`flex flex-col gap-1.5 text-sm text-text-default-base-primary`,item:`flex items-start gap-2`,icon:`relative top-[0.25em] size-[1em] shrink-0`}}),u=l(),d=({className:n,...e})=>c.jsx(`ul`,{"data-slot":`check-list`,className:u.root({className:n}),...e}),d.displayName=`CheckList.Root`,f=({className:n,children:e,...t})=>c.jsxs(`li`,{"data-slot":`check-list-item`,className:u.item({className:n}),...t,children:[c.jsx(a,{className:u.icon(),"aria-hidden":!0}),e]}),f.displayName=`CheckList.Item`})))()}var m;function h(){return(h=n((()=>{p(),m={Root:d,Item:f}})))()}var g,_,v,y,b,x,S;function C(){return(C=n((()=>{t(),h(),g=r(),e(),{expect:_,within:v}=__STORYBOOK_MODULE_TEST__,y={parameters:{docs:{description:{component:`CheckList renders a vertical list where every row is marked with a check
icon. Purely presentational — for interactive selection use a checkbox group.`}}},title:`Components/CheckList`,component:m.Root,subcomponents:{"CheckList.Item":m.Item},tags:[`autodocs`]},b={render:()=>g.jsxs(m.Root,{children:[g.jsx(m.Item,{children:`Instant appointment`}),g.jsx(m.Item,{children:`Bind with Agentero`}),g.jsx(m.Item,{children:`Available in the Agentero rater`})]}),play:async({canvasElement:n})=>{let e=v(n),t=e.getAllByRole(`listitem`);await _(e.getByRole(`list`)).toBeInTheDocument(),await _(t).toHaveLength(3),await _(t[0].querySelector(`svg`)).toHaveAttribute(`aria-hidden`)}},x={render:()=>g.jsx(`div`,{className:`w-72`,children:g.jsxs(m.Root,{children:[g.jsx(m.Item,{children:g.jsx(`a`,{href:`#quoting`,className:`underline`,children:`Agentero rater`})}),g.jsx(m.Item,{children:`Longer descriptions wrap under their own text while the check stays aligned to the first line.`})]})})},S=[`Default`,`RichContent`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	render: () => (
		<CheckList.Root>
			<CheckList.Item>Instant appointment</CheckList.Item>
			<CheckList.Item>Bind with Agentero</CheckList.Item>
			<CheckList.Item>Available in the Agentero rater</CheckList.Item>
		</CheckList.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const items = canvas.getAllByRole('listitem');

		await expect(canvas.getByRole('list')).toBeInTheDocument();
		await expect(items).toHaveLength(3);
		await expect(items[0]!.querySelector('svg')).toHaveAttribute('aria-hidden');
	}
}`,...b.parameters?.docs?.source},description:{story:`Plain text rows with a leading check.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="w-72">
			<CheckList.Root>
				<CheckList.Item>
					<a href="#quoting" className="underline">
						Agentero rater
					</a>
				</CheckList.Item>
				<CheckList.Item>
					Longer descriptions wrap under their own text while the check stays aligned to the first
					line.
				</CheckList.Item>
			</CheckList.Root>
		</div>
	)
}`,...x.parameters?.docs?.source},description:{story:`Items accept rich content — links, wrapped text, custom markup.`,...x.parameters?.docs?.description}}}})))()}C();export{b as Default,x as RichContent,S as __namedExportsOrder,y as default};