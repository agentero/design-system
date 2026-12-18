import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-glbVCfgk.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,r as a}from"./merge-props-Dh2-a61V.js";import{n as o,t as s}from"./button-BMHkWvRM.js";import{n as c,t as l}from"./field-BLTdfy3c.js";import{a as u,r as d}from"./index.esm-B2JctnGY.js";import{n as f,t as p}from"./textarea-CvPzgxiV.js";import{n as m,t as h}from"./field-textarea-ZKr7hFbU.js";import{a as g,n as _,o as v,s as y,t as b}from"./form-DVbe6Hxl.js";var x,S;function C(){return(C=e((()=>{i(),m(),v(),f(),x=r(),S=({textAreaProps:e,...t})=>{let{field:n,rootProps:r,shellProps:i}=y(t),o={name:n.name,value:n.value??``,onChange:n.onChange,onBlur:n.onBlur,ref:n.ref};return(0,x.jsx)(h,{...r,children:(0,x.jsx)(g,{...i,children:(0,x.jsx)(p,{...a(o,e??{})})})})},S.displayName=`FormTextArea`})))()}var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{n(),d(),C(),o(),c(),_(),w=r(),t(),{expect:T,fn:E,userEvent:D,waitFor:O,within:k}=__STORYBOOK_MODULE_TEST__,A={parameters:{docs:{description:{component:"FormTextArea is a complete multi-line text field bound to one\nreact-hook-form value: label, `TextArea`, helper text and validation error\nin the standard order, wired through `useController`. It renders inside a\n`Form.Root` and needs only a `name`; `required`, `invalid` and the error\nreach the label, the text area's `aria-*` attributes and the message with no\nids written by hand.\n\nIt covers the common case. For another layout, compose `useController` with\nthe `FieldTextArea`, `Label`, `TextArea` and `Field.*` primitives directly."}}},title:`Components/FormTextArea`,component:S,tags:[`autodocs`],argTypes:{name:{control:!1},label:{control:`text`},description:{control:`text`},tooltip:{control:`text`},required:{control:`boolean`},optional:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`}},args:{name:`reason`,label:`Reason`,required:!0,optional:!1,disabled:!1,readOnly:!1}},j=E(),M={render:e=>{let t=u({defaultValues:{reason:``}});return(0,w.jsxs)(b.Root,{methods:t,onSubmit:j,"aria-label":`Cancellation`,className:`flex max-w-120 flex-col items-start gap-7`,children:[(0,w.jsx)(S,{rules:{required:`Tell us why you are cancelling.`},textAreaProps:{placeholder:`Tell us in your own words`},...e,name:`reason`}),(0,w.jsx)(s,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{j.mockClear();let t=k(e),n=t.getByRole(`textbox`,{name:`Reason`});await T(n.tagName).toBe(`TEXTAREA`),await T(n).toBeRequired(),await T(n).toHaveAttribute(`name`,`reason`),await T(t.queryByRole(`alert`)).toBeNull(),await D.click(t.getByRole(`button`,{name:`Save`})),await T(await t.findByRole(`alert`)).toHaveTextContent(`Tell us why you are cancelling.`),await T(n).toHaveAttribute(`aria-invalid`,`true`),await T(j).not.toHaveBeenCalled(),await D.type(n,`Moving to another carrier.{enter}Effective next month.`),await O(()=>T(t.queryByRole(`alert`)).toBeNull()),await T(n).not.toHaveAttribute(`aria-invalid`),await D.click(t.getByRole(`button`,{name:`Save`})),await O(()=>T(j).toHaveBeenCalledWith({reason:`Moving to another carrier.
Effective next month.`},T.anything()))}},N={render:()=>{let e=u({defaultValues:{notes:``}});return(0,w.jsx)(b.Root,{methods:e,"aria-label":`Submission`,className:`max-w-120`,children:(0,w.jsx)(S,{name:`notes`,label:`Notes for the underwriter`,tooltip:`The carrier reads these before quoting.`,description:`Shared with the carrier along with the request.`,optional:!0})})},play:async({canvasElement:e})=>{let t=k(e),n=t.getByRole(`textbox`,{name:`Notes for the underwriter (optional)`}),r=t.getByRole(`button`,{name:`More information Notes for the underwriter (optional)`});await T(n).not.toBeRequired(),await T(n).toHaveAccessibleDescription(`Shared with the carrier along with the request.`),await T(r.closest(`label`)).toBeNull()}},P={render:()=>{let e=u({defaultValues:{notes:`Roof replaced in 2024.`}});return(0,w.jsxs)(b.Root,{methods:e,onSubmit:j,"aria-label":`Submission`,className:`flex max-w-120 flex-col items-start gap-7`,children:[(0,w.jsx)(S,{name:`notes`,label:`Notes`,rules:{maxLength:{value:40,message:`Keep it under 40 characters.`}},textAreaProps:{limit:40}}),(0,w.jsxs)(`div`,{className:`flex gap-2`,children:[(0,w.jsx)(s,{type:`submit`,children:`Save`}),(0,w.jsx)(s,{type:`button`,variant:`secondary`,onClick:()=>e.reset(),children:`Reset`}),(0,w.jsx)(s,{type:`button`,variant:`secondary`,onClick:()=>e.setValue(`notes`,``),children:`Clear`})]})]})},play:async({canvasElement:e})=>{j.mockClear();let t=k(e),n=t.getByRole(`textbox`,{name:`Notes`}),r=e.querySelector(`[data-slot=textarea-counter]`);await T(r).toHaveTextContent(`22/40`),await D.type(n,` Garage added after the hail.`),await T(r).toHaveTextContent(`51/40`),await D.click(t.getByRole(`button`,{name:`Save`})),await T(await t.findByRole(`alert`)).toHaveTextContent(`Keep it under 40 characters.`),await T(j).not.toHaveBeenCalled(),await D.click(t.getByRole(`button`,{name:`Reset`})),await O(()=>T(r).toHaveTextContent(`22/40`)),await T(n).toHaveValue(`Roof replaced in 2024.`),await D.click(t.getByRole(`button`,{name:`Clear`})),await O(()=>T(r).toHaveTextContent(`0/40`)),await T(n).toHaveValue(``)}},F={render:()=>{let e=u({defaultValues:{appetite:{notes:``}}});return(0,w.jsxs)(b.Root,{methods:e,onSubmit:j,"aria-label":`Appetite`,className:`flex max-w-120 flex-col items-start gap-7`,children:[(0,w.jsx)(S,{name:`appetite.notes`,label:`Appetite notes`,rules:{required:`Describe the appetite.`,minLength:{value:20,message:`Write at least 20 characters.`}}}),(0,w.jsx)(s,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{j.mockClear();let t=k(e),n=t.getByRole(`textbox`,{name:`Appetite notes`}),r=t.getByRole(`button`,{name:`Save`});await T(n).toHaveAttribute(`name`,`appetite.notes`),await T(n).not.toBeRequired(),await D.click(r),await T(await t.findByRole(`alert`)).toHaveTextContent(`Describe the appetite.`),await D.type(n,`Coastal homes`),await D.click(r),await T(await t.findByRole(`alert`)).toHaveTextContent(`Write at least 20 characters.`),await T(j).not.toHaveBeenCalled(),await D.type(n,` built after 2000`),await D.click(r),await O(()=>T(j).toHaveBeenCalledWith({appetite:{notes:`Coastal homes built after 2000`}},T.anything())),await T(t.queryByRole(`alert`)).toBeNull()}},I={render:()=>{let e=u({defaultValues:{reason:``}});return(0,w.jsxs)(b.Root,{methods:e,onSubmit:j,"aria-label":`Cancellation`,className:`flex max-w-120 flex-col items-start gap-7`,children:[(0,w.jsx)(S,{name:`reason`,label:`Reason`,description:`Shared with the carrier.`,rules:{required:`Tell us why you are cancelling.`}}),(0,w.jsx)(s,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{j.mockClear();let t=k(e),n=t.getByRole(`textbox`,{name:`Reason`});await D.click(t.getByRole(`button`,{name:`Save`}));let r=await t.findByRole(`alert`),i=t.getByText(`Shared with the carrier.`);await T(n.closest(`[data-slot=textarea-root]`).nextElementSibling).toBe(i),await T(i.nextElementSibling).toBe(r),await T(n).toHaveAccessibleDescription(`Shared with the carrier. Tell us why you are cancelling.`),await T(j).not.toHaveBeenCalled()}},L=E(),R={render:()=>{let e=u({defaultValues:{notes:``}});return(0,w.jsx)(b.Root,{methods:e,"aria-label":`Submission`,className:`max-w-120`,children:(0,w.jsx)(S,{name:`notes`,label:`Notes`,textAreaProps:{placeholder:`Anything the underwriter should know`,rows:5,size:`sm`,onChange:t=>L(e.getValues(`notes`),t.target.value)}})})},play:async({canvasElement:e})=>{L.mockClear();let t=k(e).getByRole(`textbox`,{name:`Notes`});await T(t).toHaveAttribute(`placeholder`,`Anything the underwriter should know`),await T(t).toHaveAttribute(`rows`,`5`),await T(t).toHaveAttribute(`data-size`,`sm`),await D.type(t,`R`),await T(t).toHaveValue(`R`),await T(L).toHaveBeenCalledTimes(1),await T(L).toHaveBeenLastCalledWith(`R`,`R`)}},z={render:()=>{let e=u({defaultValues:{underwriterNotes:`Needs a wind mitigation report.`,reply:`Report attached.`}});return(0,w.jsxs)(b.Root,{methods:e,onSubmit:j,"aria-label":`Review`,className:`flex max-w-120 flex-col items-start gap-7`,children:[(0,w.jsxs)(l.Group,{children:[(0,w.jsx)(S,{name:`underwriterNotes`,label:`Underwriter notes`,readOnly:!0}),(0,w.jsx)(S,{name:`reply`,label:`Reply`,disabled:!0})]}),(0,w.jsx)(s,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{j.mockClear();let t=k(e),n=t.getByRole(`textbox`,{name:`Underwriter notes`}),r=t.getByRole(`textbox`,{name:`Reply`});await T(n).toHaveAttribute(`readonly`),await T(r).toBeDisabled(),await T(r.closest(`[data-slot=field]`)).toHaveAttribute(`data-disabled`),await D.click(t.getByRole(`button`,{name:`Save`})),await O(()=>T(j).toHaveBeenCalledWith({underwriterNotes:`Needs a wind mitigation report.`,reply:`Report attached.`},T.anything()))}},B={render:()=>{let e=u({defaultValues:{reason:``,notes:``}});return(0,w.jsxs)(b.Root,{methods:e,"aria-label":`Cancellation`,className:`flex max-w-120 flex-col items-start gap-7`,children:[(0,w.jsxs)(l.Group,{children:[(0,w.jsx)(S,{name:`reason`,label:`Reason`}),(0,w.jsx)(S,{name:`notes`,label:`Notes`})]}),(0,w.jsx)(s,{type:`button`,variant:`secondary`,onClick:()=>e.setFocus(`notes`),children:`Focus notes`})]})},play:async({canvasElement:e})=>{let t=k(e),n=t.getByRole(`textbox`,{name:`Notes`});await T(n).not.toHaveFocus(),await D.click(t.getByRole(`button`,{name:`Focus notes`})),await T(n).toHaveFocus()}},V=[`Default`,`WithDescriptionAndTooltip`,`WithLimit`,`WithRules`,`DescriptionAndError`,`TextAreaPropsChaining`,`DisabledAndReadOnly`,`SetFocus`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	// The controls drive the field; the form owns the path, the control and the rule.
	render: args => {
		const methods = useForm<CancellationValues>({ defaultValues: { reason: '' } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Cancellation"
				className="flex max-w-120 flex-col items-start gap-7">
				<FormTextArea
					rules={{ required: 'Tell us why you are cancelling.' }}
					textAreaProps={{ placeholder: 'Tell us in your own words' }}
					{...args}
					name="reason"
				/>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const textArea = canvas.getByRole('textbox', { name: 'Reason' });

		await expect(textArea.tagName).toBe('TEXTAREA');
		await expect(textArea).toBeRequired();
		await expect(textArea).toHaveAttribute('name', 'reason');
		await expect(canvas.queryByRole('alert')).toBeNull();

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await expect(await canvas.findByRole('alert')).toHaveTextContent(
			'Tell us why you are cancelling.'
		);
		await expect(textArea).toHaveAttribute('aria-invalid', 'true');
		await expect(onSubmit).not.toHaveBeenCalled();

		await userEvent.type(textArea, 'Moving to another carrier.{enter}Effective next month.');

		await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());
		await expect(textArea).not.toHaveAttribute('aria-invalid');

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith(
				{ reason: 'Moving to another carrier.\\nEffective next month.' },
				expect.anything()
			)
		);
	}
}`,...M.parameters?.docs?.source},description:{story:"The field consumers write: a `name`, a `label` and the validation rule.\nSubmitting empty renders the error and marks the text area invalid; typing\nclears both and the value reaches `onSubmit`.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<NotesValues>({ defaultValues: { notes: '' } });

		return (
			<Form.Root methods={methods} aria-label="Submission" className="max-w-120">
				<FormTextArea
					name="notes"
					label="Notes for the underwriter"
					tooltip="The carrier reads these before quoting."
					description="Shared with the carrier along with the request."
					optional
				/>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const textArea = canvas.getByRole('textbox', { name: 'Notes for the underwriter (optional)' });
		const trigger = canvas.getByRole('button', {
			name: 'More information Notes for the underwriter (optional)'
		});

		await expect(textArea).not.toBeRequired();
		await expect(textArea).toHaveAccessibleDescription(
			'Shared with the carrier along with the request.'
		);
		await expect(trigger.closest('label')).toBeNull();
	}
}`,...N.parameters?.docs?.source},description:{story:"`description` is helper text under the text area, announced through\n`aria-describedby`. `tooltip` is an info button beside the label for details\nworth a click; it is a sibling of the `<label>`, so the field's accessible\nname stays the label text. The forms mark optional fields rather than\nrequired ones: `optional` appends a muted suffix to the label.",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<NotesValues>({
			defaultValues: { notes: 'Roof replaced in 2024.' }
		});

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Submission"
				className="flex max-w-120 flex-col items-start gap-7">
				<FormTextArea
					name="notes"
					label="Notes"
					rules={{ maxLength: { value: 40, message: 'Keep it under 40 characters.' } }}
					textAreaProps={{ limit: 40 }}
				/>
				<div className="flex gap-2">
					<Button type="submit">Save</Button>
					<Button type="button" variant="secondary" onClick={() => methods.reset()}>
						Reset
					</Button>
					<Button type="button" variant="secondary" onClick={() => methods.setValue('notes', '')}>
						Clear
					</Button>
				</div>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const textArea = canvas.getByRole('textbox', { name: 'Notes' });
		const counter = canvasElement.querySelector('[data-slot=textarea-counter]')!;

		await expect(counter).toHaveTextContent('22/40');

		await userEvent.type(textArea, ' Garage added after the hail.');
		await expect(counter).toHaveTextContent('51/40');

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));
		await expect(await canvas.findByRole('alert')).toHaveTextContent(
			'Keep it under 40 characters.'
		);
		await expect(onSubmit).not.toHaveBeenCalled();

		await userEvent.click(canvas.getByRole('button', { name: 'Reset' }));

		await waitFor(() => expect(counter).toHaveTextContent('22/40'));
		await expect(textArea).toHaveValue('Roof replaced in 2024.');

		await userEvent.click(canvas.getByRole('button', { name: 'Clear' }));

		await waitFor(() => expect(counter).toHaveTextContent('0/40'));
		await expect(textArea).toHaveValue('');
	}
}`,...P.parameters?.docs?.source},description:{story:"`limit` in `textAreaProps` shows the count inside the box. The value is\ncontrolled, so the count follows the form: a `setValue` or a `reset` moves it\nwith the text. The limit is soft, so pair it with `rules.maxLength`, which is what\nkeeps a longer text from being submitted.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<AppetiteValues>({ defaultValues: { appetite: { notes: '' } } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Appetite"
				className="flex max-w-120 flex-col items-start gap-7">
				<FormTextArea<AppetiteValues>
					name="appetite.notes"
					label="Appetite notes"
					rules={{
						required: 'Describe the appetite.',
						minLength: { value: 20, message: 'Write at least 20 characters.' }
					}}
				/>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const textArea = canvas.getByRole('textbox', { name: 'Appetite notes' });
		const save = canvas.getByRole('button', { name: 'Save' });

		await expect(textArea).toHaveAttribute('name', 'appetite.notes');
		await expect(textArea).not.toBeRequired();

		await userEvent.click(save);
		await expect(await canvas.findByRole('alert')).toHaveTextContent('Describe the appetite.');

		await userEvent.type(textArea, 'Coastal homes');
		await userEvent.click(save);
		await expect(await canvas.findByRole('alert')).toHaveTextContent(
			'Write at least 20 characters.'
		);
		await expect(onSubmit).not.toHaveBeenCalled();

		await userEvent.type(textArea, ' built after 2000');
		await userEvent.click(save);

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith(
				{ appetite: { notes: 'Coastal homes built after 2000' } },
				expect.anything()
			)
		);
		await expect(canvas.queryByRole('alert')).toBeNull();
	}
}`,...F.parameters?.docs?.source},description:{story:"`rules` are react-hook-form's, and `name` accepts nested paths typed against\nthe form's values through the generic. `rules.required` validates but does\nnot mark the field required: that stays an explicit `required` prop.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<CancellationValues>({ defaultValues: { reason: '' } });

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Cancellation"
				className="flex max-w-120 flex-col items-start gap-7">
				<FormTextArea
					name="reason"
					label="Reason"
					description="Shared with the carrier."
					rules={{ required: 'Tell us why you are cancelling.' }}
				/>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const textArea = canvas.getByRole('textbox', { name: 'Reason' });

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		const alert = await canvas.findByRole('alert');
		const description = canvas.getByText('Shared with the carrier.');

		// The TextArea renders its \`<textarea>\` inside its root, so the order is the root's.
		await expect(textArea.closest('[data-slot=textarea-root]')!.nextElementSibling).toBe(
			description
		);
		await expect(description.nextElementSibling).toBe(alert);
		await expect(textArea).toHaveAccessibleDescription(
			'Shared with the carrier. Tell us why you are cancelling.'
		);
		await expect(onSubmit).not.toHaveBeenCalled();
	}
}`,...I.parameters?.docs?.source},description:{story:`The description sits right under the text area and the error appears below
it. Screen readers announce them in the same order.`,...I.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<NotesValues>({ defaultValues: { notes: '' } });

		return (
			<Form.Root methods={methods} aria-label="Submission" className="max-w-120">
				<FormTextArea
					name="notes"
					label="Notes"
					textAreaProps={{
						placeholder: 'Anything the underwriter should know',
						rows: 5,
						size: 'sm',
						onChange: event => onOwnChange(methods.getValues('notes'), event.target.value)
					}}
				/>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onOwnChange.mockClear();
		const canvas = within(canvasElement);

		const textArea = canvas.getByRole('textbox', { name: 'Notes' });

		await expect(textArea).toHaveAttribute('placeholder', 'Anything the underwriter should know');
		await expect(textArea).toHaveAttribute('rows', '5');
		await expect(textArea).toHaveAttribute('data-size', 'sm');

		await userEvent.type(textArea, 'R');

		await expect(textArea).toHaveValue('R');
		await expect(onOwnChange).toHaveBeenCalledTimes(1);
		await expect(onOwnChange).toHaveBeenLastCalledWith('R', 'R');
	}
}`,...R.parameters?.docs?.source},description:{story:"`textAreaProps` carries the text area's own attributes — `placeholder`,\n`rows`, `size`… — and its handlers. A consumer `onChange` runs after\nreact-hook-form's: by the time it fires, `getValues` already returns the new\nvalue.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<ReviewValues>({
			defaultValues: {
				underwriterNotes: 'Needs a wind mitigation report.',
				reply: 'Report attached.'
			}
		});

		return (
			<Form.Root
				methods={methods}
				onSubmit={onSubmit}
				aria-label="Review"
				className="flex max-w-120 flex-col items-start gap-7">
				<Field.Group>
					<FormTextArea name="underwriterNotes" label="Underwriter notes" readOnly />
					<FormTextArea name="reply" label="Reply" disabled />
				</Field.Group>
				<Button type="submit">Save</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const notes = canvas.getByRole('textbox', { name: 'Underwriter notes' });
		const reply = canvas.getByRole('textbox', { name: 'Reply' });

		await expect(notes).toHaveAttribute('readonly');
		await expect(reply).toBeDisabled();
		await expect(reply.closest('[data-slot=field]')).toHaveAttribute('data-disabled');

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith(
				{ underwriterNotes: 'Needs a wind mitigation report.', reply: 'Report attached.' },
				expect.anything()
			)
		);
	}
}`,...z.parameters?.docs?.source},description:{story:"`disabled` disables the text area and marks the field, and the value still\nreaches `onSubmit` — unlike react-hook-form's own `disabled` option, which\ndrops it. `readOnly` keeps a value the user can read and copy but not edit.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<CancellationValues & NotesValues>({
			defaultValues: { reason: '', notes: '' }
		});

		return (
			<Form.Root
				methods={methods}
				aria-label="Cancellation"
				className="flex max-w-120 flex-col items-start gap-7">
				<Field.Group>
					<FormTextArea name="reason" label="Reason" />
					<FormTextArea name="notes" label="Notes" />
				</Field.Group>
				<Button type="button" variant="secondary" onClick={() => methods.setFocus('notes')}>
					Focus notes
				</Button>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const notes = canvas.getByRole('textbox', { name: 'Notes' });

		await expect(notes).not.toHaveFocus();

		await userEvent.click(canvas.getByRole('button', { name: 'Focus notes' }));

		await expect(notes).toHaveFocus();
	}
}`,...B.parameters?.docs?.source},description:{story:"react-hook-form's `ref` reaches the `<textarea>`, so `setFocus` and the\nfocus on the first invalid field after submit both work with no ref written\nby hand.",...B.parameters?.docs?.description}}}})))()}H();export{M as Default,I as DescriptionAndError,z as DisabledAndReadOnly,B as SetFocus,R as TextAreaPropsChaining,N as WithDescriptionAndTooltip,P as WithLimit,F as WithRules,V as __namedExportsOrder,A as default};