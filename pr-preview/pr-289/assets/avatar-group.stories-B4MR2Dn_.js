import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{M as s}from"./iframe-CnCNwqEy.js";import{n,t}from"./runtime-BO5rn7dc.js";import{t as a}from"./jsx-runtime-CKGfaFLx.js";import{i,n as o,r,t as c}from"./dist-2fyTMW-7.js";import{n as l,t as u}from"./avatar-U6aWG2od.js";var d,f,p,m;function h(){return(h=e((()=>{d=s(),c(),i(),l(),f=a(),p=o({slots:{root:`inline-flex items-center`,item:`relative first:ms-0 [--avatar-border-color:var(--color-bg-default-base-primary)] [--avatar-border-width:0.125rem]`},variants:{size:{xs:{item:`-ms-1.5`},sm:{item:`-ms-2`},md:{item:`-ms-2.5`},lg:{item:`-ms-3`},xl:{item:`-ms-3.5`},"2xl":{item:`-ms-4`},"3xl":{item:`-ms-4.5`},"4xl":{item:`-ms-5`}}},defaultVariants:{size:`md`}}),m=({children:e,max:s=3,size:n=`md`,variant:t,className:a,ref:i,...o})=>{let c=p({size:n}),l=c.item(),m=d.Children.toArray(e).filter(d.isValidElement),h=m.slice(0,Math.max(0,s)),g=m.length-h.length;return f.jsxs(`div`,{ref:i,"data-slot":`avatar-group`,...o,className:r(c.root(),a),children:[h.map(e=>d.cloneElement(e,{size:n,variant:t,className:r(l,e.props.className)})),g>0&&f.jsx(u,{"data-slot":`avatar-group-overflow`,size:n,variant:t,fallback:`+${g}`,className:l})]})}})))()}var g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{t(),l(),h(),g=a(),n(),{expect:_,within:v}=__STORYBOOK_MODULE_TEST__,y=[{fallback:`AL`,colorize:`Ada Lovelace`},{fallback:`GH`,colorize:`Grace Hopper`},{fallback:`MK`,colorize:`Mary Kom`},{fallback:`RP`,colorize:`Rosa Parks`},{fallback:`HT`,colorize:`Harriet Tubman`}],b={parameters:{docs:{description:{component:"AvatarGroup stacks `<Avatar>` children into an overlapping row and collapses\neverything past `max` into a trailing `+N` bubble. The group owns the layout:\nit forces a uniform `size` (and `variant`, when set) and rings each avatar in\nthe surface color so they read as separate."}}},title:`Components/AvatarGroup`,component:m,tags:[`autodocs`],argTypes:{max:{control:{type:`number`,min:1}},size:{control:`radio`,options:[`xs`,`sm`,`md`,`lg`,`xl`,`2xl`,`3xl`,`4xl`]},variant:{control:`radio`,options:[`circle`,`square`,`pillow`,`pentagon`]}},args:{max:3,size:`md`}},x={render:e=>g.jsx(m,{...e,children:y.map(e=>g.jsx(u,{fallback:e.fallback,colorize:e.colorize},e.colorize))}),play:async({canvasElement:e})=>{let s=v(e);await _(s.getByText(`AL`)).toBeInTheDocument(),await _(s.getByText(`GH`)).toBeInTheDocument(),await _(s.getByText(`MK`)).toBeInTheDocument(),await _(s.queryByText(`RP`)).not.toBeInTheDocument(),await _(s.getByText(`+2`)).toBeInTheDocument();let n=e.querySelectorAll(`[data-slot="avatar-group"] > *`);_(n).toHaveLength(4);let[t,a]=n;t&&a&&(_(getComputedStyle(t).marginLeft).toBe(`0px`),_(getComputedStyle(a).marginLeft).toBe(`-10px`),_(getComputedStyle(t).borderTopWidth).toBe(`2px`))}},S={args:{max:5},render:e=>g.jsx(m,{...e,children:y.map(e=>g.jsx(u,{fallback:e.fallback,colorize:e.colorize},e.colorize))}),play:async({canvasElement:e})=>{let s=v(e);await _(s.getByText(`HT`)).toBeInTheDocument(),await _(s.queryByText(/^\+/)).not.toBeInTheDocument()}},C={render:()=>g.jsx(`div`,{className:`flex flex-col gap-4`,children:[`xs`,`sm`,`md`,`lg`,`xl`].map(e=>g.jsx(m,{size:e,max:3,children:y.map(e=>g.jsx(u,{fallback:e.fallback,colorize:e.colorize},e.colorize))},e))})},w={args:{variant:`square`},render:e=>g.jsx(m,{...e,children:y.map(e=>g.jsx(u,{fallback:e.fallback,colorize:e.colorize},e.colorize))}),play:async({canvasElement:e})=>{let s=e.querySelector(`[data-slot="avatar-group-overflow"]`);await _(s).toBeInTheDocument(),await _(s).toHaveClass(`rounded-md`)}},T=[`Default`,`WithinMax`,`Sizes`,`Square`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
	render: args => (
		<AvatarGroup {...args}>
			{PEOPLE.map(person => (
				<Avatar key={person.colorize} fallback={person.fallback} colorize={person.colorize} />
			))}
		</AvatarGroup>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByText('AL')).toBeInTheDocument();
		await expect(canvas.getByText('GH')).toBeInTheDocument();
		await expect(canvas.getByText('MK')).toBeInTheDocument();
		await expect(canvas.queryByText('RP')).not.toBeInTheDocument();
		await expect(canvas.getByText('+2')).toBeInTheDocument();

		const items = canvasElement.querySelectorAll('[data-slot="avatar-group"] > *');
		expect(items).toHaveLength(4); // 3 visible + the +2 bubble

		const [first, second] = items;
		if (first && second) {
			// first avatar sits flush; the rest overlap by the md step (-0.625rem = -10px)
			expect(getComputedStyle(first).marginLeft).toBe('0px');
			expect(getComputedStyle(second).marginLeft).toBe('-10px');
			// the surface-colored separator lands as a 2px border on each avatar
			expect(getComputedStyle(first).borderTopWidth).toBe('2px');
		}
	}
}`,...x.parameters?.docs?.source},description:{story:"Five people, `max={3}`: three avatars overlap and the rest collapse into `+2`.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	args: {
		max: 5
	},
	render: args => (
		<AvatarGroup {...args}>
			{PEOPLE.map(person => (
				<Avatar key={person.colorize} fallback={person.fallback} colorize={person.colorize} />
			))}
		</AvatarGroup>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByText('HT')).toBeInTheDocument();
		await expect(canvas.queryByText(/^\\+/)).not.toBeInTheDocument();
	}
}`,...S.parameters?.docs?.source},description:{story:"When the count is within `max`, every avatar shows and no `+N` bubble renders.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="flex flex-col gap-4">
			{(['xs', 'sm', 'md', 'lg', 'xl'] as const).map(size => (
				<AvatarGroup key={size} size={size} max={3}>
					{PEOPLE.map(person => (
						<Avatar key={person.colorize} fallback={person.fallback} colorize={person.colorize} />
					))}
				</AvatarGroup>
			))}
		</div>
	)
}`,...C.parameters?.docs?.source},description:{story:"The group forces its `size` onto every child, so the stack stays uniform.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'square'
	},
	render: args => (
		<AvatarGroup {...args}>
			{PEOPLE.map(person => (
				<Avatar key={person.colorize} fallback={person.fallback} colorize={person.colorize} />
			))}
		</AvatarGroup>
	),
	play: async ({ canvasElement }) => {
		const overflow = canvasElement.querySelector('[data-slot="avatar-group-overflow"]');

		await expect(overflow).toBeInTheDocument();
		await expect(overflow).toHaveClass('rounded-md');
	}
}`,...w.parameters?.docs?.source},description:{story:"`variant` reshapes every avatar and the overflow bubble together.",...w.parameters?.docs?.description}}}})))()}E();export{x as Default,C as Sizes,w as Square,S as WithinMax,T as __namedExportsOrder,b as default};