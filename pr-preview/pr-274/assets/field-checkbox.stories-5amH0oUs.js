import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-Bwvn7AEw.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{r as i,t as a}from"./label-BqC2M7-i.js";import{n as o,t as s}from"./field-xtHOw4Qw.js";import{n as c,t as l}from"./checkbox-BCCaxMD9.js";import{n as u,t as d}from"./field-checkbox-BrMGhL9R.js";var f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{n(),u(),c(),o(),i(),f=r(),t(),{expect:p,userEvent:m,within:h}=__STORYBOOK_MODULE_TEST__,g={title:`Components/FieldCheckbox`,component:d,tags:[`autodocs`],decorators:[e=>(0,f.jsx)(`div`,{className:`w-120 max-w-full`,children:(0,f.jsx)(e,{})})],argTypes:{invalid:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`},required:{control:`boolean`}},args:{invalid:!1,disabled:!1,readOnly:!1,required:!1},parameters:{docs:{description:{component:"FieldCheckbox is a `Field.Root` for a checkbox. It provides\n`CheckboxContext`, so the `Checkbox` inside associates itself with the label\nand the messages and takes `invalid`, `required`, `disabled` and `readOnly`\nfrom the field — no `id`, `htmlFor` or `aria-describedby` written by hand.\nThe box comes first and its label beside it, as in the design.\n\nIt knows nothing about form libraries, and its contexts compose: a provider\nnested inside it can extend `CheckboxContext` with `checked`,\n`onCheckedChange`, `onBlur` and `name`, and `FieldContext` with the errors."}}}},_=[`!dev`,`!autodocs`,`!manifest`],v={render:e=>(0,f.jsxs)(d,{...e,children:[(0,f.jsx)(l,{}),(0,f.jsx)(a,{children:`Send me the carrier newsletter`})]})},y={tags:_,render:()=>(0,f.jsxs)(d,{children:[(0,f.jsx)(l,{}),(0,f.jsx)(a,{children:`Send me the carrier newsletter`})]}),play:async({canvasElement:e})=>{let t=h(e),n=t.getByRole(`checkbox`,{name:`Send me the carrier newsletter`});await p(n).toHaveAttribute(`data-slot`,`checkbox`),await p(n).not.toBeChecked(),await m.click(t.getByText(`Send me the carrier newsletter`)),await p(n).toBeChecked()}},b={render:e=>(0,f.jsxs)(d,{...e,children:[(0,f.jsx)(l,{}),(0,f.jsxs)(s.Content,{children:[(0,f.jsx)(a,{children:`Email notifications`}),(0,f.jsx)(s.Description,{children:`Get an email when a carrier returns a quote.`})]})]}),play:async({canvasElement:e})=>{let t=h(e);await p(t.getByRole(`checkbox`,{name:`Email notifications`})).toHaveAccessibleDescription(`Get an email when a carrier returns a quote.`)}},x={tags:_,render:()=>(0,f.jsxs)(d,{children:[(0,f.jsx)(l,{}),(0,f.jsxs)(s.Content,{children:[(0,f.jsx)(a,{children:`Email notifications for every quote a carrier returns on this agency`}),(0,f.jsx)(s.Description,{children:`Get an email when a carrier returns a quote.`})]})]}),play:async({canvasElement:e})=>{let t=h(e),n=e.querySelector(`[data-slot=field]`).getBoundingClientRect(),r=t.getByRole(`checkbox`).getBoundingClientRect(),i=t.getByText(/^Email notifications/).closest(`label`).getBoundingClientRect(),a=t.getByText(`Get an email when a carrier returns a quote.`).getBoundingClientRect();await p([r.width,r.height]).toEqual([16,16]),await p([r.left-n.left,r.top-n.top]).toEqual([4,4]),await p(i.left-n.left).toBe(36),await p(i.height).toBeGreaterThan(24),await p(a.top).toBe(i.bottom)}},S={tags:_,render:()=>(0,f.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,f.jsxs)(d,{invalid:!0,children:[(0,f.jsx)(l,{}),(0,f.jsxs)(s.Content,{children:[(0,f.jsx)(a,{children:`Carrier terms`}),(0,f.jsx)(s.Description,{children:`We email you a copy.`}),(0,f.jsx)(s.Error,{errors:[{message:`Accept the carrier terms.`}]})]})]}),(0,f.jsxs)(d,{invalid:!0,children:[(0,f.jsx)(l,{}),(0,f.jsxs)(s.Content,{children:[(0,f.jsx)(a,{children:`Privacy policy`}),(0,f.jsx)(s.Error,{errors:[{message:`Accept the privacy policy.`}]})]})]})]}),play:async({canvasElement:e})=>{let t=h(e),n=e=>t.getByText(e).getBoundingClientRect(),r=e=>t.getByText(e).closest(`label`).getBoundingClientRect();await p(n(`We email you a copy.`).top).toBe(r(`Carrier terms`).bottom),await p(n(`Accept the carrier terms.`).top).toBe(n(`We email you a copy.`).bottom),await p(n(`Accept the privacy policy.`).top).toBe(r(`Privacy policy`).bottom)}},C={render:e=>(0,f.jsxs)(d,{...e,children:[(0,f.jsx)(l,{}),(0,f.jsxs)(s.Content,{children:[(0,f.jsx)(s.Label,{optional:!0,tooltip:`Sent once a month, never shared.`,children:`Carrier newsletter`}),(0,f.jsx)(s.Description,{children:`News from the carriers you work with.`})]})]}),play:async({canvasElement:e})=>{let t=h(e);await p(t.getByRole(`checkbox`)).toHaveAccessibleName(`Carrier newsletter (optional)`),await p(t.getByRole(`button`,{name:`More information Carrier newsletter (optional)`}).closest(`label`)).toBeNull()}},w={tags:_,render:C.render,play:async({canvasElement:e})=>{let t=h(e);await m.click(t.getByRole(`button`,{name:`More information Carrier newsletter (optional)`})),await p(t.getByRole(`checkbox`)).not.toBeChecked()}},T={args:{required:!0},render:e=>(0,f.jsxs)(d,{...e,children:[(0,f.jsx)(l,{}),(0,f.jsx)(a,{children:`I accept the carrier terms`})]}),play:async({canvasElement:e})=>{let t=h(e);await p(t.getByRole(`checkbox`,{name:/I accept the carrier terms/})).toBeRequired()}},E={args:{invalid:!0,required:!0},render:e=>(0,f.jsxs)(d,{...e,children:[(0,f.jsx)(l,{}),(0,f.jsxs)(s.Content,{children:[(0,f.jsx)(a,{children:`I accept the carrier terms`}),(0,f.jsx)(s.Error,{errors:[{message:`Accept the terms to send the request.`}]})]})]}),play:async({canvasElement:e})=>{let t=h(e).getByRole(`checkbox`,{name:/I accept the carrier terms/});await p(t).toHaveAttribute(`aria-invalid`,`true`),await p(t).toHaveAccessibleDescription(`Accept the terms to send the request.`)}},D={args:{disabled:!0},render:e=>(0,f.jsxs)(d,{...e,children:[(0,f.jsx)(l,{defaultChecked:!0}),(0,f.jsx)(a,{children:`Quote alerts by text`})]}),play:async({canvasElement:e})=>{let t=h(e);await p(t.getByRole(`checkbox`,{name:`Quote alerts by text`})).toBeDisabled()}},O={args:{readOnly:!0},render:e=>(0,f.jsxs)(d,{...e,children:[(0,f.jsx)(l,{defaultChecked:!0}),(0,f.jsx)(a,{children:`Instant appointments`})]}),play:async({canvasElement:e})=>{let t=h(e).getByRole(`checkbox`,{name:`Instant appointments`});await p(t).toHaveAttribute(`aria-readonly`,`true`),await p(t).not.toBeDisabled(),await p(t).toBeChecked()}},k={tags:_,render:()=>(0,f.jsxs)(d,{readOnly:!0,children:[(0,f.jsx)(l,{defaultChecked:!0}),(0,f.jsx)(a,{children:`Instant appointments`})]}),play:async({canvasElement:e})=>{let t=h(e),n=t.getByRole(`checkbox`,{name:`Instant appointments`});await m.click(n),await p(n).toBeChecked(),await m.click(t.getByText(`Instant appointments`)),await p(n).toBeChecked(),await m.keyboard(` `),await p(n).toHaveFocus(),await p(n).toBeChecked()}},A={tags:_,render:()=>(0,f.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,f.jsxs)(d,{children:[(0,f.jsx)(l,{"aria-describedby":`news-hint`,disabled:!0}),(0,f.jsxs)(s.Content,{children:[(0,f.jsx)(a,{children:`Carrier news`}),(0,f.jsx)(s.Description,{children:`Shown on the home page.`})]})]}),(0,f.jsx)(`p`,{id:`news-hint`,className:`text-sm`,children:`You can change it later.`})]}),play:async({canvasElement:e})=>{let t=h(e).getByRole(`checkbox`,{name:`Carrier news`});await p(t).toHaveAccessibleDescription(`Shown on the home page. You can change it later.`),await p(t).toBeDisabled()}},j=[`Default`,`LabelToggles`,`WithDescription`,`MatchesTheDesign`,`ErrorFlushUnderTheText`,`WithTooltip`,`TooltipDoesNotToggle`,`Required`,`Invalid`,`Disabled`,`ReadOnly`,`ReadOnlyIgnoresInput`,`OwnPropsWin`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
	render: args => (
		<FieldCheckbox {...args}>
			<Checkbox />
			<Label>Send me the carrier newsletter</Label>
		</FieldCheckbox>
	)
}`,...v.parameters?.docs?.source},description:{story:`The composition consumers write: the design system's \`Checkbox\` and a
label after it. The label names the box through context, and clicking it
toggles the box like clicking the box itself.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => (
		<FieldCheckbox>
			<Checkbox />
			<Label>Send me the carrier newsletter</Label>
		</FieldCheckbox>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const box = canvas.getByRole('checkbox', { name: 'Send me the carrier newsletter' });

		await expect(box).toHaveAttribute('data-slot', 'checkbox');
		await expect(box).not.toBeChecked();

		await userEvent.click(canvas.getByText('Send me the carrier newsletter'));

		await expect(box).toBeChecked();
	}
}`,...y.parameters?.docs?.source},description:{story:`Clicking the label toggles the box, which the label names.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	render: args => (
		<FieldCheckbox {...args}>
			<Checkbox />
			<Field.Content>
				<Label>Email notifications</Label>
				<Field.Description>Get an email when a carrier returns a quote.</Field.Description>
			</Field.Content>
		</FieldCheckbox>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(
			canvas.getByRole('checkbox', { name: 'Email notifications' })
		).toHaveAccessibleDescription('Get an email when a carrier returns a quote.');
	}
}`,...b.parameters?.docs?.source},description:{story:`A \`Field.Content\` keeps the label and its description together beside the
box, and the description is announced with it. The box stays on the
label's first line however long the text below.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => (
		<FieldCheckbox>
			<Checkbox />
			<Field.Content>
				<Label>Email notifications for every quote a carrier returns on this agency</Label>
				<Field.Description>Get an email when a carrier returns a quote.</Field.Description>
			</Field.Content>
		</FieldCheckbox>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const root = canvasElement.querySelector('[data-slot=field]')!.getBoundingClientRect();
		const box = canvas.getByRole('checkbox').getBoundingClientRect();
		const label = canvas
			.getByText(/^Email notifications/)
			.closest('label')!
			.getBoundingClientRect();
		const description = canvas
			.getByText('Get an email when a carrier returns a quote.')
			.getBoundingClientRect();

		await expect([box.width, box.height]).toEqual([16, 16]);
		await expect([box.left - root.left, box.top - root.top]).toEqual([4, 4]);
		await expect(label.left - root.left).toBe(36);
		await expect(label.height).toBeGreaterThan(24);
		await expect(description.top).toBe(label.bottom);
	}
}`,...x.parameters?.docs?.source},description:{story:`Figma's geometry: the 16px box centred in a 24px slot, the label 12px after
it, and the description flush under the label.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => (
		<div className="flex flex-col gap-4">
			<FieldCheckbox invalid>
				<Checkbox />
				<Field.Content>
					<Label>Carrier terms</Label>
					<Field.Description>We email you a copy.</Field.Description>
					<Field.Error errors={[{ message: 'Accept the carrier terms.' }]} />
				</Field.Content>
			</FieldCheckbox>
			<FieldCheckbox invalid>
				<Checkbox />
				<Field.Content>
					<Label>Privacy policy</Label>
					<Field.Error errors={[{ message: 'Accept the privacy policy.' }]} />
				</Field.Content>
			</FieldCheckbox>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const rect = (text: string) => canvas.getByText(text).getBoundingClientRect();
		const label = (text: string) =>
			canvas.getByText(text).closest('label')!.getBoundingClientRect();

		await expect(rect('We email you a copy.').top).toBe(label('Carrier terms').bottom);
		await expect(rect('Accept the carrier terms.').top).toBe(rect('We email you a copy.').bottom);
		await expect(rect('Accept the privacy policy.').top).toBe(label('Privacy policy').bottom);
	}
}`,...S.parameters?.docs?.source},description:{story:`The label, its description and its error read as one block: each sits flush
under the one before it, with or without a description.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	render: args => (
		<FieldCheckbox {...args}>
			<Checkbox />
			<Field.Content>
				<Field.Label optional tooltip="Sent once a month, never shared.">
					Carrier newsletter
				</Field.Label>
				<Field.Description>News from the carriers you work with.</Field.Description>
			</Field.Content>
		</FieldCheckbox>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('checkbox')).toHaveAccessibleName(
			'Carrier newsletter (optional)'
		);
		await expect(
			canvas
				.getByRole('button', { name: 'More information Carrier newsletter (optional)' })
				.closest('label')
		).toBeNull();
	}
}`,...C.parameters?.docs?.source},description:{story:"`Field.Label` takes `optional` and a `tooltip` here as in any field. The\ninfo button sits beside the label, outside it, so it has its own name and\nopening the hint never toggles the box.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: WithTooltip.render,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await userEvent.click(
			canvas.getByRole('button', { name: 'More information Carrier newsletter (optional)' })
		);

		await expect(canvas.getByRole('checkbox')).not.toBeChecked();
	}
}`,...w.parameters?.docs?.source},description:{story:`Opening the hint leaves the box as it was.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
	args: {
		required: true
	},
	render: args => (
		<FieldCheckbox {...args}>
			<Checkbox />
			<Label>I accept the carrier terms</Label>
		</FieldCheckbox>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(
			canvas.getByRole('checkbox', { name: /I accept the carrier terms/ })
		).toBeRequired();
	}
}`,...T.parameters?.docs?.source},description:{story:"`required` on the field reaches both the label's asterisk and the box's\n`required`.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	args: {
		invalid: true,
		required: true
	},
	render: args => (
		<FieldCheckbox {...args}>
			<Checkbox />
			<Field.Content>
				<Label>I accept the carrier terms</Label>
				<Field.Error errors={[{ message: 'Accept the terms to send the request.' }]} />
			</Field.Content>
		</FieldCheckbox>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const box = canvas.getByRole('checkbox', { name: /I accept the carrier terms/ });

		await expect(box).toHaveAttribute('aria-invalid', 'true');
		await expect(box).toHaveAccessibleDescription('Accept the terms to send the request.');
	}
}`,...E.parameters?.docs?.source},description:{story:"`invalid` paints the box in the destructive tone and `Field.Error` shows the\nmessage under the label; the box announces both.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
	args: {
		disabled: true
	},
	render: args => (
		<FieldCheckbox {...args}>
			<Checkbox defaultChecked />
			<Label>Quote alerts by text</Label>
		</FieldCheckbox>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('checkbox', { name: 'Quote alerts by text' })).toBeDisabled();
	}
}`,...D.parameters?.docs?.source},description:{story:"`disabled` on the field disables the box through context.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
	args: {
		readOnly: true
	},
	render: args => (
		<FieldCheckbox {...args}>
			<Checkbox defaultChecked />
			<Label>Instant appointments</Label>
		</FieldCheckbox>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const box = canvas.getByRole('checkbox', { name: 'Instant appointments' });

		await expect(box).toHaveAttribute('aria-readonly', 'true');
		await expect(box).not.toBeDisabled();
		await expect(box).toBeChecked();
	}
}`,...O.parameters?.docs?.source},description:{story:"`readOnly` on the field keeps the box focusable and announced as read-only,\nbut neither a click on it or its label nor Space toggles it.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => (
		<FieldCheckbox readOnly>
			<Checkbox defaultChecked />
			<Label>Instant appointments</Label>
		</FieldCheckbox>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const box = canvas.getByRole('checkbox', { name: 'Instant appointments' });

		await userEvent.click(box);
		await expect(box).toBeChecked();

		await userEvent.click(canvas.getByText('Instant appointments'));
		await expect(box).toBeChecked();

		await userEvent.keyboard(' ');
		await expect(box).toHaveFocus();
		await expect(box).toBeChecked();
	}
}`,...k.parameters?.docs?.source},description:{story:`A click on the box or its label, or Space, leaves a read-only box as it was.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => (
		<div className="flex flex-col gap-2">
			<FieldCheckbox>
				<Checkbox aria-describedby="news-hint" disabled />
				<Field.Content>
					<Label>Carrier news</Label>
					<Field.Description>Shown on the home page.</Field.Description>
				</Field.Content>
			</FieldCheckbox>
			<p id="news-hint" className="text-sm">
				You can change it later.
			</p>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const box = canvas.getByRole('checkbox', { name: 'Carrier news' });

		await expect(box).toHaveAccessibleDescription(
			'Shown on the home page. You can change it later.'
		);
		await expect(box).toBeDisabled();
	}
}`,...A.parameters?.docs?.source},description:{story:"The context is a default, never an override: an extra `aria-describedby` is\nconcatenated with the field's ids, and a `disabled` on the box wins over the\nfield's.",...A.parameters?.docs?.description}}}})))()}M();export{v as Default,D as Disabled,S as ErrorFlushUnderTheText,E as Invalid,y as LabelToggles,x as MatchesTheDesign,A as OwnPropsWin,O as ReadOnly,k as ReadOnlyIgnoresInput,T as Required,w as TooltipDoesNotToggle,b as WithDescription,C as WithTooltip,j as __namedExportsOrder,g as default};