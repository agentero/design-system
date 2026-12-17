import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-CE1Ul4RX.js";import{n,t as r}from"./runtime-Bwvn7AEw.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{n as a,t as o}from"./chevron-down-DLK0N_GX.js";import{n as s,t as c}from"./file-drop-eumTJ8-F.js";import{n as l,t as u}from"./button-BIMrC4dg.js";import{r as d,t as f}from"./label-DlOVTTPH.js";import{n as p,t as m}from"./field-ChK2rl4l.js";import{n as h,t as g}from"./dropdown-menu-B8HePUXZ.js";import{n as _,t as v}from"./field-file-drop-ClIK1j9V.js";var y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{r(),y=t(),a(),_(),l(),h(),p(),s(),d(),b=i(),n(),{expect:x,userEvent:S,waitFor:C,within:w}=__STORYBOOK_MODULE_TEST__,T={title:`Components/FieldFileDrop`,component:v,tags:[`autodocs`],argTypes:{invalid:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`},required:{control:`boolean`}},args:{invalid:!1,disabled:!1,readOnly:!1,required:!1},decorators:[e=>(0,b.jsx)(`div`,{className:`max-w-120`,children:(0,b.jsx)(e,{})})],parameters:{docs:{description:{component:"FieldFileDrop is a `Field.Root` for a one-file upload. It provides\n`FileDropContext`, so the `FileDrop` inside associates its input with the\nlabel and the messages and takes `invalid`, `required`, `disabled` and\n`readOnly` from the field — no `id`, `htmlFor`, `aria-describedby` or\n`aria-invalid` written by hand. The label sits over the box, as in the other\nvertical fields.\n\nIt knows nothing about form libraries: the stories keep the file and the\nerror in state, the way a form would."}}}},E=[`!dev`,`!autodocs`,`!manifest`],D=e=>{let t=`BT /F1 24 Tf 72 720 Td (${e}) Tj ET`,n=[`<< /Type /Catalog /Pages 2 0 R >>`,`<< /Type /Pages /Kids [3 0 R] /Count 1 >>`,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>`,`<< /Length ${t.length} >>\nstream\n${t}\nendstream`,`<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>`],r=`%PDF-1.4
`,i=n.map((e,t)=>{let n=r.length;return r+=`${t+1} 0 obj\n${e}\nendobj\n`,n}),a=r.length,o=i.map(e=>`${String(e).padStart(10,`0`)} 00000 n \n`).join(``);return`${r}xref\n0 ${n.length+1}\n0000000000 65535 f \n${o}trailer\n<< /Size ${n.length+1} /Root 1 0 R >>\nstartxref\n${a}\n%%EOF`},O=(e,t)=>new File([D(t)],e,{type:`application/pdf`}),k=URL.createObjectURL(O(`w9.pdf`,`Form W-9, Northside Insurance`)),A=(e,t)=>{let n=new DataTransfer;n.items.add(t),e.querySelector(`[data-slot=file-drop]`).dispatchEvent(new DragEvent(`drop`,{bubbles:!0,cancelable:!0,dataTransfer:n}))},j={message:`Upload the W-9 as a PDF.`},M=({initialValue:e=null,initialError:t,invalid:n,...r})=>{let[i,a]=(0,y.useState)(e),[o,s]=(0,y.useState)(t);return(0,b.jsxs)(v,{...r,invalid:n||!!o,children:[(0,b.jsx)(f,{children:`W-9`}),(0,b.jsx)(c,{accept:`application/pdf`,value:i,onFileChange:e=>{s(void 0),a({file:e})},onFileReject:()=>s(j),onFileRemove:()=>a(null)}),(0,b.jsx)(m.Description,{children:`Signed in the last 12 months.`}),(0,b.jsx)(m.Error,{errors:o?[o]:void 0})]})},N={render:e=>(0,b.jsx)(M,{...e})},P={tags:E,render:()=>(0,b.jsx)(M,{required:!0}),play:async({canvasElement:e})=>{let t=w(e).getByLabelText(/^W-9/);await x(t).toHaveAttribute(`type`,`file`),await x(t).toBeRequired(),await x(t).toHaveAccessibleDescription(`Signed in the last 12 months. Accepted formats: PDF`)}},F={render:()=>(0,b.jsx)(M,{initialValue:{url:k}}),play:async({canvasElement:e})=>{let t=w(e);await x(t.getByTitle(`File preview`)).toHaveAttribute(`src`,k),await x(t.getByRole(`button`,{name:`Replace file W-9`})).toHaveAccessibleDescription(`Signed in the last 12 months.`)}},I={tags:E,render:()=>(0,b.jsx)(M,{initialValue:{url:k}}),play:async({canvasElement:e})=>{let t=w(e);await S.click(t.getByRole(`button`,{name:`Remove W-9`}));let n=t.getByLabelText(`W-9`);await x(n).toHaveFocus(),await S.upload(n,O(`w9-2026.pdf`,`Form W-9, 2026`)),await x((await t.findByTitle(`File preview`)).getAttribute(`src`)).toMatch(/^blob:/)}},L={render:()=>(0,b.jsx)(M,{initialError:j}),play:async({canvasElement:e})=>{let t=w(e).getByLabelText(`W-9`);await x(t).toHaveAttribute(`aria-invalid`,`true`),await x(e.querySelector(`[data-slot=file-drop]`)).toHaveAttribute(`data-invalid`),await x(t).toHaveAccessibleDescription(`Signed in the last 12 months. Upload the W-9 as a PDF. Accepted formats: PDF`)}},R={tags:E,render:()=>(0,b.jsx)(M,{}),play:async({canvasElement:e})=>{let t=w(e),n=t.getByLabelText(`W-9`);A(e,new File([`agency,state
`],`agencies.csv`,{type:`text/csv`})),await x(await t.findByRole(`alert`)).toHaveTextContent(`Upload the W-9 as a PDF.`),await x(n).toHaveAttribute(`aria-invalid`,`true`),A(e,O(`w9.pdf`,`Form W-9`)),await C(()=>x(t.queryByRole(`alert`)).toBeNull()),await x(await t.findByTitle(`File preview`)).toBeVisible(),await x(t.getByRole(`button`,{name:`Replace file W-9`})).not.toHaveAttribute(`aria-invalid`)}},z={render:()=>(0,b.jsx)(M,{required:!0}),play:async({canvasElement:e})=>{let t=w(e);await x(t.getByLabelText(/^W-9/)).toBeRequired(),await x(t.getByText(`*`)).toBeVisible()}},B={render:function(){let[e,t]=(0,y.useState)(null);return(0,b.jsxs)(v,{children:[(0,b.jsx)(f,{children:`W-9`}),(0,b.jsx)(c,{accept:`application/pdf`,showAcceptedFormats:!1,value:e,onFileChange:e=>t({file:e}),onFileRemove:()=>t(null),children:(0,b.jsxs)(g.Root,{children:[(0,b.jsx)(g.Trigger,{asChild:!0,children:(0,b.jsxs)(u,{type:`button`,variant:`secondary`,size:`md`,children:[`Choose from agency`,(0,b.jsx)(o,{})]})}),(0,b.jsx)(g.Portal,{children:(0,b.jsxs)(g.Content,{children:[(0,b.jsx)(g.Item,{onSelect:()=>t({url:k,name:`w9-northside-insurance.pdf`}),children:`W-9 · Northside Insurance`}),(0,b.jsx)(g.Item,{onSelect:()=>t({url:k,name:`w9-lakeside-agency.pdf`}),children:`W-9 · Lakeside Agency`})]})})]})})]})},play:async({canvasElement:e})=>{let t=w(e);await x(t.getByLabelText(`W-9`)).toHaveAttribute(`type`,`file`),await x(t.getByRole(`button`,{name:`Choose from agency`})).toBeVisible()}},V={render:()=>(0,b.jsx)(M,{disabled:!0}),play:async({canvasElement:e})=>{let t=w(e);await x(t.getByLabelText(`W-9`)).toBeDisabled(),await x(e.querySelector(`[data-slot=field]`)).toHaveAttribute(`data-disabled`)}},H={render:()=>(0,b.jsx)(M,{readOnly:!0,initialValue:{url:k}}),play:async({canvasElement:e})=>{let t=w(e);await x(t.getByTitle(`File preview`)).toHaveAttribute(`src`,k),await x(t.queryByRole(`button`)).toBeNull()}},U={tags:E,render:()=>(0,b.jsx)(`div`,{className:`flex flex-col gap-6`,children:[`E&O declarations page`,`W-9`].map(e=>(0,b.jsxs)(v,{children:[(0,b.jsx)(f,{children:e}),(0,b.jsx)(c,{value:{url:k},onFileRemove:()=>{}})]},e))}),play:async({canvasElement:e})=>{let t=w(e);await x(t.getByRole(`button`,{name:`Replace file E&O declarations page`})).toBeVisible(),await x(t.getByRole(`button`,{name:`Remove E&O declarations page`})).toBeVisible(),await x(t.getByRole(`button`,{name:`Replace file W-9`})).toBeVisible(),await x(t.getByRole(`button`,{name:`Remove W-9`})).toBeVisible()}},W=[`Default`,`WiresTheFileDrop`,`Filled`,`RemovesAndPicksAgain`,`Invalid`,`RejectsThenAccepts`,`Required`,`AlternativeSource`,`Disabled`,`ReadOnly`,`NamesButtonsAfterTheField`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
	// The controls drive the field; the story keeps the file and the error.
	render: args => <W9Field {...args} />
}`,...N.parameters?.docs?.source},description:{story:"The composition consumers write: a label, the design system's `FileDrop`\nand helper text. The label names the file input and the input is described\nby the text and the accepted formats, all through context. A file `accept`\nturns down sets the field's error from `onFileReject`.",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source},description:{story:`The label names the input, and the description and the formats describe it.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	render: () => <W9Field initialValue={{ url: storedW9Url }} />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByTitle('File preview')).toHaveAttribute('src', storedW9Url);
		await expect(
			canvas.getByRole('button', { name: 'Replace file W-9' })
		).toHaveAccessibleDescription('Signed in the last 12 months.');
	}
}`,...F.parameters?.docs?.source},description:{story:'Once there is a file the preview replaces the zone, and the field\'s\nmessages move to "Replace file", the control that keeps the focus.\n`onFileRemove` on the `FileDrop` adds "Remove", which brings the zone back.',...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source},description:{story:`Removing the file brings the zone back, and a new pick previews it.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source},description:{story:"`invalid` paints the zone in the destructive tone and `Field.Error` shows\nthe message under the description; both reach the input's\n`aria-describedby`. Here the error comes from a file `accept` turned down.",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source},description:{story:`A rejected file sets the error, and an accepted one clears it and is previewed.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
	render: () => <W9Field required />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByLabelText(/^W-9/)).toBeRequired();
		await expect(canvas.getByText('*')).toBeVisible();
	}
}`,...z.parameters?.docs?.source},description:{story:"`required` on the field reaches both the label's asterisk and the input's\n`required`, which holds only while the zone is empty.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source},description:{story:'Another way to supply the file, here picking the W-9 of another agency,\ngoes in the `FileDrop`\'s `children`: it sits in the empty zone under an\n"or", and leaves with it once there is a file.',...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
	render: () => <W9Field disabled />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByLabelText('W-9')).toBeDisabled();
		await expect(canvasElement.querySelector('[data-slot=field]')).toHaveAttribute('data-disabled');
	}
}`,...V.parameters?.docs?.source},description:{story:"`disabled` on the field greys the zone out and disables the input: clicks\nopen nothing and drops are ignored.",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
	render: () => <W9Field readOnly initialValue={{ url: storedW9Url }} />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByTitle('File preview')).toHaveAttribute('src', storedW9Url);
		await expect(canvas.queryByRole('button')).toBeNull();
	}
}`,...H.parameters?.docs?.source},description:{story:`\`readOnly\` on the field shows the stored file without "Replace file" or
"Remove". With no file the box renders nothing, so render the field only
when there is one.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source},description:{story:`Two uploads on one form, as in the shared coverages screen: each field's
label follows "Replace file" and "Remove" in their names, so a screen reader
tells the E&O's buttons from the W-9's.`,...U.parameters?.docs?.description}}}})))()}G();export{B as AlternativeSource,N as Default,V as Disabled,F as Filled,L as Invalid,U as NamesButtonsAfterTheField,H as ReadOnly,R as RejectsThenAccepts,I as RemovesAndPicksAgain,z as Required,P as WiresTheFileDrop,W as __namedExportsOrder,T as default};