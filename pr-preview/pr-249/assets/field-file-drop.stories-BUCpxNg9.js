import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t}from"./iframe-Ck0vzy09.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,t as i}from"./chevron-down-Be87QwhI.js";import{n as a,t as o}from"./file-drop-DEu2bT4R.js";import{n as s,t as c}from"./button-CWRfbXnf.js";import{n as l,t as u}from"./label-8ZMDKwY7.js";import{n as d,t as f}from"./field-DjODHzOD.js";import{n as p,t as m}from"./dropdown-menu-Dke6LTVN.js";import{n as h,t as g}from"./field-file-drop-Canls98i.js";var _,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{_=t(),r(),h(),s(),p(),d(),a(),l(),v=n(),{expect:y,userEvent:b,waitFor:x,within:S}=__STORYBOOK_MODULE_TEST__,C={title:`Components/FieldFileDrop`,component:g,tags:[`autodocs`],argTypes:{invalid:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`},required:{control:`boolean`}},args:{invalid:!1,disabled:!1,readOnly:!1,required:!1},decorators:[e=>(0,v.jsx)(`div`,{className:`max-w-120`,children:(0,v.jsx)(e,{})})],parameters:{docs:{description:{component:"FieldFileDrop is a `Field.Root` for a one-file upload. It provides\n`FileDropContext`, so the `FileDrop` inside associates its input with the\nlabel and the messages and takes `invalid`, `required`, `disabled` and\n`readOnly` from the field — no `id`, `htmlFor`, `aria-describedby` or\n`aria-invalid` written by hand. The label sits over the box, as in the other\nvertical fields.\n\nIt knows nothing about form libraries: the stories keep the file and the\nerror in state, the way a form would."}}}},w=[`!dev`,`!autodocs`,`!manifest`],T=e=>{let t=`BT /F1 24 Tf 72 720 Td (${e}) Tj ET`,n=[`<< /Type /Catalog /Pages 2 0 R >>`,`<< /Type /Pages /Kids [3 0 R] /Count 1 >>`,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>`,`<< /Length ${t.length} >>\nstream\n${t}\nendstream`,`<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>`],r=`%PDF-1.4
`,i=n.map((e,t)=>{let n=r.length;return r+=`${t+1} 0 obj\n${e}\nendobj\n`,n}),a=r.length,o=i.map(e=>`${String(e).padStart(10,`0`)} 00000 n \n`).join(``);return`${r}xref\n0 ${n.length+1}\n0000000000 65535 f \n${o}trailer\n<< /Size ${n.length+1} /Root 1 0 R >>\nstartxref\n${a}\n%%EOF`},E=(e,t)=>new File([T(t)],e,{type:`application/pdf`}),D=URL.createObjectURL(E(`w9.pdf`,`Form W-9, Northside Insurance`)),O=(e,t)=>{let n=new DataTransfer;n.items.add(t),e.querySelector(`[data-slot=file-drop]`).dispatchEvent(new DragEvent(`drop`,{bubbles:!0,cancelable:!0,dataTransfer:n}))},k={message:`Upload the W-9 as a PDF.`},A=({initialValue:e=null,initialError:t,invalid:n,...r})=>{let[i,a]=(0,_.useState)(e),[s,c]=(0,_.useState)(t);return(0,v.jsxs)(g,{...r,invalid:n||!!s,children:[(0,v.jsx)(u,{children:`W-9`}),(0,v.jsx)(o,{accept:`application/pdf`,value:i,onFileChange:e=>{c(void 0),a({file:e})},onFileReject:()=>c(k),onFileRemove:()=>a(null)}),(0,v.jsx)(f.Description,{children:`Signed in the last 12 months.`}),(0,v.jsx)(f.Error,{errors:s?[s]:void 0})]})},j={render:e=>(0,v.jsx)(A,{...e})},M={tags:w,render:()=>(0,v.jsx)(A,{required:!0}),play:async({canvasElement:e})=>{let t=S(e).getByLabelText(/^W-9/);await y(t).toHaveAttribute(`type`,`file`),await y(t).toBeRequired(),await y(t).toHaveAccessibleDescription(`Signed in the last 12 months. Accepted formats: PDF`)}},N={render:()=>(0,v.jsx)(A,{initialValue:{url:D}}),play:async({canvasElement:e})=>{let t=S(e);await y(t.getByTitle(`File preview`)).toHaveAttribute(`src`,D),await y(t.getByRole(`button`,{name:`Replace file W-9`})).toHaveAccessibleDescription(`Signed in the last 12 months.`)}},P={tags:w,render:()=>(0,v.jsx)(A,{initialValue:{url:D}}),play:async({canvasElement:e})=>{let t=S(e);await b.click(t.getByRole(`button`,{name:`Remove W-9`}));let n=t.getByLabelText(`W-9`);await y(n).toHaveFocus(),await b.upload(n,E(`w9-2026.pdf`,`Form W-9, 2026`)),await y((await t.findByTitle(`File preview`)).getAttribute(`src`)).toMatch(/^blob:/)}},F={render:()=>(0,v.jsx)(A,{initialError:k}),play:async({canvasElement:e})=>{let t=S(e).getByLabelText(`W-9`);await y(t).toHaveAttribute(`aria-invalid`,`true`),await y(e.querySelector(`[data-slot=file-drop]`)).toHaveAttribute(`data-invalid`),await y(t).toHaveAccessibleDescription(`Signed in the last 12 months. Upload the W-9 as a PDF. Accepted formats: PDF`)}},I={tags:w,render:()=>(0,v.jsx)(A,{}),play:async({canvasElement:e})=>{let t=S(e),n=t.getByLabelText(`W-9`);O(e,new File([`agency,state
`],`agencies.csv`,{type:`text/csv`})),await y(await t.findByRole(`alert`)).toHaveTextContent(`Upload the W-9 as a PDF.`),await y(n).toHaveAttribute(`aria-invalid`,`true`),O(e,E(`w9.pdf`,`Form W-9`)),await x(()=>y(t.queryByRole(`alert`)).toBeNull()),await y(await t.findByTitle(`File preview`)).toBeVisible(),await y(t.getByRole(`button`,{name:`Replace file W-9`})).not.toHaveAttribute(`aria-invalid`)}},L={render:()=>(0,v.jsx)(A,{required:!0}),play:async({canvasElement:e})=>{let t=S(e);await y(t.getByLabelText(/^W-9/)).toBeRequired(),await y(t.getByText(`*`)).toBeVisible()}},R={render:function(){let[e,t]=(0,_.useState)(null);return(0,v.jsxs)(g,{children:[(0,v.jsx)(u,{children:`W-9`}),(0,v.jsx)(o,{accept:`application/pdf`,showAcceptedFormats:!1,value:e,onFileChange:e=>t({file:e}),onFileRemove:()=>t(null),children:(0,v.jsxs)(m.Root,{children:[(0,v.jsx)(m.Trigger,{asChild:!0,children:(0,v.jsxs)(c,{type:`button`,variant:`secondary`,size:`md`,children:[`Choose from agency`,(0,v.jsx)(i,{})]})}),(0,v.jsx)(m.Portal,{children:(0,v.jsxs)(m.Content,{children:[(0,v.jsx)(m.Item,{onSelect:()=>t({url:D,name:`w9-northside-insurance.pdf`}),children:`W-9 · Northside Insurance`}),(0,v.jsx)(m.Item,{onSelect:()=>t({url:D,name:`w9-lakeside-agency.pdf`}),children:`W-9 · Lakeside Agency`})]})})]})})]})},play:async({canvasElement:e})=>{let t=S(e);await y(t.getByLabelText(`W-9`)).toHaveAttribute(`type`,`file`),await y(t.getByRole(`button`,{name:`Choose from agency`})).toBeVisible()}},z={render:()=>(0,v.jsx)(A,{disabled:!0}),play:async({canvasElement:e})=>{let t=S(e);await y(t.getByLabelText(`W-9`)).toBeDisabled(),await y(e.querySelector(`[data-slot=field]`)).toHaveAttribute(`data-disabled`)}},B={render:()=>(0,v.jsx)(A,{readOnly:!0,initialValue:{url:D}}),play:async({canvasElement:e})=>{let t=S(e);await y(t.getByTitle(`File preview`)).toHaveAttribute(`src`,D),await y(t.queryByRole(`button`)).toBeNull()}},V={tags:w,render:()=>(0,v.jsx)(`div`,{className:`flex flex-col gap-6`,children:[`E&O declarations page`,`W-9`].map(e=>(0,v.jsxs)(g,{children:[(0,v.jsx)(u,{children:e}),(0,v.jsx)(o,{value:{url:D},onFileRemove:()=>{}})]},e))}),play:async({canvasElement:e})=>{let t=S(e);await y(t.getByRole(`button`,{name:`Replace file E&O declarations page`})).toBeVisible(),await y(t.getByRole(`button`,{name:`Remove E&O declarations page`})).toBeVisible(),await y(t.getByRole(`button`,{name:`Replace file W-9`})).toBeVisible(),await y(t.getByRole(`button`,{name:`Remove W-9`})).toBeVisible()}},H=[`Default`,`WiresTheFileDrop`,`Filled`,`RemovesAndPicksAgain`,`Invalid`,`RejectsThenAccepts`,`Required`,`AlternativeSource`,`Disabled`,`ReadOnly`,`NamesButtonsAfterTheField`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  // The controls drive the field; the story keeps the file and the error.
  render: args => <W9Field {...args} />
}`,...j.parameters?.docs?.source},description:{story:"The composition consumers write: a label, the design system's `FileDrop`\nand helper text. The label names the file input and the input is described\nby the text and the accepted formats, all through context. A file `accept`\nturns down sets the field's error from `onFileReject`.\n\n@summary Label, FileDrop and description wired with no ids",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <W9Field required />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);

    // The label's text ends in the required asterisk.
    const input = canvas.getByLabelText<HTMLInputElement>(/^W-9/);
    await expect(input).toHaveAttribute('type', 'file');
    await expect(input).toBeRequired();
    await expect(input).toHaveAccessibleDescription('Signed in the last 12 months. Accepted formats: PDF');
  }
}`,...M.parameters?.docs?.source},description:{story:`The label names the input, and the description and the formats describe it.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => <W9Field initialValue={{
    url: storedW9Url
  }} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTitle('File preview')).toHaveAttribute('src', storedW9Url);
    await expect(canvas.getByRole('button', {
      name: 'Replace file W-9'
    })).toHaveAccessibleDescription('Signed in the last 12 months.');
  }
}`,...N.parameters?.docs?.source},description:{story:`Once there is a file the preview replaces the zone, and the field's
messages move to "Replace file", the control that keeps the focus.
\`onFileRemove\` on the \`FileDrop\` adds "Remove", which brings the zone back.

@summary Stored file previewed under the label`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <W9Field initialValue={{
    url: storedW9Url
  }} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Remove W-9'
    }));
    const input = canvas.getByLabelText<HTMLInputElement>('W-9');
    await expect(input).toHaveFocus();
    await userEvent.upload(input, pdf('w9-2026.pdf', 'Form W-9, 2026'));
    await expect((await canvas.findByTitle('File preview')).getAttribute('src')).toMatch(/^blob:/);
  }
}`,...P.parameters?.docs?.source},description:{story:`Removing the file brings the zone back, and a new pick previews it.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => <W9Field initialError={rejectionError} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('W-9');
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(canvasElement.querySelector('[data-slot=file-drop]')).toHaveAttribute('data-invalid');
    await expect(input).toHaveAccessibleDescription('Signed in the last 12 months. Upload the W-9 as a PDF. Accepted formats: PDF');
  }
}`,...F.parameters?.docs?.source},description:{story:"`invalid` paints the zone in the destructive tone and `Field.Error` shows\nthe message under the description; both reach the input's\n`aria-describedby`. Here the error comes from a file `accept` turned down.\n\n@summary Rejected file: destructive zone and the error under it",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <W9Field />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('W-9');
    drop(canvasElement, new File(['agency,state\\n'], 'agencies.csv', {
      type: 'text/csv'
    }));
    await expect(await canvas.findByRole('alert')).toHaveTextContent('Upload the W-9 as a PDF.');
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    drop(canvasElement, pdf('w9.pdf', 'Form W-9'));
    await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());
    await expect(await canvas.findByTitle('File preview')).toBeVisible();
    await expect(canvas.getByRole('button', {
      name: 'Replace file W-9'
    })).not.toHaveAttribute('aria-invalid');
  }
}`,...I.parameters?.docs?.source},description:{story:`A rejected file sets the error, and an accepted one clears it and is previewed.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => <W9Field required />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByLabelText(/^W-9/)).toBeRequired();
    await expect(canvas.getByText('*')).toBeVisible();
  }
}`,...L.parameters?.docs?.source},description:{story:"`required` on the field reaches both the label's asterisk and the input's\n`required`, which holds only while the zone is empty.\n\n@summary Required field driven from the root alone",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [value, setValue] = useState<FileDropValue | null>(null);
    return <FieldFileDrop>
                <Label>W-9</Label>
                <FileDrop accept="application/pdf" showAcceptedFormats={false} value={value} onFileChange={file => setValue({
        file
      })} onFileRemove={() => setValue(null)}>
                    <DropdownMenu.Root>
                        <DropdownMenu.Trigger asChild>
                            <Button type="button" variant="secondary" size="md">
                                Choose from agency
                                <ChevronDownIcon />
                            </Button>
                        </DropdownMenu.Trigger>
                        <DropdownMenu.Portal>
                            <DropdownMenu.Content>
                                <DropdownMenu.Item onSelect={() => setValue({
                url: storedW9Url,
                name: 'w9-northside-insurance.pdf'
              })}>
                                    W-9 · Northside Insurance
                                </DropdownMenu.Item>
                                <DropdownMenu.Item onSelect={() => setValue({
                url: storedW9Url,
                name: 'w9-lakeside-agency.pdf'
              })}>
                                    W-9 · Lakeside Agency
                                </DropdownMenu.Item>
                            </DropdownMenu.Content>
                        </DropdownMenu.Portal>
                    </DropdownMenu.Root>
                </FileDrop>
            </FieldFileDrop>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByLabelText('W-9')).toHaveAttribute('type', 'file');
    await expect(canvas.getByRole('button', {
      name: 'Choose from agency'
    })).toBeVisible();
  }
}`,...R.parameters?.docs?.source},description:{story:`Another way to supply the file, here picking the W-9 of another agency,
goes in the \`FileDrop\`'s \`children\`: it sits in the empty zone under an
"or", and leaves with it once there is a file.

@summary Another way to supply the file inside the zone`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => <W9Field disabled />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByLabelText('W-9')).toBeDisabled();
    await expect(canvasElement.querySelector('[data-slot=field]')).toHaveAttribute('data-disabled');
  }
}`,...z.parameters?.docs?.source},description:{story:`\`disabled\` on the field greys the zone out and disables the input: clicks
open nothing and drops are ignored.

@summary Disabled field driven from the root`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => <W9Field readOnly initialValue={{
    url: storedW9Url
  }} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTitle('File preview')).toHaveAttribute('src', storedW9Url);
    await expect(canvas.queryByRole('button')).toBeNull();
  }
}`,...B.parameters?.docs?.source},description:{story:`\`readOnly\` on the field shows the stored file without "Replace file" or
"Remove". With no file the box renders nothing, so render the field only
when there is one.

@summary Read-only field showing the stored file`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <div className="flex flex-col gap-6">
            {['E&O declarations page', 'W-9'].map(label => <FieldFileDrop key={label}>
                    <Label>{label}</Label>
                    <FileDrop value={{
        url: storedW9Url
      }} onFileRemove={() => {}} />
                </FieldFileDrop>)}
        </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', {
      name: 'Replace file E&O declarations page'
    })).toBeVisible();
    await expect(canvas.getByRole('button', {
      name: 'Remove E&O declarations page'
    })).toBeVisible();
    await expect(canvas.getByRole('button', {
      name: 'Replace file W-9'
    })).toBeVisible();
    await expect(canvas.getByRole('button', {
      name: 'Remove W-9'
    })).toBeVisible();
  }
}`,...V.parameters?.docs?.source},description:{story:`Two uploads on one form, as in the shared coverages screen: each field's
label follows "Replace file" and "Remove" in their names, so a screen reader
tells the E&O's buttons from the W-9's.`,...V.parameters?.docs?.description}}}})))()}U();export{R as AlternativeSource,j as Default,z as Disabled,N as Filled,F as Invalid,V as NamesButtonsAfterTheField,B as ReadOnly,I as RejectsThenAccepts,P as RemovesAndPicksAgain,L as Required,M as WiresTheFileDrop,H as __namedExportsOrder,C as default};