import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-glbVCfgk.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./input-C53fEs_e.js";var o,s,c,l,u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),i(),o=r(),t(),{expect:s,userEvent:c,within:l}=__STORYBOOK_MODULE_TEST__,u={parameters:{docs:{description:{component:"Input is the base single-line text control. When a container such as\n`FieldText` provides `InputContext`, it picks up `id`, `aria-invalid` and\n`aria-describedby` on its own; standalone, as here, they are plain props set\nby hand.\n\nThe invalid state has no prop of its own. Mark the control `aria-invalid`\nand the destructive border follows, so the styling can never disagree with\nwhat assistive technology announces."}}},title:`Components/Input`,component:a,tags:[`autodocs`],argTypes:{size:{control:`radio`,options:[`sm`,`md`,`lg`]},type:{control:`select`,options:[`text`,`email`,`password`,`number`,`tel`,`url`,`search`,`date`,`time`]},placeholder:{control:`text`},disabled:{control:`boolean`},readOnly:{control:`boolean`},required:{control:`boolean`},"aria-invalid":{control:`boolean`}},args:{type:`text`,placeholder:`Insert value`,"aria-label":`Value`}},d={play:async({canvasElement:e})=>{let t=l(e).getByRole(`textbox`,{name:`Value`});await c.type(t,`Typed by the user`),await s(t).toHaveValue(`Typed by the user`)}},f={args:{size:`sm`}},p={args:{size:`md`}},m={args:{size:`lg`}},h={render:e=>(0,o.jsxs)(`div`,{style:{display:`grid`,gap:`1rem`,maxWidth:`20rem`},children:[(0,o.jsx)(a,{...e,size:`sm`,"aria-label":`Small input`,placeholder:`sm — 32px`}),(0,o.jsx)(a,{...e,size:`md`,"aria-label":`Medium input`,placeholder:`md — 40px`}),(0,o.jsx)(a,{...e,size:`lg`,"aria-label":`Large input`,placeholder:`lg — 48px`})]})},g={render:e=>(0,o.jsxs)(`div`,{style:{display:`grid`,gap:`1rem`,maxWidth:`20rem`},children:[(0,o.jsx)(a,{...e,type:`text`,"aria-label":`Text`,placeholder:`Text`}),(0,o.jsx)(a,{...e,type:`email`,"aria-label":`Email address`,placeholder:`you@example.com`}),(0,o.jsx)(a,{...e,type:`password`,"aria-label":`Password`,placeholder:`Password`}),(0,o.jsx)(a,{...e,type:`number`,"aria-label":`Amount`,placeholder:`0`}),(0,o.jsx)(a,{...e,type:`date`,"aria-label":`Date`,placeholder:``})]})},_={args:{type:`email`,"aria-label":`Email`,"aria-invalid":!0,"aria-describedby":`email-error`,defaultValue:`not-an-email`},render:e=>(0,o.jsxs)(`div`,{style:{display:`grid`,gap:`0.25rem`,maxWidth:`20rem`},children:[(0,o.jsx)(a,{...e}),(0,o.jsx)(`span`,{id:`email-error`,children:`Enter a valid email address.`})]}),play:async({canvasElement:e})=>{let t=l(e).getByRole(`textbox`,{name:`Email`});await s(t).toHaveAttribute(`aria-invalid`,`true`),await s(t).toHaveAccessibleDescription(`Enter a valid email address.`)}},v={args:{disabled:!0,defaultValue:`Cannot be edited`},play:async({canvasElement:e})=>{let t=l(e).getByRole(`textbox`,{name:`Value`});await s(t).toBeDisabled(),await c.type(t,`nope`),await s(t).toHaveValue(`Cannot be edited`)}},y={args:{readOnly:!0,defaultValue:`Copy me, but do not change me`},play:async({canvasElement:e})=>{let t=l(e).getByRole(`textbox`,{name:`Value`});await s(t).toHaveAttribute(`readonly`),await s(t).not.toBeDisabled()}},b=[`Default`,`Small`,`Medium`,`Large`,`AllSizes`,`Types`,`Invalid`,`Disabled`,`ReadOnly`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Value' });

		await userEvent.type(input, 'Typed by the user');
		await expect(input).toHaveValue('Typed by the user');
	}
}`,...d.parameters?.docs?.source},description:{story:"The default control at `md`, usable anywhere without a surrounding field.",...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
	args: {
		size: 'sm'
	}
}`,...f.parameters?.docs?.source},description:{story:"`sm` (32px) keeps dense layouts compact where vertical space is tight.",...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
	args: {
		size: 'md'
	}
}`,...p.parameters?.docs?.source},description:{story:"`md` (40px) is the default and covers standard form density.",...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
	args: {
		size: 'lg'
	}
}`,...m.parameters?.docs?.source},description:{story:"`lg` (48px) suits low-density forms and larger touch targets. It also raises\nthe text to `base` and the corner radius to `lg`.",...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
	render: args => (
		<div style={{ display: 'grid', gap: '1rem', maxWidth: '20rem' }}>
			<Input {...args} size="sm" aria-label="Small input" placeholder="sm — 32px" />
			<Input {...args} size="md" aria-label="Medium input" placeholder="md — 40px" />
			<Input {...args} size="lg" aria-label="Large input" placeholder="lg — 48px" />
		</div>
	)
}`,...h.parameters?.docs?.source},description:{story:`All three heights together for visual comparison.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
	render: args => (
		<div style={{ display: 'grid', gap: '1rem', maxWidth: '20rem' }}>
			<Input {...args} type="text" aria-label="Text" placeholder="Text" />
			<Input {...args} type="email" aria-label="Email address" placeholder="you@example.com" />
			<Input {...args} type="password" aria-label="Password" placeholder="Password" />
			<Input {...args} type="number" aria-label="Amount" placeholder="0" />
			<Input {...args} type="date" aria-label="Date" placeholder="" />
		</div>
	)
}`,...g.parameters?.docs?.source},description:{story:`A range of input types. The type picks the on-screen keyboard on touch
devices and the browser's own parsing, so set it even when you validate
yourself.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
	args: {
		type: 'email',
		'aria-label': 'Email',
		'aria-invalid': true,
		'aria-describedby': 'email-error',
		defaultValue: 'not-an-email'
	},
	render: args => (
		<div style={{ display: 'grid', gap: '0.25rem', maxWidth: '20rem' }}>
			<Input {...args} />
			<span id="email-error">Enter a valid email address.</span>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Email' });

		await expect(input).toHaveAttribute('aria-invalid', 'true');
		await expect(input).toHaveAccessibleDescription('Enter a valid email address.');
	}
}`,..._.parameters?.docs?.source},description:{story:"The invalid treatment comes purely from `aria-invalid`, so the border can\nnever disagree with what assistive technology announces. Point\n`aria-describedby` at the message so it is read out with the control.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
	args: {
		disabled: true,
		defaultValue: 'Cannot be edited'
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Value' });

		await expect(input).toBeDisabled();
		await userEvent.type(input, 'nope');
		await expect(input).toHaveValue('Cannot be edited');
	}
}`,...v.parameters?.docs?.source},description:{story:`A disabled input keeps its value readable but blocks interaction, drops its
shadow and leaves the tab order.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	args: {
		readOnly: true,
		defaultValue: 'Copy me, but do not change me'
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Value' });

		await expect(input).toHaveAttribute('readonly');
		await expect(input).not.toBeDisabled();
	}
}`,...y.parameters?.docs?.source},description:{story:`Read-only inputs stay focusable and copyable and still submit their value —
reach for this over \`disabled\` when the user needs to read or copy something
they cannot change.`,...y.parameters?.docs?.description}}}})))()}x();export{h as AllSizes,d as Default,v as Disabled,_ as Invalid,m as Large,p as Medium,y as ReadOnly,f as Small,g as Types,b as __namedExportsOrder,u as default};