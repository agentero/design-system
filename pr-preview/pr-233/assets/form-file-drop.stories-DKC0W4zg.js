import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t}from"./iframe-BTDQos2-.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./file-drop-BIhmhprZ.js";import{n as a,r as o}from"./merge-props-wBFi4Ejm.js";import{n as s,t as c}from"./button-CfrVKzoN.js";import{n as l,t as u}from"./field-file-drop-Beu7-275.js";import{a as d,r as f}from"./index.esm-zhjlkRSQ.js";import{a as p,i as m,n as h,o as g,t as _}from"./form-BqDuDzi5.js";var v,y,b;function x(){return(x=e((()=>{v=t(),a(),l(),r(),p(),y=n(),b=({rejectMessage:e=`This file type isn't accepted.`,removable:t,fileDropProps:n,...r})=>{let{field:a,rootProps:s,shellProps:c}=g(r),[l,d]=(0,v.useState)(),f={name:a.name,value:a.value??null,onFileChange:e=>{d(void 0),a.onChange({file:e})},onFileReject:()=>d({type:`accept`,message:e}),onFileRemove:t?()=>{d(void 0),a.onChange(null)}:void 0,onBlur:a.onBlur,ref:a.ref};return(0,y.jsx)(u,{...s,invalid:s.invalid||!!l,children:(0,y.jsx)(m,{...c,error:l??c.error,children:(0,y.jsx)(i,{...o(f,n??{})})})})},b.displayName=`FormFileDrop`;try{b.displayName=`FormFileDrop`,b.__docgenInfo={description:"A complete one-file upload field bound to one react-hook-form value: the\nlabel, the drop zone or the file's preview, helper text and validation\nerror, wired through `useController`. It renders inside a `Form.Root`, which\nprovides the form, and needs only a `name`, which on a typed form must point\nat a `FileDropValue` (`FormFileDropPath`). The `required`, `invalid` and\nerror states reach the label, the zone and the message with no ids written\nby hand.\n\nThe layout is [FieldFileDrop](?path=/docs/components-fieldfiledrop--docs)'s:\nthe label over the box. The form's value is the file shown: start it from a\nstored file's `{ url, name }`, and a pick or a drop stores `{ file }`;\n\"Remove\" (`removable`) stores `null`. `rules.required` fails on an empty\nvalue, so it is how an upload the user must provide is validated.\n\nA file `accept` turns down never reaches the value: the field shows\n`rejectMessage` and marks the zone invalid until the next file is accepted\nor removed. The form's errors do not hold it, so it does not stop a submit,\nwhich sends the file the field still shows.\n\nUse it for the common case: one labelled upload in a form. For another\nlayout, compose the primitives yourself: `useController` with\n`FieldFileDrop`, `FileDrop`, `Label`, `Field.Description` and `Field.Error`.\n\nErrors come from `useController`'s per-field state, never from\n`formState.errors`, so the message stays fresh under the React Compiler.",displayName:`FormFileDrop`,filePath:`/home/runner/work/design-system/design-system/src/form-file-drop/form-file-drop.tsx`,methods:[],props:{disabled:{defaultValue:null,declarations:[{fileName:`design-system/src/field/field.tsx`,name:`TypeLiteral`},{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Disables the control through its context and sets `data-disabled` on the root.\nDisables the control and marks the field. Unlike react-hook-form's own\n`disabled` option, the value stays in the submitted data: disabling a\nfield is a presentation decision, not a change to the form's values.",name:`disabled`,required:!1,tags:{},type:{name:`boolean`}},required:{defaultValue:null,declarations:[{fileName:`design-system/src/field/field.tsx`,name:`TypeLiteral`},{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Single source of truth for a required field: the `Label` shows its\nasterisk and the control receives `required`, both through context.\nMarks the field required: an asterisk on the label and the native\n`required` attribute on the control, which assistive technology\nannounces. It does not validate — pair it with `rules.required` or a\nresolver — and it never triggers the browser bubble, since `Form.Root`\nrenders `noValidate`.",name:`required`,required:!1,tags:{},type:{name:`boolean`}},readOnly:{defaultValue:null,declarations:[{fileName:`design-system/src/field/field.tsx`,name:`TypeLiteral`}],description:"Makes the control read-only through its context (focusable and copyable,\nnot editable, still submitted) and sets `data-readonly` on the root.",name:`readOnly`,required:!1,tags:{},type:{name:`boolean`}},controlId:{defaultValue:null,declarations:[{fileName:`design-system/src/field/field.tsx`,name:`TypeLiteral`}],description:"`id` for the control. Generated when omitted. Set it here, not on the\ncontrol, so the label and the messages keep pointing at the right element.",name:`controlId`,required:!1,tags:{},type:{name:`string`}},name:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Path of the value in the form, nested paths included (`'agency.npn'`).\nType it against the form's values by passing their type as the\ncomponent's first generic, or by passing `control`: the path must then\nexist and hold a value of the field's type.",name:`name`,required:!0,tags:{},type:{name:`string`}},control:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"The form's `control`, from `useForm()`. Defaults to the one the\nsurrounding `Form.Root` provides; pass it explicitly to get `name`\ninference without writing the generic, or when the field renders outside\na `Form.Root`. A `control` whose resolver transforms the values is\naccepted as is.",name:`control`,required:!1,tags:{},type:{name:`Control<TFieldValues, any, TTransformedValues>`}},rules:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"react-hook-form validation rules for this field (`required`, `pattern`,\n`validate`…), same as `register`'s. They only validate: `rules.required`\ndoes not mark the field `required` — that is a separate, visible decision.",name:`rules`,required:!1,tags:{},type:{name:`Omit<RegisterOptions<TFieldValues, TName>, "disabled" | "valueAsNumber" | "valueAsDate" | "setValueAs">`}},shouldUnregister:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Drops the value from the form when the field unmounts, react-hook-form's\n`shouldUnregister`. Defaults to `false`: a field revealed by another one\nkeeps its value while hidden.",name:`shouldUnregister`,required:!1,tags:{},type:{name:`boolean`}},label:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:`The caption, rendered as the field's label. Text in almost every case.`,name:`label`,required:!0,tags:{},type:{name:`ReactNode`}},description:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Helper text shown under the control, above the error when there is one,\nand announced through its `aria-describedby`. Use it for guidance the\nuser needs before typing; put details worth a click in `tooltip` instead.",name:`description`,required:!1,tags:{},type:{name:`ReactNode`}},tooltip:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:`Content of an info tooltip rendered beside the label, for details that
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
/>`}}}catch{}})))()}var S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{f(),x(),s(),h(),S=n(),{expect:C,fn:w,userEvent:T,waitFor:E,within:D}=__STORYBOOK_MODULE_TEST__,O={title:`Components/FormFileDrop`,component:b,tags:[`autodocs`],argTypes:{name:{control:!1},label:{control:`text`},description:{control:`text`},tooltip:{control:`text`},rejectMessage:{control:`text`},removable:{control:`boolean`},required:{control:`boolean`},optional:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`}},args:{name:`w9`,label:`W-9`,description:`Signed in the last 12 months.`,rejectMessage:`Upload the W-9 as a PDF.`,removable:!1,required:!0,optional:!1,disabled:!1,readOnly:!1},parameters:{docs:{description:{component:"FormFileDrop is a complete one-file upload field bound to one\nreact-hook-form value: the label, the drop zone or the file's preview,\nhelper text and validation error, laid out as in `FieldFileDrop` and wired\nthrough `useController`. It renders inside a `Form.Root` and needs only a\n`name`; `required`, `invalid` and the error reach the label, the zone and\nthe message with no ids written by hand.\n\nIt covers the common case. For another layout, compose `useController` with\nthe `FieldFileDrop`, `FileDrop`, `Label` and `Field.*` primitives directly."}}}},k=[`!dev`,`!autodocs`,`!manifest`],A=w(),j=e=>{let t=`BT /F1 24 Tf 72 720 Td (${e}) Tj ET`,n=[`<< /Type /Catalog /Pages 2 0 R >>`,`<< /Type /Pages /Kids [3 0 R] /Count 1 >>`,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>`,`<< /Length ${t.length} >>\nstream\n${t}\nendstream`,`<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>`],r=`%PDF-1.4
`,i=n.map((e,t)=>{let n=r.length;return r+=`${t+1} 0 obj\n${e}\nendobj\n`,n}),a=r.length,o=i.map(e=>`${String(e).padStart(10,`0`)} 00000 n \n`).join(``);return`${r}xref\n0 ${n.length+1}\n0000000000 65535 f \n${o}trailer\n<< /Size ${n.length+1} /Root 1 0 R >>\nstartxref\n${a}\n%%EOF`},M=(e,t)=>new File([j(t)],e,{type:`application/pdf`}),N=URL.createObjectURL(M(`w9.pdf`,`Form W-9, Northside Insurance`)),P=(e,t)=>{let n=new DataTransfer;n.items.add(t),e.querySelector(`[data-slot=file-drop]`).dispatchEvent(new DragEvent(`drop`,{bubbles:!0,cancelable:!0,dataTransfer:n}))},F=({w9:e=null,...t})=>{let n=d({defaultValues:{w9:e}});return(0,S.jsxs)(_.Root,{methods:n,onSubmit:A,"aria-label":`Agency compliance`,className:`flex max-w-120 flex-col items-start gap-7`,children:[(0,S.jsx)(b,{label:`W-9`,rejectMessage:`Upload the W-9 as a PDF.`,rules:{required:`Upload the signed W-9.`},fileDropProps:{accept:`application/pdf`},className:`w-full`,...t,name:`w9`}),(0,S.jsx)(c,{type:`submit`,children:`Save`})]})},I={render:e=>(0,S.jsx)(F,{...e})},L={args:{removable:!0,required:!1},render:e=>(0,S.jsx)(F,{...e,w9:{url:N,name:`w9.pdf`}})},R={tags:k,render:()=>(0,S.jsx)(F,{description:`Signed in the last 12 months.`,required:!0}),play:async({canvasElement:e})=>{A.mockClear();let t=D(e),n=t.getByLabelText(/^W-9/);await C(n).toBeRequired(),await C(t.queryByRole(`alert`)).toBeNull(),await T.click(t.getByRole(`button`,{name:`Save`})),await C(await t.findByRole(`alert`)).toHaveTextContent(`Upload the signed W-9.`),await C(n).toHaveAttribute(`aria-invalid`,`true`),await C(n).toHaveAccessibleDescription(`Signed in the last 12 months. Upload the signed W-9. Accepted formats: PDF`),await C(A).not.toHaveBeenCalled();let r=M(`w9.pdf`,`Form W-9`);await T.upload(n,r),await C(await t.findByTitle(`File preview`)).toBeVisible(),await E(()=>C(t.queryByRole(`alert`)).toBeNull()),await T.click(t.getByRole(`button`,{name:`Save`})),await E(()=>C(A).toHaveBeenCalledWith({w9:{file:r}},C.anything()))}},z={tags:k,render:()=>(0,S.jsx)(F,{}),play:async({canvasElement:e})=>{A.mockClear();let t=D(e),n=t.getByLabelText(/^W-9/);P(e,new File([`agency,state
`],`agencies.csv`,{type:`text/csv`})),await C(await t.findByRole(`alert`)).toHaveTextContent(`Upload the W-9 as a PDF.`),await C(n).toHaveAttribute(`aria-invalid`,`true`),await C(t.queryByTitle(`File preview`)).toBeNull();let r=M(`w9.pdf`,`Form W-9`);P(e,r),await E(()=>C(t.queryByRole(`alert`)).toBeNull()),await C(await t.findByTitle(`File preview`)).toBeVisible(),await C(t.getByRole(`button`,{name:`Replace file`})).not.toHaveAttribute(`aria-invalid`),await T.click(t.getByRole(`button`,{name:`Save`})),await E(()=>C(A).toHaveBeenCalledWith({w9:{file:r}},C.anything()))}},B={tags:k,render:()=>(0,S.jsx)(F,{removable:!0,required:!1,rules:{},w9:{url:N,name:`w9.pdf`}}),play:async({canvasElement:e})=>{A.mockClear();let t=D(e),n=T.setup({applyAccept:!1});await n.upload(t.getByLabelText(`W-9`),new File([`agency,state
`],`agencies.csv`,{type:`text/csv`})),await C(await t.findByRole(`alert`)).toHaveTextContent(`Upload the W-9 as a PDF.`),await n.click(t.getByRole(`button`,{name:`Remove`})),await C(t.getByLabelText(`W-9`)).toHaveFocus(),await C(t.queryByRole(`alert`)).toBeNull(),await T.click(t.getByRole(`button`,{name:`Save`})),await E(()=>C(A).toHaveBeenCalledWith({w9:null},C.anything()))}},V={tags:k,render:()=>(0,S.jsx)(F,{required:!1,w9:{url:N,name:`w9.pdf`}}),play:async({canvasElement:e})=>{let t=D(e);await C(await t.findByRole(`button`,{name:`Replace file`})).toBeVisible(),await C(t.queryByRole(`button`,{name:`Remove`})).toBeNull()}},H=w(),U=w(),W={tags:k,render:()=>(0,S.jsx)(F,{fileDropProps:{accept:`application/pdf`,onFileChange:H,onFileReject:U}}),play:async({canvasElement:e})=>{A.mockClear(),H.mockClear(),U.mockClear();let t=D(e),n=new File([`agency,state
`],`agencies.csv`,{type:`text/csv`});P(e,n),await E(()=>C(U).toHaveBeenCalledWith(n)),await C(await t.findByRole(`alert`)).toHaveTextContent(`Upload the W-9 as a PDF.`);let r=M(`w9.pdf`,`Form W-9`);await T.upload(t.getByLabelText(/^W-9/),r),await E(()=>C(H).toHaveBeenCalledWith(r)),await T.click(t.getByRole(`button`,{name:`Save`})),await E(()=>C(A).toHaveBeenCalledWith({w9:{file:r}},C.anything()))}},G=[`Default`,`StoredFile`,`ValidatesOnSubmit`,`RejectsThenAccepts`,`RemovesToNull`,`ReplacesOnly`,`ChainsFileDropHandlers`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  // The controls drive the field; the form owns the path, the value and the rule.
  render: args => <ComplianceForm {...args} />
}`,...I.parameters?.docs?.source},description:{story:"The field consumers write: a `name`, a `label`, the formats in\n`fileDropProps.accept`, the message for a file they turn down and the\nvalidation rule. `rules.required` fails while the zone is empty, so saving\nwith no file renders the error and marks the zone invalid.\n\n@summary Upload the user must provide, validating on submit",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    removable: true,
    required: false
  },
  render: args => <ComplianceForm {...args} w9={{
    url: storedW9Url,
    name: 'w9.pdf'
  }} />
}`,...L.parameters?.docs?.source},description:{story:'A form editing a stored record starts the value from the file\'s `url` and\n`name`, and the field previews it. With `removable` a "Remove" button sits\nnext to "Replace file": it stores `null` and brings the drop zone back.\n\n@summary Stored file previewed, with Replace and Remove',...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save'
    }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({
      w9: {
        file
      }
    }, expect.anything()));
  }
}`,...R.parameters?.docs?.source},description:{story:"Saving with no file renders the error and marks the zone invalid; picking a\nPDF clears both and `{ file }` reaches `onSubmit`.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <ComplianceForm />,
  play: async ({
    canvasElement
  }) => {
    onSubmit.mockClear();
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText(/^W-9/);
    drop(canvasElement, new File(['agency,state\\n'], 'agencies.csv', {
      type: 'text/csv'
    }));
    await expect(await canvas.findByRole('alert')).toHaveTextContent('Upload the W-9 as a PDF.');
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(canvas.queryByTitle('File preview')).toBeNull();
    const file = pdf('w9.pdf', 'Form W-9');
    drop(canvasElement, file);
    await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());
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
}`,...z.parameters?.docs?.source},description:{story:"A file `accept` turns down shows `rejectMessage` and never reaches the\nvalue; the next accepted file clears the message and is the one submitted.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source},description:{story:'"Remove" stores `null`, brings the drop zone back with the focus on it, and\nclears a rejection; without `removable` there is no such button.',...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <ComplianceForm required={false} w9={{
    url: storedW9Url,
    name: 'w9.pdf'
  }} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByRole('button', {
      name: 'Replace file'
    })).toBeVisible();
    await expect(canvas.queryByRole('button', {
      name: 'Remove'
    })).toBeNull();
  }
}`,...V.parameters?.docs?.source},description:{story:"Without `removable` a stored file can only be replaced.",...V.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
    const csv = new File(['agency,state\\n'], 'agencies.csv', {
      type: 'text/csv'
    });
    drop(canvasElement, csv);
    await waitFor(() => expect(onFileReject).toHaveBeenCalledWith(csv));
    await expect(await canvas.findByRole('alert')).toHaveTextContent('Upload the W-9 as a PDF.');
    const file = pdf('w9.pdf', 'Form W-9');
    await userEvent.upload(canvas.getByLabelText(/^W-9/), file);
    await waitFor(() => expect(onFileChange).toHaveBeenCalledWith(file));
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save'
    }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({
      w9: {
        file
      }
    }, expect.anything()));
  }
}`,...W.parameters?.docs?.source},description:{story:"`fileDropProps` handlers run after the field's, which still store the file.",...W.parameters?.docs?.description}}}})))()}K();export{W as ChainsFileDropHandlers,I as Default,z as RejectsThenAccepts,B as RemovesToNull,V as ReplacesOnly,L as StoredFile,R as ValidatesOnSubmit,G as __namedExportsOrder,O as default};