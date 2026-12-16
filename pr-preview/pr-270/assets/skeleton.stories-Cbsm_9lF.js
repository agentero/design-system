import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-Bwvn7AEw.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{n as i,t as a}from"./skeleton-DBtPKopL.js";var o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),i(),o=r(),t(),{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,l={title:`Components/Skeleton`,component:a,tags:[`autodocs`],argTypes:{className:{control:`text`}},args:{className:`h-4 w-40`},parameters:{docs:{description:{component:`Skeleton renders a pulsing placeholder box while content loads. Size and
shape it with Tailwind classes to mirror the content it stands in for.`}}}},u={play:async({canvasElement:e})=>{let t=c(e),n=e.querySelector(`[data-slot="skeleton"]`);await s(n).toBeInTheDocument(),await s(n).toHaveAttribute(`aria-hidden`,`true`),await s(t.queryByRole(`generic`,{hidden:!1,name:/./})).toBeNull()}},d={render:()=>(0,o.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,o.jsx)(a,{className:`h-4 w-full`}),(0,o.jsx)(a,{className:`h-4 w-full`}),(0,o.jsx)(a,{className:`h-4 w-2/3`})]})},f={render:()=>(0,o.jsxs)(`div`,{className:`flex w-80 items-center gap-3`,children:[(0,o.jsx)(a,{className:`size-10 shrink-0 rounded-full`}),(0,o.jsxs)(`div`,{className:`flex w-full flex-col gap-2`,children:[(0,o.jsx)(a,{className:`h-4 w-1/2`}),(0,o.jsx)(a,{className:`h-3 w-3/4`})]})]})},p={render:()=>(0,o.jsxs)(`div`,{className:`flex w-80 flex-col gap-3 rounded-lg border border-border-default-base-primary p-4`,children:[(0,o.jsx)(a,{className:`h-32 w-full rounded-md`}),(0,o.jsx)(a,{className:`h-5 w-1/2`}),(0,o.jsx)(a,{className:`h-4 w-full`}),(0,o.jsx)(a,{className:`h-4 w-2/3`})]})},m=[`Default`,`TextBlock`,`ListItem`,`Card`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const skeleton = canvasElement.querySelector('[data-slot="skeleton"]');

		await expect(skeleton).toBeInTheDocument();
		await expect(skeleton).toHaveAttribute('aria-hidden', 'true');
		await expect(canvas.queryByRole('generic', { hidden: false, name: /./ })).toBeNull();
	}
}`,...u.parameters?.docs?.source},description:{story:"Default placeholder box, sized via `className`; hidden from assistive technologies.",...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="flex w-80 flex-col gap-2">
			<Skeleton className="h-4 w-full" />
			<Skeleton className="h-4 w-full" />
			<Skeleton className="h-4 w-2/3" />
		</div>
	)
}`,...d.parameters?.docs?.source},description:{story:`Compose plain skeletons to sketch the loading shape of real content.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="flex w-80 items-center gap-3">
			<Skeleton className="size-10 shrink-0 rounded-full" />
			<div className="flex w-full flex-col gap-2">
				<Skeleton className="h-4 w-1/2" />
				<Skeleton className="h-3 w-3/4" />
			</div>
		</div>
	)
}`,...f.parameters?.docs?.source},description:{story:"`rounded-full` for avatars; pair with text lines for a list-item placeholder.",...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="flex w-80 flex-col gap-3 rounded-lg border border-border-default-base-primary p-4">
			<Skeleton className="h-32 w-full rounded-md" />
			<Skeleton className="h-5 w-1/2" />
			<Skeleton className="h-4 w-full" />
			<Skeleton className="h-4 w-2/3" />
		</div>
	)
}`,...p.parameters?.docs?.source},description:{story:`A card-shaped placeholder: media area, title, and body lines.`,...p.parameters?.docs?.description}}}})))()}h();export{p as Card,u as Default,f as ListItem,d as TextBlock,m as __namedExportsOrder,l as default};