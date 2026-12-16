import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-C_kWMgO1.js";import{n,t as r}from"./runtime-Bwvn7AEw.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{r as a,t as o}from"./label-BqC2M7-i.js";import{n as s,o as c,t as l}from"./field-xtHOw4Qw.js";import{i as u,n as d,r as f,t as p}from"./switch-D2szEaMp.js";import{n as m,t as h}from"./field-switch-eAWvwwNd.js";var g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{r(),g=t(),m(),s(),a(),d(),u(),_=i(),n(),{expect:v,fn:y,userEvent:b,within:x}=__STORYBOOK_MODULE_TEST__,S={title:`Components/FieldSwitch`,component:h,tags:[`autodocs`],decorators:[e=>(0,_.jsx)(`div`,{className:`w-120 max-w-full`,children:(0,_.jsx)(e,{})})],argTypes:{orientation:{control:`radio`,options:[`horizontal`,`vertical`],description:"Layout of the label and the toggle. `horizontal` (default) is one row, the toggle beside the text."},invalid:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`},required:{control:`boolean`}},args:{orientation:`horizontal`,invalid:!1,disabled:!1,readOnly:!1,required:!1},parameters:{docs:{description:{component:"FieldSwitch is a `Field.Root` for an on/off toggle. It provides\n`SwitchContext`, so the `Switch` inside associates itself with the label and\nthe messages and takes `invalid`, `required`, `disabled` and `readOnly` from\nthe field — no `id`, `htmlFor` or `aria-describedby` written by hand. It\ndefaults to one row, with the small toggle next to the text.\n\nIt knows nothing about form libraries, and its contexts compose: a provider\nnested inside it can extend `SwitchContext` with `checked`,\n`onCheckedChange`, `onBlur` and `name`, and `FieldContext` with the errors,\nwhich is how a form library binds it. For react-hook-form, use `FormSwitch`."}}}},C={render:e=>(0,_.jsxs)(h,{...e,children:[(0,_.jsx)(o,{children:`Auto-appointment requests`}),(0,_.jsx)(p,{})]}),play:async({canvasElement:e})=>{let t=x(e),n=t.getByRole(`switch`,{name:`Auto-appointment requests`});await v(n).toHaveAttribute(`data-slot`,`switch`),await v(n).toHaveAttribute(`data-size`,`sm`),await v(n).not.toBeChecked();let r=t.getByText(`Auto-appointment requests`).closest(`label`),i=n.getBoundingClientRect();await v([i.width,i.height]).toEqual([30,16]),await v(i.left-r.getBoundingClientRect().right).toBe(16),await b.click(t.getByText(`Auto-appointment requests`)),await v(n).toBeChecked()}},w={args:{required:!0},render:e=>(0,_.jsxs)(h,{...e,children:[(0,_.jsx)(o,{children:`Accept the carrier terms`}),(0,_.jsx)(p,{})]}),play:async({canvasElement:e})=>{let t=x(e);await v(t.getByRole(`switch`,{name:/Accept the carrier terms/})).toHaveAttribute(`aria-required`,`true`)}},T={args:{disabled:!0},render:e=>(0,_.jsxs)(h,{...e,children:[(0,_.jsx)(o,{children:`Quote alerts by text`}),(0,_.jsx)(p,{defaultChecked:!0})]}),play:async({canvasElement:e})=>{let t=x(e);await v(t.getByRole(`switch`,{name:`Quote alerts by text`})).toBeDisabled()}},E={args:{readOnly:!0},render:e=>(0,_.jsxs)(h,{...e,children:[(0,_.jsx)(o,{children:`Instant appointments`}),(0,_.jsx)(p,{defaultChecked:!0})]}),play:async({canvasElement:e})=>{let t=x(e),n=t.getByRole(`switch`,{name:`Instant appointments`});await v(n).toHaveAttribute(`aria-readonly`,`true`),await v(n).not.toBeDisabled(),await v(n).toBeChecked(),await b.click(n),await v(n).toBeChecked(),await b.click(t.getByText(`Instant appointments`)),await v(n).toBeChecked(),await b.keyboard(` `),await v(n).toHaveFocus(),await v(n).toBeChecked()}},D={render:e=>(0,_.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,_.jsxs)(h,{...e,children:[(0,_.jsxs)(l.Content,{children:[(0,_.jsx)(o,{children:`Carrier news`}),(0,_.jsx)(l.Description,{children:`Shown on the home page.`})]}),(0,_.jsx)(p,{size:`md`,"aria-describedby":`news-hint`})]}),(0,_.jsx)(`p`,{id:`news-hint`,className:`text-sm`,children:`You can change it later.`})]}),play:async({canvasElement:e})=>{let t=x(e).getByRole(`switch`,{name:`Carrier news`});await v(t).toHaveAccessibleDescription(`Shown on the home page. You can change it later.`),await v(t).toHaveAttribute(`data-size`,`md`),await v(t).toHaveClass(`h-6`)}},O={render:e=>(0,_.jsxs)(h,{...e,children:[(0,_.jsxs)(l.Content,{children:[(0,_.jsx)(o,{children:`Email notifications`}),(0,_.jsx)(l.Description,{children:`Get an email when a carrier returns a quote.`})]}),(0,_.jsx)(p,{defaultChecked:!0})]}),play:async({canvasElement:e})=>{let t=x(e),n=t.getByRole(`switch`,{name:`Email notifications`});await v(n).toBeChecked(),await v(n).toHaveAccessibleDescription(`Get an email when a carrier returns a quote.`);let r=t.getByText(`Email notifications`).closest(`label`);await v(n.getBoundingClientRect().top-r.getBoundingClientRect().top).toBe(4)}},k={render:e=>(0,_.jsxs)(h,{...e,children:[(0,_.jsx)(p,{}),(0,_.jsxs)(l.Content,{children:[(0,_.jsx)(o,{children:`Paperless billing`}),(0,_.jsx)(l.Description,{children:`Invoices arrive by email only.`})]})]}),play:async({canvasElement:e})=>{let t=x(e),n=t.getByRole(`switch`,{name:`Paperless billing`}),r=e.querySelector(`[data-slot=field]`).getBoundingClientRect(),i=n.getBoundingClientRect(),a=t.getByText(`Paperless billing`).closest(`label`).getBoundingClientRect();await v(n).toHaveAccessibleDescription(`Invoices arrive by email only.`),await v(i.left).toBe(r.left),await v([i.width,i.height]).toEqual([30,16]),await v(a.left-i.right).toBe(16),await v(i.top-a.top).toBe(4)}},A={render:e=>(0,_.jsxs)(h,{...e,children:[(0,_.jsx)(p,{}),(0,_.jsxs)(l.Content,{children:[(0,_.jsx)(l.Label,{optional:!0,tooltip:`Policies stop printing once this is on.`,children:`Paperless billing`}),(0,_.jsx)(l.Description,{children:`Invoices arrive by email only.`})]})]}),play:async({canvasElement:e})=>{let t=x(e),n=t.getByRole(`switch`,{name:/Paperless billing/}),r=t.getByRole(`button`,{name:`More information Paperless billing (optional)`}),i=e.querySelector(`[data-slot=field]`).getBoundingClientRect();await v(n).toHaveAccessibleName(`Paperless billing (optional)`),await v(n.getBoundingClientRect().top-i.top).toBe(4),await b.click(r),await v(n).not.toBeChecked()}},j={args:{orientation:`vertical`},render:e=>(0,_.jsxs)(h,{...e,children:[(0,_.jsx)(o,{children:`Skip the one-year license check`}),(0,_.jsx)(p,{})]}),play:async({canvasElement:e})=>{let t=x(e);await v(e.querySelector(`[data-slot=field]`)).toHaveAttribute(`data-orientation`,`vertical`);let n=t.getByRole(`switch`,{name:`Skip the one-year license check`});await v(n).toBeVisible(),await v(n.getBoundingClientRect().width).toBe(30)}},M={tags:[`!dev`,`!autodocs`,`!manifest`],render:e=>(0,_.jsx)(`div`,{className:`w-56`,children:(0,_.jsxs)(h,{...e,children:[(0,_.jsxs)(l.Content,{children:[(0,_.jsx)(o,{children:`Paperless billing for every policy on this agency account`}),(0,_.jsx)(l.Description,{children:`Invoices arrive by email only.`})]}),(0,_.jsx)(p,{})]})}),play:async({canvasElement:e})=>{let t=x(e),n=t.getByRole(`switch`,{name:/Paperless billing/}),r=e.querySelector(`[data-slot=field]`).getBoundingClientRect(),i=n.getBoundingClientRect(),a=t.getByText(/Paperless billing/).closest(`label`).getBoundingClientRect();await v(a.height).toBeGreaterThan(24),await v([i.width,i.height]).toEqual([30,16]),await v(i.top-r.top).toBe(4),await v(i.right).toBeLessThanOrEqual(r.right)}},N={tags:[`!dev`,`!autodocs`,`!manifest`],render:e=>(0,_.jsx)(`div`,{className:`w-56`,children:(0,_.jsxs)(h,{...e,children:[(0,_.jsx)(p,{}),(0,_.jsxs)(l.Content,{children:[(0,_.jsx)(o,{children:`Paperless billing for every policy on this agency account`}),(0,_.jsx)(l.Description,{children:`Invoices arrive by email only.`})]})]})}),play:async({canvasElement:e})=>{let t=x(e),n=t.getByRole(`switch`,{name:/Paperless billing/}).getBoundingClientRect(),r=t.getByText(/Paperless billing/).closest(`label`).getBoundingClientRect();await v(r.height).toBeGreaterThan(24),await v([n.width,n.height]).toEqual([30,16]),await v(r.left-n.right).toBe(16)}},P=({switchProps:e,errors:t,children:n})=>{let r=(0,g.use)(f),i=(0,g.use)(c);return(0,_.jsx)(f,{value:{...r,...e},children:(0,_.jsx)(c,{value:i&&{...i,errors:t},children:n})})},F=y(),I={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>(0,_.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,_.jsxs)(h,{invalid:!0,children:[(0,_.jsxs)(l.Content,{children:[(0,_.jsx)(o,{children:`Email notifications`}),(0,_.jsx)(l.Description,{children:`Get an email when a carrier returns a quote.`}),(0,_.jsx)(l.Error,{errors:[{message:`Turn on email notifications.`}]})]}),(0,_.jsx)(p,{})]}),(0,_.jsxs)(h,{invalid:!0,children:[(0,_.jsxs)(l.Content,{children:[(0,_.jsx)(o,{children:`Quote alerts`}),(0,_.jsx)(l.Error,{errors:[{message:`Turn on quote alerts.`}]})]}),(0,_.jsx)(p,{})]})]}),play:async({canvasElement:e})=>{let t=x(e),n=e=>t.getByText(e).getBoundingClientRect(),r=e=>t.getByText(e).closest(`label`).getBoundingClientRect();await v(n(`Get an email when a carrier returns a quote.`).top).toBe(r(`Email notifications`).bottom),await v(n(`Turn on email notifications.`).top).toBe(n(`Get an email when a carrier returns a quote.`).bottom),await v(n(`Turn on quote alerts.`).top).toBe(r(`Quote alerts`).bottom)}},L={render:()=>{let[e,t]=(0,g.useState)(!1),n=e?void 0:[{message:`Turn it on to continue.`}];return(0,_.jsx)(h,{invalid:!!n,children:(0,_.jsxs)(P,{switchProps:{name:`terms`,checked:e,onCheckedChange:t},errors:n,children:[(0,_.jsxs)(l.Content,{children:[(0,_.jsx)(o,{children:`I accept the terms`}),(0,_.jsx)(l.Error,{})]}),(0,_.jsx)(p,{onCheckedChange:F})]})})},play:async({canvasElement:e})=>{let t=x(e),n=t.getByRole(`switch`,{name:`I accept the terms`});await v(n).toHaveAttribute(`aria-invalid`,`true`),await v(t.getByRole(`alert`)).toHaveTextContent(`Turn it on to continue.`),await b.click(n),await v(n).toBeChecked(),await v(F).toHaveBeenCalledWith(!0),await v(t.queryByRole(`alert`)).toBeNull()}},R=[`Default`,`Required`,`Disabled`,`ReadOnly`,`OwnPropsWin`,`WithDescription`,`SwitchFirst`,`WithTooltip`,`Vertical`,`NarrowWithLongLabel`,`SwitchFirstWithLongLabel`,`ErrorFlushUnderTheText`,`ControlledFromContext`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	render: args => (
		<FieldSwitch {...args}>
			<Label>Auto-appointment requests</Label>
			<Switch />
		</FieldSwitch>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const toggle = canvas.getByRole('switch', { name: 'Auto-appointment requests' });

		await expect(toggle).toHaveAttribute('data-slot', 'switch');
		await expect(toggle).toHaveAttribute('data-size', 'sm');
		await expect(toggle).not.toBeChecked();

		const label = canvas.getByText('Auto-appointment requests').closest('label')!;
		const box = toggle.getBoundingClientRect();

		await expect([box.width, box.height]).toEqual([30, 16]);
		await expect(box.left - label.getBoundingClientRect().right).toBe(16);

		await userEvent.click(canvas.getByText('Auto-appointment requests'));

		await expect(toggle).toBeChecked();
	}
}`,...C.parameters?.docs?.source},description:{story:`The composition consumers write: a label and the design system's \`Switch\`.
The label names the toggle through context, and clicking it flips the
toggle like clicking the toggle itself.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	args: {
		required: true
	},
	render: args => (
		<FieldSwitch {...args}>
			<Label>Accept the carrier terms</Label>
			<Switch />
		</FieldSwitch>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('switch', { name: /Accept the carrier terms/ })).toHaveAttribute(
			'aria-required',
			'true'
		);
	}
}`,...w.parameters?.docs?.source},description:{story:"`required` on the field reaches both the label's asterisk and the toggle's\n`aria-required`.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
	args: {
		disabled: true
	},
	render: args => (
		<FieldSwitch {...args}>
			<Label>Quote alerts by text</Label>
			<Switch defaultChecked />
		</FieldSwitch>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('switch', { name: 'Quote alerts by text' })).toBeDisabled();
	}
}`,...T.parameters?.docs?.source},description:{story:"`disabled` on the field disables the toggle through context.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	args: {
		readOnly: true
	},
	render: args => (
		<FieldSwitch {...args}>
			<Label>Instant appointments</Label>
			<Switch defaultChecked />
		</FieldSwitch>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const toggle = canvas.getByRole('switch', { name: 'Instant appointments' });

		await expect(toggle).toHaveAttribute('aria-readonly', 'true');
		await expect(toggle).not.toBeDisabled();
		await expect(toggle).toBeChecked();

		await userEvent.click(toggle);
		await expect(toggle).toBeChecked();

		await userEvent.click(canvas.getByText('Instant appointments'));
		await expect(toggle).toBeChecked();

		await userEvent.keyboard(' ');
		await expect(toggle).toHaveFocus();
		await expect(toggle).toBeChecked();
	}
}`,...E.parameters?.docs?.source},description:{story:"`readOnly` on the field keeps the toggle focusable and announced as\nread-only, but neither a click nor a key flips it.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
	render: args => (
		<div className="flex flex-col gap-2">
			<FieldSwitch {...args}>
				<Field.Content>
					<Label>Carrier news</Label>
					<Field.Description>Shown on the home page.</Field.Description>
				</Field.Content>
				<Switch size="md" aria-describedby="news-hint" />
			</FieldSwitch>
			<p id="news-hint" className="text-sm">
				You can change it later.
			</p>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const toggle = canvas.getByRole('switch', { name: 'Carrier news' });

		await expect(toggle).toHaveAccessibleDescription(
			'Shown on the home page. You can change it later.'
		);
		await expect(toggle).toHaveAttribute('data-size', 'md');
		await expect(toggle).toHaveClass('h-6');
	}
}`,...D.parameters?.docs?.source},description:{story:"The context is a default, never an override: an extra `aria-describedby` is\nconcatenated with the field's ids and `size=\"md\"` replaces the field's `sm`.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
	render: args => (
		<FieldSwitch {...args}>
			<Field.Content>
				<Label>Email notifications</Label>
				<Field.Description>Get an email when a carrier returns a quote.</Field.Description>
			</Field.Content>
			<Switch defaultChecked />
		</FieldSwitch>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const toggle = canvas.getByRole('switch', { name: 'Email notifications' });

		await expect(toggle).toBeChecked();
		await expect(toggle).toHaveAccessibleDescription(
			'Get an email when a carrier returns a quote.'
		);

		const label = canvas.getByText('Email notifications').closest('label')!;

		await expect(toggle.getBoundingClientRect().top - label.getBoundingClientRect().top).toBe(4);
	}
}`,...O.parameters?.docs?.source},description:{story:`A \`Field.Content\` keeps the label and its description together, and the
description is announced with the toggle. The toggle lines up with the
label, not with the middle of the block.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
	render: args => (
		<FieldSwitch {...args}>
			<Switch />
			<Field.Content>
				<Label>Paperless billing</Label>
				<Field.Description>Invoices arrive by email only.</Field.Description>
			</Field.Content>
		</FieldSwitch>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const toggle = canvas.getByRole('switch', { name: 'Paperless billing' });
		const root = canvasElement.querySelector('[data-slot=field]')!.getBoundingClientRect();
		const box = toggle.getBoundingClientRect();
		const label = canvas.getByText('Paperless billing').closest('label')!.getBoundingClientRect();

		await expect(toggle).toHaveAccessibleDescription('Invoices arrive by email only.');
		await expect(box.left).toBe(root.left);
		await expect([box.width, box.height]).toEqual([30, 16]);
		await expect(label.left - box.right).toBe(16);
		await expect(box.top - label.top).toBe(4);
	}
}`,...k.parameters?.docs?.source},description:{story:"The toggle can lead instead: write it before the `Field.Content`. Use this\norder in lists of settings, where the toggles line up on the left.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
	render: args => (
		<FieldSwitch {...args}>
			<Switch />
			<Field.Content>
				<Field.Label optional tooltip="Policies stop printing once this is on.">
					Paperless billing
				</Field.Label>
				<Field.Description>Invoices arrive by email only.</Field.Description>
			</Field.Content>
		</FieldSwitch>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const toggle = canvas.getByRole('switch', { name: /Paperless billing/ });
		const info = canvas.getByRole('button', {
			name: 'More information Paperless billing (optional)'
		});
		const root = canvasElement.querySelector('[data-slot=field]')!.getBoundingClientRect();

		await expect(toggle).toHaveAccessibleName('Paperless billing (optional)');
		await expect(toggle.getBoundingClientRect().top - root.top).toBe(4);

		await userEvent.click(info);

		await expect(toggle).not.toBeChecked();
	}
}`,...A.parameters?.docs?.source},description:{story:"`Field.Label` takes `optional` and a `tooltip` here as in any field. The info\nbutton sits beside the label, outside it, so it has its own name and\nopening the hint never flips the toggle.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
	args: {
		orientation: 'vertical'
	},
	render: args => (
		<FieldSwitch {...args}>
			<Label>Skip the one-year license check</Label>
			<Switch />
		</FieldSwitch>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvasElement.querySelector('[data-slot=field]')).toHaveAttribute(
			'data-orientation',
			'vertical'
		);
		const toggle = canvas.getByRole('switch', { name: 'Skip the one-year license check' });

		await expect(toggle).toBeVisible();
		await expect(toggle.getBoundingClientRect().width).toBe(30);
	}
}`,...j.parameters?.docs?.source},description:{story:'`orientation="vertical"` stacks the label above the toggle, as in the other\nfields. Use it when the switch sits in a form column next to other fields.',...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	render: args => (
		<div className="w-56">
			<FieldSwitch {...args}>
				<Field.Content>
					<Label>Paperless billing for every policy on this agency account</Label>
					<Field.Description>Invoices arrive by email only.</Field.Description>
				</Field.Content>
				<Switch />
			</FieldSwitch>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const toggle = canvas.getByRole('switch', { name: /Paperless billing/ });
		const root = canvasElement.querySelector('[data-slot=field]')!.getBoundingClientRect();
		const box = toggle.getBoundingClientRect();
		const label = canvas
			.getByText(/Paperless billing/)
			.closest('label')!
			.getBoundingClientRect();

		await expect(label.height).toBeGreaterThan(24);
		await expect([box.width, box.height]).toEqual([30, 16]);
		await expect(box.top - root.top).toBe(4);
		await expect(box.right).toBeLessThanOrEqual(root.right);
	}
}`,...M.parameters?.docs?.source},description:{story:`In a narrow column the label wraps and the description follows it; the
toggle keeps its size and stays on the label's first line.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	render: args => (
		<div className="w-56">
			<FieldSwitch {...args}>
				<Switch />
				<Field.Content>
					<Label>Paperless billing for every policy on this agency account</Label>
					<Field.Description>Invoices arrive by email only.</Field.Description>
				</Field.Content>
			</FieldSwitch>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const box = canvas.getByRole('switch', { name: /Paperless billing/ }).getBoundingClientRect();
		const label = canvas
			.getByText(/Paperless billing/)
			.closest('label')!
			.getBoundingClientRect();

		await expect(label.height).toBeGreaterThan(24);
		await expect([box.width, box.height]).toEqual([30, 16]);
		await expect(label.left - box.right).toBe(16);
	}
}`,...N.parameters?.docs?.source},description:{story:`With the toggle first, a long label wraps beside it and the toggle keeps its size.`,...N.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	render: () => (
		<div className="flex flex-col gap-4">
			<FieldSwitch invalid>
				<Field.Content>
					<Label>Email notifications</Label>
					<Field.Description>Get an email when a carrier returns a quote.</Field.Description>
					<Field.Error errors={[{ message: 'Turn on email notifications.' }]} />
				</Field.Content>
				<Switch />
			</FieldSwitch>
			<FieldSwitch invalid>
				<Field.Content>
					<Label>Quote alerts</Label>
					<Field.Error errors={[{ message: 'Turn on quote alerts.' }]} />
				</Field.Content>
				<Switch />
			</FieldSwitch>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const rect = (text: string) => canvas.getByText(text).getBoundingClientRect();
		const label = (text: string) =>
			canvas.getByText(text).closest('label')!.getBoundingClientRect();

		await expect(rect('Get an email when a carrier returns a quote.').top).toBe(
			label('Email notifications').bottom
		);
		await expect(rect('Turn on email notifications.').top).toBe(
			rect('Get an email when a carrier returns a quote.').bottom
		);
		await expect(rect('Turn on quote alerts.').top).toBe(label('Quote alerts').bottom);
	}
}`,...I.parameters?.docs?.source},description:{story:`The label, its description and its error read as one block: each sits flush
under the one before it, with or without a description.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [checked, setChecked] = useState(false);

		const errors = checked ? undefined : [{ message: 'Turn it on to continue.' }];

		return (
			<FieldSwitch invalid={!!errors}>
				<ContextExtension
					switchProps={{ name: 'terms', checked, onCheckedChange: setChecked }}
					errors={errors}>
					<Field.Content>
						<Label>I accept the terms</Label>
						<Field.Error />
					</Field.Content>
					<Switch onCheckedChange={onOwnCheckedChange} />
				</ContextExtension>
			</FieldSwitch>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const toggle = canvas.getByRole('switch', { name: 'I accept the terms' });

		await expect(toggle).toHaveAttribute('aria-invalid', 'true');
		await expect(canvas.getByRole('alert')).toHaveTextContent('Turn it on to continue.');

		await userEvent.click(toggle);

		await expect(toggle).toBeChecked();
		await expect(onOwnCheckedChange).toHaveBeenCalledWith(true);
		await expect(canvas.queryByRole('alert')).toBeNull();
	}
}`,...L.parameters?.docs?.source},description:{story:"The contexts are an extension point: a provider nested in the field adds\n`name`, `checked` and `onCheckedChange` to `SwitchContext`, so a bare\n`<Switch />` becomes controlled, and the errors to `FieldContext`, so a\nbare `<Field.Error />` renders them — here with `useState` and no form\nlibrary. The switch's own `onCheckedChange` still runs, chained after the\nprovider's.",...L.parameters?.docs?.description}}}})))()}z();export{L as ControlledFromContext,C as Default,T as Disabled,I as ErrorFlushUnderTheText,M as NarrowWithLongLabel,D as OwnPropsWin,E as ReadOnly,w as Required,k as SwitchFirst,N as SwitchFirstWithLongLabel,j as Vertical,O as WithDescription,A as WithTooltip,R as __namedExportsOrder,S as default};