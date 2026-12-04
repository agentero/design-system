import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t}from"./iframe-BFJSUX_g.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,t as i}from"./file-drop-AYJj87jD.js";import{n as a,r as o}from"./merge-props-CiTyYIpK.js";import{n as s,t as c}from"./button-B5Hj6siw.js";import{n as l,t as u}from"./field-file-drop-CWlp7bhR.js";import{a as d,r as f}from"./index.esm-DuvF34rZ.js";import{a as p,i as m,n as h,o as g,t as _}from"./form-B7SDmITg.js";var v,y,b,x;function S(){return(S=e((()=>{v=t(),a(),l(),r(),p(),y=n(),b=e=>!!e,x=({rejectMessage:e=`This file type isn't accepted.`,removable:t,fileDropProps:n,...r})=>{let{field:a,fieldState:s,rootProps:c,shellProps:l}=g(r),[d,f]=(0,v.useState)(!1),[p,h]=(0,v.useState)(),_=s.isTouched&&p&&p.value===a.value?p.error:void 0,x={onFocus:()=>f(!0),onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||(f(!1),a.onBlur())}},S={name:a.name,value:a.value??null,onFileChange:e=>{a.onChange({file:e}),d||a.onBlur()},onFileReject:()=>{h({value:a.value,error:{type:`accept`,message:e}}),a.onBlur()},onFileRemove:t?()=>a.onChange(null):void 0,ref:a.ref};return(0,y.jsx)(u,{...o(x,c),invalid:c.invalid||!!_,children:(0,y.jsx)(m,{...l,error:_?[l.error,_].filter(b):l.error,children:(0,y.jsx)(i,{...o(S,n??{})})})})},x.displayName=`FormFileDrop`;try{x.displayName=`FormFileDrop`,x.__docgenInfo={description:"A complete one-file upload field bound to one react-hook-form value: the\nlabel, the drop zone or the file's preview, helper text and validation\nerror, wired through `useController`. It renders inside a `Form.Root`, which\nprovides the form, and needs only a `name`, which on a typed form must point\nat a `FileDropValue` (`FormFileDropPath`). The `required`, `invalid` and\nerror states reach the label, the zone and the message with no ids written\nby hand.\n\nThe layout is [FieldFileDrop](?path=/docs/components-fieldfiledrop--docs)'s:\nthe label over the box. The form's value is the file shown: start it from a\nstored file's `{ url, name }`, and a pick or a drop stores `{ file }`;\n\"Remove\" (`removable`) stores `null`. `rules.required` fails on an empty\nvalue, so it is how an upload the user must provide is validated.\n\nA file `accept` turns down never reaches the value: the field shows\n`rejectMessage`, after the form's own error if there is one, and marks the\nzone invalid until the value changes (a pick, \"Remove\", `setValue`) or the\nform resets the field. The form's errors do not hold it, so it does not stop\na submit, which sends the file the field still shows.\n\nThe field is touched, and validates in the `onBlur` and `onTouched` modes,\nwhen the focus leaves it, not when it moves to \"Replace file\", or when a\nfile arrives with the focus elsewhere, as a drop or a mouse pick does.\n\nUse it for the common case: one labelled upload in a form. For another\nlayout, compose the primitives yourself: `useController` with\n`FieldFileDrop`, `FileDrop`, `Label`, `Field.Description` and `Field.Error`.\n\nErrors come from `useController`'s per-field state, never from\n`formState.errors`, so the message stays fresh under the React Compiler.",displayName:`FormFileDrop`,filePath:`/home/runner/work/design-system/design-system/src/form-file-drop/form-file-drop.tsx`,methods:[],props:{disabled:{defaultValue:null,declarations:[{fileName:`design-system/src/field/field.tsx`,name:`TypeLiteral`},{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Disables the control through its context and sets `data-disabled` on the root.\nDisables the control and marks the field. Unlike react-hook-form's own\n`disabled` option, the value stays in the submitted data: disabling a\nfield is a presentation decision, not a change to the form's values.",name:`disabled`,required:!1,tags:{},type:{name:`boolean`}},readOnly:{defaultValue:null,declarations:[{fileName:`design-system/src/field/field.tsx`,name:`TypeLiteral`}],description:"Makes the control read-only through its context (focusable and copyable,\nnot editable, still submitted) and sets `data-readonly` on the root.",name:`readOnly`,required:!1,tags:{},type:{name:`boolean`}},required:{defaultValue:null,declarations:[{fileName:`design-system/src/field/field.tsx`,name:`TypeLiteral`},{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Single source of truth for a required field: the `Label` shows its\nasterisk and the control receives `required`, both through context.\nMarks the field required: an asterisk on the label and the native\n`required` attribute on the control, which assistive technology\nannounces. It does not validate — pair it with `rules.required` or a\nresolver — and it never triggers the browser bubble, since `Form.Root`\nrenders `noValidate`.",name:`required`,required:!1,tags:{},type:{name:`boolean`}},controlId:{defaultValue:null,declarations:[{fileName:`design-system/src/field/field.tsx`,name:`TypeLiteral`}],description:"`id` for the control. Generated when omitted. Set it here, not on the\ncontrol, so the label and the messages keep pointing at the right element.",name:`controlId`,required:!1,tags:{},type:{name:`string`}},name:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Path of the value in the form, nested paths included (`'agency.npn'`).\nType it against the form's values by passing their type as the\ncomponent's first generic, or by passing `control`: the path must then\nexist and hold a value of the field's type.",name:`name`,required:!0,tags:{},type:{name:`string`}},control:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"The form's `control`, from `useForm()`. Defaults to the one the\nsurrounding `Form.Root` provides; pass it explicitly to get `name`\ninference without writing the generic, or when the field renders outside\na `Form.Root`. A `control` whose resolver transforms the values is\naccepted as is.",name:`control`,required:!1,tags:{},type:{name:`Control<TFieldValues, any, TTransformedValues>`}},rules:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"react-hook-form validation rules for this field (`required`, `pattern`,\n`validate`…), same as `register`'s. They only validate: `rules.required`\ndoes not mark the field `required` — that is a separate, visible decision.\nThey are skipped while the field is `disabled` or `readOnly`: the user\ncannot change the value, so a failing rule would block the submit with\nnothing to fix. A resolver's schema is not skipped; it decides on its own.",name:`rules`,required:!1,tags:{},type:{name:`Omit<RegisterOptions<TFieldValues, TName>, "disabled" | "valueAsNumber" | "valueAsDate" | "setValueAs">`}},shouldUnregister:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Drops the value from the form when the field unmounts, react-hook-form's\n`shouldUnregister`. Defaults to `false`: a field revealed by another one\nkeeps its value while hidden.",name:`shouldUnregister`,required:!1,tags:{},type:{name:`boolean`}},label:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:`The caption, rendered as the field's label. Text in almost every case.`,name:`label`,required:!0,tags:{},type:{name:`ReactNode`}},description:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Helper text shown under the control, above the error when there is one,\nand announced through its `aria-describedby`. Use it for guidance the\nuser needs before typing; put details worth a click in `tooltip` instead.",name:`description`,required:!1,tags:{},type:{name:`ReactNode`}},tooltip:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:`Content of an info tooltip rendered beside the label, for details that
would clutter the description. The trigger is a sibling of the label, so
the field's accessible name stays the label text.`,name:`tooltip`,required:!1,tags:{},type:{name:`ReactNode`}},tooltipSide:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Preferred side of the tooltip. Defaults to `'top'`.",name:`tooltipSide`,required:!1,tags:{},type:{name:`enum`,raw:`"top" | "right" | "bottom" | "left"`,value:[{value:`"top"`},{value:`"right"`},{value:`"bottom"`},{value:`"left"`}]}},optional:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:'Appends a muted " (optional)" to the label. The forms mark optional fields\nrather than required ones; ignored when `required` is set.',name:`optional`,required:!1,tags:{},type:{name:`boolean`}},rejectMessage:{defaultValue:{value:`This file type isn't accepted.`},declarations:[{fileName:`design-system/src/form-file-drop/form-file-drop.tsx`,name:`TypeLiteral`}],description:`The message shown when \`accept\` turns a file down. Defaults to "This
file type isn't accepted."; name the formats the field takes when the
list under the prompt is hidden.`,name:`rejectMessage`,required:!1,tags:{},type:{name:`string`}},removable:{defaultValue:null,declarations:[{fileName:`design-system/src/form-file-drop/form-file-drop.tsx`,name:`TypeLiteral`}],description:`Adds a "Remove" button next to "Replace file", which sets the value to
\`null\` and brings the drop zone back. Without it a file can only be
replaced.`,name:`removable`,required:!1,tags:{},type:{name:`boolean`}},fileDropProps:{defaultValue:null,declarations:[{fileName:`design-system/src/form-file-drop/form-file-drop.tsx`,name:`TypeLiteral`}],description:"Everything else the `FileDrop` should receive: `accept`, `className`,\n`previewLoading`, an alternative source as `children`… Handlers such as\n`onFileChange` and `onFileReject` run after the field's, which are\nalready wired, and `aria-describedby` ids join the ones the field wires.\nThe rest is owned elsewhere, so it is left out: the field sets `id`\n(choose it with `controlId`) and names the zone with its `label`;\nreact-hook-form sets `name` and `value` (start it in `useForm`'s\n`defaultValues`); `removable` adds the \"Remove\" button; `disabled`,\n`required` and `readOnly` are props of `FormFileDrop`, so the label and\nthe root follow them too.",name:`fileDropProps`,required:!1,tags:{},type:{name:`FormFileDropFileDropProps`}}},tags:{summary:`Upload zone, label, description and error bound to one react-hook-form file value`,example:`<FormFileDrop
  name="w9"
  label="W-9"
  required
  rules={{ required: 'Upload the signed W-9.' }}
  rejectMessage="Upload the W-9 as a PDF."
  fileDropProps={{ accept: 'application/pdf' }}
/>`}}}catch{}})))()}var C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J;function Y(){return(Y=e((()=>{f(),S(),s(),h(),C=n(),{expect:w,fn:T,userEvent:E,waitFor:D,within:O}=__STORYBOOK_MODULE_TEST__,k={title:`Components/FormFileDrop`,component:x,tags:[`autodocs`],argTypes:{name:{control:!1},label:{control:`text`},description:{control:`text`},tooltip:{control:`text`},rejectMessage:{control:`text`},removable:{control:`boolean`},required:{control:`boolean`},optional:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`}},args:{name:`w9`,label:`W-9`,description:`Signed in the last 12 months.`,rejectMessage:`Upload the W-9 as a PDF.`,removable:!1,required:!0,optional:!1,disabled:!1,readOnly:!1},parameters:{docs:{description:{component:"FormFileDrop is a complete one-file upload field bound to one\nreact-hook-form value: the label, the drop zone or the file's preview,\nhelper text and validation error, laid out as in `FieldFileDrop` and wired\nthrough `useController`. It renders inside a `Form.Root` and needs only a\n`name`; `required`, `invalid` and the error reach the label, the zone and\nthe message with no ids written by hand.\n\nIt covers the common case. For another layout, compose `useController` with\nthe `FieldFileDrop`, `FileDrop`, `Label` and `Field.*` primitives directly."}}}},A=[`!dev`,`!autodocs`,`!manifest`],j=T(),M=e=>{let t=`BT /F1 24 Tf 72 720 Td (${e}) Tj ET`,n=[`<< /Type /Catalog /Pages 2 0 R >>`,`<< /Type /Pages /Kids [3 0 R] /Count 1 >>`,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>`,`<< /Length ${t.length} >>\nstream\n${t}\nendstream`,`<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>`],r=`%PDF-1.4
`,i=n.map((e,t)=>{let n=r.length;return r+=`${t+1} 0 obj\n${e}\nendobj\n`,n}),a=r.length,o=i.map(e=>`${String(e).padStart(10,`0`)} 00000 n \n`).join(``);return`${r}xref\n0 ${n.length+1}\n0000000000 65535 f \n${o}trailer\n<< /Size ${n.length+1} /Root 1 0 R >>\nstartxref\n${a}\n%%EOF`},N=(e,t)=>new File([M(t)],e,{type:`application/pdf`}),P=URL.createObjectURL(N(`w9.pdf`,`Form W-9, Northside Insurance`)),F=(e,t)=>{let n=new DataTransfer;n.items.add(t),e.querySelector(`[data-slot=file-drop]`).dispatchEvent(new DragEvent(`drop`,{bubbles:!0,cancelable:!0,dataTransfer:n}))},I=({w9:e=null,mode:t,cancellable:n,...r})=>{let i=d({defaultValues:{w9:e},mode:t});return(0,C.jsxs)(_.Root,{methods:i,onSubmit:j,"aria-label":`Agency compliance`,className:`flex max-w-120 flex-col items-start gap-7`,children:[(0,C.jsx)(x,{label:`W-9`,rejectMessage:`Upload the W-9 as a PDF.`,rules:{required:`Upload the signed W-9.`},fileDropProps:{accept:`application/pdf`},className:`w-full`,...r,name:`w9`}),(0,C.jsxs)(`div`,{className:`flex gap-2`,children:[(0,C.jsx)(c,{type:`submit`,children:`Save`}),n&&(0,C.jsx)(c,{type:`button`,variant:`secondary`,onClick:()=>i.reset(),children:`Cancel`})]})]})},L={render:e=>(0,C.jsx)(I,{...e})},R={args:{removable:!0,required:!1},render:e=>(0,C.jsx)(I,{...e,rules:{},w9:{url:P,name:`w9.pdf`}})},z={tags:A,render:()=>(0,C.jsx)(I,{description:`Signed in the last 12 months.`,required:!0}),play:async({canvasElement:e})=>{j.mockClear();let t=O(e),n=t.getByLabelText(/^W-9/);await w(n).toBeRequired(),await w(t.queryByRole(`alert`)).toBeNull(),await E.click(t.getByRole(`button`,{name:`Save`})),await w(await t.findByRole(`alert`)).toHaveTextContent(`Upload the signed W-9.`),await w(n).toHaveAttribute(`aria-invalid`,`true`),await w(n).toHaveAccessibleDescription(`Signed in the last 12 months. Upload the signed W-9. Accepted formats: PDF`),await w(j).not.toHaveBeenCalled();let r=N(`w9.pdf`,`Form W-9`);await E.upload(n,r),await w(await t.findByTitle(`File preview`)).toBeVisible(),await D(()=>w(t.queryByRole(`alert`)).toBeNull()),await w(t.getByRole(`button`,{name:`Replace file`})).toBeVisible(),await w(t.queryByRole(`button`,{name:`Remove`})).toBeNull(),await E.click(t.getByRole(`button`,{name:`Save`})),await D(()=>w(j).toHaveBeenCalledWith({w9:{file:r}},w.anything()))}},B=T(),V=T(),H={tags:A,render:()=>(0,C.jsx)(I,{fileDropProps:{accept:`application/pdf`,onFileChange:B,onFileReject:V}}),play:async({canvasElement:e})=>{j.mockClear(),B.mockClear(),V.mockClear();let t=O(e),n=t.getByLabelText(/^W-9/);await E.click(t.getByRole(`button`,{name:`Save`})),await w(await t.findByRole(`alert`)).toHaveTextContent(`Upload the signed W-9.`);let r=new File([`agency,state
`],`agencies.csv`,{type:`text/csv`});F(e,r),await D(()=>w(t.getByRole(`alert`)).toHaveTextContent(`Upload the signed W-9.Upload the W-9 as a PDF.`)),await w(V).toHaveBeenCalledWith(r),await w(n).toHaveAttribute(`aria-invalid`,`true`),await w(t.queryByTitle(`File preview`)).toBeNull();let i=N(`w9.pdf`,`Form W-9`);F(e,i),await D(()=>w(t.queryByRole(`alert`)).toBeNull()),await w(B).toHaveBeenCalledWith(i),await w(await t.findByTitle(`File preview`)).toBeVisible(),await w(t.getByRole(`button`,{name:`Replace file`})).not.toHaveAttribute(`aria-invalid`),await E.click(t.getByRole(`button`,{name:`Save`})),await D(()=>w(j).toHaveBeenCalledWith({w9:{file:i}},w.anything()))}},U={tags:A,render:()=>(0,C.jsx)(I,{removable:!0,required:!1,rules:{},w9:{url:P,name:`w9.pdf`}}),play:async({canvasElement:e})=>{j.mockClear();let t=O(e),n=E.setup({applyAccept:!1});await n.upload(t.getByLabelText(`W-9`),new File([`agency,state
`],`agencies.csv`,{type:`text/csv`})),await w(await t.findByRole(`alert`)).toHaveTextContent(`Upload the W-9 as a PDF.`),await n.click(t.getByRole(`button`,{name:`Remove`})),await w(t.getByLabelText(`W-9`)).toHaveFocus(),await w(t.queryByRole(`alert`)).toBeNull(),await E.click(t.getByRole(`button`,{name:`Save`})),await D(()=>w(j).toHaveBeenCalledWith({w9:null},w.anything()))}},W={tags:A,render:()=>(0,C.jsx)(I,{cancellable:!0}),play:async({canvasElement:e})=>{let t=O(e);F(e,new File([`agency,state
`],`agencies.csv`,{type:`text/csv`})),await w(await t.findByRole(`alert`)).toHaveTextContent(`Upload the W-9 as a PDF.`),await E.click(t.getByRole(`button`,{name:`Cancel`})),await D(()=>w(t.queryByRole(`alert`)).toBeNull()),await w(t.getByLabelText(/^W-9/)).not.toHaveAttribute(`aria-invalid`,`true`)}},G={tags:A,render:()=>(0,C.jsx)(I,{mode:`onBlur`}),play:async({canvasElement:e})=>{let t=O(e);await E.tab(),await w(t.getByLabelText(/^W-9/)).toHaveFocus(),await E.tab(),await w(await t.findByRole(`alert`)).toHaveTextContent(`Upload the signed W-9.`),F(e,N(`w9.pdf`,`Form W-9`)),await D(()=>w(t.queryByRole(`alert`)).toBeNull())}},K=()=>{let e=d();return(0,C.jsx)(_.Root,{methods:e,onSubmit:j,"aria-label":`Agency compliance`,children:(0,C.jsx)(x,{label:`W-9`,name:`w9`,fileDropProps:{accept:`application/pdf`}})})},q={tags:A,render:()=>(0,C.jsx)(K,{}),play:async({canvasElement:e})=>{let t=O(e);await E.tab(),await w(t.getByLabelText(`W-9`)).toHaveFocus(),await E.tab(),await w(t.getByLabelText(`W-9`)).toBeVisible(),await w(t.queryByRole(`alert`)).toBeNull()}},J=[`Default`,`StoredFile`,`ValidatesOnSubmit`,`RejectsThenAccepts`,`RemovesToNull`,`ResetClearsRejection`,`ValidatesOnBlur`,`StartsUndefined`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  // The controls drive the field; the form owns the path, the value and the rule.
  render: args => <ComplianceForm {...args} />
}`,...L.parameters?.docs?.source},description:{story:"The field consumers write: a `name`, a `label`, the formats in\n`fileDropProps.accept`, the message for a file they turn down and the\nvalidation rule. `rules.required` fails while the zone is empty, so saving\nwith no file renders the error and marks the zone invalid.\n\n@summary Upload the user must provide, validating on submit",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    removable: true,
    required: false
  },
  render: args => <ComplianceForm {...args} rules={{}} w9={{
    url: storedW9Url,
    name: 'w9.pdf'
  }} />
}`,...R.parameters?.docs?.source},description:{story:'A form editing a stored record starts the value from the file\'s `url` and\n`name`, and the field previews it. With `removable` a "Remove" button sits\nnext to "Replace file": it stores `null` and brings the drop zone back.\n\n@summary Stored file previewed, with Replace and Remove',...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <ComplianceForm description="Signed in the last 12 months." required />,
  play: async ({
    canvasElement
  }) => {
    onSubmit.mockClear();
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText(/^W-9/);
    await expect(input).toBeRequired();
    await expect(canvas.queryByRole('alert')).toBeNull();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save'
    }));
    await expect(await canvas.findByRole('alert')).toHaveTextContent('Upload the signed W-9.');
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(input).toHaveAccessibleDescription('Signed in the last 12 months. Upload the signed W-9. Accepted formats: PDF');
    await expect(onSubmit).not.toHaveBeenCalled();
    const file = pdf('w9.pdf', 'Form W-9');
    await userEvent.upload(input, file);
    await expect(await canvas.findByTitle('File preview')).toBeVisible();
    await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());
    await expect(canvas.getByRole('button', {
      name: 'Replace file'
    })).toBeVisible();
    await expect(canvas.queryByRole('button', {
      name: 'Remove'
    })).toBeNull();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save'
    }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({
      w9: {
        file
      }
    }, expect.anything()));
  }
}`,...z.parameters?.docs?.source},description:{story:'Saving with no file renders the error and marks the zone invalid; picking a\nPDF clears both, offers only "Replace file" (the field is not `removable`)\nand `{ file }` reaches `onSubmit`.',...z.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <ComplianceForm fileDropProps={{
    accept: 'application/pdf',
    onFileChange,
    onFileReject
  }} />,
  play: async ({
    canvasElement
  }) => {
    onSubmit.mockClear();
    onFileChange.mockClear();
    onFileReject.mockClear();
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText(/^W-9/);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save'
    }));
    await expect(await canvas.findByRole('alert')).toHaveTextContent('Upload the signed W-9.');
    const csv = new File(['agency,state\\n'], 'agencies.csv', {
      type: 'text/csv'
    });
    drop(canvasElement, csv);
    await waitFor(() => expect(canvas.getByRole('alert')).toHaveTextContent('Upload the signed W-9.Upload the W-9 as a PDF.'));
    await expect(onFileReject).toHaveBeenCalledWith(csv);
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(canvas.queryByTitle('File preview')).toBeNull();
    const file = pdf('w9.pdf', 'Form W-9');
    drop(canvasElement, file);
    await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());
    await expect(onFileChange).toHaveBeenCalledWith(file);
    await expect(await canvas.findByTitle('File preview')).toBeVisible();
    await expect(canvas.getByRole('button', {
      name: 'Replace file'
    })).not.toHaveAttribute('aria-invalid');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save'
    }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({
      w9: {
        file
      }
    }, expect.anything()));
  }
}`,...H.parameters?.docs?.source},description:{story:"A file `accept` turns down shows `rejectMessage` after the form's own error\nand never reaches the value; the next accepted file clears both and is the\none submitted. The `fileDropProps` handlers run after the field's.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <ComplianceForm removable required={false} rules={{}} w9={{
    url: storedW9Url,
    name: 'w9.pdf'
  }} />,
  play: async ({
    canvasElement
  }) => {
    onSubmit.mockClear();
    const canvas = within(canvasElement);

    // A filled box takes no drop, so the CSV comes through the picker, past its filter.
    const user = userEvent.setup({
      applyAccept: false
    });
    await user.upload(canvas.getByLabelText('W-9'), new File(['agency,state\\n'], 'agencies.csv', {
      type: 'text/csv'
    }));
    await expect(await canvas.findByRole('alert')).toHaveTextContent('Upload the W-9 as a PDF.');
    await user.click(canvas.getByRole('button', {
      name: 'Remove'
    }));
    await expect(canvas.getByLabelText('W-9')).toHaveFocus();
    await expect(canvas.queryByRole('alert')).toBeNull();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save'
    }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({
      w9: null
    }, expect.anything()));
  }
}`,...U.parameters?.docs?.source},description:{story:'"Remove" stores `null`, brings the drop zone back with the focus on it, and\nclears a rejection.',...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <ComplianceForm cancellable />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    drop(canvasElement, new File(['agency,state\\n'], 'agencies.csv', {
      type: 'text/csv'
    }));
    await expect(await canvas.findByRole('alert')).toHaveTextContent('Upload the W-9 as a PDF.');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Cancel'
    }));
    await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());
    await expect(canvas.getByLabelText(/^W-9/)).not.toHaveAttribute('aria-invalid', 'true');
  }
}`,...W.parameters?.docs?.source},description:{story:`A reset brings the form back without the rejection, even when the value it
restores is the empty one the rejection was about.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <ComplianceForm mode="onBlur" />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.tab();
    await expect(canvas.getByLabelText(/^W-9/)).toHaveFocus();
    await userEvent.tab();
    await expect(await canvas.findByRole('alert')).toHaveTextContent('Upload the signed W-9.');
    drop(canvasElement, pdf('w9.pdf', 'Form W-9'));
    await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());
  }
}`,...G.parameters?.docs?.source},description:{story:"In the `onBlur` mode the field validates when the focus leaves it, and when\na file is dropped, which never focuses it.",...G.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <NoDefaultForm />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.tab();
    await expect(canvas.getByLabelText('W-9')).toHaveFocus();
    await userEvent.tab();
    await expect(canvas.getByLabelText('W-9')).toBeVisible();
    await expect(canvas.queryByRole('alert')).toBeNull();
  }
}`,...q.parameters?.docs?.source},description:{story:"A form with no default for the path starts the value as `undefined`;\ntouching the field with no rejection behind it shows no error.",...q.parameters?.docs?.description}}}})))()}Y();export{L as Default,H as RejectsThenAccepts,U as RemovesToNull,W as ResetClearsRejection,q as StartsUndefined,R as StoredFile,G as ValidatesOnBlur,z as ValidatesOnSubmit,J as __namedExportsOrder,k as default};