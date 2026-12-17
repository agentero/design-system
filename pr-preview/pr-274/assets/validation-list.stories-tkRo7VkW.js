import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-cJSP2ztk.js";import{n,t as r}from"./runtime-Bwvn7AEw.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{n as a,t as o}from"./dist-CgtA2B5b.js";var s,c,l,u,d;function f(){return(f=e((()=>{o(),s=i(),c=a({slots:{root:`ml-4 flex list-inside list-disc flex-col gap-1 text-left`,item:`text-sm`},variants:{active:{true:{item:`text-text-default-base-primary`},false:{item:`text-text-default-base-tertiary`}}},defaultVariants:{active:!1}}),l=c(),u=(e,t)=>e instanceof RegExp?new RegExp(e).test(t):e(t),d=({value:e,rules:t,className:n,...r})=>(0,s.jsx)(`ul`,{"data-slot":`validation-list`,className:l.root({className:n}),...r,children:t.map(({text:t,pattern:n})=>{let r=u(n,e);return(0,s.jsx)(`li`,{"data-slot":`validation-list-item`,"data-active":r,className:l.item({active:r}),children:t},t)})})})))()}var p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{r(),p=t(),f(),m=i(),n(),{expect:h,within:g}=__STORYBOOK_MODULE_TEST__,_={title:`Components/ValidationList`,component:d,tags:[`autodocs`],argTypes:{value:{control:`text`}},parameters:{docs:{description:{component:"ValidationList renders a bulleted checklist of rules that light up as a value\nsatisfies them. Each rule's `pattern` is a `RegExp` or a predicate\n`(value) => boolean`, so character-class checks and arbitrary logic (length,\nmembership, …) live in the same list. It is presentational — pair it with\nyour form validation; it does not own the input or block submission."}}}},v=[{text:`At least one uppercase letter`,pattern:/[A-Z]/},{text:`At least one lowercase letter`,pattern:/[a-z]/},{text:`At least one number`,pattern:/[0-9]/},{text:`At least one symbol`,pattern:/[.,\-_&%$!/[\]{}@#|\\]/},{text:`At least 10 characters`,pattern:e=>e.length>=10}],y={args:{value:`Password1234.`,rules:v},play:async({canvasElement:e})=>{let t=g(e).getAllByRole(`listitem`);await h(t).toHaveLength(v.length);for(let e of t)await h(e).toHaveAttribute(`data-active`,`true`),await h(e).toHaveClass(`text-text-default-base-primary`)}},b={args:{value:``,rules:v},play:async({canvasElement:e})=>{let t=g(e).getAllByRole(`listitem`);for(let e of t)await h(e).toHaveAttribute(`data-active`,`false`),await h(e).toHaveClass(`text-text-default-base-tertiary`)}},x={args:{value:`Aa1.`,rules:v},play:async({canvasElement:e})=>{let t=g(e).getAllByRole(`listitem`);await h(t[0]).toHaveAttribute(`data-active`,`true`),await h(t[4]).toHaveAttribute(`data-active`,`false`)}},S={args:{value:``,rules:v},render:e=>{let[t,n]=(0,p.useState)(``);return(0,m.jsxs)(`div`,{className:`flex w-100 flex-col gap-4`,children:[(0,m.jsx)(`input`,{type:`text`,value:t,placeholder:`Type a password…`,onChange:e=>n(e.target.value),className:`rounded-md border border-border-default-base-primary px-3 py-2 text-sm`}),(0,m.jsx)(d,{...e,value:t})]})}},C=[`Default`,`NoneMet`,`PartiallyMet`,`Playground`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	args: {
		value: 'Password1234.',
		rules
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const items = canvas.getAllByRole('listitem');
		await expect(items).toHaveLength(rules.length);

		for (const item of items) {
			await expect(item).toHaveAttribute('data-active', 'true');
			await expect(item).toHaveClass('text-text-default-base-primary');
		}
	}
}`,...y.parameters?.docs?.source},description:{story:`A partially-satisfied value: some rules are active, some are still unmet.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	args: {
		value: '',
		rules
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const items = canvas.getAllByRole('listitem');
		for (const item of items) {
			await expect(item).toHaveAttribute('data-active', 'false');
			await expect(item).toHaveClass('text-text-default-base-tertiary');
		}
	}
}`,...b.parameters?.docs?.source},description:{story:`Empty value: every rule is unmet, so all items render in the tertiary color.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
	args: {
		value: 'Aa1.',
		rules
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const items = canvas.getAllByRole('listitem');
		await expect(items[0]).toHaveAttribute('data-active', 'true');
		await expect(items[4]).toHaveAttribute('data-active', 'false');
	}
}`,...x.parameters?.docs?.source},description:{story:`A value that satisfies the regex rules but not the length predicate.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	args: {
		value: '',
		rules
	},
	render: args => {
		const [value, setValue] = useState('');

		return (
			<div className="flex w-100 flex-col gap-4">
				<input
					type="text"
					value={value}
					placeholder="Type a password…"
					onChange={event => setValue(event.target.value)}
					className="rounded-md border border-border-default-base-primary px-3 py-2 text-sm"
				/>
				<ValidationList {...args} value={value} />
			</div>
		);
	}
}`,...S.parameters?.docs?.source},description:{story:`Wire the value to an input to watch the list update on every keystroke.`,...S.parameters?.docs?.description}}}})))()}w();export{y as Default,b as NoneMet,x as PartiallyMet,S as Playground,C as __namedExportsOrder,_ as default};