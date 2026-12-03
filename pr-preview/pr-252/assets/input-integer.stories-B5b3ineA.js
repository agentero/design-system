import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t}from"./iframe-Dzz1Uupn.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,t as i}from"./label-oby5oCyH.js";import{n as a,t as o}from"./field-CbmKgdHW.js";import{n as s,t as c}from"./input-group-B5CIm1w8.js";import{n as l,t as u}from"./field-text-rGeF5EZm.js";import{n as d,t as f}from"./input-integer-DcIV5JpT.js";var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{p=t(),a(),l(),s(),r(),d(),m=n(),{expect:h,fn:g,userEvent:_,within:v}=__STORYBOOK_MODULE_TEST__,y={title:`Components/InputInteger`,component:f,tags:[`autodocs`],argTypes:{size:{control:`radio`,options:[`sm`,`md`,`lg`]},thousandSeparator:{control:`boolean`},maxNumber:{control:`number`},placeholder:{control:`text`},disabled:{control:`boolean`},readOnly:{control:`boolean`},required:{control:`boolean`},"aria-invalid":{control:`boolean`}},args:{"aria-label":`Employees`,onValueChange:g()},decorators:[e=>(0,m.jsx)(`div`,{style:{maxWidth:`24rem`},children:(0,m.jsx)(e,{})})],parameters:{docs:{description:{component:"InputInteger is a text field for a whole number that is zero or more: it\ntakes digits only, drops an edit above `maxNumber`, and `onValueChange`\nreports the number, or `null` when the field is empty. On mobile devices it\nshows a digits-only keypad. It is an `Input` driven by\n`react-number-format`, so it takes its label, messages and states from a\nsurrounding `FieldText`."}}}},b=[`!dev`,`!autodocs`,`!manifest`],x={},S={args:{"aria-label":`Annual policies`,thousandSeparator:!0}},C={render:e=>(0,m.jsxs)(c.Root,{children:[(0,m.jsx)(f,{...e,"aria-label":`Loss ratio`,maxNumber:100}),(0,m.jsx)(c.Text,{children:`%`})]})},w={render:e=>(0,m.jsxs)(u,{required:!0,children:[(0,m.jsx)(i,{children:`Years in business`}),(0,m.jsx)(f,{...e,"aria-label":void 0}),(0,m.jsx)(o.Description,{children:`Whole years since the agency opened.`})]})},T=(0,p.createRef)(),E={tags:b,render:e=>(0,m.jsx)(f,{...e,ref:T}),play:async({args:e,canvasElement:t})=>{let n=v(t).getByRole(`textbox`,{name:`Employees`});await h(T.current).toBe(n),await h(n).toHaveAttribute(`inputmode`,`numeric`),await h(n).toHaveAttribute(`data-slot`,`input-integer`),await _.type(n,`-1.5e2a`),await h(n).toHaveValue(`152`),await h(e.onValueChange).toHaveBeenLastCalledWith(152)}},D={tags:b,play:async({args:e,canvasElement:t})=>{let n=v(t).getByRole(`textbox`,{name:`Employees`});await _.type(n,`12`),await _.clear(n),await h(e.onValueChange).toHaveBeenLastCalledWith(null)}},O={tags:b,args:{thousandSeparator:!0},play:async({args:e,canvasElement:t})=>{let n=v(t).getByRole(`textbox`,{name:`Employees`});await _.type(n,`1234567`),await h(n).toHaveValue(`1,234,567`),await h(e.onValueChange).toHaveBeenLastCalledWith(1234567)}},k={tags:b,args:{maxNumber:100},play:async({args:e,canvasElement:t})=>{let n=v(t).getByRole(`textbox`,{name:`Employees`});await _.type(n,`150`),await h(n).toHaveValue(`15`),await h(e.onValueChange).toHaveBeenLastCalledWith(15)}},A={tags:b,play:async({args:e,canvasElement:t})=>{let n=v(t).getByRole(`textbox`,{name:`Employees`});await _.type(n,`007`),await h(e.onValueChange).toHaveBeenLastCalledWith(7),await _.tab(),await h(n).toHaveValue(`7`)}},j=e=>{let[t,n]=(0,p.useState)(1200);return(0,m.jsxs)(`div`,{style:{display:`grid`,gap:`1rem`},children:[(0,m.jsx)(f,{...e,thousandSeparator:!0,value:t,onValueChange:n}),(0,m.jsx)(`button`,{type:`button`,onClick:()=>n(null),children:`Clear`}),(0,m.jsx)(`output`,{children:String(t)})]})},M={tags:b,render:e=>(0,m.jsx)(j,{...e}),play:async({canvasElement:e})=>{let t=v(e),n=t.getByRole(`textbox`,{name:`Employees`});await h(n).toHaveValue(`1,200`),await _.type(n,`5`),await h(t.getByRole(`status`)).toHaveTextContent(`12005`),await _.click(t.getByRole(`button`,{name:`Clear`})),await h(n).toHaveValue(``),await h(t.getByRole(`status`)).toHaveTextContent(`null`)}},N={tags:b,render:e=>(0,m.jsxs)(u,{required:!0,invalid:!0,children:[(0,m.jsx)(i,{children:`Years in business`}),(0,m.jsx)(f,{...e,"aria-label":void 0}),(0,m.jsx)(o.Description,{children:`Whole years since the agency opened.`})]}),play:async({canvasElement:e})=>{let t=v(e).getByRole(`textbox`,{name:`Years in business`});await h(t).toBeRequired(),await h(t).toHaveAttribute(`aria-invalid`,`true`),await h(t).toHaveAccessibleDescription(`Whole years since the agency opened.`)}},P=[`Default`,`ThousandSeparator`,`InsideInputGroup`,`InsideFieldText`,`IgnoresNonDigits`,`EmptiesToNull`,`ReportsTheNumberWithSeparators`,`DropsAboveMaxNumber`,`DropsLeadingZerosOnBlur`,`ControlledValue`,`TakesTheFieldWiring`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{}`,...x.parameters?.docs?.source},description:{story:`A whole number: digits only, and \`onValueChange\` reports the number typed.

@summary Whole-number field reporting a number`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Annual policies',
    thousandSeparator: true
  }
}`,...S.parameters?.docs?.source},description:{story:"`thousandSeparator` groups the digits as they are typed. Only the display\nchanges: `onValueChange` still reports `1234567`.\n\n@summary Thousands grouped with commas, the number unchanged",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: args => <InputGroup.Root>
            <InputInteger {...args} aria-label="Loss ratio" maxNumber={100} />
            <InputGroup.Text>%</InputGroup.Text>
        </InputGroup.Root>
}`,...C.parameters?.docs?.source},description:{story:`Inside an \`InputGroup\`, an addon names the unit.

@summary Percentage with a unit inside an input group`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: args => <FieldText required>
            <Label>Years in business</Label>
            <InputInteger {...args} aria-label={undefined} />
            <Field.Description>Whole years since the agency opened.</Field.Description>
        </FieldText>
}`,...w.parameters?.docs?.source},description:{story:`Inside a \`FieldText\` the input takes its label, its messages and the
required, invalid and disabled states from the field.

@summary Label, messages and states from a FieldText`,...w.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: args => <InputInteger {...args} ref={inputRef} />,
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', {
      name: 'Employees'
    });
    await expect(inputRef.current).toBe(input);
    await expect(input).toHaveAttribute('inputmode', 'numeric');
    await expect(input).toHaveAttribute('data-slot', 'input-integer');
    await userEvent.type(input, '-1.5e2a');
    await expect(input).toHaveValue('152');
    await expect(args.onValueChange).toHaveBeenLastCalledWith(152);
  }
}`,...E.parameters?.docs?.source},description:{story:"A minus sign, a decimal point, an exponent and letters are ignored:\n`-1.5e2a` leaves `152`, and `onValueChange` reports the number. The `ref`\nreaches the `<input>` and the keypad is the digits-only one.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', {
      name: 'Employees'
    });
    await userEvent.type(input, '12');
    await userEvent.clear(input);
    await expect(args.onValueChange).toHaveBeenLastCalledWith(null);
  }
}`,...D.parameters?.docs?.source},description:{story:"Emptying the field reports `null`, not `0`.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  args: {
    thousandSeparator: true
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', {
      name: 'Employees'
    });
    await userEvent.type(input, '1234567');
    await expect(input).toHaveValue('1,234,567');
    await expect(args.onValueChange).toHaveBeenLastCalledWith(1234567);
  }
}`,...O.parameters?.docs?.source},description:{story:"With a separator the field shows `1,234,567` and reports `1234567`.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  args: {
    maxNumber: 100
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', {
      name: 'Employees'
    });
    await userEvent.type(input, '150');
    await expect(input).toHaveValue('15');
    await expect(args.onValueChange).toHaveBeenLastCalledWith(15);
  }
}`,...k.parameters?.docs?.source},description:{story:"An edit above `maxNumber` is dropped: typing `150` with a maximum of 100 leaves `15`.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', {
      name: 'Employees'
    });
    await userEvent.type(input, '007');
    await expect(args.onValueChange).toHaveBeenLastCalledWith(7);
    await userEvent.tab();
    await expect(input).toHaveValue('7');
  }
}`,...A.parameters?.docs?.source},description:{story:`Zeros typed in front are dropped once the field loses focus.`,...A.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: args => <Controlled {...args} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', {
      name: 'Employees'
    });
    await expect(input).toHaveValue('1,200');
    await userEvent.type(input, '5');
    await expect(canvas.getByRole('status')).toHaveTextContent('12005');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Clear'
    }));
    await expect(input).toHaveValue('');
    await expect(canvas.getByRole('status')).toHaveTextContent('null');
  }
}`,...M.parameters?.docs?.source},description:{story:"A controlled field shows its `value` formatted, and `null` clears it.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: args => <FieldText required invalid>
            <Label>Years in business</Label>
            <InputInteger {...args} aria-label={undefined} />
            <Field.Description>Whole years since the agency opened.</Field.Description>
        </FieldText>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', {
      name: 'Years in business'
    });
    await expect(input).toBeRequired();
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(input).toHaveAccessibleDescription('Whole years since the agency opened.');
  }
}`,...N.parameters?.docs?.source},description:{story:"A `FieldText` names the input, describes it and passes its states.",...N.parameters?.docs?.description}}}})))()}F();export{M as ControlledValue,x as Default,k as DropsAboveMaxNumber,A as DropsLeadingZerosOnBlur,D as EmptiesToNull,E as IgnoresNonDigits,w as InsideFieldText,C as InsideInputGroup,O as ReportsTheNumberWithSeparators,N as TakesTheFieldWiring,S as ThousandSeparator,P as __namedExportsOrder,y as default};