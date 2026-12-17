import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-BsYr0DB8.js";import{n,t as r}from"./runtime-glbVCfgk.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{n as a,t as o}from"./chevron-down-BNIyP_f9.js";import{n as s,t as c}from"./file-drop-RCuuy1Tz.js";import{n as l,t as u}from"./button-CAqy4kWK.js";import{r as d,t as f}from"./label-DBdptVIp.js";import{n as p,t as m}from"./field-CD91uwaR.js";import{n as h,t as g}from"./input-DL644L_j.js";import{n as _,t as v}from"./field-text-BI7P1GWP.js";import{n as y,t as b}from"./dropdown-menu-DQlY3jgi.js";import{n as x,t as S}from"./field-file-drop-G3BaXYC2.js";var C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y;function X(){return(X=e((()=>{r(),C=t(),a(),x(),l(),y(),p(),_(),s(),h(),d(),w=i(),n(),{expect:T,userEvent:E,waitFor:D,within:O}=__STORYBOOK_MODULE_TEST__,k={parameters:{docs:{description:{component:"FieldFileDrop is a `Field.Root` for a one-file upload. It provides\n`FileDropContext`, so the `FileDrop` inside associates its input with the\nlabel and the messages and takes `invalid`, `required`, `disabled` and\n`readOnly` from the field — no `id`, `htmlFor`, `aria-describedby` or\n`aria-invalid` written by hand. The label sits over the box, as in the other\nvertical fields.\n\nIt knows nothing about form libraries: the stories keep the file and the\nerror in state, the way a form would."}}},title:`Components/FieldFileDrop`,component:S,tags:[`autodocs`],argTypes:{invalid:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`},required:{control:`boolean`}},args:{invalid:!1,disabled:!1,readOnly:!1,required:!1},decorators:[e=>(0,w.jsx)(`div`,{className:`max-w-120`,children:(0,w.jsx)(e,{})})]},A=[`!dev`,`!autodocs`,`!manifest`],j=e=>{let t=`BT /F1 24 Tf 72 720 Td (${e}) Tj ET`,n=[`<< /Type /Catalog /Pages 2 0 R >>`,`<< /Type /Pages /Kids [3 0 R] /Count 1 >>`,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>`,`<< /Length ${t.length} >>
stream
${t}
endstream`,`<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>`],r=`%PDF-1.4
`,i=n.map((e,t)=>{let n=r.length;return r+=`${t+1} 0 obj
${e}
endobj
`,n}),a=r.length,o=i.map(e=>`${String(e).padStart(10,`0`)} 00000 n 
`).join(``);return`${r}xref
0 ${n.length+1}
0000000000 65535 f 
${o}trailer
<< /Size ${n.length+1} /Root 1 0 R >>
startxref
${a}
%%EOF`},M=(e,t)=>new File([j(t)],e,{type:`application/pdf`}),N=URL.createObjectURL(M(`w9.pdf`,`Form W-9, Northside Insurance`)),P=(e,t)=>{let n=new DataTransfer;n.items.add(t),e.querySelector(`[data-slot=file-drop]`).dispatchEvent(new DragEvent(`drop`,{bubbles:!0,cancelable:!0,dataTransfer:n}))},F={message:`Upload the W-9 as a PDF.`},I=({initialValue:e=null,initialError:t,invalid:n,...r})=>{let[i,a]=(0,C.useState)(e),[o,s]=(0,C.useState)(t);return(0,w.jsxs)(S,{...r,invalid:n||!!o,children:[(0,w.jsx)(f,{children:`W-9`}),(0,w.jsx)(c,{accept:`application/pdf`,value:i,onFileChange:e=>{s(void 0),a({file:e})},onFileReject:()=>s(F),onFileRemove:()=>a(null)}),(0,w.jsx)(m.Description,{children:`Signed in the last 12 months.`}),(0,w.jsx)(m.Error,{errors:o?[o]:void 0})]})},L={render:e=>(0,w.jsx)(I,{...e})},R={tags:A,render:()=>(0,w.jsx)(I,{required:!0}),play:async({canvasElement:e})=>{let t=O(e).getByLabelText(/^W-9/);await T(t).toHaveAttribute(`type`,`file`),await T(t).toBeRequired(),await T(t).toHaveAccessibleDescription(`Signed in the last 12 months. Accepted formats: PDF`)}},z={render:()=>(0,w.jsx)(I,{initialValue:{url:N}}),play:async({canvasElement:e})=>{let t=O(e);await T(t.getByTitle(`File preview`)).toHaveAttribute(`src`,N),await T(t.getByRole(`button`,{name:`Replace file W-9`})).toHaveAccessibleDescription(`Signed in the last 12 months.`)}},B={tags:A,render:()=>(0,w.jsx)(I,{initialValue:{url:N}}),play:async({canvasElement:e})=>{let t=O(e);await E.click(t.getByRole(`button`,{name:`Remove W-9`}));let n=t.getByLabelText(`W-9`);await T(n).toHaveFocus(),await E.upload(n,M(`w9-2026.pdf`,`Form W-9, 2026`)),await T((await t.findByTitle(`File preview`)).getAttribute(`src`)).toMatch(/^blob:/)}},V={render:()=>(0,w.jsx)(I,{initialError:F}),play:async({canvasElement:e})=>{let t=O(e).getByLabelText(`W-9`);await T(t).toHaveAttribute(`aria-invalid`,`true`),await T(e.querySelector(`[data-slot=file-drop]`)).toHaveAttribute(`data-invalid`),await T(t).toHaveAccessibleDescription(`Signed in the last 12 months. Upload the W-9 as a PDF. Accepted formats: PDF`)}},H={tags:A,render:()=>(0,w.jsx)(I,{}),play:async({canvasElement:e})=>{let t=O(e),n=t.getByLabelText(`W-9`);P(e,new File([`agency,state
`],`agencies.csv`,{type:`text/csv`})),await T(await t.findByRole(`alert`)).toHaveTextContent(`Upload the W-9 as a PDF.`),await T(n).toHaveAttribute(`aria-invalid`,`true`),P(e,M(`w9.pdf`,`Form W-9`)),await D(()=>T(t.queryByRole(`alert`)).toBeNull()),await T(await t.findByTitle(`File preview`)).toBeVisible(),await T(t.getByRole(`button`,{name:`Replace file W-9`})).not.toHaveAttribute(`aria-invalid`)}},U={render:()=>(0,w.jsx)(I,{required:!0}),play:async({canvasElement:e})=>{let t=O(e);await T(t.getByLabelText(/^W-9/)).toBeRequired(),await T(t.getByText(`*`)).toBeVisible()}},W={render:function(){let[e,t]=(0,C.useState)(null);return(0,w.jsxs)(S,{children:[(0,w.jsx)(f,{children:`W-9`}),(0,w.jsx)(c,{accept:`application/pdf`,showAcceptedFormats:!1,value:e,onFileChange:e=>t({file:e}),onFileRemove:()=>t(null),children:(0,w.jsxs)(b.Root,{children:[(0,w.jsx)(b.Trigger,{asChild:!0,children:(0,w.jsxs)(u,{type:`button`,variant:`secondary`,size:`md`,children:[`Choose from agency`,(0,w.jsx)(o,{})]})}),(0,w.jsx)(b.Portal,{children:(0,w.jsxs)(b.Content,{children:[(0,w.jsx)(b.Item,{onSelect:()=>t({url:N,name:`w9-northside-insurance.pdf`}),children:`W-9 · Northside Insurance`}),(0,w.jsx)(b.Item,{onSelect:()=>t({url:N,name:`w9-lakeside-agency.pdf`}),children:`W-9 · Lakeside Agency`})]})})]})})]})},play:async({canvasElement:e})=>{let t=O(e);await T(t.getByLabelText(`W-9`)).toHaveAttribute(`type`,`file`),await T(t.getByRole(`button`,{name:`Choose from agency`})).toBeVisible()}},G={render:()=>(0,w.jsx)(I,{disabled:!0}),play:async({canvasElement:e})=>{let t=O(e);await T(t.getByLabelText(`W-9`)).toBeDisabled(),await T(e.querySelector(`[data-slot=field]`)).toHaveAttribute(`data-disabled`)}},K={render:()=>(0,w.jsx)(I,{readOnly:!0,initialValue:{url:N}}),play:async({canvasElement:e})=>{let t=O(e);await T(t.getByTitle(`File preview`)).toHaveAttribute(`src`,N),await T(t.queryByRole(`button`)).toBeNull()}},q={tags:A,render:()=>(0,w.jsx)(`div`,{className:`flex flex-col gap-6`,children:[`E&O declarations page`,`W-9`].map(e=>(0,w.jsxs)(S,{children:[(0,w.jsx)(f,{children:e}),(0,w.jsx)(c,{value:{url:N},onFileRemove:()=>{}})]},e))}),play:async({canvasElement:e})=>{let t=O(e);await T(t.getByRole(`button`,{name:`Replace file E&O declarations page`})).toBeVisible(),await T(t.getByRole(`button`,{name:`Remove E&O declarations page`})).toBeVisible(),await T(t.getByRole(`button`,{name:`Replace file W-9`})).toBeVisible(),await T(t.getByRole(`button`,{name:`Remove W-9`})).toBeVisible()}},J={tags:A,render:()=>(0,w.jsxs)(v,{children:[(0,w.jsx)(f,{children:`Agency name`}),(0,w.jsx)(g,{}),(0,w.jsx)(c,{"aria-label":`W-9`,value:{url:N},onFileRemove:()=>{}})]}),play:async({canvasElement:e})=>{let t=O(e);await T(t.getByRole(`textbox`,{name:`Agency name`})).toBeVisible(),await T(t.getByRole(`button`,{name:`Replace file`})).toBeVisible(),await T(t.getByRole(`button`,{name:`Remove`})).toBeVisible()}},Y=[`Default`,`WiresTheFileDrop`,`Filled`,`RemovesAndPicksAgain`,`Invalid`,`RejectsThenAccepts`,`Required`,`AlternativeSource`,`Disabled`,`ReadOnly`,`NamesButtonsAfterTheField`,`KeepsButtonNamesInAnotherField`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
	// The controls drive the field; the story keeps the file and the error.
	render: args => <W9Field {...args} />
}`,...L.parameters?.docs?.source},description:{story:"The composition consumers write: a label, the design system's `FileDrop`\nand helper text. The label names the file input and the input is described\nby the text and the accepted formats, all through context. A file `accept`\nturns down sets the field's error from `onFileReject`.",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <W9Field required />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		// The label's text ends in the required asterisk.
		const input = canvas.getByLabelText<HTMLInputElement>(/^W-9/);

		await expect(input).toHaveAttribute('type', 'file');
		await expect(input).toBeRequired();
		await expect(input).toHaveAccessibleDescription(
			'Signed in the last 12 months. Accepted formats: PDF'
		);
	}
}`,...R.parameters?.docs?.source},description:{story:`The label names the input, and the description and the formats describe it.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
	render: () => <W9Field initialValue={{ url: storedW9Url }} />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByTitle('File preview')).toHaveAttribute('src', storedW9Url);
		await expect(
			canvas.getByRole('button', { name: 'Replace file W-9' })
		).toHaveAccessibleDescription('Signed in the last 12 months.');
	}
}`,...z.parameters?.docs?.source},description:{story:'Once there is a file the preview replaces the zone, and the field\'s\nmessages move to "Replace file", the control that keeps the focus.\n`onFileRemove` on the `FileDrop` adds "Remove", which brings the zone back.',...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <W9Field initialValue={{ url: storedW9Url }} />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await userEvent.click(canvas.getByRole('button', { name: 'Remove W-9' }));

		const input = canvas.getByLabelText<HTMLInputElement>('W-9');

		await expect(input).toHaveFocus();

		await userEvent.upload(input, pdf('w9-2026.pdf', 'Form W-9, 2026'));

		await expect((await canvas.findByTitle('File preview')).getAttribute('src')).toMatch(/^blob:/);
	}
}`,...B.parameters?.docs?.source},description:{story:`Removing the file brings the zone back, and a new pick previews it.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
	render: () => <W9Field initialError={rejectionError} />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const input = canvas.getByLabelText('W-9');

		await expect(input).toHaveAttribute('aria-invalid', 'true');
		await expect(canvasElement.querySelector('[data-slot=file-drop]')).toHaveAttribute(
			'data-invalid'
		);
		await expect(input).toHaveAccessibleDescription(
			'Signed in the last 12 months. Upload the W-9 as a PDF. Accepted formats: PDF'
		);
	}
}`,...V.parameters?.docs?.source},description:{story:"`invalid` paints the zone in the destructive tone and `Field.Error` shows\nthe message under the description; both reach the input's\n`aria-describedby`. Here the error comes from a file `accept` turned down.",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <W9Field />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const input = canvas.getByLabelText('W-9');

		drop(canvasElement, new File(['agency,state\\n'], 'agencies.csv', { type: 'text/csv' }));

		await expect(await canvas.findByRole('alert')).toHaveTextContent('Upload the W-9 as a PDF.');
		await expect(input).toHaveAttribute('aria-invalid', 'true');

		drop(canvasElement, pdf('w9.pdf', 'Form W-9'));

		await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());
		await expect(await canvas.findByTitle('File preview')).toBeVisible();
		await expect(canvas.getByRole('button', { name: 'Replace file W-9' })).not.toHaveAttribute(
			'aria-invalid'
		);
	}
}`,...H.parameters?.docs?.source},description:{story:`A rejected file sets the error, and an accepted one clears it and is previewed.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
	render: () => <W9Field required />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByLabelText(/^W-9/)).toBeRequired();
		await expect(canvas.getByText('*')).toBeVisible();
	}
}`,...U.parameters?.docs?.source},description:{story:"`required` on the field reaches both the label's asterisk and the input's\n`required`, which holds only while the zone is empty.",...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
	render: function Render() {
		const [value, setValue] = useState<FileDropValue | null>(null);

		return (
			<FieldFileDrop>
				<Label>W-9</Label>
				<FileDrop
					accept="application/pdf"
					showAcceptedFormats={false}
					value={value}
					onFileChange={file => setValue({ file })}
					onFileRemove={() => setValue(null)}>
					<DropdownMenu.Root>
						<DropdownMenu.Trigger asChild>
							<Button type="button" variant="secondary" size="md">
								Choose from agency
								<ChevronDownIcon />
							</Button>
						</DropdownMenu.Trigger>
						<DropdownMenu.Portal>
							<DropdownMenu.Content>
								<DropdownMenu.Item
									onSelect={() =>
										setValue({ url: storedW9Url, name: 'w9-northside-insurance.pdf' })
									}>
									W-9 · Northside Insurance
								</DropdownMenu.Item>
								<DropdownMenu.Item
									onSelect={() => setValue({ url: storedW9Url, name: 'w9-lakeside-agency.pdf' })}>
									W-9 · Lakeside Agency
								</DropdownMenu.Item>
							</DropdownMenu.Content>
						</DropdownMenu.Portal>
					</DropdownMenu.Root>
				</FileDrop>
			</FieldFileDrop>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByLabelText('W-9')).toHaveAttribute('type', 'file');
		await expect(canvas.getByRole('button', { name: 'Choose from agency' })).toBeVisible();
	}
}`,...W.parameters?.docs?.source},description:{story:'Another way to supply the file, here picking the W-9 of another agency,\ngoes in the `FileDrop`\'s `children`: it sits in the empty zone under an\n"or", and leaves with it once there is a file.',...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
	render: () => <W9Field disabled />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByLabelText('W-9')).toBeDisabled();
		await expect(canvasElement.querySelector('[data-slot=field]')).toHaveAttribute('data-disabled');
	}
}`,...G.parameters?.docs?.source},description:{story:"`disabled` on the field greys the zone out and disables the input: clicks\nopen nothing and drops are ignored.",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
	render: () => <W9Field readOnly initialValue={{ url: storedW9Url }} />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByTitle('File preview')).toHaveAttribute('src', storedW9Url);
		await expect(canvas.queryByRole('button')).toBeNull();
	}
}`,...K.parameters?.docs?.source},description:{story:`\`readOnly\` on the field shows the stored file without "Replace file" or
"Remove". With no file the box renders nothing, so render the field only
when there is one.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => (
		<div className="flex flex-col gap-6">
			{['E&O declarations page', 'W-9'].map(label => (
				<FieldFileDrop key={label}>
					<Label>{label}</Label>
					<FileDrop value={{ url: storedW9Url }} onFileRemove={() => {}} />
				</FieldFileDrop>
			))}
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(
			canvas.getByRole('button', { name: 'Replace file E&O declarations page' })
		).toBeVisible();
		await expect(
			canvas.getByRole('button', { name: 'Remove E&O declarations page' })
		).toBeVisible();
		await expect(canvas.getByRole('button', { name: 'Replace file W-9' })).toBeVisible();
		await expect(canvas.getByRole('button', { name: 'Remove W-9' })).toBeVisible();
	}
}`,...q.parameters?.docs?.source},description:{story:`Two uploads on one form, as in the shared coverages screen: each field's
label follows "Replace file" and "Remove" in their names, so a screen reader
tells the E&O's buttons from the W-9's.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => (
		<FieldText>
			<Label>Agency name</Label>
			<Input />
			<FileDrop aria-label="W-9" value={{ url: storedW9Url }} onFileRemove={() => {}} />
		</FieldText>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('textbox', { name: 'Agency name' })).toBeVisible();
		await expect(canvas.getByRole('button', { name: 'Replace file' })).toBeVisible();
		await expect(canvas.getByRole('button', { name: 'Remove' })).toBeVisible();
	}
}`,...J.parameters?.docs?.source},description:{story:'Another field (here a `FieldText`) labels its own control, so a `FileDrop`\nplaced inside it keeps the plain "Replace file" and "Remove": only a\n`FieldFileDrop` lends its label to the buttons.',...J.parameters?.docs?.description}}}})))()}X();export{W as AlternativeSource,L as Default,G as Disabled,z as Filled,V as Invalid,J as KeepsButtonNamesInAnotherField,q as NamesButtonsAfterTheField,K as ReadOnly,H as RejectsThenAccepts,B as RemovesAndPicksAgain,U as Required,R as WiresTheFileDrop,Y as __namedExportsOrder,k as default};