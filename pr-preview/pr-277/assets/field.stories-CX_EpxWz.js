import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-qc1W_3ub.js";import{n,t as r}from"./runtime-glbVCfgk.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{i as a,r as o}from"./dist-ibwR2ULo.js";import{r as s,t as c}from"./label--3o2aLGg.js";import{c as l,n as u,o as d,t as f}from"./field-DjKgdWac.js";import{n as p,r as m}from"./input-DsFBTQAJ.js";import{n as h,t as g}from"./switch-BBrfnKjv.js";var _,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q;function J(){return(J=e((()=>{r(),_=t(),u(),a(),p(),s(),h(),v=i(),n(),{expect:y,userEvent:b,waitFor:x,within:S}=__STORYBOOK_MODULE_TEST__,C={parameters:{docs:{description:{component:"Field lays out a single form field — label, control, helper text and error —\nand wires the accessibility relationships between them. `Field.Root`\ngenerates the ids and shares them through context: `Label` reads\n`LabelContext`, `Field.Description` and `Field.Error` read `FieldContext`,\nand a `Field<X>` such as `FieldText` provides the control's context. Nobody\npasses an `id` by hand.\n\nPresentational and form-library agnostic: pass `invalid` and the error\nmessages from whatever validates the form. Spacing between fields belongs to\n`Field.Group`, never to a margin on the field itself.\n\n`Field.Description` and `Field.Error` register themselves with the root, so\nthe control's `aria-describedby` lists exactly the messages on screen and is\nabsent when there is none."}}},title:`Components/Field`,component:f.Root,subcomponents:{"Field.Group":f.Group,"Field.Dependent":f.Dependent,"Field.Content":f.Content,"Field.Label":f.Label,"Field.Description":f.Description,"Field.Error":f.Error},tags:[`autodocs`],argTypes:{orientation:{control:`radio`,options:[`vertical`,`horizontal`,`responsive`]},invalid:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`},required:{control:`boolean`}},args:{orientation:`vertical`,invalid:!1,disabled:!1,readOnly:!1,required:!1}},w=({className:e,...t})=>{let n=l();return(0,v.jsx)(`input`,{id:n?.controlId,"aria-describedby":n?.describedBy,"aria-invalid":n?.invalid||void 0,required:n?.required||void 0,disabled:n?.disabled||void 0,readOnly:n?.readOnly||void 0,...t,className:o(m(),e)})},T=e=>{let t=l();return(0,v.jsx)(g,{id:t?.controlId,"aria-describedby":t?.describedBy,"aria-invalid":t?.invalid||void 0,required:t?.required||void 0,disabled:t?.disabled||void 0,...e})},E={render:e=>(0,v.jsxs)(f.Root,{...e,children:[(0,v.jsx)(c,{children:`Email`}),(0,v.jsx)(w,{placeholder:`you@example.com`}),(0,v.jsx)(f.Description,{children:`We only use this to send policy documents.`})]}),play:async({canvasElement:e})=>{let t=S(e),n=t.getByRole(`textbox`,{name:`Email`}),r=t.getByText(/policy documents/);await y(n).toHaveAttribute(`aria-describedby`,y.stringContaining(r.id)),await y(n).toHaveAccessibleDescription(`We only use this to send policy documents.`),await y(n).not.toHaveAttribute(`aria-invalid`)}},D={args:{required:!0},render:e=>(0,v.jsxs)(f.Root,{...e,children:[(0,v.jsx)(c,{children:`Full name`}),(0,v.jsx)(w,{placeholder:`Jane Doe`})]}),play:async({canvasElement:e})=>{let t=S(e);await y(t.getByRole(`textbox`,{name:`Full name`})).toBeRequired(),await y(t.getByText(`*`)).toHaveAttribute(`aria-hidden`,`true`)}},O={render:e=>(0,v.jsxs)(f.Root,{...e,children:[(0,v.jsx)(c,{optional:!0,children:`Phone number`}),(0,v.jsx)(w,{type:`tel`,placeholder:`+1 (555) 000-0000`})]}),play:async({canvasElement:e})=>{let t=S(e);await y(t.getByRole(`textbox`,{name:`Phone number (optional)`})).not.toBeRequired()}},k={args:{required:!0},render:e=>(0,v.jsxs)(f.Root,{...e,children:[(0,v.jsx)(f.Label,{tooltip:`Issued by the IRS to identify your business.`,children:`Tax ID`}),(0,v.jsx)(w,{placeholder:`XX-XXXXXXX`})]}),play:async({canvasElement:e})=>{let t=S(e),n=t.getByRole(`button`,{name:`More information Tax ID`});await y(n.closest(`label`)).toBeNull(),await y(t.getByRole(`textbox`,{name:`Tax ID`})).toBeInTheDocument(),await b.tab(),await y(n).toHaveFocus();let r=await S(document.body).findAllByText(/Issued by the IRS/);await y(r.length).toBeGreaterThan(0)}},A={args:{invalid:!0},render:e=>(0,v.jsxs)(f.Root,{...e,children:[(0,v.jsx)(c,{children:`Email`}),(0,v.jsx)(w,{type:`email`,defaultValue:`not-an-email`}),(0,v.jsx)(f.Error,{errors:[{message:`Enter a valid email address.`}]})]}),play:async({canvasElement:e})=>{let t=S(e),n=t.getByRole(`textbox`,{name:`Email`}),r=t.getByRole(`alert`);await y(n).toHaveAttribute(`aria-invalid`,`true`),await y(n).toHaveAttribute(`aria-describedby`,y.stringContaining(r.id)),await y(n).toHaveAccessibleDescription(`Enter a valid email address.`),await y(e.querySelector(`[data-slot=field][data-invalid="true"]`)).not.toBeNull()}},j={args:{invalid:!0},render:e=>(0,v.jsxs)(f.Root,{...e,children:[(0,v.jsx)(c,{children:`Password`}),(0,v.jsx)(w,{type:`password`,defaultValue:`abc`}),(0,v.jsx)(f.Error,{errors:[{message:`Use at least 8 characters.`},{message:`Include a number.`},{message:`Use at least 8 characters.`}]})]}),play:async({canvasElement:e})=>{let t=S(e);await y(t.getByRole(`alert`)).toBeInTheDocument(),await y(t.getAllByRole(`listitem`)).toHaveLength(2)}},M={args:{invalid:!0},render:e=>(0,v.jsxs)(f.Root,{...e,children:[(0,v.jsx)(c,{children:`Password`}),(0,v.jsx)(w,{type:`password`,defaultValue:`short`}),(0,v.jsx)(f.Error,{errors:[{message:`At least one uppercase letter.`,types:{uppercase:`At least one uppercase letter.`,number:`At least one number.`,length:[`At least 10 characters.`],unnamed:!0}}]})]}),play:async({canvasElement:e})=>{let t=S(e).getByRole(`alert`),n=S(t).getAllByRole(`listitem`);await y(n).toHaveLength(3),await y(n[0]).toHaveTextContent(`At least one uppercase letter.`),await y(n[1]).toHaveTextContent(`At least one number.`),await y(n[2]).toHaveTextContent(`At least 10 characters.`),await y(t).not.toHaveTextContent(`true`)}},N={render:e=>(0,v.jsxs)(f.Root,{...e,children:[(0,v.jsx)(c,{children:`Email`}),(0,v.jsx)(w,{type:`email`}),(0,v.jsx)(f.Error,{errors:[void 0]})]}),play:async({canvasElement:e})=>{let t=S(e);await y(t.queryByRole(`alert`)).toBeNull(),await y(t.getByRole(`textbox`,{name:`Email`})).not.toHaveAttribute(`aria-describedby`)}},P={render:e=>{let[t,n]=(0,_.useState)(!1);return(0,v.jsxs)(`div`,{className:`flex flex-col items-start gap-4`,children:[(0,v.jsxs)(f.Root,{...e,invalid:!0,children:[(0,v.jsx)(c,{children:`Tax ID`}),(0,v.jsx)(w,{inputMode:`numeric`}),t&&(0,v.jsx)(f.Description,{children:`Nine digits, with or without the dash.`}),(0,v.jsx)(f.Error,{id:`tax-id-error`,children:`Enter the tax ID.`})]}),(0,v.jsx)(`button`,{type:`button`,onClick:()=>n(!0),children:`Show hint`})]})},play:async({canvasElement:e})=>{let t=S(e),n=t.getByRole(`textbox`,{name:`Tax ID`});await y(t.getByRole(`alert`)).toHaveAttribute(`id`,`tax-id-error`),await y(n).toHaveAccessibleDescription(`Enter the tax ID.`),await b.click(t.getByRole(`button`,{name:`Show hint`})),await y(await t.findByText(`Nine digits, with or without the dash.`)).toBeVisible(),await y(n).toHaveAccessibleDescription(`Nine digits, with or without the dash. Enter the tax ID.`)}},F={args:{disabled:!0},render:e=>(0,v.jsxs)(f.Root,{...e,children:[(0,v.jsx)(c,{children:`Agency`}),(0,v.jsx)(w,{defaultValue:`Acme Insurance`}),(0,v.jsx)(f.Description,{children:`Managed by your administrator.`})]}),play:async({canvasElement:e})=>{let t=S(e);await y(t.getByRole(`textbox`,{name:`Agency`})).toBeDisabled(),await y(e.querySelector(`[data-slot=field][data-disabled]`)).not.toBeNull()}},I={args:{readOnly:!0},render:e=>(0,v.jsxs)(f.Root,{...e,children:[(0,v.jsx)(c,{children:`Policy number`}),(0,v.jsx)(w,{defaultValue:`POL-2049-118`}),(0,v.jsx)(f.Description,{children:`Assigned by the carrier; contact support to change it.`})]}),play:async({canvasElement:e})=>{let t=S(e).getByRole(`textbox`,{name:`Policy number`});await y(t).toHaveAttribute(`readonly`),await y(t).not.toBeDisabled(),await y(e.querySelector(`[data-slot=field][data-readonly]`)).not.toBeNull()}},L={render:()=>(0,v.jsxs)(f.Group,{className:`w-160`,children:[(0,v.jsxs)(f.Root,{orientation:`horizontal`,"data-testid":`short`,children:[(0,v.jsx)(c,{children:`Full name`}),(0,v.jsx)(w,{defaultValue:`Rafa Moro`,className:`w-72`})]}),(0,v.jsxs)(f.Root,{orientation:`horizontal`,"data-testid":`long`,children:[(0,v.jsx)(c,{children:`Title`}),(0,v.jsxs)(f.Content,{className:`w-72`,children:[(0,v.jsx)(w,{placeholder:`Software engineer`}),(0,v.jsx)(f.Description,{children:`Shown on your public profile.`})]})]}),(0,v.jsxs)(f.Root,{orientation:`horizontal`,"data-testid":`switch`,children:[(0,v.jsxs)(f.Content,{children:[(0,v.jsx)(c,{children:`Auto-renew`}),(0,v.jsx)(f.Description,{children:`Renews the policy automatically before it expires.`})]}),(0,v.jsx)(T,{className:`self-center`})]}),(0,v.jsx)(`div`,{className:`w-[20rem]`,"data-testid":`narrow`,children:(0,v.jsxs)(f.Root,{orientation:`horizontal`,children:[(0,v.jsx)(c,{children:`Email`}),(0,v.jsx)(w,{type:`email`,placeholder:`you@example.com`,className:`w-40`})]})})]}),play:async({canvasElement:e})=>{let t=S(e),n=e=>e.getBoundingClientRect(),r=t.getByTestId(`short`),i=t.getByTestId(`long`),a=r.querySelector(`input`),o=i.querySelector(`input`);await y(n(a).left).toBe(n(o).left),await y(Math.round(n(a).right)).toBe(Math.round(n(r).right));let s=i.querySelector(`[data-slot=field-description]`);await y(n(s).left).toBe(n(o).left),await y(n(s).top).toBeGreaterThanOrEqual(n(o).bottom),await y(o).toHaveAccessibleDescription(`Shown on your public profile.`);let c=t.getByRole(`switch`,{name:`Auto-renew`});await y(Math.round(n(c).right)).toBe(Math.round(n(t.getByTestId(`switch`)).right));let l=t.getByTestId(`switch`),u=l.querySelector(`[data-slot=label]`),d=l.querySelector(`[data-slot=field-description]`);await y(n(d).top).toBe(n(u).bottom);let f=t.getByTestId(`narrow`),p=f.querySelector(`label`),m=f.querySelector(`input`);await y(n(p).right).toBeLessThanOrEqual(n(m).left)}},R={render:()=>(0,v.jsxs)(`div`,{className:`flex flex-col gap-8`,children:[(0,v.jsx)(`div`,{className:`w-full max-w-160`,"data-testid":`wide`,children:(0,v.jsxs)(f.Root,{orientation:`responsive`,children:[(0,v.jsx)(c,{children:`Email`}),(0,v.jsxs)(f.Content,{className:`@md/field:w-72`,children:[(0,v.jsx)(w,{type:`email`,placeholder:`you@example.com`}),(0,v.jsx)(f.Description,{children:`We only use this to send policy documents, and never to contact you about anything else.`})]})]})}),(0,v.jsx)(`div`,{className:`w-full max-w-[20rem]`,"data-testid":`narrow`,children:(0,v.jsxs)(f.Root,{orientation:`responsive`,children:[(0,v.jsx)(c,{children:`Email`}),(0,v.jsxs)(f.Content,{children:[(0,v.jsx)(w,{type:`email`,placeholder:`you@example.com`}),(0,v.jsx)(f.Description,{children:`We only use this to send policy documents.`})]})]})})]}),play:async({canvasElement:e})=>{let t=S(e),n=e=>e.getBoundingClientRect(),r=t.getByTestId(`wide`),i=r.querySelector(`label`),a=r.querySelector(`input`),o=r.querySelector(`[data-slot=field-content]`);await y(n(i).right).toBeLessThanOrEqual(n(a).left),await y(n(o).width).toBe(288);let s=t.getByTestId(`narrow`),c=s.querySelector(`label`),l=s.querySelector(`input`);await y(n(l).top).toBeGreaterThanOrEqual(n(c).bottom),await y(n(l).left).toBe(n(c).left)}},z={render:()=>(0,v.jsxs)(f.Group,{children:[(0,v.jsxs)(f.Root,{required:!0,children:[(0,v.jsx)(c,{children:`Full name`}),(0,v.jsx)(w,{placeholder:`Jane Doe`})]}),(0,v.jsxs)(f.Root,{required:!0,invalid:!0,children:[(0,v.jsx)(c,{children:`Email`}),(0,v.jsx)(w,{type:`email`,defaultValue:`not-an-email`}),(0,v.jsx)(f.Error,{children:`Enter a valid email address.`})]}),(0,v.jsxs)(f.Root,{children:[(0,v.jsx)(c,{optional:!0,children:`Phone number`}),(0,v.jsx)(w,{type:`tel`,placeholder:`+1 (555) 000-0000`})]})]}),play:async({canvasElement:e})=>{let t=S(e),n=t.getAllByRole(`textbox`).map(e=>e.id);await y(new Set(n).size).toBe(3),await y(t.getAllByRole(`alert`)).toHaveLength(1)}},B={render:()=>{let[e,t]=(0,_.useState)(!0);return(0,v.jsxs)(f.Group,{className:`w-120`,children:[(0,v.jsxs)(f.Root,{orientation:`horizontal`,labelId:`claims-question`,children:[(0,v.jsx)(c,{children:`Any claims in the last five years?`}),(0,v.jsx)(T,{checked:e,onCheckedChange:t})]}),e&&(0,v.jsxs)(f.Dependent,{"aria-labelledby":`claims-question`,children:[(0,v.jsxs)(f.Root,{required:!0,children:[(0,v.jsx)(c,{children:`Number of claims`}),(0,v.jsx)(w,{inputMode:`numeric`,placeholder:`2`})]}),(0,v.jsxs)(f.Root,{children:[(0,v.jsx)(c,{optional:!0,children:`Largest claim amount`}),(0,v.jsx)(w,{inputMode:`decimal`,placeholder:`$12,500`})]})]}),(0,v.jsxs)(f.Root,{children:[(0,v.jsx)(c,{optional:!0,children:`Notes for the underwriter`}),(0,v.jsx)(w,{})]})]})},play:async({canvasElement:e})=>{let t=S(e),n=`Any claims in the last five years?`,r=t.getByRole(`group`,{name:n});await y(S(r).getAllByRole(`textbox`)).toHaveLength(2),await y(getComputedStyle(r).borderLeftWidth).toBe(`2px`),await y(getComputedStyle(r).paddingLeft).toBe(`16px`),await b.click(t.getByRole(`switch`,{name:n})),await x(()=>y(t.queryByRole(`group`,{name:n})).toBeNull())}},V={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>(0,v.jsx)(f.Dependent,{children:(0,v.jsxs)(f.Root,{children:[(0,v.jsx)(c,{children:`Number of claims`}),(0,v.jsx)(w,{})]})}),play:async({canvasElement:e})=>{let t=S(e);await y(t.queryByRole(`group`)).toBeNull(),await y(t.getByRole(`textbox`,{name:`Number of claims`})).toBeVisible()}},H={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>(0,v.jsx)(f.Dependent,{"aria-label":`Claim details`,children:(0,v.jsxs)(f.Root,{children:[(0,v.jsx)(c,{children:`Number of claims`}),(0,v.jsx)(w,{})]})}),play:async({canvasElement:e})=>{let t=S(e).getByRole(`group`,{name:`Claim details`});await y(S(t).getByRole(`textbox`,{name:`Number of claims`})).toBeVisible()}},U={render:()=>(0,v.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,v.jsx)(c,{htmlFor:`standalone-email`,children:`Email`}),(0,v.jsx)(w,{id:`standalone-email`,type:`email`,"aria-describedby":`standalone-error`}),(0,v.jsx)(f.Error,{id:`standalone-error`,children:`Something went wrong.`})]}),play:async({canvasElement:e})=>{let t=S(e);await y(t.getByRole(`textbox`,{name:`Email`})).toHaveAttribute(`id`,`standalone-email`),await y(t.getByRole(`alert`)).toHaveAttribute(`id`,`standalone-error`)}},W={render:()=>(0,v.jsxs)(f.Root,{children:[(0,v.jsx)(c,{htmlFor:`own-input`,children:`Email`}),(0,v.jsx)(`input`,{id:`own-input`,type:`email`,className:m()}),(0,v.jsx)(f.Description,{id:`own-description`,children:`Points wherever you say.`})]}),play:async({canvasElement:e})=>{let t=S(e);await y(t.getByText(`Email`).closest(`label`)).toHaveAttribute(`for`,`own-input`),await y(t.getByRole(`textbox`,{name:`Email`})).toHaveAttribute(`id`,`own-input`),await y(t.getByText(/Points wherever/)).toHaveAttribute(`id`,`own-description`)}},G=({errors:e,children:t})=>{let n=(0,_.use)(d);return(0,v.jsx)(d,{value:n&&{...n,errors:e},children:t})},K={render:()=>{let[e,t]=(0,_.useState)(``),[n,r]=(0,_.useState)(!1),i=n&&!e?[{message:`Required`}]:void 0;return(0,v.jsxs)(f.Root,{invalid:!!i,required:!0,children:[(0,v.jsx)(c,{children:`Email`}),(0,v.jsx)(w,{type:`email`,value:e,onChange:e=>t(e.target.value),onBlur:()=>r(!0)}),(0,v.jsx)(G,{errors:i,children:(0,v.jsx)(f.Error,{})})]})},play:async({canvasElement:e})=>{let t=S(e),n=t.getByRole(`textbox`,{name:`Email`});await y(t.queryByRole(`alert`)).toBeNull(),await b.click(n),await b.tab(),await y(await t.findByRole(`alert`)).toHaveTextContent(`Required`),await y(n).toHaveAttribute(`aria-invalid`,`true`),await b.type(n,`jane@example.com`),await x(()=>y(t.queryByRole(`alert`)).toBeNull()),await y(n).not.toHaveAttribute(`aria-invalid`)}},q=[`Default`,`Required`,`Optional`,`WithTooltip`,`Invalid`,`MultipleErrors`,`ErrorWithTypes`,`NoError`,`DescriptionBeforeError`,`Disabled`,`ReadOnly`,`Horizontal`,`Responsive`,`Group`,`Dependent`,`DependentUnnamed`,`DependentAriaLabel`,`StandaloneOutsideField`,`OwnPropsWin`,`ErrorsFromContext`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	render: args => (
		<Field.Root {...args}>
			<Label>Email</Label>
			<DemoInput placeholder="you@example.com" />
			<Field.Description>We only use this to send policy documents.</Field.Description>
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Email' });
		const description = canvas.getByText(/policy documents/);

		await expect(input).toHaveAttribute(
			'aria-describedby',
			expect.stringContaining(description.id)
		);
		await expect(input).toHaveAccessibleDescription('We only use this to send policy documents.');
		await expect(input).not.toHaveAttribute('aria-invalid');
	}
}`,...E.parameters?.docs?.source},description:{story:`A vertical field with a label, a control and helper text. The label points
at the control and the description is referenced by it — neither needed an
explicit \`id\`.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
	args: {
		required: true
	},
	render: args => (
		<Field.Root {...args}>
			<Label>Full name</Label>
			<DemoInput placeholder="Jane Doe" />
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('textbox', { name: 'Full name' })).toBeRequired();
		await expect(canvas.getByText('*')).toHaveAttribute('aria-hidden', 'true');
	}
}`,...D.parameters?.docs?.source},description:{story:"`required` on the root is the single source of truth: the label shows its\nasterisk and the control receives `required`, both through context.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
	render: args => (
		<Field.Root {...args}>
			<Label optional>Phone number</Label>
			<DemoInput type="tel" placeholder="+1 (555) 000-0000" />
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(
			canvas.getByRole('textbox', { name: 'Phone number (optional)' })
		).not.toBeRequired();
	}
}`,...O.parameters?.docs?.source},description:{story:"`optional` on the label appends the muted suffix; the control stays\nnon-required.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
	args: {
		required: true
	},
	render: args => (
		<Field.Root {...args}>
			<Field.Label tooltip="Issued by the IRS to identify your business.">Tax ID</Field.Label>
			<DemoInput placeholder="XX-XXXXXXX" />
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const trigger = canvas.getByRole('button', { name: 'More information Tax ID' });

		await expect(trigger.closest('label')).toBeNull();
		await expect(canvas.getByRole('textbox', { name: 'Tax ID' })).toBeInTheDocument();

		await userEvent.tab();
		await expect(trigger).toHaveFocus();

		const hints = await within(document.body).findAllByText(/Issued by the IRS/);
		await expect(hints.length).toBeGreaterThan(0);
	}
}`,...k.parameters?.docs?.source},description:{story:"`Field.Label` puts an info button beside the caption. It is a sibling of the\n`<label>`, so it keeps its own accessible name, clicking it does not focus\nthe control, and the control's name stays clean. It opens on focus too.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
	args: {
		invalid: true
	},
	render: args => (
		<Field.Root {...args}>
			<Label>Email</Label>
			<DemoInput type="email" defaultValue="not-an-email" />
			<Field.Error errors={[{ message: 'Enter a valid email address.' }]} />
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Email' });
		const alert = canvas.getByRole('alert');

		await expect(input).toHaveAttribute('aria-invalid', 'true');
		await expect(input).toHaveAttribute('aria-describedby', expect.stringContaining(alert.id));
		await expect(input).toHaveAccessibleDescription('Enter a valid email address.');
		await expect(
			canvasElement.querySelector('[data-slot=field][data-invalid="true"]')
		).not.toBeNull();
	}
}`,...A.parameters?.docs?.source},description:{story:"`invalid` on the root sets `data-invalid` for styling and `aria-invalid` on\nthe control, which drives its destructive border; the label keeps its color\nby design. `Field.Error` takes the error objects as they come from a form\nlibrary.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
	args: {
		invalid: true
	},
	render: args => (
		<Field.Root {...args}>
			<Label>Password</Label>
			<DemoInput type="password" defaultValue="abc" />
			<Field.Error
				errors={[
					{ message: 'Use at least 8 characters.' },
					{ message: 'Include a number.' },
					{ message: 'Use at least 8 characters.' }
				]}
			/>
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('alert')).toBeInTheDocument();
		await expect(canvas.getAllByRole('listitem')).toHaveLength(2);
	}
}`,...j.parameters?.docs?.source},description:{story:`Several errors render as a list, de-duplicated by message.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	args: {
		invalid: true
	},
	render: args => (
		<Field.Root {...args}>
			<Label>Password</Label>
			<DemoInput type="password" defaultValue="short" />
			<Field.Error
				errors={[
					{
						message: 'At least one uppercase letter.',
						types: {
							uppercase: 'At least one uppercase letter.',
							number: 'At least one number.',
							length: ['At least 10 characters.'],
							unnamed: true
						}
					}
				]}
			/>
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const alert = canvas.getByRole('alert');
		const items = within(alert).getAllByRole('listitem');

		// The rule that failed without a message adds nothing to the list.
		await expect(items).toHaveLength(3);
		await expect(items[0]).toHaveTextContent('At least one uppercase letter.');
		await expect(items[1]).toHaveTextContent('At least one number.');
		await expect(items[2]).toHaveTextContent('At least 10 characters.');
		await expect(alert).not.toHaveTextContent('true');
	}
}`,...M.parameters?.docs?.source},description:{story:"One error whose `types` lists every rule that failed renders as that same\nlist. A form library fills it when it collects all the failures instead of\nstopping at the first (react-hook-form's `criteriaMode: 'all'`), leaving only\nthe first one in `message`, so the messages take precedence over it. A rule\nthat failed without a message of its own contributes nothing.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
	render: args => (
		<Field.Root {...args}>
			<Label>Email</Label>
			<DemoInput type="email" />
			<Field.Error errors={[undefined]} />
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.queryByRole('alert')).toBeNull();
		await expect(canvas.getByRole('textbox', { name: 'Email' })).not.toHaveAttribute(
			'aria-describedby'
		);
	}
}`,...N.parameters?.docs?.source},description:{story:"`Field.Error` renders nothing without a message, so it can stay mounted and\nreceive `undefined` entries while the field is valid. With no description\neither, the control carries no `aria-describedby` at all.",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
	render: args => {
		const [showHint, setShowHint] = useState(false);

		return (
			<div className="flex flex-col items-start gap-4">
				<Field.Root {...args} invalid>
					<Label>Tax ID</Label>
					<DemoInput inputMode="numeric" />
					{showHint && (
						<Field.Description>Nine digits, with or without the dash.</Field.Description>
					)}
					<Field.Error id="tax-id-error">Enter the tax ID.</Field.Error>
				</Field.Root>
				<button type="button" onClick={() => setShowHint(true)}>
					Show hint
				</button>
			</div>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Tax ID' });

		await expect(canvas.getByRole('alert')).toHaveAttribute('id', 'tax-id-error');
		await expect(input).toHaveAccessibleDescription('Enter the tax ID.');

		await userEvent.click(canvas.getByRole('button', { name: 'Show hint' }));

		await expect(await canvas.findByText('Nine digits, with or without the dash.')).toBeVisible();
		await expect(input).toHaveAccessibleDescription(
			'Nine digits, with or without the dash. Enter the tax ID.'
		);
	}
}`,...P.parameters?.docs?.source},description:{story:`The description sits right under the control and is announced before the
error, even when it appears after the error is on screen and the error
carries an \`id\` of its own.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	args: {
		disabled: true
	},
	render: args => (
		<Field.Root {...args}>
			<Label>Agency</Label>
			<DemoInput defaultValue="Acme Insurance" />
			<Field.Description>Managed by your administrator.</Field.Description>
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('textbox', { name: 'Agency' })).toBeDisabled();
		await expect(canvasElement.querySelector('[data-slot=field][data-disabled]')).not.toBeNull();
	}
}`,...F.parameters?.docs?.source},description:{story:"`disabled` on the root disables the control through context and sets\n`data-disabled` for styling.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
	args: {
		readOnly: true
	},
	render: args => (
		<Field.Root {...args}>
			<Label>Policy number</Label>
			<DemoInput defaultValue="POL-2049-118" />
			<Field.Description>Assigned by the carrier; contact support to change it.</Field.Description>
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Policy number' });

		await expect(input).toHaveAttribute('readonly');
		await expect(input).not.toBeDisabled();
		await expect(canvasElement.querySelector('[data-slot=field][data-readonly]')).not.toBeNull();
	}
}`,...I.parameters?.docs?.source},description:{story:"`readOnly` on the root makes the control read-only through context and sets\n`data-readonly` for styling. Unlike `disabled`, the value stays focusable,\ncopyable and submitted.",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Field.Group className="w-160">
			<Field.Root orientation="horizontal" data-testid="short">
				<Label>Full name</Label>
				<DemoInput defaultValue="Rafa Moro" className="w-72" />
			</Field.Root>

			<Field.Root orientation="horizontal" data-testid="long">
				<Label>Title</Label>
				<Field.Content className="w-72">
					<DemoInput placeholder="Software engineer" />
					<Field.Description>Shown on your public profile.</Field.Description>
				</Field.Content>
			</Field.Root>

			<Field.Root orientation="horizontal" data-testid="switch">
				<Field.Content>
					<Label>Auto-renew</Label>
					<Field.Description>Renews the policy automatically before it expires.</Field.Description>
				</Field.Content>
				<DemoSwitch className="self-center" />
			</Field.Root>

			<div className="w-[20rem]" data-testid="narrow">
				<Field.Root orientation="horizontal">
					<Label>Email</Label>
					<DemoInput type="email" placeholder="you@example.com" className="w-40" />
				</Field.Root>
			</div>
		</Field.Group>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const rect = (element: Element) => element.getBoundingClientRect();

		const short = canvas.getByTestId('short');
		const long = canvas.getByTestId('long');
		const shortInput = short.querySelector('input') as HTMLElement;
		const longInput = long.querySelector('input') as HTMLElement;

		// Controls line up on the right whatever the label measures.
		await expect(rect(shortInput).left).toBe(rect(longInput).left);
		await expect(Math.round(rect(shortInput).right)).toBe(Math.round(rect(short).right));

		// A right-hand Field.Content stacks the control and its message.
		const controlDescription = long.querySelector('[data-slot=field-description]') as HTMLElement;

		await expect(rect(controlDescription).left).toBe(rect(longInput).left);
		await expect(rect(controlDescription).top).toBeGreaterThanOrEqual(rect(longInput).bottom);
		await expect(longInput).toHaveAccessibleDescription('Shown on your public profile.');

		// A natural-width control sits at the right edge too.
		const toggle = canvas.getByRole('switch', { name: 'Auto-renew' });

		await expect(Math.round(rect(toggle).right)).toBe(
			Math.round(rect(canvas.getByTestId('switch')).right)
		);

		// A description right under its label touches it, as in Figma: no gap between the two.
		const switchField = canvas.getByTestId('switch');
		const switchLabel = switchField.querySelector('[data-slot=label]') as HTMLElement;
		const switchDescription = switchField.querySelector(
			'[data-slot=field-description]'
		) as HTMLElement;

		await expect(rect(switchDescription).top).toBe(rect(switchLabel).bottom);

		// Horizontal never folds: the row holds even when the field is narrow.
		const narrow = canvas.getByTestId('narrow');
		const narrowLabel = narrow.querySelector('label') as HTMLElement;
		const narrowInput = narrow.querySelector('input') as HTMLElement;

		await expect(rect(narrowLabel).right).toBeLessThanOrEqual(rect(narrowInput).left);
	}
}`,...L.parameters?.docs?.source},description:{story:"`horizontal` is one row at every width. The first child fills the row and\neverything after it keeps its natural width, aligned to the right edge, so\nthe controls of stacked fields line up whatever their labels measure. Wrap a\nlabel with its description, or a control with its messages, in\n`Field.Content`. A control sets its own width: `Input` is `w-full`, so it\ngets one here.",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="flex flex-col gap-8">
			<div className="w-full max-w-160" data-testid="wide">
				<Field.Root orientation="responsive">
					<Label>Email</Label>
					<Field.Content className="@md/field:w-72">
						<DemoInput type="email" placeholder="you@example.com" />
						<Field.Description>
							We only use this to send policy documents, and never to contact you about anything
							else.
						</Field.Description>
					</Field.Content>
				</Field.Root>
			</div>

			<div className="w-full max-w-[20rem]" data-testid="narrow">
				<Field.Root orientation="responsive">
					<Label>Email</Label>
					<Field.Content>
						<DemoInput type="email" placeholder="you@example.com" />
						<Field.Description>We only use this to send policy documents.</Field.Description>
					</Field.Content>
				</Field.Root>
			</div>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const rect = (element: Element) => element.getBoundingClientRect();

		const wide = canvas.getByTestId('wide');
		const wideLabel = wide.querySelector('label') as HTMLElement;
		const wideInput = wide.querySelector('input') as HTMLElement;
		const wideContent = wide.querySelector('[data-slot=field-content]') as HTMLElement;

		await expect(rect(wideLabel).right).toBeLessThanOrEqual(rect(wideInput).left);

		// The width the content was given holds: the root sets no child width from
		// \`md\` up, so a two-line description does not push it to its max-content
		// width and fold the row.
		await expect(rect(wideContent).width).toBe(288);

		const narrow = canvas.getByTestId('narrow');
		const narrowLabel = narrow.querySelector('label') as HTMLElement;
		const narrowInput = narrow.querySelector('input') as HTMLElement;

		await expect(rect(narrowInput).top).toBeGreaterThanOrEqual(rect(narrowLabel).bottom);
		await expect(rect(narrowInput).left).toBe(rect(narrowLabel).left);
	}
}`,...R.parameters?.docs?.source},description:{story:"`responsive` stacks the parts below `28rem` and behaves like `horizontal`\nfrom there: first child fills, the rest keep their width on the right. It\nmeasures the field itself, so it needs no particular wrapper. A width that\nshould only apply once horizontal goes behind `@md/field:`.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Field.Group>
			<Field.Root required>
				<Label>Full name</Label>
				<DemoInput placeholder="Jane Doe" />
			</Field.Root>

			<Field.Root required invalid>
				<Label>Email</Label>
				<DemoInput type="email" defaultValue="not-an-email" />
				<Field.Error>Enter a valid email address.</Field.Error>
			</Field.Root>

			<Field.Root>
				<Label optional>Phone number</Label>
				<DemoInput type="tel" placeholder="+1 (555) 000-0000" />
			</Field.Root>
		</Field.Group>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const ids = canvas.getAllByRole('textbox').map(input => input.id);

		await expect(new Set(ids).size).toBe(3);
		await expect(canvas.getAllByRole('alert')).toHaveLength(1);
	}
}`,...z.parameters?.docs?.source},description:{story:"`Field.Group` stacks fields and owns the space between them. Each field gets\nits own ids, so several on one page never collide.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [hasClaims, setHasClaims] = useState(true);

		return (
			<Field.Group className="w-120">
				<Field.Root orientation="horizontal" labelId="claims-question">
					<Label>Any claims in the last five years?</Label>
					<DemoSwitch checked={hasClaims} onCheckedChange={setHasClaims} />
				</Field.Root>

				{hasClaims && (
					<Field.Dependent aria-labelledby="claims-question">
						<Field.Root required>
							<Label>Number of claims</Label>
							<DemoInput inputMode="numeric" placeholder="2" />
						</Field.Root>
						<Field.Root>
							<Label optional>Largest claim amount</Label>
							<DemoInput inputMode="decimal" placeholder="$12,500" />
						</Field.Root>
					</Field.Dependent>
				)}

				<Field.Root>
					<Label optional>Notes for the underwriter</Label>
					<DemoInput />
				</Field.Root>
			</Field.Group>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const question = 'Any claims in the last five years?';

		const dependent = canvas.getByRole('group', { name: question });

		await expect(within(dependent).getAllByRole('textbox')).toHaveLength(2);
		await expect(getComputedStyle(dependent).borderLeftWidth).toBe('2px');
		await expect(getComputedStyle(dependent).paddingLeft).toBe('16px');

		await userEvent.click(canvas.getByRole('switch', { name: question }));

		await waitFor(() => expect(canvas.queryByRole('group', { name: question })).toBeNull());
	}
}`,...B.parameters?.docs?.source},description:{story:"`Field.Dependent` holds the fields another field reveals, indented behind a\nrule right after it. Named after that field's label through\n`aria-labelledby` (set the label's id with `labelId` on its root), it is a\ngroup a screen reader announces with the question. The app decides when it\nshows: here, while the switch is on.",...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	render: () => (
		<Field.Dependent>
			<Field.Root>
				<Label>Number of claims</Label>
				<DemoInput />
			</Field.Root>
		</Field.Dependent>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.queryByRole('group')).toBeNull();
		await expect(canvas.getByRole('textbox', { name: 'Number of claims' })).toBeVisible();
	}
}`,...V.parameters?.docs?.source},description:{story:"Without `aria-labelledby` or `aria-label`, `Field.Dependent` keeps its\nindent but is no group: an unnamed group only adds verbosity.",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	render: () => (
		<Field.Dependent aria-label="Claim details">
			<Field.Root>
				<Label>Number of claims</Label>
				<DemoInput />
			</Field.Root>
		</Field.Dependent>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const dependent = canvas.getByRole('group', { name: 'Claim details' });

		await expect(
			within(dependent).getByRole('textbox', { name: 'Number of claims' })
		).toBeVisible();
	}
}`,...H.parameters?.docs?.source},description:{story:"Named with `aria-label` alone, `Field.Dependent` is a group with that name,\nfor a block whose question has no label element to point at.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="flex flex-col gap-2">
			<Label htmlFor="standalone-email">Email</Label>
			<DemoInput id="standalone-email" type="email" aria-describedby="standalone-error" />
			<Field.Error id="standalone-error">Something went wrong.</Field.Error>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('textbox', { name: 'Email' })).toHaveAttribute(
			'id',
			'standalone-email'
		);
		await expect(canvas.getByRole('alert')).toHaveAttribute('id', 'standalone-error');
	}
}`,...U.parameters?.docs?.source},description:{story:"Outside a `Field.Root` every part reads a `null` context and works on its own\nprops alone: `Label` needs its `htmlFor`, `Field.Error` its own `id`.",...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Field.Root>
			<Label htmlFor="own-input">Email</Label>
			<input id="own-input" type="email" className={inputRecipe()} />
			<Field.Description id="own-description">Points wherever you say.</Field.Description>
		</Field.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByText('Email').closest('label')).toHaveAttribute('for', 'own-input');
		await expect(canvas.getByRole('textbox', { name: 'Email' })).toHaveAttribute('id', 'own-input');
		await expect(canvas.getByText(/Points wherever/)).toHaveAttribute('id', 'own-description');
	}
}`,...W.parameters?.docs?.source},description:{story:"A context is a default, never an override: an explicit `htmlFor` or `id` on a\npart wins over what `Field.Root` provides.",...W.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [value, setValue] = useState('');
		const [touched, setTouched] = useState(false);

		const errors = touched && !value ? [{ message: 'Required' }] : undefined;

		return (
			<Field.Root invalid={!!errors} required>
				<Label>Email</Label>
				<DemoInput
					type="email"
					value={value}
					onChange={event => setValue(event.target.value)}
					onBlur={() => setTouched(true)}
				/>
				<ErrorProvider errors={errors}>
					<Field.Error />
				</ErrorProvider>
			</Field.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const input = canvas.getByRole('textbox', { name: 'Email' });

		await expect(canvas.queryByRole('alert')).toBeNull();

		await userEvent.click(input);
		await userEvent.tab();

		await expect(await canvas.findByRole('alert')).toHaveTextContent('Required');
		await expect(input).toHaveAttribute('aria-invalid', 'true');

		await userEvent.type(input, 'jane@example.com');

		await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());
		await expect(input).not.toHaveAttribute('aria-invalid');
	}
}`,...K.parameters?.docs?.source},description:{story:"`FieldContext` is an extension point: re-provided under the root with the\nerrors, a bare `<Field.Error />` renders them — here with `useState` and no\nform library. `InputContext` extends the same way with `value`, `onChange`,\n`onBlur` and `name`; see `FieldText`.",...K.parameters?.docs?.description}}}})))()}J();export{E as Default,B as Dependent,H as DependentAriaLabel,V as DependentUnnamed,P as DescriptionBeforeError,F as Disabled,M as ErrorWithTypes,K as ErrorsFromContext,z as Group,L as Horizontal,A as Invalid,j as MultipleErrors,N as NoError,O as Optional,W as OwnPropsWin,I as ReadOnly,D as Required,R as Responsive,U as StandaloneOutsideField,k as WithTooltip,q as __namedExportsOrder,C as default};