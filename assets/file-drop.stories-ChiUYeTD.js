import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-DMf5gum6.js";import{n,t as r}from"./runtime-Bwvn7AEw.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{n as a,t as o}from"./chevron-down-wI-shVAX.js";import{n as s,t as c}from"./file-drop-BM1tJSDQ.js";import{n as l,t as u}from"./button-J0KF7Kg8.js";import{r as d,t as f}from"./label-D_wxNOmH.js";import{n as p,t as m}from"./dropdown-menu-DPOQcBN-.js";var h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q;function J(){return(J=e((()=>{r(),h=t(),a(),l(),p(),d(),s(),g=i(),n(),{expect:_,fn:v,spyOn:y,userEvent:b,waitFor:x,within:S}=__STORYBOOK_MODULE_TEST__,C=e=>{let t=`BT /F1 24 Tf 72 720 Td (${e}) Tj ET`,n=[`<< /Type /Catalog /Pages 2 0 R >>`,`<< /Type /Pages /Kids [3 0 R] /Count 1 >>`,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>`,`<< /Length ${t.length} >>\nstream\n${t}\nendstream`,`<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>`],r=`%PDF-1.4
`,i=n.map((e,t)=>{let n=r.length;return r+=`${t+1} 0 obj\n${e}\nendobj\n`,n}),a=r.length,o=i.map(e=>`${String(e).padStart(10,`0`)} 00000 n \n`).join(``);return`${r}xref\n0 ${n.length+1}\n0000000000 65535 f \n${o}trailer\n<< /Size ${n.length+1} /Root 1 0 R >>\nstartxref\n${a}\n%%EOF`},w=(e,t)=>new File([C(t)],e,{type:`application/pdf`}),T=()=>new File([`agency,state
Northside Insurance,TX
`],`agencies.csv`,{type:`text/csv`}),E=URL.createObjectURL(w(`w9.pdf`,`Form W-9, Northside Insurance`)),D=(e,t)=>{let n=new DataTransfer;return t&&n.items.add(t),new DragEvent(e,{bubbles:!0,cancelable:!0,dataTransfer:n})},O=e=>e.querySelector(`[data-slot=file-drop]`),k=({value:e,onFileChange:t,onFileRemove:n,...r})=>{let[i,a]=(0,h.useState)(e);return(0,g.jsx)(c,{...r,value:i,onFileChange:e=>{a({file:e}),t?.(e)},onFileRemove:n&&(()=>{a(null),n()})})},A=({children:e})=>{let t=(0,h.useId)();return(0,g.jsx)(`div`,{className:`flex max-w-120 flex-col gap-2`,children:e(t)})},j={title:`Components/FileDrop`,component:c,tags:[`autodocs`],argTypes:{accept:{control:`text`},disabled:{control:`boolean`},readOnly:{control:`boolean`},"aria-invalid":{control:`boolean`}},args:{accept:`application/pdf`,onFileChange:v(),onFileReject:v()},decorators:[(e,{args:t,parameters:n})=>(0,g.jsx)(A,{children:r=>(0,g.jsxs)(g.Fragment,{children:[n.label!==!1&&(0,g.jsx)(f,{htmlFor:r,children:`W-9`}),(0,g.jsx)(e,{args:{...t,id:r}})]})})],parameters:{docs:{description:{component:'FileDrop uploads one file: a dashed zone that takes a dropped file or opens\nthe picker, and a preview with "Replace file" once there is one. It is\ncontrolled through `value`, `onFileChange` and `onFileReject`, and its real\ncontrol is a hidden `<input type="file">` a `Label` names.'}}}},M={render:e=>(0,g.jsx)(k,{...e}),play:async({canvasElement:e})=>{let t=S(e),n=t.getByLabelText(`W-9`),r=O(e);await _(n).toHaveAttribute(`type`,`file`),await _(r).toHaveAttribute(`data-state`,`empty`),await _(t.getByText(`Accepted formats: PDF`)).toBeVisible(),await _(r.getBoundingClientRect().height).toBe(200);let i=y(n,`click`).mockImplementation(()=>{});await b.click(r),await _(i).toHaveBeenCalledOnce(),i.mockRestore()}},N={args:{required:!0,value:{file:w(`w9.pdf`,`Form W-9`)}},render:e=>(0,g.jsx)(k,{...e}),play:async({canvasElement:e})=>{let t=S(e),n=await t.findByTitle(`File preview`);await _(n.getAttribute(`src`)).toMatch(/^blob:/),await _(O(e)).toHaveAttribute(`data-state`,`filled`),await _(n.getBoundingClientRect().height).toBe(200);let r=t.getByLabelText(`W-9`),i=y(r,`click`).mockImplementation(()=>{});await _(r).toHaveAttribute(`tabindex`,`-1`),await _(r).not.toBeRequired();let a=D(`drop`,w(`other.pdf`,`Other`));O(e).dispatchEvent(a),await _(a.defaultPrevented).toBe(!0),await b.click(t.getByRole(`button`,{name:`Replace file`})),await _(i).toHaveBeenCalledOnce(),i.mockRestore()}},P={args:{value:{url:E},onFileRemove:v()},render:e=>(0,g.jsx)(k,{...e}),play:async({args:e,canvasElement:t})=>{let n=S(t),r=n.getByLabelText(`W-9`);await _(n.getByTitle(`File preview`)).toHaveAttribute(`src`,E),await b.click(n.getByRole(`button`,{name:`Remove`})),await _(e.onFileRemove).toHaveBeenCalledOnce(),await _(O(t)).toHaveAttribute(`data-state`,`empty`),await _(r).toHaveFocus();let i=w(`w9.pdf`,`Form W-9`);await b.upload(r,i),await _(e.onFileChange).toHaveBeenCalledWith(i),await _(await n.findByRole(`button`,{name:`Replace file`})).toHaveFocus(),await _(r).toHaveValue(``)}},F={args:{value:{name:`w9-northside-insurance.pdf`},previewLoading:!0},render:e=>(0,g.jsx)(k,{...e}),play:async({canvasElement:e})=>{let t=S(e);await _(t.getByRole(`status`,{name:`Loading file preview`})).toBeVisible(),await _(t.queryByText(`(No preview available)`)).toBeNull()}},I={args:{showAcceptedFormats:!1},render:function(e){let[t,n]=(0,h.useState)(null);return(0,g.jsx)(c,{...e,value:t,onFileChange:t=>{n({file:t}),e.onFileChange?.(t)},onFileRemove:()=>n(null),children:(0,g.jsxs)(m.Root,{children:[(0,g.jsx)(m.Trigger,{asChild:!0,children:(0,g.jsxs)(u,{type:`button`,variant:`secondary`,size:`md`,children:[`Choose from agency`,(0,g.jsx)(o,{})]})}),(0,g.jsx)(m.Portal,{children:(0,g.jsxs)(m.Content,{children:[(0,g.jsx)(m.Item,{onSelect:()=>n({url:E,name:`w9-northside-insurance.pdf`}),children:`W-9 · Northside Insurance`}),(0,g.jsx)(m.Item,{onSelect:()=>n({url:E,name:`w9-lakeside-agency.pdf`}),children:`W-9 · Lakeside Agency`})]})})]})})},play:async({args:e,canvasElement:t})=>{let n=S(t),r=S(t.ownerDocument.body),i=n.getByLabelText(`W-9`),a=y(i,`click`).mockImplementation(()=>{});await _(n.getByText(`or`)).toBeVisible(),await _(n.queryByText(/Accepted formats/)).toBeNull(),await b.click(n.getByRole(`button`,{name:`Choose from agency`})),await b.click(await r.findByRole(`menuitem`,{name:`W-9 · Northside Insurance`})),await _(a).not.toHaveBeenCalled(),a.mockRestore(),await _(await n.findByTitle(`File preview`)).toHaveAttribute(`src`,E),await b.click(n.getByRole(`button`,{name:`Remove`})),await b.upload(i,w(`w9.pdf`,`Form W-9`)),await _(e.onFileChange).toHaveBeenCalledOnce(),await _((await n.findByTitle(`File preview`)).getAttribute(`src`)).toMatch(/^blob:/),await b.click(n.getByRole(`button`,{name:`Remove`})),await _(n.getByRole(`button`,{name:`Choose from agency`})).toBeVisible()}},L={tags:[`!dev`,`!autodocs`,`!manifest`],parameters:{label:!1},render:e=>(0,g.jsxs)(f,{className:`flex-col flex-nowrap gap-2`,children:[`W-9`,(0,g.jsx)(c,{...e})]}),play:async({canvasElement:e})=>{let t=S(e).getByLabelText(/^W-9/),n=v(e=>e.preventDefault());t.addEventListener(`click`,n),await b.click(O(e).querySelector(`svg`).parentElement),t.removeEventListener(`click`,n),await _(n).toHaveBeenCalledOnce()}},R={args:{accept:`.csv`,value:{file:T()}},render:e=>(0,g.jsx)(k,{...e}),play:async({canvasElement:e})=>{let t=S(e);await _(t.getByText(`agencies.csv`)).toBeVisible(),await _(t.getByText(`(No preview available)`)).toBeVisible(),await _(t.queryByTitle(`File preview`)).toBeNull()}},z={tags:[`!dev`,`!autodocs`,`!manifest`],args:{value:{name:`w9-northside-insurance.pdf`}},play:async({canvasElement:e})=>{let t=S(e);await _(O(e)).toHaveAttribute(`data-state`,`filled`),await _(t.getByText(`w9-northside-insurance.pdf`)).toBeVisible(),await _(t.getByText(`(No preview available)`)).toBeVisible()}},B={tags:[`!dev`,`!autodocs`,`!manifest`],play:async({args:e,canvasElement:t})=>{let n=O(t),r=new DataTransfer,i=w(`w9.pdf`,`Form W-9`),a=T();r.setData(`text/uri-list`,`https://www.irs.gov/forms-pubs/about-form-w-9`),n.dispatchEvent(new DragEvent(`dragenter`,{bubbles:!0,dataTransfer:r})),await new Promise(e=>setTimeout(e,100)),await _(n).not.toHaveAttribute(`data-dragging`),n.dispatchEvent(D(`dragenter`,i)),await x(()=>_(n).toHaveAttribute(`data-dragging`,`accept`)),n.dispatchEvent(D(`dragleave`)),await x(()=>_(n).not.toHaveAttribute(`data-dragging`)),n.dispatchEvent(D(`dragenter`,a)),await x(()=>_(n).toHaveAttribute(`data-dragging`,`reject`)),n.dispatchEvent(D(`drop`,a)),await x(()=>_(e.onFileReject).toHaveBeenCalledWith(a)),await x(()=>_(n).not.toHaveAttribute(`data-dragging`)),await _(e.onFileChange).not.toHaveBeenCalled(),n.dispatchEvent(D(`drop`,i)),await x(()=>_(e.onFileChange).toHaveBeenCalledWith(i)),await _(n).not.toHaveAttribute(`data-dragging`)}},V={render:function(e){let[t,n]=(0,h.useState)(`Upload the signed W-9.`);return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(k,{...e,"aria-invalid":!!t,"aria-describedby":`w9-error`,onFileChange:t=>{n(``),e.onFileChange?.(t)},onFileReject:t=>{n(`${t.name} is not a PDF.`),e.onFileReject?.(t)}}),t&&(0,g.jsx)(`p`,{id:`w9-error`,role:`alert`,className:`text-sm text-text-input-destructive`,children:t})]})},play:async({canvasElement:e})=>{let t=S(e),n=t.getByLabelText(`W-9`);await _(O(e)).toHaveAttribute(`data-invalid`),await _(n).toHaveAccessibleDescription(`Upload the signed W-9. Accepted formats: PDF`),O(e).dispatchEvent(D(`drop`,T())),await _(await t.findByText(`agencies.csv is not a PDF.`)).toBeVisible()}},H={args:{disabled:!0},play:async({args:e,canvasElement:t})=>{let n=S(t).getByLabelText(`W-9`),r=O(t),i=y(n,`click`).mockImplementation(()=>{});await _(n).toBeDisabled(),await b.click(r),await _(i).not.toHaveBeenCalled(),i.mockRestore(),r.dispatchEvent(D(`drop`,w(`w9.pdf`,`Form W-9`))),await _(e.onFileChange).not.toHaveBeenCalled()}},U={tags:[`!dev`,`!autodocs`,`!manifest`],args:{disabled:!0,children:(0,g.jsx)(u,{type:`button`,variant:`secondary`,size:`md`,children:`Choose from agency`})},play:async({canvasElement:e})=>{let t=S(e).getByRole(`button`,{name:`Choose from agency`});await _(t.closest(`[data-slot=file-drop-alternative]`)).toHaveAttribute(`inert`),t.focus(),await _(t).not.toHaveFocus()}},W={args:{readOnly:!0,value:{url:E}},play:async({canvasElement:e})=>{let t=S(e);await _(t.getByTitle(`File preview`)).toHaveAttribute(`src`,E),await _(t.queryByRole(`button`,{name:`Replace file`})).toBeNull()}},G={tags:[`!dev`,`!autodocs`,`!manifest`],args:{readOnly:!0},play:async({canvasElement:e})=>{await _(O(e)).toBeNull()}},K={args:{className:`[--file-drop-min-height:18.75rem]`},render:e=>(0,g.jsx)(k,{...e}),play:async({canvasElement:e})=>{let t=S(e);await _(O(e).getBoundingClientRect().height).toBe(300),await b.upload(t.getByLabelText(`W-9`),w(`w9.pdf`,`Form W-9`)),await _((await t.findByTitle(`File preview`)).getBoundingClientRect().height).toBe(300)}},q=[`Default`,`PickedFile`,`Removable`,`PreviewLoading`,`AlternativeSource`,`InsideLabel`,`WithoutPreview`,`NameOnly`,`DragAndDrop`,`Invalid`,`Disabled`,`DisabledAlternativeSource`,`ReadOnly`,`ReadOnlyEmpty`,`CustomHeight`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	render: args => <ControlledFileDrop {...args} />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByLabelText<HTMLInputElement>('W-9');
		const zone = getZone(canvasElement);

		await expect(input).toHaveAttribute('type', 'file');
		await expect(zone).toHaveAttribute('data-state', 'empty');
		await expect(canvas.getByText('Accepted formats: PDF')).toBeVisible();
		await expect(zone.getBoundingClientRect().height).toBe(200);

		const openPicker = spyOn(input, 'click').mockImplementation(() => {});
		await userEvent.click(zone);
		await expect(openPicker).toHaveBeenCalledOnce();
		openPicker.mockRestore();
	}
}`,...M.parameters?.docs?.source},description:{story:"The empty zone, labelled by the `Label` through the hidden input, with the\nformats `accept` allows. Clicking anywhere on it opens the picker.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
	args: {
		required: true,
		value: { file: pdf('w9.pdf', 'Form W-9') }
	},
	render: args => <ControlledFileDrop {...args} />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const frame = await canvas.findByTitle('File preview');

		await expect(frame.getAttribute('src')).toMatch(/^blob:/);
		await expect(getZone(canvasElement)).toHaveAttribute('data-state', 'filled');
		await expect(frame.getBoundingClientRect().height).toBe(200);

		const input = canvas.getByLabelText<HTMLInputElement>('W-9');
		const openPicker = spyOn(input, 'click').mockImplementation(() => {});

		await expect(input).toHaveAttribute('tabindex', '-1');
		await expect(input).not.toBeRequired();

		const stray = dragEvent('drop', pdf('other.pdf', 'Other'));
		getZone(canvasElement).dispatchEvent(stray);
		await expect(stray.defaultPrevented).toBe(true);

		await userEvent.click(canvas.getByRole('button', { name: 'Replace file' }));
		await expect(openPicker).toHaveBeenCalledOnce();
		openPicker.mockRestore();
	}
}`,...N.parameters?.docs?.source},description:{story:`Once the state holds the file, the box shows it: PDFs, plain text and
images in a frame as tall as the zone was, under a "Replace file" button
that opens the picker again. Focus moves to the button, since the input
leaves the tab order; \`required\` stops holding, since the file never
reaches the input; and a file dropped on the preview is swallowed instead of
opening in place of the page.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
	args: {
		value: { url: storedW9Url },
		onFileRemove: fn()
	},
	render: args => <ControlledFileDrop {...args} />,
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByLabelText<HTMLInputElement>('W-9');

		await expect(canvas.getByTitle('File preview')).toHaveAttribute('src', storedW9Url);

		await userEvent.click(canvas.getByRole('button', { name: 'Remove' }));

		await expect(args.onFileRemove).toHaveBeenCalledOnce();
		await expect(getZone(canvasElement)).toHaveAttribute('data-state', 'empty');
		await expect(input).toHaveFocus();

		// Picking a new file previews it, moves focus to "Replace file" and empties
		// the input, so the same file can be picked again.
		const file = pdf('w9.pdf', 'Form W-9');
		await userEvent.upload(input, file);

		await expect(args.onFileChange).toHaveBeenCalledWith(file);
		await expect(await canvas.findByRole('button', { name: 'Replace file' })).toHaveFocus();
		await expect(input).toHaveValue('');
	}
}`,...P.parameters?.docs?.source},description:{story:'A file stored earlier comes in as `value.url` and previews from that\naddress, so an edit form opens on the current document. `onFileRemove` adds\na "Remove" button beside "Replace file"; clearing the value there brings the\ndrop zone back, with focus on it.',...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	args: {
		value: { name: 'w9-northside-insurance.pdf' },
		previewLoading: true
	},
	render: args => <ControlledFileDrop {...args} />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('status', { name: 'Loading file preview' })).toBeVisible();
		await expect(canvas.queryByText('(No preview available)')).toBeNull();
	}
}`,...F.parameters?.docs?.source},description:{story:"`previewLoading` holds a placeholder while the stored file's `url` is on its\nway (a signed URL fetched on demand, say), instead of \"No preview\navailable\". Until then the value carries only the file's `name`.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
	args: {
		showAcceptedFormats: false
	},
	render: function Render(args) {
		const [value, setValue] = useState<FileDropValue | null>(null);

		return (
			<FileDrop
				{...args}
				value={value}
				onFileChange={file => {
					setValue({ file });
					args.onFileChange?.(file);
				}}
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
								onSelect={() => setValue({ url: storedW9Url, name: 'w9-northside-insurance.pdf' })}>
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
		);
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const page = within(canvasElement.ownerDocument.body);
		const input = canvas.getByLabelText<HTMLInputElement>('W-9');
		const openPicker = spyOn(input, 'click').mockImplementation(() => {});

		await expect(canvas.getByText('or')).toBeVisible();
		await expect(canvas.queryByText(/Accepted formats/)).toBeNull();

		await userEvent.click(canvas.getByRole('button', { name: 'Choose from agency' }));
		await userEvent.click(await page.findByRole('menuitem', { name: 'W-9 · Northside Insurance' }));

		await expect(openPicker).not.toHaveBeenCalled();
		openPicker.mockRestore();

		await expect(await canvas.findByTitle('File preview')).toHaveAttribute('src', storedW9Url);

		await userEvent.click(canvas.getByRole('button', { name: 'Remove' }));
		await userEvent.upload(input, pdf('w9.pdf', 'Form W-9'));

		await expect(args.onFileChange).toHaveBeenCalledOnce();
		await expect((await canvas.findByTitle('File preview')).getAttribute('src')).toMatch(/^blob:/);

		// Back to the empty zone, where the alternative source lives.
		await userEvent.click(canvas.getByRole('button', { name: 'Remove' }));
		await expect(canvas.getByRole('button', { name: 'Choose from agency' })).toBeVisible();
	}
}`,...I.parameters?.docs?.source},description:{story:`\`children\` offer another way to supply the file, rendered in the empty zone
under an "or": here a menu of the files the agency already stored, as
producerflow's "Choose from agency" does. Their clicks are their own: they
never open the picker, and picking a file sets the value like a drop would,
while browsing and dropping keep working. \`showAcceptedFormats={false}\`
drops the formats line.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
	// Runs as a test only: an edge case, not a state consumers need to see.
	tags: ['!dev', '!autodocs', '!manifest'],
	parameters: { label: false },
	render: args => (
		<Label className="flex-col flex-nowrap gap-2">
			W-9
			<FileDrop {...args} />
		</Label>
	),
	play: async ({ canvasElement }) => {
		const input = within(canvasElement).getByLabelText<HTMLInputElement>(/^W-9/);
		const opened = fn((event: Event) => event.preventDefault());

		input.addEventListener('click', opened);
		await userEvent.click(getZone(canvasElement).querySelector('svg')!.parentElement!);
		input.removeEventListener('click', opened);

		await expect(opened).toHaveBeenCalledOnce();
	}
}`,...L.parameters?.docs?.source},description:{story:"Wrapped in a `<label>` instead of named by one, a click on the zone still\nopens the picker once: the zone cancels the label's own click on the input.",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
	args: {
		accept: '.csv',
		value: { file: csv() }
	},
	render: args => <ControlledFileDrop {...args} />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByText('agencies.csv')).toBeVisible();
		await expect(canvas.getByText('(No preview available)')).toBeVisible();
		await expect(canvas.queryByTitle('File preview')).toBeNull();
	}
}`,...R.parameters?.docs?.source},description:{story:`A file the frame cannot show (a spreadsheet, an empty file, an image over
10 MB, or HTML and SVG, whose scripts would run in the app) keeps the box
with its name over a placeholder instead.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
	// Runs as a test only: it looks the same as WithoutPreview.
	tags: ['!dev', '!autodocs', '!manifest'],
	args: {
		value: { name: 'w9-northside-insurance.pdf' }
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(getZone(canvasElement)).toHaveAttribute('data-state', 'filled');
		await expect(canvas.getByText('w9-northside-insurance.pdf')).toBeVisible();
		await expect(canvas.getByText('(No preview available)')).toBeVisible();
	}
}`,...z.parameters?.docs?.source},description:{story:"A file known only by its `name`, copied from another record with neither\nthe `File` nor a URL to show, prints the name over the placeholder.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
	// Runs as a test only: at rest it looks the same as Default.
	tags: ['!dev', '!autodocs', '!manifest'],
	play: async ({ args, canvasElement }) => {
		const zone = getZone(canvasElement);
		const link = new DataTransfer();
		const accepted = pdf('w9.pdf', 'Form W-9');
		const rejected = csv();

		link.setData('text/uri-list', 'https://www.irs.gov/forms-pubs/about-form-w-9');
		zone.dispatchEvent(new DragEvent('dragenter', { bubbles: true, dataTransfer: link }));
		// A drag event renders on a later task, so the check waits for it first.
		await new Promise(resolve => setTimeout(resolve, 100));
		await expect(zone).not.toHaveAttribute('data-dragging');

		zone.dispatchEvent(dragEvent('dragenter', accepted));
		await waitFor(() => expect(zone).toHaveAttribute('data-dragging', 'accept'));

		zone.dispatchEvent(dragEvent('dragleave'));
		await waitFor(() => expect(zone).not.toHaveAttribute('data-dragging'));

		zone.dispatchEvent(dragEvent('dragenter', rejected));
		await waitFor(() => expect(zone).toHaveAttribute('data-dragging', 'reject'));

		zone.dispatchEvent(dragEvent('drop', rejected));
		await waitFor(() => expect(args.onFileReject).toHaveBeenCalledWith(rejected));
		await waitFor(() => expect(zone).not.toHaveAttribute('data-dragging'));
		await expect(args.onFileChange).not.toHaveBeenCalled();

		zone.dispatchEvent(dragEvent('drop', accepted));
		await waitFor(() => expect(args.onFileChange).toHaveBeenCalledWith(accepted));
		await expect(zone).not.toHaveAttribute('data-dragging');
	}
}`,...B.parameters?.docs?.source},description:{story:"Dragging over the zone tints it by whether `accept` allows the file, and\nleaving clears the tint; a dragged link or text gets none. Mid-drag the\nbrowser gives only the MIME type, so an extension-only `accept` tints red\nuntil the drop. The drop itself is checked against `accept` like a pick: a\nmatch goes to `onFileChange`, anything else to `onFileReject`, since the\npicker filters by `accept` and a drop does not.",...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
	render: function Render(args) {
		const [error, setError] = useState('Upload the signed W-9.');

		return (
			<>
				<ControlledFileDrop
					{...args}
					aria-invalid={!!error}
					aria-describedby="w9-error"
					onFileChange={file => {
						setError('');
						args.onFileChange?.(file);
					}}
					onFileReject={file => {
						setError(\`\${file.name} is not a PDF.\`);
						args.onFileReject?.(file);
					}}
				/>
				{error && (
					<p id="w9-error" role="alert" className="text-sm text-text-input-destructive">
						{error}
					</p>
				)}
			</>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByLabelText('W-9');

		await expect(getZone(canvasElement)).toHaveAttribute('data-invalid');
		await expect(input).toHaveAccessibleDescription('Upload the signed W-9. Accepted formats: PDF');

		getZone(canvasElement).dispatchEvent(dragEvent('drop', csv()));

		await expect(await canvas.findByText('agencies.csv is not a PDF.')).toBeVisible();
	}
}`,...V.parameters?.docs?.source},description:{story:"`aria-invalid` paints the zone in the destructive tone; point\n`aria-describedby` at the message so it is read with the control. Here the\nerror comes from `onFileReject`.",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
	args: {
		disabled: true
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByLabelText<HTMLInputElement>('W-9');
		const zone = getZone(canvasElement);
		const openPicker = spyOn(input, 'click').mockImplementation(() => {});

		await expect(input).toBeDisabled();
		await userEvent.click(zone);
		await expect(openPicker).not.toHaveBeenCalled();
		openPicker.mockRestore();

		zone.dispatchEvent(dragEvent('drop', pdf('w9.pdf', 'Form W-9')));
		await expect(args.onFileChange).not.toHaveBeenCalled();
	}
}`,...H.parameters?.docs?.source},description:{story:"`disabled` greys the zone out and disables the input: clicks open nothing\nand drops are ignored.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
	// Runs as a test only: it looks the same as Disabled with a button inside.
	tags: ['!dev', '!autodocs', '!manifest'],
	args: {
		disabled: true,
		children: (
			<Button type="button" variant="secondary" size="md">
				Choose from agency
			</Button>
		)
	},
	play: async ({ canvasElement }) => {
		const button = within(canvasElement).getByRole('button', { name: 'Choose from agency' });

		await expect(button.closest('[data-slot=file-drop-alternative]')).toHaveAttribute('inert');

		button.focus();
		await expect(button).not.toHaveFocus();
	}
}`,...U.parameters?.docs?.source},description:{story:`Disabled, the alternative source goes inert with the zone: its controls take
no focus, click or key, even when the consumer forgets to disable them.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
	args: {
		readOnly: true,
		value: { url: storedW9Url }
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByTitle('File preview')).toHaveAttribute('src', storedW9Url);
		await expect(canvas.queryByRole('button', { name: 'Replace file' })).toBeNull();
	}
}`,...W.parameters?.docs?.source},description:{story:'`readOnly` shows the file with no "Replace file" button, and neither the\nlabel nor a drop changes it: a document to look at, not to edit.',...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
	// Runs as a test only: it renders nothing to look at.
	tags: ['!dev', '!autodocs', '!manifest'],
	args: {
		readOnly: true
	},
	play: async ({ canvasElement }) => {
		await expect(getZone(canvasElement)).toBeNull();
	}
}`,...G.parameters?.docs?.source},description:{story:`Read-only with no file renders nothing: there is no document to look at and
none can be added.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
	args: {
		className: '[--file-drop-min-height:18.75rem]'
	},
	render: args => <ControlledFileDrop {...args} />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(getZone(canvasElement).getBoundingClientRect().height).toBe(300);

		await userEvent.upload(canvas.getByLabelText('W-9'), pdf('w9.pdf', 'Form W-9'));

		await expect((await canvas.findByTitle('File preview')).getBoundingClientRect().height).toBe(
			300
		);
	}
}`,...K.parameters?.docs?.source},description:{story:"`className` lands on the box, so setting `--file-drop-min-height` there\nresizes the zone and the preview alike, here to 300px for a longer document.",...K.parameters?.docs?.description}}}})))()}J();export{I as AlternativeSource,K as CustomHeight,M as Default,H as Disabled,U as DisabledAlternativeSource,B as DragAndDrop,L as InsideLabel,V as Invalid,z as NameOnly,N as PickedFile,F as PreviewLoading,W as ReadOnly,G as ReadOnlyEmpty,P as Removable,R as WithoutPreview,q as __namedExportsOrder,j as default};