import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{M as t,N,P}from"./iframe-okudRMUp.js";import{t as i}from"./jsx-runtime-CKGfaFLx.js";import{n,r}from"./merge-props-C3-0Z5JL.js";import{n as g,t as c}from"./button-d7mS2A2P.js";import{n as l,t as u}from"./field-text-Cl6tnaBc.js";import{a,r as f}from"./index.esm-DJiDhefp.js";import{a as p,n as m,o,s,t as _}from"./form-DXgEu7mZ.js";import{n as v,t as y}from"./input-date-CqlBJJZ_.js";var b,x,S;function C(){return(C=e((()=>{b=t(),n(),l(),o(),v(),x=i(),S=({inputProps:e,...t})=>{let{field:N,fieldState:P,rootProps:i,shellProps:n}=s(t),[g,c]=b.useState(0),[l,a]=b.useState(P.isTouched);P.isTouched!==l&&(a(P.isTouched),P.isTouched||c(e=>e+1));let f={name:N.name,value:N.value??null,onValueChange:e=>N.onChange(e??``),onBlur:N.onBlur,controlRef:N.ref};return x.jsx(u,{...i,children:x.jsx(p,{...n,wrapContent:!0,children:x.jsx(y,{...r(f,e??{})},g)})})},S.displayName=`FormDate`})))()}var w,T,E,D,O,k,A,j,M,d,h,F,I,L,R,z,B,V,H,U,W,G,K;function q(){return(q=e((()=>{N(),f(),C(),g(),m(),w=i(),P(),{expect:T,fn:E,userEvent:D,waitFor:O,within:k}=__STORYBOOK_MODULE_TEST__,A={parameters:{docs:{description:{component:"FormDate is a complete date field bound to one react-hook-form value: label,\n`InputDate`, helper text and validation error in the standard order, wired\nthrough `useController`. It renders inside a `Form.Root` and needs only a\n`name`. The form stores the date as `YYYY-MM-DD`, and `''` while it is\nunfinished."}}},title:`Components/FormDate`,component:S,tags:[`autodocs`],argTypes:{name:{control:!1},orientation:{control:!1},label:{control:`text`},description:{control:`text`},tooltip:{control:`text`},required:{control:`boolean`},optional:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`}},args:{name:`effectiveDate`,label:`Effective date`,description:`The day the policy starts.`,required:!0,optional:!1,disabled:!1,readOnly:!1}},j=[`!dev`,`!autodocs`,`!manifest`],M=E(),d=({effectiveDate:e=``,formLabel:t=`Policy`,mode:N,resettable:P,...i})=>{let n=a({defaultValues:{effectiveDate:e},mode:N});return w.jsxs(_.Root,{methods:n,onSubmit:M,"aria-label":t,className:`flex max-w-112 flex-col items-start gap-7`,children:[w.jsx(S,{label:`Effective date`,rules:{required:`Enter the effective date.`},...i,name:`effectiveDate`}),w.jsxs(`div`,{className:`flex gap-2`,children:[w.jsx(c,{type:`submit`,children:`Save`}),P&&w.jsxs(w.Fragment,{children:[w.jsx(c,{type:`button`,variant:`secondary`,onClick:()=>n.reset({effectiveDate:`2026-12-01`}),children:`Load saved date`}),w.jsx(c,{type:`button`,variant:`secondary`,onClick:()=>n.reset({effectiveDate:``}),children:`Start over`})]})]})]})},h=e=>{let[t,N,P]=k(e).getAllByRole(`spinbutton`);if(!t||!N||!P)throw Error(`FormDate renders three segments`);return[t,N,P]},F=async(e,t)=>{await D.click(h(e)[0]),await D.keyboard(t)},I={render:e=>w.jsx(d,{...e})},L={tags:j,render:()=>w.jsx(d,{}),play:async({canvasElement:e})=>{M.mockClear();let t=k(e),[N]=h(e);await D.click(t.getByRole(`button`,{name:`Save`})),await T(await t.findByRole(`alert`)).toHaveTextContent(`Enter the effective date.`),await T(N).toHaveAttribute(`aria-invalid`,`true`),await O(()=>T(N).toHaveFocus()),await T(M).not.toHaveBeenCalled(),await D.keyboard(`01152027`),await D.click(t.getByRole(`button`,{name:`Save`})),await O(()=>T(M).toHaveBeenCalledWith({effectiveDate:`2027-01-15`},T.anything())),await T(t.queryByRole(`alert`)).not.toBeInTheDocument()}},R={tags:j,render:()=>w.jsx(d,{effectiveDate:`2027-01-15`}),play:async({canvasElement:e})=>{M.mockClear();let t=k(e),[N,P,i]=h(e);await T(P).toHaveTextContent(`15`),await D.click(P),await D.keyboard(`{Backspace}{Backspace}`),await T(N).toHaveTextContent(`01`),await T(i).toHaveTextContent(`2027`),await D.click(t.getByRole(`button`,{name:`Save`})),await T(await t.findByRole(`alert`)).toHaveTextContent(`Enter the effective date.`),await T(M).not.toHaveBeenCalled()}},z={tags:j,render:()=>w.jsx(d,{resettable:!0}),play:async({canvasElement:e})=>{let t=k(e),[N,P,i]=h(e);await D.click(t.getByRole(`button`,{name:`Load saved date`})),await T(N).toHaveTextContent(`12`),await T(P).toHaveTextContent(`01`),await T(i).toHaveTextContent(`2026`),await D.click(t.getByRole(`button`,{name:`Start over`})),await T(N).toHaveTextContent(`mm`),await T(i).toHaveTextContent(`yyyy`)}},B={tags:j,render:()=>w.jsx(d,{resettable:!0}),play:async({canvasElement:e})=>{let t=k(e);await F(e,`0115`),await T(h(e)[1]).toHaveTextContent(`15`),await D.click(t.getByRole(`button`,{name:`Start over`})),await O(()=>T(h(e)[0]).toHaveTextContent(`mm`)),await T(h(e)[1]).toHaveTextContent(`dd`)}},V={tags:j,render:()=>w.jsx(d,{mode:`onBlur`}),play:async({canvasElement:e})=>{let t=k(e);await F(e,`01`),await D.tab(),await T(t.queryByRole(`alert`)).not.toBeInTheDocument(),await D.tab(),await D.tab(),await T(await t.findByRole(`alert`)).toHaveTextContent(`Enter the effective date.`)}},H={tags:j,render:()=>w.jsxs(`div`,{className:`flex flex-col gap-10`,children:[w.jsx(d,{disabled:!0,effectiveDate:`2027-01-15`,formLabel:`Disabled policy`}),w.jsx(d,{readOnly:!0,effectiveDate:`2027-03-09`,formLabel:`Read-only policy`})]}),play:async({canvasElement:e})=>{M.mockClear();let t=k(e),N=t.getByRole(`form`,{name:`Disabled policy`}),P=t.getByRole(`form`,{name:`Read-only policy`}),[i]=h(N);await T(i).toHaveAttribute(`aria-disabled`,`true`),await D.click(k(N).getByRole(`button`,{name:`Save`})),await O(()=>T(M).toHaveBeenLastCalledWith({effectiveDate:`2027-01-15`},T.anything()));let[n]=h(P);await D.click(n),await D.keyboard(`{ArrowUp}`),await T(n).toHaveTextContent(`03`),await D.click(k(P).getByRole(`button`,{name:`Save`})),await O(()=>T(M).toHaveBeenLastCalledWith({effectiveDate:`2027-03-09`},T.anything()))}},U=E(),W=E(),G={tags:j,render:()=>w.jsxs(w.Fragment,{children:[w.jsx(`p`,{id:`date-note`,children:`Dates before 2020 are not quoted.`}),w.jsx(d,{inputProps:{onValueChange:U,onBlur:W,"aria-describedby":`date-note`}})]}),play:async({canvasElement:e})=>{U.mockClear(),W.mockClear();let t=k(e).getByRole(`group`,{name:`Effective date`});await T(t).toHaveAccessibleDescription(/Dates before 2020 are not quoted\./),await F(e,`01152027`),await T(U).toHaveBeenLastCalledWith(`2027-01-15`),await D.tab(),await T(W).toHaveBeenCalledTimes(1)}},K=[`Default`,`ValidatesOnSubmit`,`UnfinishedIsEmpty`,`ResetShowsTheDate`,`ResetDropsAnUnfinishedDate`,`ValidatesOnLeave`,`SubmitsDisabledAndReadOnly`,`PropsChaining`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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