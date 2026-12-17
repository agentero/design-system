import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-29IBF4xo.js";import{n,t as r}from"./runtime-glbVCfgk.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{r as a,t as o}from"./label-rg-lMFTz.js";import{n as s,t as c}from"./field-Hi3G3k6t.js";import{n as l,t as u}from"./input-group-CMABSMC_.js";import{n as d,t as f}from"./field-text-DCng6ukN.js";import{n as p,t as m}from"./input-integer-RcsUXX-4.js";var h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{r(),h=t(),s(),d(),l(),a(),p(),g=i(),n(),{expect:_,fn:v,userEvent:y,within:b}=__STORYBOOK_MODULE_TEST__,x={parameters:{docs:{description:{component:"InputInteger is a text field for a whole number that is zero or more: it\ntakes digits only, drops an edit above `maxNumber`, and `onValueChange`\nreports the number, or `null` when the field is empty. On mobile devices it\nshows a digits-only keypad. It is an `Input` driven by\n`react-number-format`, so it takes its label, messages and states from a\nsurrounding `FieldText`."}}},title:`Components/InputInteger`,component:m,tags:[`autodocs`],argTypes:{size:{control:`radio`,options:[`sm`,`md`,`lg`]},thousandSeparator:{control:`boolean`},maxNumber:{control:`number`},placeholder:{control:`text`},disabled:{control:`boolean`},readOnly:{control:`boolean`},required:{control:`boolean`},"aria-invalid":{control:`boolean`}},args:{"aria-label":`Employees`,onValueChange:v()},decorators:[e=>(0,g.jsx)(`div`,{style:{maxWidth:`24rem`},children:(0,g.jsx)(e,{})})]},S=[`!dev`,`!autodocs`,`!manifest`],C={},w={args:{"aria-label":`Annual policies`,thousandSeparator:!0,defaultValue:1234567}},T={args:{"aria-label":`Loss ratio`,maxNumber:100},render:e=>(0,g.jsxs)(u.Root,{children:[(0,g.jsx)(m,{...e}),(0,g.jsx)(u.Text,{children:`%`})]})},E={render:e=>(0,g.jsxs)(f,{required:!0,children:[(0,g.jsx)(o,{children:`Years in business`}),(0,g.jsx)(m,{...e,"aria-label":void 0}),(0,g.jsx)(c.Description,{children:`Whole years since the agency opened.`})]})},D=(0,h.createRef)(),O={tags:S,render:e=>(0,g.jsx)(m,{...e,ref:D}),play:async({args:e,canvasElement:t})=>{let n=b(t).getByRole(`textbox`,{name:`Employees`});await _(D.current).toBe(n),await _(n).toHaveAttribute(`inputmode`,`numeric`),await _(n).toHaveAttribute(`data-slot`,`input-integer`),await y.type(n,`-1.5e2a`),await _(n).toHaveValue(`152`),await _(e.onValueChange).toHaveBeenLastCalledWith(152),await y.clear(n),await y.paste(`1,234`),await _(n).toHaveValue(`1234`),await _(e.onValueChange).toHaveBeenLastCalledWith(1234),await y.clear(n),await y.paste(`1.5`),await _(n).toHaveValue(`1`),await _(e.onValueChange).toHaveBeenLastCalledWith(1)}},k={tags:S,play:async({args:e,canvasElement:t})=>{let n=b(t).getByRole(`textbox`,{name:`Employees`});await y.type(n,`12`),await y.clear(n),await _(e.onValueChange).toHaveBeenLastCalledWith(null)}},A={tags:S,args:{maxNumber:100},play:async({args:e,canvasElement:t})=>{let n=b(t).getByRole(`textbox`,{name:`Employees`});await y.type(n,`150`),await _(n).toHaveValue(`15`),await _(e.onValueChange).toHaveBeenLastCalledWith(15)}},j=e=>{let[t,n]=(0,h.useState)(1200);return(0,g.jsxs)(`div`,{style:{display:`grid`,gap:`1rem`},children:[(0,g.jsx)(m,{...e,thousandSeparator:!0,value:t,onValueChange:n}),(0,g.jsx)(`button`,{type:`button`,onClick:()=>n(null),children:`Clear`}),(0,g.jsx)(`output`,{children:String(t)})]})},M={tags:S,render:e=>(0,g.jsx)(j,{...e}),play:async({canvasElement:e})=>{let t=b(e),n=t.getByRole(`textbox`,{name:`Employees`});await _(n).toHaveValue(`1,200`),await y.type(n,`5`),await _(t.getByRole(`status`)).toHaveTextContent(`12005`),await y.click(t.getByRole(`button`,{name:`Clear`})),await _(n).toHaveValue(``),await _(t.getByRole(`status`)).toHaveTextContent(`null`)}},N={tags:S,render:e=>(0,g.jsxs)(f,{required:!0,invalid:!0,children:[(0,g.jsx)(o,{children:`Years in business`}),(0,g.jsx)(m,{...e,"aria-label":void 0}),(0,g.jsx)(c.Description,{children:`Whole years since the agency opened.`})]}),play:async({canvasElement:e})=>{let t=b(e).getByRole(`textbox`,{name:`Years in business`});await _(t).toBeRequired(),await _(t).toHaveAttribute(`aria-invalid`,`true`),await _(t).toHaveAccessibleDescription(`Whole years since the agency opened.`)}},P=[`Default`,`ThousandSeparator`,`InsideInputGroup`,`InsideFieldText`,`TakesDigitsOnly`,`EmptiesToNull`,`DropsAboveMaxNumber`,`ControlledValue`,`TakesTheFieldWiring`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{}`,...C.parameters?.docs?.source},description:{story:"A whole number: digits only, and `onValueChange` reports the number typed.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	args: { 'aria-label': 'Annual policies', thousandSeparator: true, defaultValue: 1234567 }
}`,...w.parameters?.docs?.source},description:{story:"`thousandSeparator` groups the digits as they are typed. Only the display\nchanges: `onValueChange` still reports `1234567`.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
	args: { 'aria-label': 'Loss ratio', maxNumber: 100 },
	render: args => (
		<InputGroup.Root>
			<InputInteger {...args} />
			<InputGroup.Text>%</InputGroup.Text>
		</InputGroup.Root>
	)
}`,...T.parameters?.docs?.source},description:{story:"Inside an `InputGroup`, an addon names the unit.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	render: args => (
		<FieldText required>
			<Label>Years in business</Label>
			<InputInteger {...args} aria-label={undefined} />
			<Field.Description>Whole years since the agency opened.</Field.Description>
		</FieldText>
	)
}`,...E.parameters?.docs?.source},description:{story:"Inside a `FieldText` the input takes its label, its messages and the\nrequired, invalid and disabled states from the field.",...E.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: args => <InputInteger {...args} ref={inputRef} />,
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Employees' });

		await expect(inputRef.current).toBe(input);
		await expect(input).toHaveAttribute('inputmode', 'numeric');
		await expect(input).toHaveAttribute('data-slot', 'input-integer');

		await userEvent.type(input, '-1.5e2a');

		await expect(input).toHaveValue('152');
		await expect(args.onValueChange).toHaveBeenLastCalledWith(152);

		await userEvent.clear(input);
		await userEvent.paste('1,234');
		await expect(input).toHaveValue('1234');
		await expect(args.onValueChange).toHaveBeenLastCalledWith(1234);

		await userEvent.clear(input);
		await userEvent.paste('1.5');
		await expect(input).toHaveValue('1');
		await expect(args.onValueChange).toHaveBeenLastCalledWith(1);
	}
}`,...O.parameters?.docs?.source},description:{story:"A minus sign, a decimal point, an exponent and letters typed are ignored:\n`-1.5e2a` leaves `152`, and `onValueChange` reports the number. A pasted\nnumber keeps its whole part. The `ref` reaches the `<input>` and the keypad\nis the digits-only one.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Employees' });

		await userEvent.type(input, '12');
		await userEvent.clear(input);

		await expect(args.onValueChange).toHaveBeenLastCalledWith(null);
	}
}`,...k.parameters?.docs?.source},description:{story:"Emptying the field reports `null`, not `0`.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	args: { maxNumber: 100 },
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Employees' });

		await userEvent.type(input, '150');

		await expect(input).toHaveValue('15');
		await expect(args.onValueChange).toHaveBeenLastCalledWith(15);
	}
}`,...A.parameters?.docs?.source},description:{story:"An edit above `maxNumber` is dropped: typing `150` with a maximum of 100 leaves `15`.",...A.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: args => <Controlled {...args} />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Employees' });

		await expect(input).toHaveValue('1,200');

		await userEvent.type(input, '5');
		await expect(canvas.getByRole('status')).toHaveTextContent('12005');

		await userEvent.click(canvas.getByRole('button', { name: 'Clear' }));

		await expect(input).toHaveValue('');
		await expect(canvas.getByRole('status')).toHaveTextContent('null');
	}
}`,...M.parameters?.docs?.source},description:{story:"A controlled field shows its `value` formatted, and `null` clears it.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: args => (
		<FieldText required invalid>
			<Label>Years in business</Label>
			<InputInteger {...args} aria-label={undefined} />
			<Field.Description>Whole years since the agency opened.</Field.Description>
		</FieldText>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole('textbox', { name: 'Years in business' });

		await expect(input).toBeRequired();
		await expect(input).toHaveAttribute('aria-invalid', 'true');
		await expect(input).toHaveAccessibleDescription('Whole years since the agency opened.');
	}
}`,...N.parameters?.docs?.source},description:{story:"A `FieldText` names the input, describes it and passes its states.",...N.parameters?.docs?.description}}}})))()}F();export{M as ControlledValue,C as Default,A as DropsAboveMaxNumber,k as EmptiesToNull,E as InsideFieldText,T as InsideInputGroup,O as TakesDigitsOnly,N as TakesTheFieldWiring,w as ThousandSeparator,P as __namedExportsOrder,x as default};