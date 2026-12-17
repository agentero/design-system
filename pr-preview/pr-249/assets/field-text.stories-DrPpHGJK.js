import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-CE1Ul4RX.js";import{n,t as r}from"./runtime-Bwvn7AEw.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{r as a,t as o}from"./label-DlOVTTPH.js";import{n as s,o as c,t as l}from"./field-ChK2rl4l.js";import{n as u,t as d}from"./context-DxNNsP4Y.js";import{n as f,t as p}from"./input-Blu1ND52.js";import{n as m,t as h}from"./field-text-BaI4AD6W.js";var g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{r(),g=t(),m(),s(),f(),u(),a(),_=i(),n(),{expect:v,fn:y,userEvent:b,waitFor:x,within:S}=__STORYBOOK_MODULE_TEST__,C={title:`Components/FieldText`,component:h,tags:[`autodocs`],argTypes:{orientation:{control:`radio`,options:[`vertical`,`horizontal`,`responsive`]},invalid:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`},required:{control:`boolean`}},args:{orientation:`vertical`,invalid:!1,disabled:!1,readOnly:!1,required:!1},parameters:{docs:{description:{component:"FieldText is a `Field.Root` for a single-line text control. It provides\n`InputContext`, so the `Input` inside associates itself with the label and\nthe messages and takes `invalid`, `required`, `disabled` and `readOnly` from\nthe field — no `id`, `htmlFor`, `aria-describedby` or `aria-invalid` written\nby hand.\n\nIt knows nothing about form libraries, and its contexts compose: a provider\nnested inside it can extend `InputContext` with `value`, `onChange`, `onBlur`\nand `name`, and `FieldContext` with the errors, as the last story shows."}}}},w={render:e=>(0,_.jsxs)(h,{...e,children:[(0,_.jsx)(o,{children:`Email`}),(0,_.jsx)(p,{type:`email`,placeholder:`you@example.com`}),(0,_.jsx)(l.Description,{children:`We only use this to send policy documents.`})]}),play:async({canvasElement:e})=>{let t=S(e).getByRole(`textbox`,{name:`Email`});await v(t).toHaveAttribute(`data-slot`,`input`),await v(t).toHaveAccessibleDescription(`We only use this to send policy documents.`),await v(t).not.toHaveAttribute(`aria-invalid`)}},T={args:{required:!0},render:e=>(0,_.jsxs)(h,{...e,children:[(0,_.jsx)(o,{children:`Full name`}),(0,_.jsx)(p,{placeholder:`Jane Doe`})]}),play:async({canvasElement:e})=>{let t=S(e);await v(t.getByRole(`textbox`,{name:`Full name`})).toBeRequired(),await v(t.getByText(`*`)).toHaveAttribute(`aria-hidden`,`true`)}},E={args:{invalid:!0},render:e=>(0,_.jsxs)(h,{...e,children:[(0,_.jsx)(o,{children:`Email`}),(0,_.jsx)(p,{type:`email`,defaultValue:`not-an-email`}),(0,_.jsx)(l.Error,{errors:[{message:`Enter a valid email address.`}]})]}),play:async({canvasElement:e})=>{let t=S(e),n=t.getByRole(`textbox`,{name:`Email`}),r=t.getByRole(`alert`);await v(n).toHaveAttribute(`aria-invalid`,`true`),await v(n).toHaveAttribute(`aria-describedby`,v.stringContaining(r.id)),await v(e.querySelector(`[data-slot=field][data-invalid="true"]`)).not.toBeNull()}},D={args:{disabled:!0},render:e=>(0,_.jsxs)(h,{...e,children:[(0,_.jsx)(o,{children:`Agency`}),(0,_.jsx)(p,{defaultValue:`Acme Insurance`})]}),play:async({canvasElement:e})=>{let t=S(e);await v(t.getByRole(`textbox`,{name:`Agency`})).toBeDisabled()}},O={args:{readOnly:!0},render:e=>(0,_.jsxs)(h,{...e,children:[(0,_.jsx)(o,{children:`Policy number`}),(0,_.jsx)(p,{defaultValue:`POL-2049-118`}),(0,_.jsx)(l.Description,{children:`Assigned by the carrier; contact support to change it.`})]}),play:async({canvasElement:e})=>{let t=S(e).getByRole(`textbox`,{name:`Policy number`});await v(t).toHaveAttribute(`readonly`),await v(t).not.toBeDisabled()}},k={render:e=>(0,_.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,_.jsxs)(h,{...e,children:[(0,_.jsx)(o,{children:`Website`}),(0,_.jsx)(p,{type:`url`,size:`lg`,className:`max-w-xs`,"aria-describedby":`website-hint`}),(0,_.jsx)(l.Description,{children:`Include the protocol.`})]}),(0,_.jsx)(`p`,{id:`website-hint`,className:`text-sm`,children:`Shown on your public profile.`})]}),play:async({canvasElement:e})=>{let t=S(e).getByRole(`textbox`,{name:`Website`});await v(t).toHaveAccessibleDescription(`Include the protocol. Shown on your public profile.`),await v(t).toHaveAttribute(`data-size`,`lg`),await v(t).toHaveClass(`max-w-xs`)}},A=({inputProps:e,errors:t,children:n})=>{let r=(0,g.use)(d),i=(0,g.use)(c);return(0,_.jsx)(d,{value:{...r,...e},children:(0,_.jsx)(c,{value:i&&{...i,errors:t},children:n})})},j=y(),M={render:()=>{let[e,t]=(0,g.useState)(``),[n,r]=(0,g.useState)(!1),i=n&&!e?[{message:`Required`}]:void 0;return(0,_.jsx)(h,{invalid:!!i,required:!0,children:(0,_.jsxs)(A,{inputProps:{name:`email`,value:e,onChange:e=>t(e.target.value),onBlur:()=>r(!0)},errors:i,children:[(0,_.jsx)(o,{children:`Email`}),(0,_.jsx)(p,{type:`email`,onChange:j}),(0,_.jsx)(l.Error,{})]})})},play:async({canvasElement:e})=>{let t=S(e),n=t.getByRole(`textbox`,{name:`Email`});await v(n).toHaveAttribute(`name`,`email`),await v(t.queryByRole(`alert`)).toBeNull(),await b.click(n),await b.tab(),await v(await t.findByRole(`alert`)).toHaveTextContent(`Required`),await v(n).toHaveAttribute(`aria-invalid`,`true`),await b.type(n,`jane@example.com`),await v(n).toHaveValue(`jane@example.com`),await v(j).toHaveBeenCalled(),await x(()=>v(t.queryByRole(`alert`)).toBeNull())}},N=[`Default`,`Required`,`Invalid`,`Disabled`,`ReadOnly`,`OwnPropsWin`,`ControlledFromContext`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	render: args => (
		<FieldText {...args}>
			<Label>Email</Label>
			<Input type="email" placeholder="you@example.com" />
			<Field.Description>We only use this to send policy documents.</Field.Description>
		</FieldText>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Email' });

		await expect(input).toHaveAttribute('data-slot', 'input');
		await expect(input).toHaveAccessibleDescription('We only use this to send policy documents.');
		await expect(input).not.toHaveAttribute('aria-invalid');
	}
}`,...w.parameters?.docs?.source},description:{story:`The composition consumers write: a label, the design system's \`Input\` and
helper text. The label points at the input and the input is described by the
text, all through context.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
	args: {
		required: true
	},
	render: args => (
		<FieldText {...args}>
			<Label>Full name</Label>
			<Input placeholder="Jane Doe" />
		</FieldText>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('textbox', { name: 'Full name' })).toBeRequired();
		await expect(canvas.getByText('*')).toHaveAttribute('aria-hidden', 'true');
	}
}`,...T.parameters?.docs?.source},description:{story:"`required` on the field reaches both the label's asterisk and the input's\n`required` attribute.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	args: {
		invalid: true
	},
	render: args => (
		<FieldText {...args}>
			<Label>Email</Label>
			<Input type="email" defaultValue="not-an-email" />
			<Field.Error errors={[{ message: 'Enter a valid email address.' }]} />
		</FieldText>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Email' });
		const alert = canvas.getByRole('alert');

		await expect(input).toHaveAttribute('aria-invalid', 'true');
		await expect(input).toHaveAttribute('aria-describedby', expect.stringContaining(alert.id));
		await expect(
			canvasElement.querySelector('[data-slot=field][data-invalid="true"]')
		).not.toBeNull();
	}
}`,...E.parameters?.docs?.source},description:{story:"`invalid` on the field sets `aria-invalid` on the input, which drives its\ndestructive border, and the error is announced with the input.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
	args: {
		disabled: true
	},
	render: args => (
		<FieldText {...args}>
			<Label>Agency</Label>
			<Input defaultValue="Acme Insurance" />
		</FieldText>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('textbox', { name: 'Agency' })).toBeDisabled();
	}
}`,...D.parameters?.docs?.source},description:{story:"`disabled` on the field disables the input through context.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
	args: {
		readOnly: true
	},
	render: args => (
		<FieldText {...args}>
			<Label>Policy number</Label>
			<Input defaultValue="POL-2049-118" />
			<Field.Description>Assigned by the carrier; contact support to change it.</Field.Description>
		</FieldText>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Policy number' });

		await expect(input).toHaveAttribute('readonly');
		await expect(input).not.toBeDisabled();
	}
}`,...O.parameters?.docs?.source},description:{story:"`readOnly` on the field reaches the input through context. The value stays\nfocusable, copyable and submitted, and the input looks like any other.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
	render: args => (
		<div className="flex flex-col gap-2">
			<FieldText {...args}>
				<Label>Website</Label>
				<Input type="url" size="lg" className="max-w-xs" aria-describedby="website-hint" />
				<Field.Description>Include the protocol.</Field.Description>
			</FieldText>
			<p id="website-hint" className="text-sm">
				Shown on your public profile.
			</p>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Website' });

		await expect(input).toHaveAccessibleDescription(
			'Include the protocol. Shown on your public profile.'
		);
		await expect(input).toHaveAttribute('data-size', 'lg');
		await expect(input).toHaveClass('max-w-xs');
	}
}`,...k.parameters?.docs?.source},description:{story:"The context is a default, never an override: an extra `aria-describedby` is\nconcatenated with the field's ids, `className` is merged and `size` passes\nthrough untouched.",...k.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [value, setValue] = useState('');
		const [touched, setTouched] = useState(false);

		const errors = touched && !value ? [{ message: 'Required' }] : undefined;

		return (
			<FieldText invalid={!!errors} required>
				<ContextExtension
					inputProps={{
						name: 'email',
						value,
						onChange: event => setValue(event.target.value),
						onBlur: () => setTouched(true)
					}}
					errors={errors}>
					<Label>Email</Label>
					<Input type="email" onChange={onOwnChange} />
					<Field.Error />
				</ContextExtension>
			</FieldText>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Email' });

		await expect(input).toHaveAttribute('name', 'email');
		await expect(canvas.queryByRole('alert')).toBeNull();

		await userEvent.click(input);
		await userEvent.tab();

		await expect(await canvas.findByRole('alert')).toHaveTextContent('Required');
		await expect(input).toHaveAttribute('aria-invalid', 'true');

		await userEvent.type(input, 'jane@example.com');

		await expect(input).toHaveValue('jane@example.com');
		await expect(onOwnChange).toHaveBeenCalled();
		await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());
	}
}`,...M.parameters?.docs?.source},description:{story:"The contexts are an extension point: a provider nested in the field adds\n`name`, `value`, `onChange` and `onBlur` to `InputContext`, so a bare\n`<Input />` becomes controlled, and the errors to `FieldContext`, so a bare\n`<Field.Error />` renders them — here with `useState` and no form library.\nThe input's own `onChange` still runs, chained after the provider's.",...M.parameters?.docs?.description}}}})))()}P();export{M as ControlledFromContext,w as Default,D as Disabled,E as Invalid,k as OwnPropsWin,O as ReadOnly,T as Required,N as __namedExportsOrder,C as default};