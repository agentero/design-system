import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-BsYr0DB8.js";import{n,t as r}from"./runtime-glbVCfgk.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{n as a,t as o}from"./button-CAqy4kWK.js";import{r as s,t as c}from"./label-DBdptVIp.js";import{n as l,t as u}from"./field-CD91uwaR.js";import{n as d,t as f}from"./context-gsVcoJSH.js";import{n as p,t as m}from"./field-text-BI7P1GWP.js";import{a as h,r as g}from"./index.esm-nkRRFIOT.js";import{n as _,t as v}from"./input-tel-Bzp0UxDF.js";var y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{r(),y=t(),g(),a(),l(),p(),d(),s(),_(),b=i(),n(),{expect:x,fn:S,userEvent:C,waitFor:w,within:T}=__STORYBOOK_MODULE_TEST__,E={parameters:{docs:{description:{component:'InputTel is a US phone number field that masks as you type: the digits are\nlaid out as `(555) 123-4567`, anything else is dropped and the caret stays\nnext to the digit just edited. It is an `Input` of `type="tel"` inside an\n`InputGroup` frame with a `+1` prefix; `onChange` receives the native event\nwith the masked text already in `event.target.value`.'}}},title:`Components/InputTel`,component:v,tags:[`autodocs`],argTypes:{size:{control:`radio`,options:[`sm`,`md`,`lg`]},placeholder:{control:`text`},disabled:{control:`boolean`},readOnly:{control:`boolean`},"aria-invalid":{control:`boolean`}},args:{"aria-label":`Phone number`,onChange:S(e=>e.target.value)},decorators:[e=>(0,b.jsx)(`div`,{style:{maxWidth:`24rem`},children:(0,b.jsx)(e,{})})]},D=e=>Array.from(e.querySelectorAll(`[data-slot="input-tel"]`)),O=e=>e.mock.results.at(-1)?.value,k={play:async({args:e,canvasElement:t})=>{let n=T(t),r=n.getByRole(`textbox`,{name:`Phone number`});await x(r).toHaveAttribute(`type`,`tel`),await x(n.getByText(`+1`)).toBeInTheDocument(),await C.type(r,`5551234567`),await x(r).toHaveValue(`(555) 123-4567`),await x(O(e.onChange)).toBe(`(555) 123-4567`)}},A={render:function(e){let[t,n]=(0,y.useState)(``);return(0,b.jsx)(v,{...e,value:t,onChange:t=>{n(t.target.value),e.onChange?.(t)}})},play:async({args:e,canvasElement:t})=>{let n=T(t).getByRole(`textbox`,{name:`Phone number`});await C.type(n,`555123`),await x(n).toHaveValue(`(555) 123-`),await x(O(e.onChange)).toBe(`(555) 123-`)}},j={play:async({canvasElement:e})=>{let t=T(e).getByRole(`textbox`,{name:`Phone number`});await C.type(t,`5551234567`),await C.type(t,`9`,{initialSelectionStart:2,initialSelectionEnd:2}),await x(t).toHaveValue(`(595) 512-3456`),await w(()=>x(t.selectionStart).toBe(3))}},M={play:async({canvasElement:e})=>{let t=T(e).getByRole(`textbox`,{name:`Phone number`});await C.type(t,`555`),await x(t).toHaveValue(`(555) `),await C.keyboard(`{Backspace}`),await x(t).toHaveValue(`(555`),await C.keyboard(`{Backspace}`),await x(t).toHaveValue(`(55`)}},N={play:async({args:e,canvasElement:t})=>{let n=T(t).getByRole(`textbox`,{name:`Phone number`});await C.click(n),await C.paste(`555-123-4567`),await x(n).toHaveValue(`(555) 123-4567`),await x(O(e.onChange)).toBe(`(555) 123-4567`)}},P={play:async({args:e,canvasElement:t})=>{let n=T(t).getByRole(`textbox`,{name:`Phone number`});await C.click(n),await C.paste(`+1 (555) 123-4567`),await x(n).toHaveValue(`(555) 123-4567`),await x(O(e.onChange)).toBe(`(555) 123-4567`)}},F={render:()=>(0,b.jsxs)(m,{children:[(0,b.jsx)(c,{children:`Phone number`}),(0,b.jsx)(v,{}),(0,b.jsx)(u.Description,{children:`We only call about your account.`})]}),play:async({canvasElement:e})=>{let t=T(e).getByRole(`textbox`,{name:`Phone number`});await x(t).toHaveAccessibleDescription(`We only call about your account.`),await C.type(t,`5551234567`),await x(t).toHaveValue(`(555) 123-4567`)}},I=S(e=>e),L={beforeEach:()=>{I.mockClear()},render:function(e){let{register:t,handleSubmit:n}=h({defaultValues:{phone:``}});return(0,b.jsxs)(`form`,{"aria-label":`Contact`,noValidate:!0,onSubmit:n(e=>I(e)),style:{display:`grid`,gap:`1rem`},children:[(0,b.jsx)(v,{"aria-label":e[`aria-label`],...t(`phone`)}),(0,b.jsx)(o,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{let t=T(e),n=t.getByRole(`textbox`,{name:`Phone number`});await C.type(n,`5551234567`),await C.click(t.getByRole(`button`,{name:`Save`})),await w(()=>x(I).toHaveBeenCalledWith({phone:`(555) 123-4567`}))}},R={tags:[`!manifest`],render:function(e){let{register:t}=h({defaultValues:{phone:`(555) 123-4567`}});return(0,b.jsx)(v,{"aria-label":e[`aria-label`],...t(`phone`)})},play:async({canvasElement:e})=>{let t=T(e).getByRole(`textbox`,{name:`Phone number`});await x(t).toHaveValue(`(555) 123-4567`),await C.type(t,`9`,{initialSelectionStart:2,initialSelectionEnd:2}),await x(t).toHaveValue(`(595) 512-3456`),await w(()=>x(t.selectionStart).toBe(3))}},z={tags:[`!manifest`],render:e=>(0,b.jsx)(f,{value:{onChange:e.onChange},children:(0,b.jsx)(v,{"aria-label":e[`aria-label`]})}),play:async({args:e,canvasElement:t})=>{let n=T(t).getByRole(`textbox`,{name:`Phone number`});await C.type(n,`5551234567`),await x(n).toHaveValue(`(555) 123-4567`),await x(O(e.onChange)).toBe(`(555) 123-4567`),await x(e.onChange).toHaveBeenCalledTimes(10)}},B={args:{disabled:!0,defaultValue:`(555) 123-4567`},play:async({canvasElement:e})=>{let t=T(e);await x(t.getByRole(`textbox`,{name:`Phone number`})).toBeDisabled()}},V={render:()=>(0,b.jsxs)(m,{invalid:!0,children:[(0,b.jsx)(c,{children:`Phone number`}),(0,b.jsx)(v,{defaultValue:`(555) 12`}),(0,b.jsx)(u.Error,{errors:[{message:`Enter a 10-digit phone number.`}]})]}),play:async({canvasElement:e})=>{let t=T(e).getByLabelText(`Phone number`);await x(t).toHaveAttribute(`aria-invalid`,`true`),await x(t).toHaveAccessibleDescription(`Enter a 10-digit phone number.`)}},H={render:e=>(0,b.jsxs)(`div`,{style:{display:`grid`,gap:`1rem`},children:[(0,b.jsx)(v,{...e,size:`sm`,"aria-label":`Small`,defaultValue:`(555) 123-4567`}),(0,b.jsx)(v,{...e,size:`md`,"aria-label":`Medium`,defaultValue:`(555) 123-4567`}),(0,b.jsx)(v,{...e,size:`lg`,"aria-label":`Large`,defaultValue:`(555) 123-4567`})]}),play:async({canvasElement:e})=>{let t=D(e).map(e=>e.getBoundingClientRect().height);await x(t).toEqual([32,40,48])}},U=[`Default`,`Controlled`,`CaretInTheMiddle`,`BackspaceOverMaskCharacters`,`Paste`,`PasteWithCountryCode`,`InsideFieldText`,`WithReactHookForm`,`WithReactHookFormDefaultValue`,`WithInputContext`,`Disabled`,`Invalid`,`AllSizes`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Phone number' });

		await expect(input).toHaveAttribute('type', 'tel');
		await expect(canvas.getByText('+1')).toBeInTheDocument();

		await userEvent.type(input, '5551234567');

		await expect(input).toHaveValue('(555) 123-4567');
		await expect(lastValue(args.onChange)).toBe('(555) 123-4567');
	}
}`,...k.parameters?.docs?.source},description:{story:"An uncontrolled phone field with its `+1` prefix. Typing the ten digits lays\nthem out as `(555) 123-4567`, and every `onChange` call carries the masked\ntext in `event.target.value`; the prefix never enters the value.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
	render: function Render(args) {
		const [phone, setPhone] = useState('');

		return (
			<InputTel
				{...args}
				value={phone}
				onChange={event => {
					setPhone(event.target.value);
					args.onChange?.(event);
				}}
			/>
		);
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Phone number' });

		await userEvent.type(input, '555123');

		await expect(input).toHaveValue('(555) 123-');
		await expect(lastValue(args.onChange)).toBe('(555) 123-');
	}
}`,...A.parameters?.docs?.source},description:{story:"A controlled phone field. The state that owns the value stores what\n`event.target.value` reports, which is already masked, and the input shows\nit back unchanged. A partial number carries the separator that comes before\nthe next digit, so six digits read `(555) 123-`.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole<HTMLInputElement>('textbox', { name: 'Phone number' });

		await userEvent.type(input, '5551234567');
		await userEvent.type(input, '9', { initialSelectionStart: 2, initialSelectionEnd: 2 });

		await expect(input).toHaveValue('(595) 512-3456');
		await waitFor(() => expect(input.selectionStart).toBe(3));
	}
}`,...j.parameters?.docs?.source},description:{story:`Editing in the middle of a full number: a digit typed after \`(5\` shifts the
rest right, the eleventh digit falls off the end and the caret stays after
the digit just typed instead of jumping to the end.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Phone number' });

		await userEvent.type(input, '555');
		await expect(input).toHaveValue('(555) ');

		await userEvent.keyboard('{Backspace}');
		await expect(input).toHaveValue('(555');

		await userEvent.keyboard('{Backspace}');
		await expect(input).toHaveValue('(55');
	}
}`,...M.parameters?.docs?.source},description:{story:"Backspace over the mask's own characters: after `555` the field shows\n`(555) `, and deleting backwards trims the separators along with the digit\nunder the caret instead of leaving a dangling `) `.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Phone number' });

		await userEvent.click(input);
		await userEvent.paste('555-123-4567');

		await expect(input).toHaveValue('(555) 123-4567');
		await expect(lastValue(args.onChange)).toBe('(555) 123-4567');
	}
}`,...N.parameters?.docs?.source},description:{story:"A pasted number in any format is reduced to its digits and masked, so\n`555-123-4567` from a clipboard ends up as `(555) 123-4567`.",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Phone number' });

		await userEvent.click(input);
		await userEvent.paste('+1 (555) 123-4567');

		await expect(input).toHaveValue('(555) 123-4567');
		await expect(lastValue(args.onChange)).toBe('(555) 123-4567');
	}
}`,...P.parameters?.docs?.source},description:{story:"A number that carries the `+1` country code, as copied from a signature or\nfilled in by the browser's autofill, loses the code and keeps its ten\nnational digits: `+1 (555) 123-4567` ends up as `(555) 123-4567`.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	render: () => (
		<FieldText>
			<Label>Phone number</Label>
			<InputTel />
			<Field.Description>We only call about your account.</Field.Description>
		</FieldText>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Phone number' });

		await expect(input).toHaveAccessibleDescription('We only call about your account.');

		await userEvent.type(input, '5551234567');

		await expect(input).toHaveValue('(555) 123-4567');
	}
}`,...F.parameters?.docs?.source},description:{story:"Inside a `FieldText` the input takes its label, description and states from\nthe field, and the masked value still reaches a handler the field provides.",...F.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
	beforeEach: () => {
		onSubmit.mockClear();
	},
	render: function Render(args) {
		const { register, handleSubmit } = useForm<ContactValues>({
			defaultValues: { phone: '' }
		});

		return (
			<form
				aria-label="Contact"
				noValidate
				onSubmit={handleSubmit(values => onSubmit(values))}
				style={{ display: 'grid', gap: '1rem' }}>
				<InputTel aria-label={args['aria-label']} {...register('phone')} />
				<Button type="submit">Save</Button>
			</form>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Phone number' });

		await userEvent.type(input, '5551234567');
		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({ phone: '(555) 123-4567' }));
	}
}`,...L.parameters?.docs?.source},description:{story:"Registered with react-hook-form, the form receives the masked value: the\n`register` handler reads `event.target.value` like any other change.",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
	tags: ['!manifest'],
	render: function Render(args) {
		const { register } = useForm<ContactValues>({
			defaultValues: { phone: '(555) 123-4567' }
		});

		return <InputTel aria-label={args['aria-label']} {...register('phone')} />;
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole<HTMLInputElement>('textbox', { name: 'Phone number' });

		await expect(input).toHaveValue('(555) 123-4567');
		await userEvent.type(input, '9', { initialSelectionStart: 2, initialSelectionEnd: 2 });

		await expect(input).toHaveValue('(595) 512-3456');
		await waitFor(() => expect(input.selectionStart).toBe(3));
	}
}`,...R.parameters?.docs?.source},description:{story:`Regression check, kept out of the manifest: react-hook-form writes the
default value straight into the DOM after mount, and the first edit in the
middle of it still keeps the caret after the digit just typed.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
	tags: ['!manifest'],
	render: args => (
		<InputContext value={{ onChange: args.onChange }}>
			<InputTel aria-label={args['aria-label']} />
		</InputContext>
	),
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Phone number' });

		await userEvent.type(input, '5551234567');

		await expect(input).toHaveValue('(555) 123-4567');
		await expect(lastValue(args.onChange)).toBe('(555) 123-4567');
		await expect(args.onChange).toHaveBeenCalledTimes(10);
	}
}`,...z.parameters?.docs?.source},description:{story:`Regression check, kept out of the manifest: a handler handed down through
\`InputContext\` runs once per keystroke, after the mask, so it reads the
masked value too.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
	args: {
		disabled: true,
		defaultValue: '(555) 123-4567'
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('textbox', { name: 'Phone number' })).toBeDisabled();
	}
}`,...B.parameters?.docs?.source},description:{story:`A disabled phone field keeps its masked value and takes no input.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
	render: () => (
		<FieldText invalid>
			<Label>Phone number</Label>
			<InputTel defaultValue="(555) 12" />
			<Field.Error errors={[{ message: 'Enter a 10-digit phone number.' }]} />
		</FieldText>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByLabelText('Phone number');

		await expect(input).toHaveAttribute('aria-invalid', 'true');
		await expect(input).toHaveAccessibleDescription('Enter a 10-digit phone number.');
	}
}`,...V.parameters?.docs?.source},description:{story:"`invalid` on the surrounding `FieldText` sets `aria-invalid` on the input,\nwhich paints the frame's destructive border, and `Field.Error` is announced\nwith the input.",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
	render: args => (
		<div style={{ display: 'grid', gap: '1rem' }}>
			<InputTel {...args} size="sm" aria-label="Small" defaultValue="(555) 123-4567" />
			<InputTel {...args} size="md" aria-label="Medium" defaultValue="(555) 123-4567" />
			<InputTel {...args} size="lg" aria-label="Large" defaultValue="(555) 123-4567" />
		</div>
	),
	play: async ({ canvasElement }) => {
		const heights = getFrames(canvasElement).map(frame => frame.getBoundingClientRect().height);

		await expect(heights).toEqual([32, 40, 48]);
	}
}`,...H.parameters?.docs?.source},description:{story:`The three sizes match Input's: the frame is 32, 40 or 48px tall.`,...H.parameters?.docs?.description}}}})))()}W();export{H as AllSizes,M as BackspaceOverMaskCharacters,j as CaretInTheMiddle,A as Controlled,k as Default,B as Disabled,F as InsideFieldText,V as Invalid,N as Paste,P as PasteWithCountryCode,z as WithInputContext,L as WithReactHookForm,R as WithReactHookFormDefaultValue,U as __namedExportsOrder,E as default};