import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t}from"./iframe-BxadqtR5.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,r as i}from"./merge-props-B8BZs8SM.js";import{n as a,t as o}from"./button-D0Lf8UwY.js";import{n as s,t as c}from"./field-text-Bj0Ri6wN.js";import{a as l,r as u}from"./index.esm-CNsOi_eq.js";import{a as d,n as f,o as p,s as m,t as h}from"./form-DUnU2rDL.js";import{n as g,t as _}from"./input-date-BEXlLpnS.js";var v,y,b;function x(){return(x=e((()=>{v=t(),r(),s(),p(),g(),y=n(),b=({inputProps:e,...t})=>{let{field:n,fieldState:r,rootProps:a,shellProps:o}=m(t),[s,l]=(0,v.useState)(0),[u,f]=(0,v.useState)(r.isTouched);r.isTouched!==u&&(f(r.isTouched),r.isTouched||l(e=>e+1));let p={name:n.name,value:n.value??null,onValueChange:e=>n.onChange(e??``),onBlur:n.onBlur,controlRef:n.ref};return(0,y.jsx)(c,{...a,children:(0,y.jsx)(d,{...o,wrapContent:!0,children:(0,y.jsx)(_,{...i(p,e??{})},s)})})},b.displayName=`FormDate`;try{b.displayName=`FormDate`,b.__docgenInfo={description:"A complete date field bound to one react-hook-form value: label, an\n`InputDate` the user types month, day and year into, helper text and\nvalidation error, laid out in the standard order and wired through\n`useController`. It renders inside a `Form.Root`, which provides the form,\nand needs only a `name`, which on a typed form must point at a string\n(`FormDatePath`). The `required`, `invalid` and error states reach the\nlabel, the segments' `aria-*` attributes and the message with no ids written\nby hand.\n\nThe form stores the date as `YYYY-MM-DD`, and `''` while a segment is empty\nor the day does not exist in that month, so `rules.required` fails on an\nunfinished date and an optional string schema still accepts an empty one. An\nempty value (`''`, `undefined`, `null`), or one that is not `YYYY-MM-DD`,\nleaves the segments empty, and `reset` also clears segments typed halfway.\nThe year is a date from its first digit, so a rule comparing dates sees\n`0002-…` while the year is typed: validate on blur or on submit, not on every\nchange.\n`inputProps.min` and `max` paint a date outside them invalid but do not\nvalidate; put the bound in `rules` too for the message.\n\nA failed submit focuses the month. A form that validates on blur validates\nwhen the focus leaves the field, not when it moves between segments.\n\nErrors come from `useController`'s per-field state, never from\n`formState.errors`, so the message stays fresh under the React Compiler.",displayName:`FormDate`,filePath:`/home/runner/work/design-system/design-system/src/form-date/form-date.tsx`,methods:[],props:{orientation:{defaultValue:null,declarations:[{fileName:`design-system/src/field/field.tsx`,name:`TypeLiteral`}],description:"Layout of the field. `vertical` (default) stacks label, control and\nmessages. `horizontal` is one row at every width: the first child fills it\nand the rest keep their natural width, aligned to the right, so the\ncontrols of stacked fields line up. `responsive` stacks below `28rem` and\nbehaves like `horizontal` from there, measured on the field itself, so it\nneeds no particular wrapper. In both, `Field.Content` groups a control with\nits messages, or a label with its description.",name:`orientation`,required:!1,tags:{},type:{name:`enum`,raw:`"horizontal" | "vertical" | "responsive"`,value:[{value:`"horizontal"`},{value:`"vertical"`},{value:`"responsive"`}]}},readOnly:{defaultValue:null,declarations:[{fileName:`design-system/src/field/field.tsx`,name:`TypeLiteral`}],description:"Makes the control read-only through its context (focusable and copyable,\nnot editable, still submitted) and sets `data-readonly` on the root.",name:`readOnly`,required:!1,tags:{},type:{name:`boolean`}},controlId:{defaultValue:null,declarations:[{fileName:`design-system/src/field/field.tsx`,name:`TypeLiteral`}],description:"`id` for the control. Generated when omitted. Set it here, not on the\ncontrol, so the label and the messages keep pointing at the right element.",name:`controlId`,required:!1,tags:{},type:{name:`string`}},name:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Path of the value in the form, nested paths included (`'agency.npn'`).\nType it against the form's values by passing their type as the\ncomponent's first generic, or by passing `control`: the path must then\nexist and hold a value of the field's type.",name:`name`,required:!0,tags:{},type:{name:`string`}},control:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"The form's `control`, from `useForm()`. Defaults to the one the\nsurrounding `Form.Root` provides; pass it explicitly to get `name`\ninference without writing the generic, or when the field renders outside\na `Form.Root`. A `control` whose resolver transforms the values is\naccepted as is.",name:`control`,required:!1,tags:{},type:{name:`Control<TFieldValues, any, TTransformedValues>`}},rules:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"react-hook-form validation rules for this field (`required`, `pattern`,\n`validate`…), same as `register`'s. They only validate: `rules.required`\ndoes not mark the field `required` — that is a separate, visible decision.\nThey are skipped while the field is `disabled` or `readOnly`: the user\ncannot change the value, so a failing rule would block the submit with\nnothing to fix. A resolver's schema is not skipped; it decides on its own.",name:`rules`,required:!1,tags:{},type:{name:`Omit<RegisterOptions<TFieldValues, TName>, "disabled" | "valueAsNumber" | "valueAsDate" | "setValueAs">`}},shouldUnregister:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Drops the value from the form when the field unmounts, react-hook-form's\n`shouldUnregister`. Defaults to `false`: a field revealed by another one\nkeeps its value while hidden.",name:`shouldUnregister`,required:!1,tags:{},type:{name:`boolean`}},label:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:`The caption: the field's label, or the title a group field's options are
named after. Text in almost every case.`,name:`label`,required:!0,tags:{},type:{name:`ReactNode`}},description:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Helper text announced through the control's `aria-describedby`: under the\ncontrol and above the error in most fields, under the title in a group\nfield. Use it for guidance the user needs before filling the field; put\ndetails worth a click in `tooltip` instead.",name:`description`,required:!1,tags:{},type:{name:`ReactNode`}},tooltip:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:`Content of an info tooltip rendered beside the label, for details that
would clutter the description. The trigger is a sibling of the label, so
the field's accessible name stays the label text.`,name:`tooltip`,required:!1,tags:{},type:{name:`ReactNode`}},tooltipSide:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Preferred side of the tooltip. Defaults to `'top'`.",name:`tooltipSide`,required:!1,tags:{},type:{name:`enum`,raw:`"top" | "right" | "bottom" | "left"`,value:[{value:`"top"`},{value:`"right"`},{value:`"bottom"`},{value:`"left"`}]}},optional:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:'Appends a muted " (optional)" to the label. The forms mark optional fields\nrather than required ones; ignored when `required` is set.',name:`optional`,required:!1,tags:{},type:{name:`boolean`}},required:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Marks the field required: an asterisk on the caption, and `required` on\nthe control where it has a required state (`aria-required` on a radio\ngroup; a checkbox group has none), which assistive technology announces.\nIt does not validate — pair it with `rules.required` or a\nresolver — and it never triggers the browser bubble, since `Form.Root`\nrenders `noValidate`.",name:`required`,required:!1,tags:{},type:{name:`boolean`}},disabled:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:`Disables the control and marks the field. Unlike react-hook-form's own
\`disabled\` option, the value stays in the submitted data: disabling a
field is a presentation decision, not a change to the form's values.`,name:`disabled`,required:!1,tags:{},type:{name:`boolean`}},inputProps:{defaultValue:null,declarations:[{fileName:`design-system/src/form-date/form-date.tsx`,name:`TypeLiteral`}],description:"Everything else the `InputDate` should receive: `min`, `max`, `size`,\n`className`, `aria-*`… `onValueChange` and `onBlur` run after\nreact-hook-form's, and `aria-describedby` ids join the ones the field\nwires. The field owns `id` (choose it with `controlId`), `name`,\n`value`, `controlRef` and `aria-invalid`; `disabled`, `readOnly` and\n`required` are props of `FormDate`, so the label follows them too.",name:`inputProps`,required:!1,tags:{},type:{name:`FormDateInputProps`}}},tags:{summary:`Label, InputDate, description and error bound to one react-hook-form field`,example:`<FormDate
  name="effectiveDate"
  label="Effective date"
  required
  rules={{ required: 'Enter the effective date.' }}
/>`}}}catch{}})))()}var S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{u(),x(),a(),f(),S=n(),{expect:C,fn:w,userEvent:T,waitFor:E,within:D}=__STORYBOOK_MODULE_TEST__,O={title:`Components/FormDate`,component:b,tags:[`autodocs`],argTypes:{name:{control:!1},orientation:{control:!1},label:{control:`text`},description:{control:`text`},tooltip:{control:`text`},required:{control:`boolean`},optional:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`}},args:{name:`effectiveDate`,label:`Effective date`,description:`The day the policy starts.`,required:!0,optional:!1,disabled:!1,readOnly:!1},parameters:{docs:{description:{component:"FormDate is a complete date field bound to one react-hook-form value: label,\n`InputDate`, helper text and validation error in the standard order, wired\nthrough `useController`. It renders inside a `Form.Root` and needs only a\n`name`. The form stores the date as `YYYY-MM-DD`, and `''` while it is\nunfinished."}}}},k=[`!dev`,`!autodocs`,`!manifest`],A=w(),j=({effectiveDate:e=``,formLabel:t=`Policy`,mode:n,resettable:r,...i})=>{let a=l({defaultValues:{effectiveDate:e},mode:n});return(0,S.jsxs)(h.Root,{methods:a,onSubmit:A,"aria-label":t,className:`flex max-w-112 flex-col items-start gap-7`,children:[(0,S.jsx)(b,{label:`Effective date`,rules:{required:`Enter the effective date.`},...i,name:`effectiveDate`}),(0,S.jsxs)(`div`,{className:`flex gap-2`,children:[(0,S.jsx)(o,{type:`submit`,children:`Save`}),r&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(o,{type:`button`,variant:`secondary`,onClick:()=>a.reset({effectiveDate:`2026-12-01`}),children:`Load saved date`}),(0,S.jsx)(o,{type:`button`,variant:`secondary`,onClick:()=>a.reset({effectiveDate:``}),children:`Start over`})]})]})]})},M=e=>{let[t,n,r]=D(e).getAllByRole(`spinbutton`);if(!t||!n||!r)throw Error(`FormDate renders three segments`);return[t,n,r]},N=async(e,t)=>{await T.click(M(e)[0]),await T.keyboard(t)},P={render:e=>(0,S.jsx)(j,{...e})},F={tags:k,render:()=>(0,S.jsx)(j,{}),play:async({canvasElement:e})=>{A.mockClear();let t=D(e),[n]=M(e);await T.click(t.getByRole(`button`,{name:`Save`})),await C(await t.findByRole(`alert`)).toHaveTextContent(`Enter the effective date.`),await C(n).toHaveAttribute(`aria-invalid`,`true`),await E(()=>C(n).toHaveFocus()),await C(A).not.toHaveBeenCalled(),await T.keyboard(`01152027`),await T.click(t.getByRole(`button`,{name:`Save`})),await E(()=>C(A).toHaveBeenCalledWith({effectiveDate:`2027-01-15`},C.anything())),await C(t.queryByRole(`alert`)).not.toBeInTheDocument()}},I={tags:k,render:()=>(0,S.jsx)(j,{effectiveDate:`2027-01-15`}),play:async({canvasElement:e})=>{A.mockClear();let t=D(e),[n,r,i]=M(e);await C(r).toHaveTextContent(`15`),await T.click(r),await T.keyboard(`{Backspace}{Backspace}`),await C(n).toHaveTextContent(`01`),await C(i).toHaveTextContent(`2027`),await T.click(t.getByRole(`button`,{name:`Save`})),await C(await t.findByRole(`alert`)).toHaveTextContent(`Enter the effective date.`),await C(A).not.toHaveBeenCalled()}},L={tags:k,render:()=>(0,S.jsx)(j,{resettable:!0}),play:async({canvasElement:e})=>{let t=D(e),[n,r,i]=M(e);await T.click(t.getByRole(`button`,{name:`Load saved date`})),await C(n).toHaveTextContent(`12`),await C(r).toHaveTextContent(`01`),await C(i).toHaveTextContent(`2026`),await T.click(t.getByRole(`button`,{name:`Start over`})),await C(n).toHaveTextContent(`mm`),await C(i).toHaveTextContent(`yyyy`)}},R={tags:k,render:()=>(0,S.jsx)(j,{resettable:!0}),play:async({canvasElement:e})=>{let t=D(e);await N(e,`0115`),await C(M(e)[1]).toHaveTextContent(`15`),await T.click(t.getByRole(`button`,{name:`Start over`})),await E(()=>C(M(e)[0]).toHaveTextContent(`mm`)),await C(M(e)[1]).toHaveTextContent(`dd`)}},z={tags:k,render:()=>(0,S.jsx)(j,{mode:`onBlur`}),play:async({canvasElement:e})=>{let t=D(e);await N(e,`01`),await T.tab(),await C(t.queryByRole(`alert`)).not.toBeInTheDocument(),await T.tab(),await T.tab(),await C(await t.findByRole(`alert`)).toHaveTextContent(`Enter the effective date.`)}},B={tags:k,render:()=>(0,S.jsxs)(`div`,{className:`flex flex-col gap-10`,children:[(0,S.jsx)(j,{disabled:!0,effectiveDate:`2027-01-15`,formLabel:`Disabled policy`}),(0,S.jsx)(j,{readOnly:!0,effectiveDate:`2027-03-09`,formLabel:`Read-only policy`})]}),play:async({canvasElement:e})=>{A.mockClear();let t=D(e),n=t.getByRole(`form`,{name:`Disabled policy`}),r=t.getByRole(`form`,{name:`Read-only policy`}),[i]=M(n);await C(i).toHaveAttribute(`aria-disabled`,`true`),await T.click(D(n).getByRole(`button`,{name:`Save`})),await E(()=>C(A).toHaveBeenLastCalledWith({effectiveDate:`2027-01-15`},C.anything()));let[a]=M(r);await T.click(a),await T.keyboard(`{ArrowUp}`),await C(a).toHaveTextContent(`03`),await T.click(D(r).getByRole(`button`,{name:`Save`})),await E(()=>C(A).toHaveBeenLastCalledWith({effectiveDate:`2027-03-09`},C.anything()))}},V=w(),H=w(),U={tags:k,render:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(`p`,{id:`date-note`,children:`Dates before 2020 are not quoted.`}),(0,S.jsx)(j,{inputProps:{onValueChange:V,onBlur:H,"aria-describedby":`date-note`}})]}),play:async({canvasElement:e})=>{V.mockClear(),H.mockClear();let t=D(e).getByRole(`group`,{name:`Effective date`});await C(t).toHaveAccessibleDescription(/Dates before 2020 are not quoted\./),await N(e,`01152027`),await C(V).toHaveBeenLastCalledWith(`2027-01-15`),await T.tab(),await C(H).toHaveBeenCalledTimes(1)}},W=[`Default`,`ValidatesOnSubmit`,`UnfinishedIsEmpty`,`ResetShowsTheDate`,`ResetDropsAnUnfinishedDate`,`ValidatesOnLeave`,`SubmitsDisabledAndReadOnly`,`PropsChaining`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  // The controls drive the field; the form owns the path, the value and the rule.
  render: args => <PolicyForm {...args} />
}`,...P.parameters?.docs?.source},description:{story:"The field consumers write: a `name`, a label and the validation rule. Saving\nwith no date shows the error; the form receives the date as `YYYY-MM-DD`.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <PolicyForm />,
  play: async ({
    canvasElement
  }) => {
    onSubmit.mockClear();
    const canvas = within(canvasElement);
    const [month] = segmentsIn(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save'
    }));
    await expect(await canvas.findByRole('alert')).toHaveTextContent('Enter the effective date.');
    await expect(month).toHaveAttribute('aria-invalid', 'true');
    await waitFor(() => expect(month).toHaveFocus());
    await expect(onSubmit).not.toHaveBeenCalled();
    await userEvent.keyboard('01152027');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save'
    }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({
      effectiveDate: '2027-01-15'
    }, expect.anything()));
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();
  }
}`,...F.parameters?.docs?.source},description:{story:"Saving with no date shows the error, marks the segments invalid and focuses\nthe month; a full date clears both, and `onSubmit` receives `YYYY-MM-DD`.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <PolicyForm effectiveDate="2027-01-15" />,
  play: async ({
    canvasElement
  }) => {
    onSubmit.mockClear();
    const canvas = within(canvasElement);
    const [month, day, year] = segmentsIn(canvasElement);
    await expect(day).toHaveTextContent('15');
    await userEvent.click(day);
    await userEvent.keyboard('{Backspace}{Backspace}');
    await expect(month).toHaveTextContent('01');
    await expect(year).toHaveTextContent('2027');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save'
    }));
    await expect(await canvas.findByRole('alert')).toHaveTextContent('Enter the effective date.');
    await expect(onSubmit).not.toHaveBeenCalled();
  }
}`,...I.parameters?.docs?.source},description:{story:"An unfinished date is no date: with a segment cleared the form holds `''`,\nso `rules.required` fails on it, while the other two segments keep what the\nuser typed.",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <PolicyForm resettable />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const [month, day, year] = segmentsIn(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Load saved date'
    }));
    await expect(month).toHaveTextContent('12');
    await expect(day).toHaveTextContent('01');
    await expect(year).toHaveTextContent('2026');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Start over'
    }));
    await expect(month).toHaveTextContent('mm');
    await expect(year).toHaveTextContent('yyyy');
  }
}`,...L.parameters?.docs?.source},description:{story:"`reset` shows the date it writes in the three segments, and `''` empties them.",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <PolicyForm resettable />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await typeDate(canvasElement, '0115');
    await expect(segmentsIn(canvasElement)[1]).toHaveTextContent('15');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Start over'
    }));
    await waitFor(() => expect(segmentsIn(canvasElement)[0]).toHaveTextContent('mm'));
    await expect(segmentsIn(canvasElement)[1]).toHaveTextContent('dd');
  }
}`,...R.parameters?.docs?.source},description:{story:"Segments typed halfway leave the form value empty, so resetting to `''`\nchanges no value; the field still starts over, as a reset untouches it.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <PolicyForm mode="onBlur" />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await typeDate(canvasElement, '01');
    await userEvent.tab();
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();
    await userEvent.tab();
    await userEvent.tab();
    await expect(await canvas.findByRole('alert')).toHaveTextContent('Enter the effective date.');
  }
}`,...z.parameters?.docs?.source},description:{story:`A form that validates on blur validates once the focus leaves the field, not between segments.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <div className="flex flex-col gap-10">
            <PolicyForm disabled effectiveDate="2027-01-15" formLabel="Disabled policy" />
            <PolicyForm readOnly effectiveDate="2027-03-09" formLabel="Read-only policy" />
        </div>,
  play: async ({
    canvasElement
  }) => {
    onSubmit.mockClear();
    const canvas = within(canvasElement);
    const disabledForm = canvas.getByRole('form', {
      name: 'Disabled policy'
    });
    const readOnlyForm = canvas.getByRole('form', {
      name: 'Read-only policy'
    });
    const [disabledMonth] = segmentsIn(disabledForm);
    await expect(disabledMonth).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(within(disabledForm).getByRole('button', {
      name: 'Save'
    }));
    await waitFor(() => expect(onSubmit).toHaveBeenLastCalledWith({
      effectiveDate: '2027-01-15'
    }, expect.anything()));
    const [readOnlyMonth] = segmentsIn(readOnlyForm);
    await userEvent.click(readOnlyMonth);
    await userEvent.keyboard('{ArrowUp}');
    await expect(readOnlyMonth).toHaveTextContent('03');
    await userEvent.click(within(readOnlyForm).getByRole('button', {
      name: 'Save'
    }));
    await waitFor(() => expect(onSubmit).toHaveBeenLastCalledWith({
      effectiveDate: '2027-03-09'
    }, expect.anything()));
  }
}`,...B.parameters?.docs?.source},description:{story:"A `disabled` or `readOnly` field keeps its date in the submitted data and\nskips its rules; neither can be edited.",...B.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <>
            <p id="date-note">Dates before 2020 are not quoted.</p>
            <PolicyForm inputProps={{
      onValueChange,
      onBlur,
      'aria-describedby': 'date-note'
    }} />
        </>,
  play: async ({
    canvasElement
  }) => {
    onValueChange.mockClear();
    onBlur.mockClear();
    const canvas = within(canvasElement);
    const group = canvas.getByRole('group', {
      name: 'Effective date'
    });
    await expect(group).toHaveAccessibleDescription(/Dates before 2020 are not quoted\\./);
    await typeDate(canvasElement, '01152027');
    await expect(onValueChange).toHaveBeenLastCalledWith('2027-01-15');
    await userEvent.tab();
    await expect(onBlur).toHaveBeenCalledTimes(1);
  }
}`,...U.parameters?.docs?.source},description:{story:"Handlers passed through `inputProps` run after react-hook-form's, and the\ngroup's `aria-describedby` ids join the ones the field wires.",...U.parameters?.docs?.description}}}})))()}G();export{P as Default,U as PropsChaining,R as ResetDropsAnUnfinishedDate,L as ResetShowsTheDate,B as SubmitsDisabledAndReadOnly,I as UnfinishedIsEmpty,z as ValidatesOnLeave,F as ValidatesOnSubmit,W as __namedExportsOrder,O as default};