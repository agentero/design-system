import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-Bwvn7AEw.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{n as i,t as a}from"./check-Dmg4F0WQ.js";import{n as o,t as s}from"./dist-CgtA2B5b.js";var c,l,u,d,f;function p(){return(p=e((()=>{i(),s(),c=r(),l=o({slots:{root:`flex flex-col gap-1.5 text-sm text-text-default-base-primary`,item:`flex items-start gap-2`,icon:`relative top-[0.25em] size-[1em] shrink-0`}}),u=l(),d=({className:e,...t})=>(0,c.jsx)(`ul`,{"data-slot":`check-list`,className:u.root({className:e}),...t}),d.displayName=`CheckList.Root`,f=({className:e,children:t,...n})=>(0,c.jsxs)(`li`,{"data-slot":`check-list-item`,className:u.item({className:e}),...n,children:[(0,c.jsx)(a,{className:u.icon(),"aria-hidden":!0}),t]}),f.displayName=`CheckList.Item`})))()}var m;function h(){return(h=e((()=>{p(),m={Root:d,Item:f}})))()}var g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),h(),g=r(),t(),{expect:_,within:v}=__STORYBOOK_MODULE_TEST__,y={title:`Components/CheckList`,component:m.Root,subcomponents:{"CheckList.Item":m.Item},tags:[`autodocs`],parameters:{docs:{description:{component:`CheckList renders a vertical list where every row is marked with a check
icon. Purely presentational — for interactive selection use a checkbox group.`}}}},b={render:()=>(0,g.jsxs)(m.Root,{children:[(0,g.jsx)(m.Item,{children:`Instant appointment`}),(0,g.jsx)(m.Item,{children:`Bind with Agentero`}),(0,g.jsx)(m.Item,{children:`Available in the Agentero rater`})]}),play:async({canvasElement:e})=>{let t=v(e),n=t.getAllByRole(`listitem`);await _(t.getByRole(`list`)).toBeInTheDocument(),await _(n).toHaveLength(3),await _(n[0].querySelector(`svg`)).toHaveAttribute(`aria-hidden`)}},x={render:()=>(0,g.jsx)(`div`,{className:`w-72`,children:(0,g.jsxs)(m.Root,{children:[(0,g.jsx)(m.Item,{children:(0,g.jsx)(`a`,{href:`#quoting`,className:`underline`,children:`Agentero rater`})}),(0,g.jsx)(m.Item,{children:`Longer descriptions wrap under their own text while the check stays aligned to the first line.`})]})})},S=[`Default`,`RichContent`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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