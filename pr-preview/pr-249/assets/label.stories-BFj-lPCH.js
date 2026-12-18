import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-glbVCfgk.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{r as i,t as a}from"./label-DcsdlJo0.js";import{c as o,n as s,t as c}from"./field-CNfEpoCn.js";import{n as l,r as u}from"./input-BNnLLNln.js";var d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),s(),l(),i(),d=r(),t(),{expect:f,within:p}=__STORYBOOK_MODULE_TEST__,m={parameters:{docs:{description:{component:"Label is the accessible caption for a form control, built on Radix's Label\nprimitive: it associates with the control through `htmlFor` and does not select\ntext on double-click.\n\n`optional` and `required` are display-only affordances — the control itself\nstill has to carry `required` / `aria-required`."}}},title:`Components/Label`,component:a,tags:[`autodocs`],argTypes:{optional:{control:`boolean`},required:{control:`boolean`}},args:{children:`Email`}},h={args:{htmlFor:`email`},render:e=>(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(a,{...e}),(0,d.jsx)(`input`,{id:`email`,placeholder:`you@example.com`,className:u()})]}),play:async({canvasElement:e})=>{let t=p(e);await f(t.getByLabelText(`Email`)).toBeInTheDocument()}},g={args:{optional:!0,htmlFor:`phone`,children:`Phone number`},render:e=>(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(a,{...e}),(0,d.jsx)(`input`,{id:`phone`,type:`tel`,className:u()})]}),play:async({canvasElement:e})=>{let t=p(e);await f(t.getByRole(`textbox`,{name:`Phone number (optional)`})).toBeInTheDocument()}},_={args:{required:!0,children:`Full name`},play:async({canvasElement:e})=>{let t=p(e);await f(t.getByText(`Full name`)).toBeInTheDocument(),await f(t.getByText(`*`)).toHaveAttribute(`aria-hidden`,`true`)}},v={args:{optional:!0,required:!0,children:`Agency name`},play:async({canvasElement:e})=>{let t=p(e);await f(t.getByText(`*`)).toBeInTheDocument(),await f(t.queryByText(/\(optional\)/)).not.toBeInTheDocument()}},y=()=>{let e=o();return(0,d.jsx)(`input`,{id:e?.controlId,"aria-describedby":e?.describedBy,className:u()})},b={render:()=>(0,d.jsxs)(`div`,{className:`flex flex-col gap-6`,children:[(0,d.jsxs)(c.Root,{children:[(0,d.jsx)(a,{children:`Email`}),(0,d.jsx)(y,{})]}),(0,d.jsxs)(c.Root,{children:[(0,d.jsx)(a,{htmlFor:`explicit-control`,children:`Phone`}),(0,d.jsx)(`input`,{id:`explicit-control`,className:u()})]})]}),play:async({canvasElement:e})=>{let t=p(e),n=t.getByRole(`textbox`,{name:`Email`});await f(t.getByText(`Email`).closest(`label`)).toHaveAttribute(`for`,n.id),await f(t.getByText(`Phone`).closest(`label`)).toHaveAttribute(`for`,`explicit-control`)}},x=[`Default`,`Optional`,`Required`,`RequiredWinsOverOptional`,`InsideField`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
	args: {
		htmlFor: 'email'
	},
	render: args => (
		<>
			<Label {...args} />
			<input id="email" placeholder="you@example.com" className={inputRecipe()} />
		</>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByLabelText('Email')).toBeInTheDocument();
	}
}`,...h.parameters?.docs?.source},description:{story:"A plain caption, associated with its control through `htmlFor`.",...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
	args: {
		optional: true,
		htmlFor: 'phone',
		children: 'Phone number'
	},
	render: args => (
		<>
			<Label {...args} />
			<input id="phone" type="tel" className={inputRecipe()} />
		</>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(
			canvas.getByRole('textbox', { name: 'Phone number (optional)' })
		).toBeInTheDocument();
	}
}`,...g.parameters?.docs?.source},description:{story:`Appends a muted " (optional)" suffix for fields that can be left blank. The
suffix is real text, so it is part of the control's accessible name.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
	args: {
		required: true,
		children: 'Full name'
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByText('Full name')).toBeInTheDocument();
		await expect(canvas.getByText('*')).toHaveAttribute('aria-hidden', 'true');
	}
}`,..._.parameters?.docs?.source},description:{story:"Appends an asterisk. It is `aria-hidden`, so the control still needs its own\n`required` attribute for assistive technology.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
	args: {
		optional: true,
		required: true,
		children: 'Agency name'
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByText('*')).toBeInTheDocument();
		await expect(canvas.queryByText(/\\(optional\\)/)).not.toBeInTheDocument();
	}
}`,...v.parameters?.docs?.source},description:{story:"Contradictory props do not throw — `required` wins and the optional suffix is\ndropped, so a mistake never takes the page down.",...v.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="flex flex-col gap-6">
			<Field.Root>
				<Label>Email</Label>
				<FieldInput />
			</Field.Root>

			<Field.Root>
				<Label htmlFor="explicit-control">Phone</Label>
				<input id="explicit-control" className={inputRecipe()} />
			</Field.Root>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const email = canvas.getByRole('textbox', { name: 'Email' });

		await expect(canvas.getByText('Email').closest('label')).toHaveAttribute('for', email.id);
		await expect(canvas.getByText('Phone').closest('label')).toHaveAttribute(
			'for',
			'explicit-control'
		);
	}
}`,...b.parameters?.docs?.source},description:{story:"Inside a `Field.Root` the label reads `LabelContext` and points at the\nfield's control with no `htmlFor`. An explicit `htmlFor` still wins.",...b.parameters?.docs?.description}}}})))()}S();export{h as Default,b as InsideField,g as Optional,_ as Required,v as RequiredWinsOverOptional,x as __namedExportsOrder,m as default};