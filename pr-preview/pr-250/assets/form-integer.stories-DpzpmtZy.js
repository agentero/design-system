import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{n,r}from"./merge-props-C5i59CD1.js";import{n as i,t as a}from"./button-CIdIy1pr.js";import{n as o,t as s}from"./field-ioWKZApe.js";import{n as c,t as l}from"./field-text-D0voAy38.js";import{a as u,r as d}from"./index.esm-C0nPC95X.js";import{a as f,i as p,n as m,o as h,t as g}from"./form-kCI7Us-M.js";import{n as _,t as v}from"./input-integer-B_pVomin.js";var y,b;function x(){return(x=e((()=>{n(),c(),f(),_(),y=t(),b=({inputProps:e,...t})=>{let{field:n,rootProps:i,shellProps:a}=h(t),o={name:n.name,value:n.value??null,onValueChange:n.onChange,onBlur:n.onBlur,ref:n.ref};return(0,y.jsx)(l,{...i,children:(0,y.jsx)(p,{...a,wrapContent:!0,children:(0,y.jsx)(v,{...r(o,e??{})})})})},b.displayName=`FormInteger`;try{b.displayName=`FormInteger`,b.__docgenInfo={description:"A complete whole-number field bound to one react-hook-form value: label,\n`InputInteger`, helper text and validation error, laid out in the standard\norder and wired through `useController`. It renders inside a `Form.Root`,\nwhich provides the form, and needs only a `name`, which on a typed form\nmust point at a `number | null` (`FormIntegerPath`).\n\nThe form stores a number: `1234` whatever the field shows, `null` once it\nis emptied. Start the value in `useForm`'s `defaultValues` as a number or\n`null`. `rules.required` fails on `null` and passes on `0`, and `rules.min`\nand `rules.max` compare the number. The user can type digits only, so what\nthey enter is never negative nor a fraction; a value the form writes\n(`defaultValues`, `reset`, `setValue`) is kept as it is, and shown without\nits sign or decimals. `inputProps.maxNumber` stops the keystroke that would\nexceed a maximum, where `rules.max` only reports it. With a resolver,\nreact-hook-form ignores `rules`: the schema validates, and must accept\n`null` (`.nullable()`) or give its own message for it.\n\nIt is [FormText](?path=/docs/components-formtext--docs) with an\n[InputInteger](?path=/docs/components-inputinteger--docs) in place of the\n`Input`: same props, same layout, the same `required`, `invalid` and error\nwiring. Every root prop of\n[FieldText](?path=/docs/components-fieldtext--docs) is accepted and\nforwarded, such as `orientation`, `className` or `controlId`.\n\nUse it for a count, a percentage or a year. For an amount with decimals or\nan identifier that keeps its leading zeros, use\n[FormNumber](?path=/docs/components-formnumber--docs), which stores the text.",displayName:`FormInteger`,filePath:`/home/runner/work/design-system/design-system/src/form-integer/form-integer.tsx`,methods:[],props:{orientation:{defaultValue:null,declarations:[{fileName:`design-system/src/field/field.tsx`,name:`TypeLiteral`}],description:"Layout of the field. `vertical` (default) stacks label, control and\nmessages. `horizontal` is one row at every width: the first child fills it\nand the rest keep their natural width, aligned to the right, so the\ncontrols of stacked fields line up. `responsive` stacks below `28rem` and\nbehaves like `horizontal` from there, measured on the field itself, so it\nneeds no particular wrapper. In both, `Field.Content` groups a control with\nits messages, or a label with its description.",name:`orientation`,required:!1,tags:{},type:{name:`enum`,raw:`"horizontal" | "vertical" | "responsive"`,value:[{value:`"horizontal"`},{value:`"vertical"`},{value:`"responsive"`}]}},disabled:{defaultValue:null,declarations:[{fileName:`design-system/src/field/field.tsx`,name:`TypeLiteral`},{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Disables the control through its context and sets `data-disabled` on the root.\nDisables the control and marks the field. Unlike react-hook-form's own\n`disabled` option, the value stays in the submitted data: disabling a\nfield is a presentation decision, not a change to the form's values.",name:`disabled`,required:!1,tags:{},type:{name:`boolean`}},readOnly:{defaultValue:null,declarations:[{fileName:`design-system/src/field/field.tsx`,name:`TypeLiteral`}],description:"Makes the control read-only through its context (focusable and copyable,\nnot editable, still submitted) and sets `data-readonly` on the root.",name:`readOnly`,required:!1,tags:{},type:{name:`boolean`}},required:{defaultValue:null,declarations:[{fileName:`design-system/src/field/field.tsx`,name:`TypeLiteral`},{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Single source of truth for a required field: the `Label` shows its\nasterisk and the control receives `required`, both through context.\nMarks the field required: an asterisk on the label and the native\n`required` attribute on the control, which assistive technology\nannounces. It does not validate — pair it with `rules.required` or a\nresolver — and it never triggers the browser bubble, since `Form.Root`\nrenders `noValidate`.",name:`required`,required:!1,tags:{},type:{name:`boolean`}},controlId:{defaultValue:null,declarations:[{fileName:`design-system/src/field/field.tsx`,name:`TypeLiteral`}],description:"`id` for the control. Generated when omitted. Set it here, not on the\ncontrol, so the label and the messages keep pointing at the right element.",name:`controlId`,required:!1,tags:{},type:{name:`string`}},name:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Path of the value in the form, nested paths included (`'agency.npn'`).\nType it against the form's values by passing their type as the\ncomponent's first generic, or by passing `control`: the path must then\nexist and hold a value of the field's type.",name:`name`,required:!0,tags:{},type:{name:`string`}},control:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"The form's `control`, from `useForm()`. Defaults to the one the\nsurrounding `Form.Root` provides; pass it explicitly to get `name`\ninference without writing the generic, or when the field renders outside\na `Form.Root`. A `control` whose resolver transforms the values is\naccepted as is.",name:`control`,required:!1,tags:{},type:{name:`Control<TFieldValues, any, TTransformedValues>`}},rules:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"react-hook-form validation rules for this field (`required`, `pattern`,\n`validate`…), same as `register`'s. They only validate: `rules.required`\ndoes not mark the field `required` — that is a separate, visible decision.\nThey are skipped while the field is `disabled` or `readOnly`: the user\ncannot change the value, so a failing rule would block the submit with\nnothing to fix. A resolver's schema is not skipped; it decides on its own.",name:`rules`,required:!1,tags:{},type:{name:`Omit<RegisterOptions<TFieldValues, TName>, "disabled" | "valueAsNumber" | "valueAsDate" | "setValueAs">`}},shouldUnregister:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Drops the value from the form when the field unmounts, react-hook-form's\n`shouldUnregister`. Defaults to `false`: a field revealed by another one\nkeeps its value while hidden.",name:`shouldUnregister`,required:!1,tags:{},type:{name:`boolean`}},label:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:`The caption, rendered as the field's label. Text in almost every case.`,name:`label`,required:!0,tags:{},type:{name:`ReactNode`}},description:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Helper text shown under the control, above the error when there is one,\nand announced through its `aria-describedby`. Use it for guidance the\nuser needs before typing; put details worth a click in `tooltip` instead.",name:`description`,required:!1,tags:{},type:{name:`ReactNode`}},tooltip:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:`Content of an info tooltip rendered beside the label, for details that
would clutter the description. The trigger is a sibling of the label, so
the field's accessible name stays the label text.`,name:`tooltip`,required:!1,tags:{},type:{name:`ReactNode`}},tooltipSide:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Preferred side of the tooltip. Defaults to `'top'`.",name:`tooltipSide`,required:!1,tags:{},type:{name:`enum`,raw:`"top" | "right" | "bottom" | "left"`,value:[{value:`"top"`},{value:`"right"`},{value:`"bottom"`},{value:`"left"`}]}},optional:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:'Appends a muted " (optional)" to the label. The forms mark optional fields\nrather than required ones; ignored when `required` is set.',name:`optional`,required:!1,tags:{},type:{name:`boolean`}},inputProps:{defaultValue:null,declarations:[{fileName:`design-system/src/form-integer/form-integer.tsx`,name:`TypeLiteral`}],description:"Everything else the `InputInteger` should receive: `maxNumber`,\n`thousandSeparator`, `placeholder`, `size`, `className`… Handlers such\nas `onChange` and `onBlur` run after react-hook-form's, which are\nalready wired.",name:`inputProps`,required:!1,tags:{},type:{name:`FormIntegerInputProps`}}},tags:{summary:`Label, InputInteger, description and error bound to one react-hook-form number`,example:`<FormInteger
  name="lossRatio"
  label="Loss ratio"
  required
  rules={{ required: 'Enter the loss ratio.' }}
  inputProps={{ maxNumber: 100 }}
/>`}}}catch{}})))()}var S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{d(),x(),i(),o(),m(),S=t(),{expect:C,fn:w,userEvent:T,waitFor:E,within:D}=__STORYBOOK_MODULE_TEST__,O={title:`Components/FormInteger`,component:b,tags:[`autodocs`],argTypes:{name:{control:!1},orientation:{control:`radio`,options:[`vertical`,`horizontal`,`responsive`]},label:{control:`text`},description:{control:`text`},tooltip:{control:`text`},required:{control:`boolean`},optional:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`}},args:{name:`lossRatio`,label:`Loss ratio`,description:`Losses divided by premium, as a percentage.`,orientation:`vertical`,required:!0,optional:!1,disabled:!1,readOnly:!1},parameters:{docs:{description:{component:"FormInteger is a complete whole-number field bound to one react-hook-form\nvalue: label, `InputInteger`, helper text and validation error in the\nstandard order, wired through `useController`. It renders inside a\n`Form.Root` and needs only a `name`. The form stores a number, or `null`\nwhen the field is empty.\n\nIt is `FormText` with an `InputInteger` in place of the `Input`: same props,\nsame layout, same wiring. `maxNumber` and the formatting go in `inputProps`."}}}},k=[`!dev`,`!autodocs`,`!manifest`],A=w(),j=({lossRatio:e=null,mode:t,resettable:n,...r})=>{let i=u({defaultValues:{lossRatio:e},mode:t});return(0,S.jsxs)(g.Root,{methods:i,onSubmit:A,"aria-label":`Top carrier`,className:`flex max-w-120 flex-col items-start gap-7`,children:[(0,S.jsx)(b,{label:`Loss ratio`,rules:{required:`Enter the loss ratio.`},inputProps:{maxNumber:100},className:`w-full`,...r,name:`lossRatio`}),(0,S.jsxs)(`div`,{className:`flex gap-2`,children:[(0,S.jsx)(a,{type:`submit`,children:`Save`}),n&&(0,S.jsx)(a,{type:`button`,variant:`secondary`,onClick:()=>i.reset({lossRatio:35}),children:`Load last year`})]})]})},M={render:e=>(0,S.jsx)(j,{...e})},N={args:{required:!1},render:e=>(0,S.jsx)(j,{...e,rules:{},lossRatio:27,resettable:!0})},P={tags:k,render:()=>(0,S.jsx)(j,{required:!0}),play:async({canvasElement:e})=>{A.mockClear();let t=D(e),n=t.getByRole(`textbox`,{name:`Loss ratio`}),r=t.getByRole(`button`,{name:`Save`});await C(n).toHaveAttribute(`name`,`lossRatio`),await C(n).toHaveAttribute(`inputmode`,`numeric`),await C(n).toBeRequired(),await T.click(r),await C(await t.findByRole(`alert`)).toHaveTextContent(`Enter the loss ratio.`),await C(n).toHaveAttribute(`aria-invalid`,`true`),await C(A).not.toHaveBeenCalled(),await T.type(n,`0`),await E(()=>C(t.queryByRole(`alert`)).toBeNull()),await T.click(r),await E(()=>C(A).toHaveBeenCalledWith({lossRatio:0},C.anything()))}},F={tags:k,render:()=>(0,S.jsx)(j,{lossRatio:27}),play:async({canvasElement:e})=>{A.mockClear();let t=D(e),n=t.getByRole(`textbox`,{name:`Loss ratio`});await C(n).toHaveValue(`27`),await T.clear(n),await T.click(t.getByRole(`button`,{name:`Save`})),await C(await t.findByRole(`alert`)).toHaveTextContent(`Enter the loss ratio.`),await C(A).not.toHaveBeenCalled()}},I={tags:k,render:()=>(0,S.jsx)(j,{lossRatio:27,resettable:!0}),play:async({canvasElement:e})=>{A.mockClear();let t=D(e),n=t.getByRole(`textbox`,{name:`Loss ratio`});await T.click(t.getByRole(`button`,{name:`Load last year`})),await C(n).toHaveValue(`35`),await T.click(t.getByRole(`button`,{name:`Save`})),await E(()=>C(A).toHaveBeenCalledWith({lossRatio:35},C.anything()))}},L=w(()=>!0),R={tags:k,render:()=>(0,S.jsx)(j,{mode:`onBlur`,rules:{validate:L}}),play:async({canvasElement:e})=>{L.mockClear();let t=D(e).getByRole(`textbox`,{name:`Loss ratio`});await T.type(t,`007`),await T.tab(),await C(t).toHaveValue(`7`),await E(()=>C(L).toHaveBeenLastCalledWith(7,C.anything()))}},z=w(),B={tags:k,render:()=>{let e=u({defaultValues:{policies:null}});return(0,S.jsx)(g.Root,{methods:e,"aria-label":`Book`,children:(0,S.jsx)(b,{name:`policies`,label:`Policies in force`,inputProps:{thousandSeparator:!0,size:`lg`,onChange:t=>z(e.getValues(`policies`),t.target.value)}})})},play:async({canvasElement:e})=>{z.mockClear();let t=D(e).getByRole(`textbox`,{name:`Policies in force`});await C(t).toHaveAttribute(`data-size`,`lg`),await T.type(t,`1234`),await C(z).toHaveBeenLastCalledWith(1234,`1,234`)}},V={tags:k,render:()=>{let e=u({defaultValues:{agentSplit:60,agencySplit:null}});return(0,S.jsxs)(g.Root,{methods:e,onSubmit:A,"aria-label":`Book split`,className:`flex flex-col items-start gap-7`,children:[(0,S.jsxs)(s.Group,{children:[(0,S.jsx)(b,{name:`agentSplit`,label:`Agent split`}),(0,S.jsx)(b,{name:`agencySplit`,label:`Agency split`,required:!0,rules:{required:`Enter the agency split.`}})]}),(0,S.jsx)(a,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{A.mockClear();let t=D(e);await T.click(t.getByRole(`button`,{name:`Save`})),await E(()=>C(t.getByRole(`textbox`,{name:`Agency split`})).toHaveFocus()),await C(A).not.toHaveBeenCalled()}},H=[`Default`,`WithDefaultValue`,`ValidatesOnSubmit`,`EmptiesToNull`,`ResetWritesANumber`,`ValidatesOnBlur`,`InputPropsChaining`,`FocusOnError`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  // The controls drive the field; the form owns the path, the value and the rule.
  render: args => <CarrierForm {...args} />
}`,...M.parameters?.docs?.source},description:{story:"The field consumers write: a `name`, a `label`, the maximum in\n`inputProps.maxNumber` and the validation rule. The form receives a number;\nsaving with the field empty fails `rules.required`.\n\n@summary Required whole number, capped while typing",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    required: false
  },
  render: args => <CarrierForm {...args} rules={{}} lossRatio={27} resettable />
}`,...N.parameters?.docs?.source},description:{story:`A form editing a stored record starts the value from the number it holds.
"Load last year" resets the form to another number, which the field shows.

@summary Number written by the form, through defaultValues and reset`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <CarrierForm required />,
  play: async ({
    canvasElement
  }) => {
    onSubmit.mockClear();
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', {
      name: 'Loss ratio'
    });
    const save = canvas.getByRole('button', {
      name: 'Save'
    });
    await expect(input).toHaveAttribute('name', 'lossRatio');
    await expect(input).toHaveAttribute('inputmode', 'numeric');
    await expect(input).toBeRequired();
    await userEvent.click(save);
    await expect(await canvas.findByRole('alert')).toHaveTextContent('Enter the loss ratio.');
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(onSubmit).not.toHaveBeenCalled();
    await userEvent.type(input, '0');
    await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());
    await userEvent.click(save);
    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({
      lossRatio: 0
    }, expect.anything()));
  }
}`,...P.parameters?.docs?.source},description:{story:"Saving empty shows the error and marks the input; typing clears both, and\n`onSubmit` receives the number, not the text. `0` is a value: it passes\n`rules.required`.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <CarrierForm lossRatio={27} />,
  play: async ({
    canvasElement
  }) => {
    onSubmit.mockClear();
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', {
      name: 'Loss ratio'
    });
    await expect(input).toHaveValue('27');
    await userEvent.clear(input);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save'
    }));
    await expect(await canvas.findByRole('alert')).toHaveTextContent('Enter the loss ratio.');
    await expect(onSubmit).not.toHaveBeenCalled();
  }
}`,...F.parameters?.docs?.source},description:{story:"Emptying a filled field stores `null`, so `rules.required` fails again.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <CarrierForm lossRatio={27} resettable />,
  play: async ({
    canvasElement
  }) => {
    onSubmit.mockClear();
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', {
      name: 'Loss ratio'
    });
    await userEvent.click(canvas.getByRole('button', {
      name: 'Load last year'
    }));
    await expect(input).toHaveValue('35');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save'
    }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({
      lossRatio: 35
    }, expect.anything()));
  }
}`,...I.parameters?.docs?.source},description:{story:"`reset` writes a number, which the field shows, and the form keeps it.",...I.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <CarrierForm mode="onBlur" rules={{
    validate: onValidate
  }} />,
  play: async ({
    canvasElement
  }) => {
    onValidate.mockClear();
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', {
      name: 'Loss ratio'
    });
    await userEvent.type(input, '007');
    await userEvent.tab();
    await expect(input).toHaveValue('7');
    await waitFor(() => expect(onValidate).toHaveBeenLastCalledWith(7, expect.anything()));
  }
}`,...R.parameters?.docs?.source},description:{story:"In a form validating on blur, the rule runs when the focus leaves the field\nand reads the number: `007` is `7`.",...R.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => {
    const methods = useForm<BookValues>({
      defaultValues: {
        policies: null
      }
    });
    return <Form.Root methods={methods} aria-label="Book">
                <FormInteger name="policies" label="Policies in force" inputProps={{
        thousandSeparator: true,
        size: 'lg',
        onChange: event => onOwnChange(methods.getValues('policies'), event.target.value)
      }} />
            </Form.Root>;
  },
  play: async ({
    canvasElement
  }) => {
    onOwnChange.mockClear();
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', {
      name: 'Policies in force'
    });
    await expect(input).toHaveAttribute('data-size', 'lg');
    await userEvent.type(input, '1234');
    await expect(onOwnChange).toHaveBeenLastCalledWith(1234, '1,234');
  }
}`,...B.parameters?.docs?.source},description:{story:"`inputProps` reach the input: a consumer `onChange` runs after\nreact-hook-form's, so the form already holds the number, and `size` sets\nthe input's size.",...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => {
    const methods = useForm<SplitValues>({
      defaultValues: {
        agentSplit: 60,
        agencySplit: null
      }
    });
    return <Form.Root methods={methods} onSubmit={onSubmit} aria-label="Book split" className="flex flex-col items-start gap-7">
                <Field.Group>
                    <FormInteger name="agentSplit" label="Agent split" />
                    <FormInteger name="agencySplit" label="Agency split" required rules={{
          required: 'Enter the agency split.'
        }} />
                </Field.Group>
                <Button type="submit">Save</Button>
            </Form.Root>;
  },
  play: async ({
    canvasElement
  }) => {
    onSubmit.mockClear();
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save'
    }));
    await waitFor(() => expect(canvas.getByRole('textbox', {
      name: 'Agency split'
    })).toHaveFocus());
    await expect(onSubmit).not.toHaveBeenCalled();
  }
}`,...V.parameters?.docs?.source},description:{story:"react-hook-form's `ref` reaches the `<input>`, so the focus moves to the\nfirst invalid field after submit.",...V.parameters?.docs?.description}}}})))()}U();export{M as Default,F as EmptiesToNull,V as FocusOnError,B as InputPropsChaining,I as ResetWritesANumber,R as ValidatesOnBlur,P as ValidatesOnSubmit,N as WithDefaultValue,H as __namedExportsOrder,O as default};