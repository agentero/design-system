import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-glbVCfgk.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{r as i,t as a}from"./label-DdD7EqME.js";import{n as o,t as s}from"./field-DGGReo1g.js";import{n as c,t as l}from"./field-text-CAxt4dNh.js";import{n as u,t as d}from"./input-password-CwKq7VC8.js";var f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{n(),o(),c(),i(),u(),f=r(),t(),{expect:p,userEvent:m,within:h}=__STORYBOOK_MODULE_TEST__,g={parameters:{docs:{description:{component:"InputPassword is a password field with a show/hide toggle at the end of its\nframe. It is an `Input` inside an `InputGroup`: `className` styles the\nframe and every other prop reaches the `<input>`, which takes its label,\nmessages and states from a surrounding `FieldText`. The toggle is not\nrendered while the input is disabled."}}},title:`Components/InputPassword`,component:d,tags:[`autodocs`],argTypes:{size:{control:`radio`,options:[`sm`,`md`,`lg`]},placeholder:{control:`text`},disabled:{control:`boolean`},readOnly:{control:`boolean`},required:{control:`boolean`},"aria-invalid":{control:`boolean`}},args:{"aria-label":`Password`,autoComplete:`current-password`},decorators:[e=>(0,f.jsx)(`div`,{style:{maxWidth:`24rem`},children:(0,f.jsx)(e,{})})]},_=e=>Array.from(e.querySelectorAll(`[data-slot="input-password"]`)),v={play:async({canvasElement:e})=>{let t=h(e),n=t.getByLabelText(`Password`);await p(n).toHaveAttribute(`type`,`password`),await m.type(n,`correct horse`),await m.click(t.getByRole(`button`,{name:`Show password`})),await p(n).toHaveAttribute(`type`,`text`),await p(n).toHaveFocus(),await p(n).toHaveValue(`correct horse`),await p(t.getByRole(`button`,{name:`Hide password`})).toBeInTheDocument(),await m.click(t.getByRole(`button`,{name:`Hide password`})),await p(n).toHaveAttribute(`type`,`password`),await p(n).toHaveFocus()}},y={render:e=>(0,f.jsxs)(`div`,{style:{display:`grid`,gap:`1rem`},children:[(0,f.jsx)(d,{...e,disabled:!0,defaultValue:`hunter22`}),(0,f.jsx)(`fieldset`,{disabled:!0,style:{border:0,margin:0,padding:0},children:(0,f.jsx)(d,{...e,"aria-label":`New password`,autoComplete:`new-password`})})]}),play:async({canvasElement:e})=>{let t=h(e);await p(t.getByLabelText(`Password`)).toBeDisabled(),await p(t.getByLabelText(`New password`)).toBeDisabled(),await p(t.queryByRole(`button`)).not.toBeInTheDocument()}},b={render:e=>(0,f.jsxs)(`div`,{style:{display:`grid`,gap:`1.5rem`},children:[(0,f.jsx)(d,{...e,"aria-label":`Valid password`,defaultValue:`hunter22`}),(0,f.jsxs)(l,{invalid:!0,children:[(0,f.jsx)(a,{children:`Password`}),(0,f.jsx)(d,{autoComplete:`new-password`,defaultValue:`hunter`}),(0,f.jsx)(s.Error,{errors:[{message:`Use at least 8 characters.`}]})]})]}),play:async({canvasElement:e})=>{let t=h(e).getByLabelText(`Password`),[n,r]=_(e);await p(t).toHaveAttribute(`aria-invalid`,`true`),await p(t).toHaveAccessibleDescription(`Use at least 8 characters.`),await p(getComputedStyle(r).borderColor).not.toBe(getComputedStyle(n).borderColor)}},x={render:e=>(0,f.jsxs)(`div`,{style:{display:`grid`,gap:`1rem`},children:[(0,f.jsx)(d,{...e,size:`sm`,"aria-label":`Small`}),(0,f.jsx)(d,{...e,size:`md`,"aria-label":`Medium`}),(0,f.jsx)(d,{...e,size:`lg`,"aria-label":`Large`})]}),play:async({canvasElement:e})=>{let t=_(e).map(e=>{let t=e.getBoundingClientRect(),n=e.querySelector(`button`).getBoundingClientRect(),r=e.querySelector(`button svg`).getBoundingClientRect();return{frame:t.height,button:n.height,icon:r.height,top:n.top-t.top,bottom:t.bottom-n.bottom,right:t.right-n.right}});await p(t).toEqual([{frame:32,button:24,icon:20,top:4,bottom:4,right:4},{frame:40,button:32,icon:20,top:4,bottom:4,right:4},{frame:48,button:32,icon:20,top:8,bottom:8,right:8}])}},S={render:()=>(0,f.jsxs)(`div`,{style:{display:`grid`,gap:`1.5rem`},children:[(0,f.jsxs)(l,{required:!0,children:[(0,f.jsx)(a,{children:`Password`}),(0,f.jsx)(d,{autoComplete:`new-password`}),(0,f.jsx)(s.Description,{children:`At least 8 characters.`})]}),(0,f.jsxs)(l,{disabled:!0,children:[(0,f.jsx)(a,{children:`Current password`}),(0,f.jsx)(d,{autoComplete:`current-password`,defaultValue:`hunter22`})]})]}),play:async({canvasElement:e})=>{let t=h(e),n=t.getByLabelText(/^Password/),r=t.getByLabelText(`Current password`);await p(n).toBeRequired(),await p(n).toHaveAccessibleDescription(`At least 8 characters.`),await p(t.getByRole(`button`,{name:`Show password`})).toBeInTheDocument(),await p(r).toBeDisabled(),await p(t.getAllByRole(`button`)).toHaveLength(1)}},C=[`Default`,`Disabled`,`Invalid`,`AllSizes`,`InsideFieldText`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByLabelText('Password');

		await expect(input).toHaveAttribute('type', 'password');
		await userEvent.type(input, 'correct horse');

		await userEvent.click(canvas.getByRole('button', { name: 'Show password' }));
		await expect(input).toHaveAttribute('type', 'text');
		await expect(input).toHaveFocus();
		await expect(input).toHaveValue('correct horse');
		await expect(canvas.getByRole('button', { name: 'Hide password' })).toBeInTheDocument();

		await userEvent.click(canvas.getByRole('button', { name: 'Hide password' }));
		await expect(input).toHaveAttribute('type', 'password');
		await expect(input).toHaveFocus();
	}
}`,...v.parameters?.docs?.source},description:{story:`The value starts hidden. The toggle shows it as plain text and hides it
again; pressing it leaves focus and the caret in the input.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	render: args => (
		<div style={{ display: 'grid', gap: '1rem' }}>
			<InputPassword {...args} disabled defaultValue="hunter22" />
			<fieldset disabled style={{ border: 0, margin: 0, padding: 0 }}>
				<InputPassword {...args} aria-label="New password" autoComplete="new-password" />
			</fieldset>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByLabelText('Password')).toBeDisabled();
		await expect(canvas.getByLabelText('New password')).toBeDisabled();
		await expect(canvas.queryByRole('button')).not.toBeInTheDocument();
	}
}`,...y.parameters?.docs?.source},description:{story:"A disabled input has no toggle, whether `disabled` is set on the input\nitself or comes from a `<fieldset disabled>` around it.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	render: args => (
		<div style={{ display: 'grid', gap: '1.5rem' }}>
			<InputPassword {...args} aria-label="Valid password" defaultValue="hunter22" />
			<FieldText invalid>
				<Label>Password</Label>
				<InputPassword autoComplete="new-password" defaultValue="hunter" />
				<Field.Error errors={[{ message: 'Use at least 8 characters.' }]} />
			</FieldText>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByLabelText('Password');
		const [valid, invalid] = getFrames(canvasElement) as [HTMLElement, HTMLElement];

		await expect(input).toHaveAttribute('aria-invalid', 'true');
		await expect(input).toHaveAccessibleDescription('Use at least 8 characters.');
		await expect(getComputedStyle(invalid).borderColor).not.toBe(
			getComputedStyle(valid).borderColor
		);
	}
}`,...b.parameters?.docs?.source},description:{story:"`invalid` on the surrounding `FieldText` sets `aria-invalid` on the input,\nwhich paints the frame's destructive border, and `Field.Error` is announced\nwith the input.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
	render: args => (
		<div style={{ display: 'grid', gap: '1rem' }}>
			<InputPassword {...args} size="sm" aria-label="Small" />
			<InputPassword {...args} size="md" aria-label="Medium" />
			<InputPassword {...args} size="lg" aria-label="Large" />
		</div>
	),
	play: async ({ canvasElement }) => {
		const measures = getFrames(canvasElement).map(frame => {
			const box = frame.getBoundingClientRect();
			const button = frame.querySelector('button')!.getBoundingClientRect();
			const icon = frame.querySelector('button svg')!.getBoundingClientRect();

			return {
				frame: box.height,
				button: button.height,
				icon: icon.height,
				top: button.top - box.top,
				bottom: box.bottom - button.bottom,
				right: box.right - button.right
			};
		});

		await expect(measures).toEqual([
			{ frame: 32, button: 24, icon: 20, top: 4, bottom: 4, right: 4 },
			{ frame: 40, button: 32, icon: 20, top: 4, bottom: 4, right: 4 },
			{ frame: 48, button: 32, icon: 20, top: 8, bottom: 8, right: 8 }
		]);
	}
}`,...x.parameters?.docs?.source},description:{story:"The three sizes match Input's: the frame is 32, 40 or 48px tall. The toggle\nicon is 20px at every size, like the other input icons; its button grows\nwith the frame (24px at `sm`, 32px at `md` and `lg`) and sits as far from\nthe right edge as from the top and bottom.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'grid', gap: '1.5rem' }}>
			<FieldText required>
				<Label>Password</Label>
				<InputPassword autoComplete="new-password" />
				<Field.Description>At least 8 characters.</Field.Description>
			</FieldText>
			<FieldText disabled>
				<Label>Current password</Label>
				<InputPassword autoComplete="current-password" defaultValue="hunter22" />
			</FieldText>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByLabelText(/^Password/);
		const disabled = canvas.getByLabelText('Current password');

		await expect(input).toBeRequired();
		await expect(input).toHaveAccessibleDescription('At least 8 characters.');
		await expect(canvas.getByRole('button', { name: 'Show password' })).toBeInTheDocument();
		await expect(disabled).toBeDisabled();
		await expect(canvas.getAllByRole('button')).toHaveLength(1);
	}
}`,...S.parameters?.docs?.source},description:{story:"Inside a `FieldText` the input takes its label, description and states from\nthe field through the frame. A disabled field removes the toggle too.",...S.parameters?.docs?.description}}}})))()}w();export{x as AllSizes,v as Default,y as Disabled,S as InsideFieldText,b as Invalid,C as __namedExportsOrder,g as default};