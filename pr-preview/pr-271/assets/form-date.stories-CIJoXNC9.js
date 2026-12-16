import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-C_6KyYbR.js";import{n,t as r}from"./runtime-Bwvn7AEw.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{n as a,r as o}from"./merge-props-BAUps5h1.js";import{n as s,t as c}from"./button-D1ptsSv8.js";import{n as l,t as u}from"./field-text-noRAUVUm.js";import{a as d,r as f}from"./index.esm-aNDqhFIe.js";import{a as p,n as m,o as h,s as g,t as _}from"./form-D0mwiInN.js";import{n as v,t as y}from"./input-date-BkL4Jc78.js";var b,x,S;function C(){return(C=e((()=>{b=t(),a(),l(),h(),v(),x=i(),S=({inputProps:e,...t})=>{let{field:n,fieldState:r,rootProps:i,shellProps:a}=g(t),[s,c]=(0,b.useState)(0),[l,d]=(0,b.useState)(r.isTouched);r.isTouched!==l&&(d(r.isTouched),r.isTouched||c(e=>e+1));let f={name:n.name,value:n.value??null,onValueChange:e=>n.onChange(e??``),onBlur:n.onBlur,controlRef:n.ref};return(0,x.jsx)(u,{...i,children:(0,x.jsx)(p,{...a,wrapContent:!0,children:(0,x.jsx)(y,{...o(f,e??{})},s)})})},S.displayName=`FormDate`})))()}var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K;function q(){return(q=e((()=>{r(),f(),C(),s(),m(),w=i(),n(),{expect:T,fn:E,userEvent:D,waitFor:O,within:k}=__STORYBOOK_MODULE_TEST__,A={title:`Components/FormDate`,component:S,tags:[`autodocs`],argTypes:{name:{control:!1},orientation:{control:!1},label:{control:`text`},description:{control:`text`},tooltip:{control:`text`},required:{control:`boolean`},optional:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`}},args:{name:`effectiveDate`,label:`Effective date`,description:`The day the policy starts.`,required:!0,optional:!1,disabled:!1,readOnly:!1},parameters:{docs:{description:{component:"FormDate is a complete date field bound to one react-hook-form value: label,\n`InputDate`, helper text and validation error in the standard order, wired\nthrough `useController`. It renders inside a `Form.Root` and needs only a\n`name`. The form stores the date as `YYYY-MM-DD`, and `''` while it is\nunfinished."}}}},j=[`!dev`,`!autodocs`,`!manifest`],M=E(),N=({effectiveDate:e=``,formLabel:t=`Policy`,mode:n,resettable:r,...i})=>{let a=d({defaultValues:{effectiveDate:e},mode:n});return(0,w.jsxs)(_.Root,{methods:a,onSubmit:M,"aria-label":t,className:`flex max-w-112 flex-col items-start gap-7`,children:[(0,w.jsx)(S,{label:`Effective date`,rules:{required:`Enter the effective date.`},...i,name:`effectiveDate`}),(0,w.jsxs)(`div`,{className:`flex gap-2`,children:[(0,w.jsx)(c,{type:`submit`,children:`Save`}),r&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(c,{type:`button`,variant:`secondary`,onClick:()=>a.reset({effectiveDate:`2026-12-01`}),children:`Load saved date`}),(0,w.jsx)(c,{type:`button`,variant:`secondary`,onClick:()=>a.reset({effectiveDate:``}),children:`Start over`})]})]})]})},P=e=>{let[t,n,r]=k(e).getAllByRole(`spinbutton`);if(!t||!n||!r)throw Error(`FormDate renders three segments`);return[t,n,r]},F=async(e,t)=>{await D.click(P(e)[0]),await D.keyboard(t)},I={render:e=>(0,w.jsx)(N,{...e})},L={tags:j,render:()=>(0,w.jsx)(N,{}),play:async({canvasElement:e})=>{M.mockClear();let t=k(e),[n]=P(e);await D.click(t.getByRole(`button`,{name:`Save`})),await T(await t.findByRole(`alert`)).toHaveTextContent(`Enter the effective date.`),await T(n).toHaveAttribute(`aria-invalid`,`true`),await O(()=>T(n).toHaveFocus()),await T(M).not.toHaveBeenCalled(),await D.keyboard(`01152027`),await D.click(t.getByRole(`button`,{name:`Save`})),await O(()=>T(M).toHaveBeenCalledWith({effectiveDate:`2027-01-15`},T.anything())),await T(t.queryByRole(`alert`)).not.toBeInTheDocument()}},R={tags:j,render:()=>(0,w.jsx)(N,{effectiveDate:`2027-01-15`}),play:async({canvasElement:e})=>{M.mockClear();let t=k(e),[n,r,i]=P(e);await T(r).toHaveTextContent(`15`),await D.click(r),await D.keyboard(`{Backspace}{Backspace}`),await T(n).toHaveTextContent(`01`),await T(i).toHaveTextContent(`2027`),await D.click(t.getByRole(`button`,{name:`Save`})),await T(await t.findByRole(`alert`)).toHaveTextContent(`Enter the effective date.`),await T(M).not.toHaveBeenCalled()}},z={tags:j,render:()=>(0,w.jsx)(N,{resettable:!0}),play:async({canvasElement:e})=>{let t=k(e),[n,r,i]=P(e);await D.click(t.getByRole(`button`,{name:`Load saved date`})),await T(n).toHaveTextContent(`12`),await T(r).toHaveTextContent(`01`),await T(i).toHaveTextContent(`2026`),await D.click(t.getByRole(`button`,{name:`Start over`})),await T(n).toHaveTextContent(`mm`),await T(i).toHaveTextContent(`yyyy`)}},B={tags:j,render:()=>(0,w.jsx)(N,{resettable:!0}),play:async({canvasElement:e})=>{let t=k(e);await F(e,`0115`),await T(P(e)[1]).toHaveTextContent(`15`),await D.click(t.getByRole(`button`,{name:`Start over`})),await O(()=>T(P(e)[0]).toHaveTextContent(`mm`)),await T(P(e)[1]).toHaveTextContent(`dd`)}},V={tags:j,render:()=>(0,w.jsx)(N,{mode:`onBlur`}),play:async({canvasElement:e})=>{let t=k(e);await F(e,`01`),await D.tab(),await T(t.queryByRole(`alert`)).not.toBeInTheDocument(),await D.tab(),await D.tab(),await T(await t.findByRole(`alert`)).toHaveTextContent(`Enter the effective date.`)}},H={tags:j,render:()=>(0,w.jsxs)(`div`,{className:`flex flex-col gap-10`,children:[(0,w.jsx)(N,{disabled:!0,effectiveDate:`2027-01-15`,formLabel:`Disabled policy`}),(0,w.jsx)(N,{readOnly:!0,effectiveDate:`2027-03-09`,formLabel:`Read-only policy`})]}),play:async({canvasElement:e})=>{M.mockClear();let t=k(e),n=t.getByRole(`form`,{name:`Disabled policy`}),r=t.getByRole(`form`,{name:`Read-only policy`}),[i]=P(n);await T(i).toHaveAttribute(`aria-disabled`,`true`),await D.click(k(n).getByRole(`button`,{name:`Save`})),await O(()=>T(M).toHaveBeenLastCalledWith({effectiveDate:`2027-01-15`},T.anything()));let[a]=P(r);await D.click(a),await D.keyboard(`{ArrowUp}`),await T(a).toHaveTextContent(`03`),await D.click(k(r).getByRole(`button`,{name:`Save`})),await O(()=>T(M).toHaveBeenLastCalledWith({effectiveDate:`2027-03-09`},T.anything()))}},U=E(),W=E(),G={tags:j,render:()=>(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(`p`,{id:`date-note`,children:`Dates before 2020 are not quoted.`}),(0,w.jsx)(N,{inputProps:{onValueChange:U,onBlur:W,"aria-describedby":`date-note`}})]}),play:async({canvasElement:e})=>{U.mockClear(),W.mockClear();let t=k(e).getByRole(`group`,{name:`Effective date`});await T(t).toHaveAccessibleDescription(/Dates before 2020 are not quoted\./),await F(e,`01152027`),await T(U).toHaveBeenLastCalledWith(`2027-01-15`),await D.tab(),await T(W).toHaveBeenCalledTimes(1)}},K=[`Default`,`ValidatesOnSubmit`,`UnfinishedIsEmpty`,`ResetShowsTheDate`,`ResetDropsAnUnfinishedDate`,`ValidatesOnLeave`,`SubmitsDisabledAndReadOnly`,`PropsChaining`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
	// The controls drive the field; the form owns the path, the value and the rule.
	render: args => <PolicyForm {...args} />
}`,...I.parameters?.docs?.source},description:{story:"The field consumers write: a `name`, a label and the validation rule. Saving\nwith no date shows the error; the form receives the date as `YYYY-MM-DD`.",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <PolicyForm />,
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);
		const [month] = segmentsIn(canvasElement);

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));
		await expect(await canvas.findByRole('alert')).toHaveTextContent('Enter the effective date.');
		await expect(month).toHaveAttribute('aria-invalid', 'true');
		await waitFor(() => expect(month).toHaveFocus());
		await expect(onSubmit).not.toHaveBeenCalled();

		await userEvent.keyboard('01152027');
		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));
		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ effectiveDate: '2027-01-15' }, expect.anything())
		);
		await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();
	}
}`,...L.parameters?.docs?.source},description:{story:"Saving with no date shows the error, marks the segments invalid and focuses\nthe month; a full date clears both, and `onSubmit` receives `YYYY-MM-DD`.",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <PolicyForm effectiveDate="2027-01-15" />,
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);
		const [month, day, year] = segmentsIn(canvasElement);

		await expect(day).toHaveTextContent('15');
		await userEvent.click(day);
		await userEvent.keyboard('{Backspace}{Backspace}');
		await expect(month).toHaveTextContent('01');
		await expect(year).toHaveTextContent('2027');

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));
		await expect(await canvas.findByRole('alert')).toHaveTextContent('Enter the effective date.');
		await expect(onSubmit).not.toHaveBeenCalled();
	}
}`,...R.parameters?.docs?.source},description:{story:"An unfinished date is no date: with a segment cleared the form holds `''`,\nso `rules.required` fails on it, while the other two segments keep what the\nuser typed.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <PolicyForm resettable />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const [month, day, year] = segmentsIn(canvasElement);

		await userEvent.click(canvas.getByRole('button', { name: 'Load saved date' }));
		await expect(month).toHaveTextContent('12');
		await expect(day).toHaveTextContent('01');
		await expect(year).toHaveTextContent('2026');

		await userEvent.click(canvas.getByRole('button', { name: 'Start over' }));
		await expect(month).toHaveTextContent('mm');
		await expect(year).toHaveTextContent('yyyy');
	}
}`,...z.parameters?.docs?.source},description:{story:"`reset` shows the date it writes in the three segments, and `''` empties them.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <PolicyForm resettable />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await typeDate(canvasElement, '0115');
		await expect(segmentsIn(canvasElement)[1]).toHaveTextContent('15');
		await userEvent.click(canvas.getByRole('button', { name: 'Start over' }));

		await waitFor(() => expect(segmentsIn(canvasElement)[0]).toHaveTextContent('mm'));
		await expect(segmentsIn(canvasElement)[1]).toHaveTextContent('dd');
	}
}`,...B.parameters?.docs?.source},description:{story:"Segments typed halfway leave the form value empty, so resetting to `''`\nchanges no value; the field still starts over, as a reset untouches it.",...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <PolicyForm mode="onBlur" />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await typeDate(canvasElement, '01');
		await userEvent.tab();
		await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();

		await userEvent.tab();
		await userEvent.tab();
		await expect(await canvas.findByRole('alert')).toHaveTextContent('Enter the effective date.');
	}
}`,...V.parameters?.docs?.source},description:{story:`A form that validates on blur validates once the focus leaves the field, not between segments.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => (
		<div className="flex flex-col gap-10">
			<PolicyForm disabled effectiveDate="2027-01-15" formLabel="Disabled policy" />
			<PolicyForm readOnly effectiveDate="2027-03-09" formLabel="Read-only policy" />
		</div>
	),
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);
		const disabledForm = canvas.getByRole('form', { name: 'Disabled policy' });
		const readOnlyForm = canvas.getByRole('form', { name: 'Read-only policy' });

		const [disabledMonth] = segmentsIn(disabledForm);
		await expect(disabledMonth).toHaveAttribute('aria-disabled', 'true');
		await userEvent.click(within(disabledForm).getByRole('button', { name: 'Save' }));
		await waitFor(() =>
			expect(onSubmit).toHaveBeenLastCalledWith({ effectiveDate: '2027-01-15' }, expect.anything())
		);

		const [readOnlyMonth] = segmentsIn(readOnlyForm);
		await userEvent.click(readOnlyMonth);
		await userEvent.keyboard('{ArrowUp}');
		await expect(readOnlyMonth).toHaveTextContent('03');
		await userEvent.click(within(readOnlyForm).getByRole('button', { name: 'Save' }));
		await waitFor(() =>
			expect(onSubmit).toHaveBeenLastCalledWith({ effectiveDate: '2027-03-09' }, expect.anything())
		);
	}
}`,...H.parameters?.docs?.source},description:{story:"A `disabled` or `readOnly` field keeps its date in the submitted data and\nskips its rules; neither can be edited.",...H.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => (
		<>
			<p id="date-note">Dates before 2020 are not quoted.</p>
			<PolicyForm inputProps={{ onValueChange, onBlur, 'aria-describedby': 'date-note' }} />
		</>
	),
	play: async ({ canvasElement }) => {
		onValueChange.mockClear();
		onBlur.mockClear();
		const canvas = within(canvasElement);
		const group = canvas.getByRole('group', { name: 'Effective date' });

		await expect(group).toHaveAccessibleDescription(/Dates before 2020 are not quoted\\./);
		await typeDate(canvasElement, '01152027');
		await expect(onValueChange).toHaveBeenLastCalledWith('2027-01-15');
		await userEvent.tab();
		await expect(onBlur).toHaveBeenCalledTimes(1);
	}
}`,...G.parameters?.docs?.source},description:{story:"Handlers passed through `inputProps` run after react-hook-form's, and the\ngroup's `aria-describedby` ids join the ones the field wires.",...G.parameters?.docs?.description}}}})))()}q();export{I as Default,G as PropsChaining,B as ResetDropsAnUnfinishedDate,z as ResetShowsTheDate,H as SubmitsDisabledAndReadOnly,R as UnfinishedIsEmpty,V as ValidatesOnLeave,L as ValidatesOnSubmit,K as __namedExportsOrder,A as default};