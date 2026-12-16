import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-C_kWMgO1.js";import{n,t as r}from"./runtime-Bwvn7AEw.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{r as a,t as o}from"./label-BqC2M7-i.js";import{n as s,o as c,t as l}from"./field-xtHOw4Qw.js";import{i as u,n as d,r as f,t as p}from"./textarea-LnEgafUA.js";import{n as m,t as h}from"./field-textarea-DNq7tab0.js";var g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{r(),g=t(),m(),s(),a(),d(),u(),_=i(),n(),{expect:v,fn:y,userEvent:b,waitFor:x,within:S}=__STORYBOOK_MODULE_TEST__,C={title:`Components/FieldTextArea`,component:h,tags:[`autodocs`],argTypes:{invalid:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`},required:{control:`boolean`}},args:{invalid:!1,disabled:!1,readOnly:!1,required:!1},decorators:[e=>(0,_.jsx)(`div`,{style:{maxWidth:`28rem`},children:(0,_.jsx)(e,{})})],parameters:{docs:{description:{component:"FieldTextArea is a `Field.Root` for a multi-line text control. It provides\n`TextAreaContext`, so the `TextArea` inside associates itself with the label\nand the messages and takes `invalid`, `required`, `disabled` and `readOnly`\nfrom the field — no `id`, `htmlFor`, `aria-describedby` or `aria-invalid`\nwritten by hand.\n\nIt knows nothing about form libraries, and its contexts compose: a provider\nnested inside it can extend `TextAreaContext` with `value`, `onChange`,\n`onBlur` and `name`, and `FieldContext` with the errors, as the last story\nshows."}}}},w={render:e=>(0,_.jsxs)(h,{...e,children:[(0,_.jsx)(o,{children:`Notes`}),(0,_.jsx)(p,{placeholder:`Anything the underwriter should know`}),(0,_.jsx)(l.Description,{children:`Shared with the carrier along with the request.`})]}),play:async({canvasElement:e})=>{let t=S(e).getByRole(`textbox`,{name:`Notes`});await v(t).toHaveAttribute(`data-slot`,`textarea`),await v(t).toHaveAccessibleDescription(`Shared with the carrier along with the request.`),await v(t).not.toHaveAttribute(`aria-invalid`)}},T={args:{required:!0},render:e=>(0,_.jsxs)(h,{...e,children:[(0,_.jsx)(o,{children:`Reason`}),(0,_.jsx)(p,{placeholder:`Tell us in your own words`})]}),play:async({canvasElement:e})=>{let t=S(e);await v(t.getByRole(`textbox`,{name:`Reason`})).toBeRequired(),await v(t.getByText(`*`)).toHaveAttribute(`aria-hidden`,`true`)}},E={args:{invalid:!0},render:e=>(0,_.jsxs)(h,{...e,children:[(0,_.jsx)(o,{children:`Reason`}),(0,_.jsx)(p,{defaultValue:`n/a`}),(0,_.jsx)(l.Error,{errors:[{message:`Tell us why you are cancelling.`}]})]}),play:async({canvasElement:e})=>{let t=S(e),n=t.getByRole(`textbox`,{name:`Reason`}),r=t.getByRole(`alert`);await v(n).toHaveAttribute(`aria-invalid`,`true`),await v(n).toHaveAttribute(`aria-describedby`,v.stringContaining(r.id)),await v(e.querySelector(`[data-slot=field][data-invalid="true"]`)).not.toBeNull()}},D={args:{disabled:!0},render:e=>(0,_.jsxs)(h,{...e,children:[(0,_.jsx)(o,{children:`Notes`}),(0,_.jsx)(p,{defaultValue:`Locked once the request is submitted.`})]}),play:async({canvasElement:e})=>{let t=S(e);await v(t.getByRole(`textbox`,{name:`Notes`})).toBeDisabled()}},O={args:{readOnly:!0},render:e=>(0,_.jsxs)(h,{...e,children:[(0,_.jsx)(o,{children:`Underwriter notes`}),(0,_.jsx)(p,{defaultValue:`Approved subject to a roof inspection.`}),(0,_.jsx)(l.Description,{children:`Written by the carrier; contact them to change it.`})]}),play:async({canvasElement:e})=>{let t=S(e).getByRole(`textbox`,{name:`Underwriter notes`});await v(t).toHaveAttribute(`readonly`),await v(t).not.toBeDisabled()}},k={render:e=>(0,_.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,_.jsxs)(h,{...e,children:[(0,_.jsx)(o,{children:`Message`}),(0,_.jsx)(p,{size:`lg`,className:`max-h-60`,"aria-describedby":`message-hint`}),(0,_.jsx)(l.Description,{children:`Sent to the agent as written.`})]}),(0,_.jsx)(`p`,{id:`message-hint`,className:`text-sm text-text-input-placeholder`,children:`Markdown is not rendered.`})]}),play:async({canvasElement:e})=>{let t=S(e).getByRole(`textbox`,{name:`Message`});await v(t).toHaveAccessibleDescription(`Sent to the agent as written. Markdown is not rendered.`),await v(t).toHaveAttribute(`data-size`,`lg`),await v(t).toHaveClass(`max-h-60`)}},A={render:e=>(0,_.jsxs)(h,{...e,children:[(0,_.jsx)(o,{optional:!0,children:`Notes`}),(0,_.jsx)(p,{limit:500,placeholder:`Placeholder`}),(0,_.jsx)(l.Description,{children:`Shared with the carrier along with the request, and kept on the policy file for audits.`})]}),play:async({canvasElement:e})=>{let t=S(e),n=t.getByRole(`textbox`,{name:/Notes/}),r=e.querySelector(`[data-slot=textarea-counter]`),i=t.getByText(/Shared with the carrier/),a=e.querySelector(`[data-slot=textarea-root]`).getBoundingClientRect(),o=r.getBoundingClientRect(),s=i.getBoundingClientRect();await v(r).toHaveTextContent(`0/500`),await v(n).toHaveAccessibleDescription(`Shared with the carrier along with the request, and kept on the policy file for audits. 0 of 500 characters`),await v(o.bottom).toBeLessThan(a.bottom),await v(o.left).toBe(n.getBoundingClientRect().left),await v(s.top-a.bottom).toBe(8)}},j={args:{invalid:!0},render:e=>(0,_.jsxs)(h,{...e,children:[(0,_.jsx)(o,{children:`Notes`}),(0,_.jsx)(p,{limit:40,defaultValue:`Roof replaced in 2024 after hail damage, garage added.`}),(0,_.jsx)(l.Error,{errors:[{message:`Keep it brief`}]})]}),play:async({canvasElement:e})=>{let t=S(e),n=t.getByRole(`textbox`,{name:`Notes`}),r=e.querySelector(`[data-slot=textarea-counter]`),i=e.querySelector(`[data-slot=textarea-overflow] [data-over]`),a=t.getByRole(`alert`);await v(r).toHaveTextContent(`54/40`),await v(i.textContent).toBe(n.value.slice(40)),await v(getComputedStyle(i).color).toBe(getComputedStyle(a).color),await b.type(n,` More text.`),await v(r).toHaveTextContent(`65/40`)}},M={args:{invalid:!0,required:!0},render:e=>(0,_.jsxs)(h,{...e,children:[(0,_.jsx)(o,{children:`Reason`}),(0,_.jsx)(p,{limit:500}),(0,_.jsx)(l.Error,{errors:[{message:`This field is required`}]})]}),play:async({canvasElement:e})=>{let t=S(e),n=e.querySelector(`[data-slot=textarea-counter]`),r=t.getByRole(`alert`),i=e.querySelector(`[data-slot=textarea-root]`);await v(r.getBoundingClientRect().top).toBeGreaterThan(i.getBoundingClientRect().bottom),await v(getComputedStyle(n).color).toBe(getComputedStyle(r).color),await v(getComputedStyle(i).borderColor).toBe(getComputedStyle(r).color)}},N=({textAreaProps:e,errors:t,children:n})=>{let r=(0,g.use)(f),i=(0,g.use)(c);return(0,_.jsx)(f,{value:{...r,...e},children:(0,_.jsx)(c,{value:i&&{...i,errors:t},children:n})})},P=y(),F={render:()=>{let[e,t]=(0,g.useState)(``),[n,r]=(0,g.useState)(!1),i=n&&!e?[{message:`Required`}]:void 0;return(0,_.jsx)(h,{invalid:!!i,required:!0,children:(0,_.jsxs)(N,{textAreaProps:{name:`notes`,value:e,onChange:e=>t(e.target.value),onBlur:()=>r(!0)},errors:i,children:[(0,_.jsx)(o,{children:`Notes`}),(0,_.jsx)(p,{onChange:P}),(0,_.jsx)(l.Error,{})]})})},play:async({canvasElement:e})=>{let t=S(e),n=t.getByRole(`textbox`,{name:`Notes`});await v(n).toHaveAttribute(`name`,`notes`),await v(t.queryByRole(`alert`)).toBeNull(),await b.click(n),await b.tab(),await v(await t.findByRole(`alert`)).toHaveTextContent(`Required`),await v(n).toHaveAttribute(`aria-invalid`,`true`),await b.type(n,`Roof replaced in 2024.`),await v(n).toHaveValue(`Roof replaced in 2024.`),await v(P).toHaveBeenCalled(),await x(()=>v(t.queryByRole(`alert`)).toBeNull())}},I=[`Default`,`Required`,`Invalid`,`Disabled`,`ReadOnly`,`OwnPropsWin`,`WithCounter`,`OverLimit`,`InvalidWithCounter`,`ControlledFromContext`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	render: args => (
		<FieldTextArea {...args}>
			<Label>Notes</Label>
			<TextArea placeholder="Anything the underwriter should know" />
			<Field.Description>Shared with the carrier along with the request.</Field.Description>
		</FieldTextArea>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const textarea = canvas.getByRole('textbox', { name: 'Notes' });

		await expect(textarea).toHaveAttribute('data-slot', 'textarea');
		await expect(textarea).toHaveAccessibleDescription(
			'Shared with the carrier along with the request.'
		);
		await expect(textarea).not.toHaveAttribute('aria-invalid');
	}
}`,...w.parameters?.docs?.source},description:{story:`The composition consumers write: a label, the design system's \`TextArea\` and
helper text. The label points at the control and the control is described
by the text, all through context.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
	args: {
		required: true
	},
	render: args => (
		<FieldTextArea {...args}>
			<Label>Reason</Label>
			<TextArea placeholder="Tell us in your own words" />
		</FieldTextArea>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('textbox', { name: 'Reason' })).toBeRequired();
		await expect(canvas.getByText('*')).toHaveAttribute('aria-hidden', 'true');
	}
}`,...T.parameters?.docs?.source},description:{story:"`required` on the field reaches both the label's asterisk and the control's\n`required` attribute.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	args: {
		invalid: true
	},
	render: args => (
		<FieldTextArea {...args}>
			<Label>Reason</Label>
			<TextArea defaultValue="n/a" />
			<Field.Error errors={[{ message: 'Tell us why you are cancelling.' }]} />
		</FieldTextArea>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const textarea = canvas.getByRole('textbox', { name: 'Reason' });
		const alert = canvas.getByRole('alert');

		await expect(textarea).toHaveAttribute('aria-invalid', 'true');
		await expect(textarea).toHaveAttribute('aria-describedby', expect.stringContaining(alert.id));
		await expect(
			canvasElement.querySelector('[data-slot=field][data-invalid="true"]')
		).not.toBeNull();
	}
}`,...E.parameters?.docs?.source},description:{story:"`invalid` on the field sets `aria-invalid` on the control, which drives its\ndestructive border, and the error is announced with the control.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
	args: {
		disabled: true
	},
	render: args => (
		<FieldTextArea {...args}>
			<Label>Notes</Label>
			<TextArea defaultValue="Locked once the request is submitted." />
		</FieldTextArea>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('textbox', { name: 'Notes' })).toBeDisabled();
	}
}`,...D.parameters?.docs?.source},description:{story:"`disabled` on the field disables the control through context.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
	args: {
		readOnly: true
	},
	render: args => (
		<FieldTextArea {...args}>
			<Label>Underwriter notes</Label>
			<TextArea defaultValue="Approved subject to a roof inspection." />
			<Field.Description>Written by the carrier; contact them to change it.</Field.Description>
		</FieldTextArea>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const textarea = canvas.getByRole('textbox', { name: 'Underwriter notes' });

		await expect(textarea).toHaveAttribute('readonly');
		await expect(textarea).not.toBeDisabled();
	}
}`,...O.parameters?.docs?.source},description:{story:`\`readOnly\` on the field reaches the control through context. The value
stays focusable, copyable and submitted, and the control looks like any
other.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
	render: args => (
		<div className="flex flex-col gap-2">
			<FieldTextArea {...args}>
				<Label>Message</Label>
				<TextArea size="lg" className="max-h-60" aria-describedby="message-hint" />
				<Field.Description>Sent to the agent as written.</Field.Description>
			</FieldTextArea>
			<p id="message-hint" className="text-sm text-text-input-placeholder">
				Markdown is not rendered.
			</p>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const textarea = canvas.getByRole('textbox', { name: 'Message' });

		await expect(textarea).toHaveAccessibleDescription(
			'Sent to the agent as written. Markdown is not rendered.'
		);
		await expect(textarea).toHaveAttribute('data-size', 'lg');
		await expect(textarea).toHaveClass('max-h-60');
	}
}`,...k.parameters?.docs?.source},description:{story:"The context is a default, never an override: an extra `aria-describedby` is\nconcatenated with the field's ids, `className` is merged and `size` passes\nthrough untouched.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
	render: args => (
		<FieldTextArea {...args}>
			<Label optional>Notes</Label>
			<TextArea limit={500} placeholder="Placeholder" />
			<Field.Description>
				Shared with the carrier along with the request, and kept on the policy file for audits.
			</Field.Description>
		</FieldTextArea>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const textarea = canvas.getByRole('textbox', { name: /Notes/ });
		const counter = canvasElement.querySelector('[data-slot=textarea-counter]')!;
		const description = canvas.getByText(/Shared with the carrier/);
		const frame = canvasElement.querySelector('[data-slot=textarea-root]')!.getBoundingClientRect();
		const count = counter.getBoundingClientRect();
		const help = description.getBoundingClientRect();

		await expect(counter).toHaveTextContent('0/500');
		await expect(textarea).toHaveAccessibleDescription(
			'Shared with the carrier along with the request, and kept on the policy file for audits. 0 of 500 characters'
		);
		await expect(count.bottom).toBeLessThan(frame.bottom);
		await expect(count.left).toBe(textarea.getBoundingClientRect().left);
		await expect(help.top - frame.bottom).toBe(8);
	}
}`,...A.parameters?.docs?.source},description:{story:`With a count, the count sits inside the box and the description keeps the
row under it, wrapping as in any field. A screen reader hears both.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
	args: { invalid: true },
	render: args => (
		<FieldTextArea {...args}>
			<Label>Notes</Label>
			<TextArea limit={40} defaultValue="Roof replaced in 2024 after hail damage, garage added." />
			<Field.Error errors={[{ message: 'Keep it brief' }]} />
		</FieldTextArea>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const textarea = canvas.getByRole('textbox', { name: 'Notes' });
		const counter = canvasElement.querySelector('[data-slot=textarea-counter]')!;
		const overText = canvasElement.querySelector('[data-slot=textarea-overflow] [data-over]')!;
		const alert = canvas.getByRole('alert');

		await expect(counter).toHaveTextContent('54/40');
		await expect(overText.textContent).toBe((textarea as HTMLTextAreaElement).value.slice(40));
		await expect(getComputedStyle(overText).color).toBe(getComputedStyle(alert).color);

		await userEvent.type(textarea, ' More text.');
		await expect(counter).toHaveTextContent('65/40');
	}
}`,...j.parameters?.docs?.source},description:{story:`Past the limit, as in Figma: the user keeps typing, the characters over the
limit and the count read destructive, and the form's validation shows its
error where the description goes.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	args: { invalid: true, required: true },
	render: args => (
		<FieldTextArea {...args}>
			<Label>Reason</Label>
			<TextArea limit={500} />
			<Field.Error errors={[{ message: 'This field is required' }]} />
		</FieldTextArea>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const counter = canvasElement.querySelector('[data-slot=textarea-counter]')!;
		const alert = canvas.getByRole('alert');

		const frame = canvasElement.querySelector('[data-slot=textarea-root]')!;

		await expect(alert.getBoundingClientRect().top).toBeGreaterThan(
			frame.getBoundingClientRect().bottom
		);
		await expect(getComputedStyle(counter).color).toBe(getComputedStyle(alert).color);
		await expect(getComputedStyle(frame).borderColor).toBe(getComputedStyle(alert).color);
	}
}`,...M.parameters?.docs?.source},description:{story:`An invalid field turns the box's border and the count inside it
destructive, and shows its error under the box.`,...M.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [value, setValue] = useState('');
		const [touched, setTouched] = useState(false);

		const errors = touched && !value ? [{ message: 'Required' }] : undefined;

		return (
			<FieldTextArea invalid={!!errors} required>
				<ContextExtension
					textAreaProps={{
						name: 'notes',
						value,
						onChange: event => setValue(event.target.value),
						onBlur: () => setTouched(true)
					}}
					errors={errors}>
					<Label>Notes</Label>
					<TextArea onChange={onOwnChange} />
					<Field.Error />
				</ContextExtension>
			</FieldTextArea>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const textarea = canvas.getByRole('textbox', { name: 'Notes' });

		await expect(textarea).toHaveAttribute('name', 'notes');
		await expect(canvas.queryByRole('alert')).toBeNull();

		await userEvent.click(textarea);
		await userEvent.tab();

		await expect(await canvas.findByRole('alert')).toHaveTextContent('Required');
		await expect(textarea).toHaveAttribute('aria-invalid', 'true');

		await userEvent.type(textarea, 'Roof replaced in 2024.');

		await expect(textarea).toHaveValue('Roof replaced in 2024.');
		await expect(onOwnChange).toHaveBeenCalled();
		await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());
	}
}`,...F.parameters?.docs?.source},description:{story:"The contexts are an extension point: a provider nested in the field adds\n`name`, `value`, `onChange` and `onBlur` to `TextAreaContext`, so a bare\n`<TextArea />` becomes controlled, and the errors to `FieldContext`, so a\nbare `<Field.Error />` renders them — here with `useState` and no form\nlibrary. The text area's own `onChange` still runs, chained after the\nprovider's.",...F.parameters?.docs?.description}}}})))()}L();export{F as ControlledFromContext,w as Default,D as Disabled,E as Invalid,M as InvalidWithCounter,j as OverLimit,k as OwnPropsWin,O as ReadOnly,T as Required,A as WithCounter,I as __namedExportsOrder,C as default};