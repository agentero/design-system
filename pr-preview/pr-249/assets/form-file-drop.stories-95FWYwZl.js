import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-CE1Ul4RX.js";import{n,t as r}from"./runtime-Bwvn7AEw.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{n as a,t as o}from"./file-drop-eumTJ8-F.js";import{n as s,r as c}from"./merge-props-CqelCZDn.js";import{n as l,t as u}from"./button-BIMrC4dg.js";import{a as d,r as f}from"./index.esm-BFLvAZlB.js";import{n as p,t as m}from"./field-file-drop-ClIK1j9V.js";import{a as h,n as g,o as _,s as v,t as y}from"./form-DQ5kuzwH.js";var b,x,S,C;function w(){return(w=e((()=>{b=t(),s(),p(),a(),_(),x=i(),S=e=>!!e,C=({rejectMessage:e=`This file type isn't accepted.`,removable:t,fileDropProps:n,...r})=>{let{field:i,fieldState:a,rootProps:s,shellProps:l}=v(r),[u,d]=(0,b.useState)(!1),[f,p]=(0,b.useState)(),g=a.isTouched&&f&&f.value===i.value?f.error:void 0,_={onFocus:()=>d(!0),onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||(d(!1),i.onBlur())}},y={name:i.name,value:i.value??null,onFileChange:e=>{i.onChange({file:e}),u||i.onBlur()},onFileReject:()=>{p({value:i.value,error:{type:`accept`,message:e}}),i.onBlur()},onFileRemove:t?()=>i.onChange(null):void 0,ref:i.ref};return(0,x.jsx)(m,{...c(_,s),invalid:s.invalid||!!g,children:(0,x.jsx)(h,{...l,error:g?[l.error,g].filter(S):l.error,children:(0,x.jsx)(o,{...c(y,n??{})})})})},C.displayName=`FormFileDrop`})))()}var T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X;function Z(){return(Z=e((()=>{r(),f(),w(),l(),g(),T=i(),n(),{expect:E,fn:D,userEvent:O,waitFor:k,within:A}=__STORYBOOK_MODULE_TEST__,j={title:`Components/FormFileDrop`,component:C,tags:[`autodocs`],argTypes:{name:{control:!1},label:{control:`text`},description:{control:`text`},tooltip:{control:`text`},rejectMessage:{control:`text`},removable:{control:`boolean`},required:{control:`boolean`},optional:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`}},args:{name:`w9`,label:`W-9`,description:`Signed in the last 12 months.`,rejectMessage:`Upload the W-9 as a PDF.`,removable:!1,required:!0,optional:!1,disabled:!1,readOnly:!1},parameters:{docs:{description:{component:"FormFileDrop is a complete one-file upload field bound to one\nreact-hook-form value: the label, the drop zone or the file's preview,\nhelper text and validation error, laid out as in `FieldFileDrop` and wired\nthrough `useController`. It renders inside a `Form.Root` and needs only a\n`name`; `required`, `invalid` and the error reach the label, the zone and\nthe message with no ids written by hand.\n\nIt covers the common case. For another layout, compose `useController` with\nthe `FieldFileDrop`, `FileDrop`, `Label` and `Field.*` primitives directly."}}}},M=[`!dev`,`!autodocs`,`!manifest`],N=D(),P=e=>{let t=`BT /F1 24 Tf 72 720 Td (${e}) Tj ET`,n=[`<< /Type /Catalog /Pages 2 0 R >>`,`<< /Type /Pages /Kids [3 0 R] /Count 1 >>`,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>`,`<< /Length ${t.length} >>\nstream\n${t}\nendstream`,`<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>`],r=`%PDF-1.4
`,i=n.map((e,t)=>{let n=r.length;return r+=`${t+1} 0 obj\n${e}\nendobj\n`,n}),a=r.length,o=i.map(e=>`${String(e).padStart(10,`0`)} 00000 n \n`).join(``);return`${r}xref\n0 ${n.length+1}\n0000000000 65535 f \n${o}trailer\n<< /Size ${n.length+1} /Root 1 0 R >>\nstartxref\n${a}\n%%EOF`},F=(e,t)=>new File([P(t)],e,{type:`application/pdf`}),I=URL.createObjectURL(F(`w9.pdf`,`Form W-9, Northside Insurance`)),L=(e,t)=>{let n=new DataTransfer;n.items.add(t),e.querySelector(`[data-slot=file-drop]`).dispatchEvent(new DragEvent(`drop`,{bubbles:!0,cancelable:!0,dataTransfer:n}))},R=({w9:e=null,mode:t,cancellable:n,...r})=>{let i=d({defaultValues:{w9:e},mode:t});return(0,T.jsxs)(y.Root,{methods:i,onSubmit:N,"aria-label":`Agency compliance`,className:`flex max-w-120 flex-col items-start gap-7`,children:[(0,T.jsx)(C,{label:`W-9`,rejectMessage:`Upload the W-9 as a PDF.`,rules:{required:`Upload the signed W-9.`},fileDropProps:{accept:`application/pdf`},className:`w-full`,...r,name:`w9`}),(0,T.jsxs)(`div`,{className:`flex gap-2`,children:[(0,T.jsx)(u,{type:`submit`,children:`Save`}),n&&(0,T.jsx)(u,{type:`button`,variant:`secondary`,onClick:()=>i.reset(),children:`Cancel`})]})]})},z={render:e=>(0,T.jsx)(R,{...e})},B={args:{removable:!0,required:!1},render:e=>(0,T.jsx)(R,{...e,rules:{},w9:{url:I,name:`w9.pdf`}})},V={tags:M,render:()=>(0,T.jsx)(R,{description:`Signed in the last 12 months.`,required:!0}),play:async({canvasElement:e})=>{N.mockClear();let t=A(e),n=t.getByLabelText(/^W-9/);await E(n).toBeRequired(),await E(t.queryByRole(`alert`)).toBeNull(),await O.click(t.getByRole(`button`,{name:`Save`})),await E(await t.findByRole(`alert`)).toHaveTextContent(`Upload the signed W-9.`),await E(n).toHaveAttribute(`aria-invalid`,`true`),await E(n).toHaveAccessibleDescription(`Signed in the last 12 months. Upload the signed W-9. Accepted formats: PDF`),await E(N).not.toHaveBeenCalled();let r=F(`w9.pdf`,`Form W-9`);await O.upload(n,r),await E(await t.findByTitle(`File preview`)).toBeVisible(),await k(()=>E(t.queryByRole(`alert`)).toBeNull()),await E(t.getByRole(`button`,{name:`Replace file W-9`})).toBeVisible(),await E(t.queryByRole(`button`,{name:`Remove W-9`})).toBeNull(),await O.click(t.getByRole(`button`,{name:`Save`})),await k(()=>E(N).toHaveBeenCalledWith({w9:{file:r}},E.anything()))}},H=D(),U=D(),W={tags:M,render:()=>(0,T.jsx)(R,{fileDropProps:{accept:`application/pdf`,onFileChange:H,onFileReject:U}}),play:async({canvasElement:e})=>{N.mockClear(),H.mockClear(),U.mockClear();let t=A(e),n=t.getByLabelText(/^W-9/);await O.click(t.getByRole(`button`,{name:`Save`})),await E(await t.findByRole(`alert`)).toHaveTextContent(`Upload the signed W-9.`);let r=new File([`agency,state
`],`agencies.csv`,{type:`text/csv`});L(e,r),await k(()=>E(t.getByRole(`alert`)).toHaveTextContent(`Upload the signed W-9.Upload the W-9 as a PDF.`)),await E(U).toHaveBeenCalledWith(r),await E(n).toHaveAttribute(`aria-invalid`,`true`),await E(t.queryByTitle(`File preview`)).toBeNull();let i=F(`w9.pdf`,`Form W-9`);L(e,i),await k(()=>E(t.queryByRole(`alert`)).toBeNull()),await E(H).toHaveBeenCalledWith(i),await E(await t.findByTitle(`File preview`)).toBeVisible(),await E(t.getByRole(`button`,{name:`Replace file W-9`})).not.toHaveAttribute(`aria-invalid`),await O.click(t.getByRole(`button`,{name:`Save`})),await k(()=>E(N).toHaveBeenCalledWith({w9:{file:i}},E.anything()))}},G={tags:M,render:()=>(0,T.jsx)(R,{removable:!0,required:!1,rules:{},w9:{url:I,name:`w9.pdf`}}),play:async({canvasElement:e})=>{N.mockClear();let t=A(e),n=O.setup({applyAccept:!1});await n.upload(t.getByLabelText(`W-9`,{selector:`input`}),new File([`agency,state
`],`agencies.csv`,{type:`text/csv`})),await E(await t.findByRole(`alert`)).toHaveTextContent(`Upload the W-9 as a PDF.`),await n.click(t.getByRole(`button`,{name:`Remove W-9`})),await E(t.getByLabelText(`W-9`,{selector:`input`})).toHaveFocus(),await E(t.queryByRole(`alert`)).toBeNull(),await O.click(t.getByRole(`button`,{name:`Save`})),await k(()=>E(N).toHaveBeenCalledWith({w9:null},E.anything()))}},K={tags:M,render:()=>(0,T.jsx)(R,{cancellable:!0}),play:async({canvasElement:e})=>{let t=A(e);L(e,new File([`agency,state
`],`agencies.csv`,{type:`text/csv`})),await E(await t.findByRole(`alert`)).toHaveTextContent(`Upload the W-9 as a PDF.`),await O.click(t.getByRole(`button`,{name:`Cancel`})),await k(()=>E(t.queryByRole(`alert`)).toBeNull()),await E(t.getByLabelText(/^W-9/)).not.toHaveAttribute(`aria-invalid`,`true`)}},q={tags:M,render:()=>(0,T.jsx)(R,{mode:`onBlur`}),play:async({canvasElement:e})=>{let t=A(e);await O.tab(),await E(t.getByLabelText(/^W-9/)).toHaveFocus(),await O.tab(),await E(await t.findByRole(`alert`)).toHaveTextContent(`Upload the signed W-9.`),L(e,F(`w9.pdf`,`Form W-9`)),await k(()=>E(t.queryByRole(`alert`)).toBeNull())}},J=()=>{let e=d();return(0,T.jsx)(y.Root,{methods:e,onSubmit:N,"aria-label":`Agency compliance`,children:(0,T.jsx)(C,{label:`W-9`,name:`w9`,fileDropProps:{accept:`application/pdf`}})})},Y={tags:M,render:()=>(0,T.jsx)(J,{}),play:async({canvasElement:e})=>{let t=A(e);await O.tab(),await E(t.getByLabelText(`W-9`)).toHaveFocus(),await O.tab(),await E(t.getByLabelText(`W-9`)).toBeVisible(),await E(t.queryByRole(`alert`)).toBeNull()}},X=[`Default`,`StoredFile`,`ValidatesOnSubmit`,`RejectsThenAccepts`,`RemovesToNull`,`ResetClearsRejection`,`ValidatesOnBlur`,`StartsUndefined`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
	// The controls drive the field; the form owns the path, the value and the rule.
	render: args => <ComplianceForm {...args} />
}`,...z.parameters?.docs?.source},description:{story:"The field consumers write: a `name`, a `label`, the formats in\n`fileDropProps.accept`, the message for a file they turn down and the\nvalidation rule. `rules.required` fails while the zone is empty, so saving\nwith no file renders the error and marks the zone invalid.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
	args: { removable: true, required: false },
	render: args => <ComplianceForm {...args} rules={{}} w9={{ url: storedW9Url, name: 'w9.pdf' }} />
}`,...B.parameters?.docs?.source},description:{story:'A form editing a stored record starts the value from the file\'s `url` and\n`name`, and the field previews it. With `removable` a "Remove" button sits\nnext to "Replace file": it stores `null` and brings the drop zone back.',...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <ComplianceForm description="Signed in the last 12 months." required />,
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByLabelText(/^W-9/);

		await expect(input).toBeRequired();
		await expect(canvas.queryByRole('alert')).toBeNull();

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await expect(await canvas.findByRole('alert')).toHaveTextContent('Upload the signed W-9.');
		await expect(input).toHaveAttribute('aria-invalid', 'true');
		await expect(input).toHaveAccessibleDescription(
			'Signed in the last 12 months. Upload the signed W-9. Accepted formats: PDF'
		);
		await expect(onSubmit).not.toHaveBeenCalled();

		const file = pdf('w9.pdf', 'Form W-9');
		await userEvent.upload(input, file);

		await expect(await canvas.findByTitle('File preview')).toBeVisible();
		await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());
		await expect(canvas.getByRole('button', { name: 'Replace file W-9' })).toBeVisible();
		await expect(canvas.queryByRole('button', { name: 'Remove W-9' })).toBeNull();

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({ w9: { file } }, expect.anything()));
	}
}`,...V.parameters?.docs?.source},description:{story:'Saving with no file renders the error and marks the zone invalid; picking a\nPDF clears both, offers only "Replace file" (the field is not `removable`)\nand `{ file }` reaches `onSubmit`.',...V.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => (
		<ComplianceForm fileDropProps={{ accept: 'application/pdf', onFileChange, onFileReject }} />
	),
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		onFileChange.mockClear();
		onFileReject.mockClear();
		const canvas = within(canvasElement);

		const input = canvas.getByLabelText(/^W-9/);

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));
		await expect(await canvas.findByRole('alert')).toHaveTextContent('Upload the signed W-9.');

		const csv = new File(['agency,state\\n'], 'agencies.csv', { type: 'text/csv' });
		drop(canvasElement, csv);

		await waitFor(() =>
			expect(canvas.getByRole('alert')).toHaveTextContent(
				'Upload the signed W-9.Upload the W-9 as a PDF.'
			)
		);
		await expect(onFileReject).toHaveBeenCalledWith(csv);
		await expect(input).toHaveAttribute('aria-invalid', 'true');
		await expect(canvas.queryByTitle('File preview')).toBeNull();

		const file = pdf('w9.pdf', 'Form W-9');
		drop(canvasElement, file);

		await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());
		await expect(onFileChange).toHaveBeenCalledWith(file);
		await expect(await canvas.findByTitle('File preview')).toBeVisible();
		await expect(canvas.getByRole('button', { name: 'Replace file W-9' })).not.toHaveAttribute(
			'aria-invalid'
		);

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({ w9: { file } }, expect.anything()));
	}
}`,...W.parameters?.docs?.source},description:{story:"A file `accept` turns down shows `rejectMessage` after the form's own error\nand never reaches the value; the next accepted file clears both and is the\none submitted. The `fileDropProps` handlers run after the field's.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => (
		<ComplianceForm
			removable
			required={false}
			rules={{}}
			w9={{ url: storedW9Url, name: 'w9.pdf' }}
		/>
	),
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		// A filled box takes no drop, so the CSV comes through the picker, past its filter.
		const user = userEvent.setup({ applyAccept: false });
		await user.upload(
			canvas.getByLabelText('W-9', { selector: 'input' }),
			new File(['agency,state\\n'], 'agencies.csv', { type: 'text/csv' })
		);
		await expect(await canvas.findByRole('alert')).toHaveTextContent('Upload the W-9 as a PDF.');

		await user.click(canvas.getByRole('button', { name: 'Remove W-9' }));

		await expect(canvas.getByLabelText('W-9', { selector: 'input' })).toHaveFocus();
		await expect(canvas.queryByRole('alert')).toBeNull();

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({ w9: null }, expect.anything()));
	}
}`,...G.parameters?.docs?.source},description:{story:'"Remove" stores `null`, brings the drop zone back with the focus on it, and\nclears a rejection.',...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <ComplianceForm cancellable />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		drop(canvasElement, new File(['agency,state\\n'], 'agencies.csv', { type: 'text/csv' }));
		await expect(await canvas.findByRole('alert')).toHaveTextContent('Upload the W-9 as a PDF.');

		await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }));

		await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());
		await expect(canvas.getByLabelText(/^W-9/)).not.toHaveAttribute('aria-invalid', 'true');
	}
}`,...K.parameters?.docs?.source},description:{story:`A reset brings the form back without the rejection, even when the value it
restores is the empty one the rejection was about.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <ComplianceForm mode="onBlur" />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await userEvent.tab();
		await expect(canvas.getByLabelText(/^W-9/)).toHaveFocus();
		await userEvent.tab();

		await expect(await canvas.findByRole('alert')).toHaveTextContent('Upload the signed W-9.');

		drop(canvasElement, pdf('w9.pdf', 'Form W-9'));

		await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());
	}
}`,...q.parameters?.docs?.source},description:{story:"In the `onBlur` mode the field validates when the focus leaves it, and when\na file is dropped, which never focuses it.",...q.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <NoDefaultForm />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await userEvent.tab();
		await expect(canvas.getByLabelText('W-9')).toHaveFocus();
		await userEvent.tab();

		await expect(canvas.getByLabelText('W-9')).toBeVisible();
		await expect(canvas.queryByRole('alert')).toBeNull();
	}
}`,...Y.parameters?.docs?.source},description:{story:"A form with no default for the path starts the value as `undefined`;\ntouching the field with no rejection behind it shows no error.",...Y.parameters?.docs?.description}}}})))()}Z();export{z as Default,W as RejectsThenAccepts,G as RemovesToNull,K as ResetClearsRejection,Y as StartsUndefined,B as StoredFile,q as ValidatesOnBlur,V as ValidatesOnSubmit,X as __namedExportsOrder,j as default};