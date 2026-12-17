import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-DZPt-ZTM.js";import{n,t as r}from"./runtime-glbVCfgk.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{r as a,t as o}from"./label-DdD7EqME.js";import{n as s,t as c}from"./field-DGGReo1g.js";import{n as l,t as u}from"./context-DL5ax5Q2.js";import{n as d,t as f}from"./input-group-CMABSMC_.js";import{n as p,t as m}from"./field-text-CAxt4dNh.js";import{a as h,r as g,t as _}from"./index.esm-CfNLkfg0.js";import{n as v,t as y}from"./input-number-CehbmVeZ.js";var b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y;function X(){return(X=e((()=>{r(),b=t(),g(),s(),p(),l(),d(),a(),v(),x=i(),n(),{expect:S,fn:C,userEvent:w,waitFor:T,within:E}=__STORYBOOK_MODULE_TEST__,D={parameters:{docs:{description:{component:"InputNumber is a text field that only takes digits and a decimal point and\nformats them as the user types: thousands separators on request, leading\nzeros kept unless turned off, no sign. `onChange` fires with the formatted text in\n`event.target.value`. On mobile devices it shows a keypad with a decimal\nkey. It is an `Input` driven by\n`react-number-format`, so it takes its label, messages and states from a surrounding `FieldText`."}}},title:`Components/InputNumber`,component:y,tags:[`autodocs`],argTypes:{size:{control:`radio`,options:[`sm`,`md`,`lg`]},type:{control:`radio`,options:[`text`,`tel`,`password`]},thousandSeparator:{control:`boolean`},allowLeadingZeros:{control:`boolean`},maxNumber:{control:`number`},placeholder:{control:`text`},disabled:{control:`boolean`},readOnly:{control:`boolean`},required:{control:`boolean`},"aria-invalid":{control:`boolean`}},args:{"aria-label":`Premium`,onChange:C(e=>e.target.value)},decorators:[e=>(0,x.jsx)(`div`,{style:{maxWidth:`24rem`},children:(0,x.jsx)(e,{})})]},O=e=>e.mock.results.at(-1)?.value,k=(0,b.createRef)(),A={render:e=>(0,x.jsx)(y,{...e,ref:k}),play:async({args:e,canvasElement:t})=>{let n=E(t).getByRole(`textbox`,{name:`Premium`});await w.type(n,`12abc34-`),await S(n).toHaveValue(`1234`),await S(O(e.onChange)).toBe(`1234`),await S(k.current).toBe(n)}},j={args:{type:`tel`,"aria-label":`NPN`},play:async({canvasElement:e})=>{let t=E(e).getByRole(`textbox`,{name:`NPN`});await S(t).toHaveAttribute(`type`,`tel`),await w.type(t,`2a9`),await S(t).toHaveValue(`29`)}},M={args:{thousandSeparator:!0},play:async({args:e,canvasElement:t})=>{let n=E(t).getByRole(`textbox`,{name:`Premium`});await w.type(n,`1234567`),await S(n).toHaveValue(`1,234,567`),await S(O(e.onChange)).toBe(`1,234,567`)}},N={render:()=>(0,x.jsxs)(`div`,{style:{display:`grid`,gap:`1.5rem`},children:[(0,x.jsxs)(m,{children:[(0,x.jsx)(o,{children:`Commission rate`}),(0,x.jsx)(y,{}),(0,x.jsx)(c.Description,{children:`Decimal keypad, so the user can type 12.5.`})]}),(0,x.jsxs)(m,{children:[(0,x.jsx)(o,{children:`NPN`}),(0,x.jsx)(y,{inputMode:`numeric`}),(0,x.jsx)(c.Description,{children:`Numeric keypad, digits only.`})]})]}),play:async({canvasElement:e})=>{let t=E(e);await S(t.getByRole(`textbox`,{name:`Commission rate`})).toHaveAttribute(`inputmode`,`decimal`),await S(t.getByRole(`textbox`,{name:`NPN`})).toHaveAttribute(`inputmode`,`numeric`)}},P={tags:[`!manifest`],render:e=>(0,x.jsx)(y,{...e,inputMode:void 0}),play:async({canvasElement:e})=>{let t=E(e);await S(t.getByRole(`textbox`,{name:`Premium`})).toHaveAttribute(`inputmode`,`decimal`)}},F={args:{maxNumber:100,"aria-label":`Commission rate`},play:async({args:e,canvasElement:t})=>{let n=E(t).getByRole(`textbox`,{name:`Commission rate`});await w.type(n,`1000`),await S(n).toHaveValue(`100`),await S(O(e.onChange)).toBe(`100`),await S(e.onChange.mock.calls).toHaveLength(3)}},I={render:e=>(0,x.jsxs)(`div`,{style:{display:`grid`,gap:`1.5rem`},children:[(0,x.jsxs)(m,{children:[(0,x.jsx)(o,{children:`ZIP code`}),(0,x.jsx)(y,{onChange:e.onChange}),(0,x.jsx)(c.Description,{children:`Keeps leading zeros: 007 stays 007.`})]}),(0,x.jsxs)(m,{children:[(0,x.jsx)(o,{children:`Amount`}),(0,x.jsx)(y,{onChange:e.onChange,thousandSeparator:!0}),(0,x.jsx)(c.Description,{children:`Drops leading zeros on blur: 0001234 becomes 1,234.`})]})]}),play:async({args:e,canvasElement:t})=>{let n=E(t),r=n.getByRole(`textbox`,{name:`ZIP code`}),i=n.getByRole(`textbox`,{name:`Amount`});await w.type(r,`007`),await w.type(i,`0001234`),await w.tab(),await S(r).toHaveValue(`007`),await S(i).toHaveValue(`1,234`),await S(O(e.onChange)).toBe(`1,234`)}},L={args:{thousandSeparator:!0},render:function(e){let[t,n]=(0,b.useState)(1234);return(0,x.jsx)(y,{...e,value:t,onChange:t=>{n(t.target.value),e.onChange?.(t)}})},play:async({canvasElement:e})=>{let t=E(e).getByRole(`textbox`,{name:`Premium`});await S(t).toHaveValue(`1,234`),await w.type(t,`5`),await S(t).toHaveValue(`12,345`)}},R={args:{thousandSeparator:!0,placeholder:`0`},render:e=>(0,x.jsxs)(f.Root,{children:[(0,x.jsx)(f.Text,{children:`$`}),(0,x.jsx)(y,{...e})]}),play:async({canvasElement:e})=>{let t=E(e),n=t.getByRole(`textbox`,{name:`Premium`});await w.type(n,`2500`),await S(n).toHaveValue(`2,500`),await S(t.getByText(`$`)).toBeInTheDocument()}},z={render:()=>(0,x.jsxs)(`div`,{style:{display:`grid`,gap:`1.5rem`},children:[(0,x.jsxs)(m,{required:!0,children:[(0,x.jsx)(o,{children:`NPN`}),(0,x.jsx)(y,{type:`tel`}),(0,x.jsx)(c.Description,{children:`The 7 to 10 digit National Producer Number.`})]}),(0,x.jsxs)(m,{invalid:!0,children:[(0,x.jsx)(o,{children:`Years in business`}),(0,x.jsx)(y,{defaultValue:150}),(0,x.jsx)(c.Error,{errors:[{message:`Enter at most 100 years.`}]})]}),(0,x.jsxs)(m,{disabled:!0,children:[(0,x.jsx)(o,{children:`Agency code`}),(0,x.jsx)(y,{defaultValue:`00412`})]})]}),play:async({canvasElement:e})=>{let t=E(e),n=t.getByLabelText(/^NPN/),r=t.getByLabelText(`Years in business`),i=t.getByLabelText(`Agency code`);await S(n).toBeRequired(),await S(n).toHaveAccessibleDescription(`The 7 to 10 digit National Producer Number.`),await S(r).toHaveAttribute(`aria-invalid`,`true`),await S(r).toHaveAccessibleDescription(`Enter at most 100 years.`),await S(getComputedStyle(r).borderColor).not.toBe(getComputedStyle(n).borderColor),await S(i).toBeDisabled(),await S(i).toHaveValue(`00412`)}},B={args:{disabled:!0,thousandSeparator:!0,defaultValue:12500},play:async({canvasElement:e})=>{let t=E(e).getByRole(`textbox`,{name:`Premium`});await S(t).toBeDisabled(),await S(t).toHaveValue(`12,500`)}},V={args:{"aria-invalid":!0,defaultValue:0},play:async({canvasElement:e})=>{let t=E(e).getByRole(`textbox`,{name:`Premium`});await S(t).toHaveAttribute(`aria-invalid`,`true`)}},H={args:{thousandSeparator:!0,defaultValue:1234},render:e=>(0,x.jsxs)(`div`,{style:{display:`grid`,gap:`1rem`},children:[(0,x.jsx)(y,{...e,size:`sm`,"aria-label":`Small`}),(0,x.jsx)(y,{...e,size:`md`,"aria-label":`Medium`}),(0,x.jsx)(y,{...e,size:`lg`,"aria-label":`Large`})]}),play:async({canvasElement:e})=>{let t=E(e).getAllByRole(`textbox`).map(e=>e.getBoundingClientRect().height);await S(t).toEqual([32,40,48])}},W={tags:[`!manifest`],render:function(e){return U=h({defaultValues:{npn:`1234`}}),(0,x.jsx)(_,{control:U.control,name:`npn`,render:({field:t})=>(0,x.jsx)(y,{"aria-label":e[`aria-label`],thousandSeparator:!0,...t})})},play:async({canvasElement:e})=>{let t=E(e).getByRole(`textbox`);await S(t).toHaveValue(`1,234`),await w.type(t,`5`),await S(t).toHaveValue(`12,345`),await S(U.getValues().npn).toBe(`12,345`),U.reset({npn:`42`}),await T(()=>S(t).toHaveValue(`42`))}},G=(0,b.createRef)(),K=C(e=>e.target.value),q={tags:[`!manifest`],args:{thousandSeparator:!0},render:e=>(0,x.jsx)(u,{value:{onChange:K,ref:G},children:(0,x.jsx)(y,{...e,ref:k})}),play:async({args:e,canvasElement:t})=>{K.mockClear();let n=E(t).getByRole(`textbox`,{name:`Premium`});await w.type(n,`1234`),await S(n).toHaveValue(`1,234`),await S(O(K)).toBe(`1,234`),await S(K.mock.calls).toHaveLength(4),await S(O(e.onChange)).toBe(`1,234`),await S(G.current).toBe(n),await S(k.current).toBe(n)}},J={tags:[`!dev`,`!autodocs`,`!manifest`],render:function(e){let[t,n]=(0,b.useState)(1234);return(0,x.jsxs)(`div`,{style:{display:`grid`,gap:`1rem`},children:[(0,x.jsx)(y,{...e,value:t,onChange:e=>n(e.target.value)}),(0,x.jsx)(`button`,{type:`button`,onClick:()=>n(null),children:`Clear`})]})},play:async({canvasElement:e})=>{let t=E(e),n=t.getByRole(`textbox`,{name:`Premium`});await S(n).toHaveValue(`1234`),await w.click(t.getByRole(`button`,{name:`Clear`})),await S(n).toHaveValue(``)}},Y=[`Default`,`TypeTel`,`ThousandSeparator`,`Keypad`,`UndefinedInputMode`,`MaxNumber`,`LeadingZeros`,`Controlled`,`InsideInputGroup`,`InsideFieldText`,`Disabled`,`Invalid`,`AllSizes`,`WithReactHookForm`,`WithInputContext`,`NullClears`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
	render: args => <InputNumber {...args} ref={inputRef} />,
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Premium' });

		await userEvent.type(input, '12abc34-');

		await expect(input).toHaveValue('1234');
		await expect(lastValue(args.onChange)).toBe('1234');
		await expect(inputRef.current).toBe(input);
	}
}`,...A.parameters?.docs?.source},description:{story:"Only digits and a decimal point make it into the field: letters and a minus\nsign are ignored as they are typed. `onChange` reports the text as it is shown, and the `ref`\npoints at the `<input>` element.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
	args: {
		type: 'tel',
		'aria-label': 'NPN'
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'NPN' });

		await expect(input).toHaveAttribute('type', 'tel');
		await userEvent.type(input, '2a9');
		await expect(input).toHaveValue('29');
	}
}`,...j.parameters?.docs?.source},description:{story:'`type="tel"` renders a `tel` input that behaves as a `text` one: the field\nformats and filters the same way, and the keypad on mobile devices still\nfollows `inputMode`.',...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	args: {
		thousandSeparator: true
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Premium' });

		await userEvent.type(input, '1234567');

		await expect(input).toHaveValue('1,234,567');
		await expect(lastValue(args.onChange)).toBe('1,234,567');
	}
}`,...M.parameters?.docs?.source},description:{story:"With `thousandSeparator` the integer part is grouped with commas as the\nuser types, and the commas are part of what `onChange` reports.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'grid', gap: '1.5rem' }}>
			<FieldText>
				<Label>Commission rate</Label>
				<InputNumber />
				<Field.Description>Decimal keypad, so the user can type 12.5.</Field.Description>
			</FieldText>
			<FieldText>
				<Label>NPN</Label>
				<InputNumber inputMode="numeric" />
				<Field.Description>Numeric keypad, digits only.</Field.Description>
			</FieldText>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('textbox', { name: 'Commission rate' })).toHaveAttribute(
			'inputmode',
			'decimal'
		);
		await expect(canvas.getByRole('textbox', { name: 'NPN' })).toHaveAttribute(
			'inputmode',
			'numeric'
		);
	}
}`,...N.parameters?.docs?.source},description:{story:`The field brings up a keypad with a decimal key on mobile devices, since it
takes a decimal point. An identifier passes \`inputMode="numeric"\` for a
digits-only keypad.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
	tags: ['!manifest'],
	render: args => <InputNumber {...args} inputMode={undefined} />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('textbox', { name: 'Premium' })).toHaveAttribute(
			'inputmode',
			'decimal'
		);
	}
}`,...P.parameters?.docs?.source},description:{story:"Regression check, kept out of the manifest: a wrapper that forwards an unset\n`inputMode` still gets the decimal keypad.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	args: {
		maxNumber: 100,
		'aria-label': 'Commission rate'
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Commission rate' });

		await userEvent.type(input, '1000');

		await expect(input).toHaveValue('100');
		await expect(lastValue(args.onChange)).toBe('100');
		await expect((args.onChange as ReturnType<typeof fn>).mock.calls).toHaveLength(3);
	}
}`,...F.parameters?.docs?.source},description:{story:"`maxNumber` caps the value: a keystroke that would push the number above\nit is dropped, so the field keeps its previous value and `onChange` is not\ncalled for it.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
	render: args => (
		<div style={{ display: 'grid', gap: '1.5rem' }}>
			<FieldText>
				<Label>ZIP code</Label>
				<InputNumber onChange={args.onChange} />
				<Field.Description>Keeps leading zeros: 007 stays 007.</Field.Description>
			</FieldText>
			<FieldText>
				<Label>Amount</Label>
				<InputNumber onChange={args.onChange} thousandSeparator />
				<Field.Description>Drops leading zeros on blur: 0001234 becomes 1,234.</Field.Description>
			</FieldText>
		</div>
	),
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const zip = canvas.getByRole('textbox', { name: 'ZIP code' });
		const amount = canvas.getByRole('textbox', { name: 'Amount' });

		await userEvent.type(zip, '007');
		await userEvent.type(amount, '0001234');
		await userEvent.tab();

		await expect(zip).toHaveValue('007');
		await expect(amount).toHaveValue('1,234');
		await expect(lastValue(args.onChange)).toBe('1,234');
	}
}`,...I.parameters?.docs?.source},description:{story:"Leading zeros are kept by default, as an NPN or a ZIP code needs. With\n`allowLeadingZeros` off they are dropped once the field loses focus, which\nis what an amount wants, and `onChange` reports the trimmed value. A field\nwith `thousandSeparator` is an amount, so it turns them off unless\n`allowLeadingZeros` is passed.",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
	args: {
		thousandSeparator: true
	},
	render: function Render(args) {
		const [premium, setPremium] = useState<number | string>(1234);

		return (
			<InputNumber
				{...args}
				value={premium}
				onChange={event => {
					setPremium(event.target.value);
					args.onChange?.(event);
				}}
			/>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Premium' });

		await expect(input).toHaveValue('1,234');
		await userEvent.type(input, '5');
		await expect(input).toHaveValue('12,345');
	}
}`,...L.parameters?.docs?.source},description:{story:"A controlled field takes `value` as a number and shows it formatted. The\nstate keeps what `onChange` reports, so it holds the formatted text.",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
	args: {
		thousandSeparator: true,
		placeholder: '0'
	},
	render: args => (
		<InputGroup.Root>
			<InputGroup.Text>$</InputGroup.Text>
			<InputNumber {...args} />
		</InputGroup.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Premium' });

		await userEvent.type(input, '2500');
		await expect(input).toHaveValue('2,500');
		await expect(canvas.getByText('$')).toBeInTheDocument();
	}
}`,...R.parameters?.docs?.source},description:{story:"Inside an `InputGroup` the field sits behind a currency affix and the\nframe takes its focus, disabled and invalid states from the input.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'grid', gap: '1.5rem' }}>
			<FieldText required>
				<Label>NPN</Label>
				<InputNumber type="tel" />
				<Field.Description>The 7 to 10 digit National Producer Number.</Field.Description>
			</FieldText>
			<FieldText invalid>
				<Label>Years in business</Label>
				<InputNumber defaultValue={150} />
				<Field.Error errors={[{ message: 'Enter at most 100 years.' }]} />
			</FieldText>
			<FieldText disabled>
				<Label>Agency code</Label>
				<InputNumber defaultValue="00412" />
			</FieldText>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const npn = canvas.getByLabelText(/^NPN/);
		const years = canvas.getByLabelText('Years in business');
		const code = canvas.getByLabelText('Agency code');

		await expect(npn).toBeRequired();
		await expect(npn).toHaveAccessibleDescription('The 7 to 10 digit National Producer Number.');
		await expect(years).toHaveAttribute('aria-invalid', 'true');
		await expect(years).toHaveAccessibleDescription('Enter at most 100 years.');
		await expect(getComputedStyle(years).borderColor).not.toBe(getComputedStyle(npn).borderColor);
		await expect(code).toBeDisabled();
		await expect(code).toHaveValue('00412');
	}
}`,...z.parameters?.docs?.source},description:{story:"Inside a `FieldText` the input takes its label, description and states from\nthe field. `invalid` on the field sets `aria-invalid`, which paints the\ndestructive border, and `disabled` reaches the input the same way.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
	args: {
		disabled: true,
		thousandSeparator: true,
		defaultValue: 12500
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Premium' });

		await expect(input).toBeDisabled();
		await expect(input).toHaveValue('12,500');
	}
}`,...B.parameters?.docs?.source},description:{story:`A disabled field keeps its formatted value and takes no input.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
	args: {
		'aria-invalid': true,
		defaultValue: 0
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Premium' });

		await expect(input).toHaveAttribute('aria-invalid', 'true');
	}
}`,...V.parameters?.docs?.source},description:{story:"`aria-invalid` paints the destructive border, the same way it does on a\nplain `Input`.",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
	args: {
		thousandSeparator: true,
		defaultValue: 1234
	},
	render: args => (
		<div style={{ display: 'grid', gap: '1rem' }}>
			<InputNumber {...args} size="sm" aria-label="Small" />
			<InputNumber {...args} size="md" aria-label="Medium" />
			<InputNumber {...args} size="lg" aria-label="Large" />
		</div>
	),
	play: async ({ canvasElement }) => {
		const heights = within(canvasElement)
			.getAllByRole('textbox')
			.map(input => input.getBoundingClientRect().height);

		await expect(heights).toEqual([32, 40, 48]);
	}
}`,...H.parameters?.docs?.source},description:{story:`The three sizes match Input's: 32, 40 or 48px tall.`,...H.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
	tags: ['!manifest'],
	render: function Render(args) {
		form = useForm<AgencyValues>({ defaultValues: { npn: '1234' } });

		return (
			<Controller
				control={form.control}
				name="npn"
				render={({ field }) => (
					<InputNumber aria-label={args['aria-label']} thousandSeparator {...field} />
				)}
			/>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox');

		await expect(input).toHaveValue('1,234');

		await userEvent.type(input, '5');
		await expect(input).toHaveValue('12,345');
		await expect(form.getValues().npn).toBe('12,345');

		form.reset({ npn: '42' });
		await waitFor(() => expect(input).toHaveValue('42'));
	}
}`,...W.parameters?.docs?.source},description:{story:"Regression check, kept out of the manifest: bound through react-hook-form's\n`Controller`, the field shows the form's default, stores the formatted text\nthat `onChange` reports and follows `reset`.",...W.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
	tags: ['!manifest'],
	args: {
		thousandSeparator: true
	},
	render: args => (
		<InputContext value={{ onChange: contextOnChange, ref: contextRef }}>
			<InputNumber {...args} ref={inputRef} />
		</InputContext>
	),
	play: async ({ args, canvasElement }) => {
		contextOnChange.mockClear();
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Premium' });

		await userEvent.type(input, '1234');

		await expect(input).toHaveValue('1,234');
		await expect(lastValue(contextOnChange)).toBe('1,234');
		await expect(contextOnChange.mock.calls).toHaveLength(4);
		await expect(lastValue(args.onChange)).toBe('1,234');
		await expect(contextRef.current).toBe(input);
		await expect(inputRef.current).toBe(input);
	}
}`,...q.parameters?.docs?.source},description:{story:"Regression check, kept out of the manifest: a container's `InputContext`\nis merged once, before the formatting, so a context `onChange` runs once\nper keystroke with the formatted value, and the context `ref` reaches the\n`<input>` alongside the field's own.",...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	render: function Render(args) {
		const [premium, setPremium] = useState<number | string | null>(1234);

		return (
			<div style={{ display: 'grid', gap: '1rem' }}>
				<InputNumber {...args} value={premium} onChange={event => setPremium(event.target.value)} />
				<button type="button" onClick={() => setPremium(null)}>
					Clear
				</button>
			</div>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Premium' });

		await expect(input).toHaveValue('1234');

		await userEvent.click(canvas.getByRole('button', { name: 'Clear' }));

		await expect(input).toHaveValue('');
	}
}`,...J.parameters?.docs?.source},description:{story:"A controlled field set to `null` from outside shows nothing.",...J.parameters?.docs?.description}}}})))()}X();export{H as AllSizes,L as Controlled,A as Default,B as Disabled,z as InsideFieldText,R as InsideInputGroup,V as Invalid,N as Keypad,I as LeadingZeros,F as MaxNumber,J as NullClears,M as ThousandSeparator,j as TypeTel,P as UndefinedInputMode,q as WithInputContext,W as WithReactHookForm,Y as __namedExportsOrder,D as default};