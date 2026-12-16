import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-Bwvn7AEw.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{n as i,r as a}from"./merge-props-Bc2q81IU.js";import{n as o,t as s}from"./button-Cj5VTrwq.js";import{n as c,t as l}from"./field-BaX21HYr.js";import{n as u,t as d}from"./checkbox-BSI0ZvAK.js";import{a as f,r as p}from"./index.esm-C1WtAdFP.js";import{n as m,t as h}from"./field-checkbox-Bw1pom6l.js";import{n as g,o as _,r as v,s as y,t as b}from"./form-DyibyQRc.js";var x,S;function C(){return(C=e((()=>{i(),u(),m(),_(),x=r(),S=({checkboxProps:e,...t})=>{let{field:n,rootProps:r,shellProps:i}=y(t),o={name:n.name,checked:n.value===!0,onCheckedChange:e=>n.onChange(e===!0),onBlur:n.onBlur,ref:n.ref};return(0,x.jsxs)(h,{...r,children:[(0,x.jsx)(d,{...a(o,e??{})}),(0,x.jsx)(v,{...i})]})},S.displayName=`FormCheckbox`})))()}var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K;function q(){return(q=e((()=>{n(),p(),C(),o(),c(),g(),w=r(),t(),{expect:T,fn:E,userEvent:D,waitFor:O,within:k}=__STORYBOOK_MODULE_TEST__,A={title:`Components/FormCheckbox`,component:S,tags:[`autodocs`],argTypes:{name:{control:!1},label:{control:`text`},description:{control:`text`},tooltip:{control:`text`},required:{control:`boolean`},optional:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`}},args:{name:`terms`,label:`I accept the carrier terms`,description:`The carrier reviews every request against them.`,required:!0,optional:!1,disabled:!1,readOnly:!1},parameters:{docs:{description:{component:"FormCheckbox is a complete checkbox field bound to one boolean\nreact-hook-form value: the box, its label, helper text and validation error,\nlaid out as in `FieldCheckbox` and wired through `useController`. It renders inside a\n`Form.Root` and needs only a `name`; `required`, `invalid` and the error\nreach the label, the box's `aria-*` attributes and the message with no\nids written by hand.\n\nIt covers the common case. For another layout, compose `useController` with\nthe `FieldCheckbox`, `Checkbox`, `Label` and `Field.*` primitives directly."}}}},j=[`!dev`,`!autodocs`,`!manifest`],M=E(),N=e=>{let t=f({defaultValues:{terms:!1}});return(0,w.jsxs)(b.Root,{methods:t,onSubmit:M,"aria-label":`Appointment request`,className:`flex max-w-120 flex-col items-start gap-7`,children:[(0,w.jsx)(S,{label:`I accept the carrier terms`,rules:{required:`Accept the terms to send the request.`},...e,name:`terms`}),(0,w.jsx)(s,{type:`submit`,children:`Send`})]})},P={render:e=>(0,w.jsx)(N,{...e})},F={tags:j,render:()=>(0,w.jsx)(N,{description:`The carrier reviews every request against them.`,required:!0}),play:async({canvasElement:e})=>{M.mockClear();let t=k(e),n=t.getByRole(`checkbox`,{name:`I accept the carrier terms`});await T(n).not.toBeChecked(),await T(n).toHaveAttribute(`aria-required`,`true`),await T(n).toHaveAccessibleDescription(`The carrier reviews every request against them.`),await T(t.queryByRole(`alert`)).toBeNull(),await D.click(t.getByRole(`button`,{name:`Send`})),await T(await t.findByRole(`alert`)).toHaveTextContent(`Accept the terms to send the request.`),await T(n).toHaveAttribute(`aria-invalid`,`true`),await T(n).toHaveFocus(),await T(M).not.toHaveBeenCalled(),await D.click(n),await T(n).toBeChecked(),await O(()=>T(t.queryByRole(`alert`)).toBeNull()),await T(n).not.toHaveAttribute(`aria-invalid`),await D.click(t.getByRole(`button`,{name:`Send`})),await O(()=>T(M).toHaveBeenCalledWith({terms:!0},T.anything()))}},I=()=>{let e=f({defaultValues:{notifications:{email:!0}}});return(0,w.jsxs)(b.Root,{methods:e,onSubmit:M,"aria-label":`Notifications`,className:`flex max-w-120 flex-col items-start gap-7`,children:[(0,w.jsxs)(l.Group,{children:[(0,w.jsx)(S,{name:`notifications.email`,label:`Email notifications`,description:`Get an email when a carrier returns a quote.`}),(0,w.jsx)(S,{name:`notifications.sms`,label:`Text messages`,tooltip:`Standard rates from your carrier apply.`,optional:!0})]}),(0,w.jsx)(s,{type:`submit`,children:`Save`})]})},L={render:()=>(0,w.jsx)(I,{}),play:async({canvasElement:e})=>{let t=k(e),n=t.getByRole(`checkbox`,{name:`Text messages (optional)`});await T(t.getByRole(`checkbox`,{name:`Email notifications`})).toBeChecked(),await T(n).not.toBeChecked(),await T(n).not.toHaveAttribute(`aria-required`),await T(t.getByRole(`button`,{name:`More information Text messages (optional)`}).closest(`label`)).toBeNull()}},R={tags:j,render:()=>(0,w.jsx)(I,{}),play:async({canvasElement:e})=>{M.mockClear();let t=k(e);await D.click(t.getByRole(`checkbox`,{name:`Email notifications`})),await D.click(t.getByRole(`checkbox`,{name:`Text messages (optional)`})),await D.click(t.getByRole(`button`,{name:`Save`})),await O(()=>T(M).toHaveBeenCalledWith({notifications:{email:!1,sms:!0}},T.anything()))}},z=()=>{let e=f({defaultValues:{instantAppointments:!0,paperlessBilling:!0}});return(0,w.jsxs)(b.Root,{methods:e,onSubmit:M,"aria-label":`Agency`,className:`flex max-w-120 flex-col items-start gap-7`,children:[(0,w.jsxs)(l.Group,{children:[(0,w.jsx)(S,{name:`instantAppointments`,label:`Instant appointments`,readOnly:!0}),(0,w.jsx)(S,{name:`paperlessBilling`,label:`Paperless billing`,disabled:!0})]}),(0,w.jsx)(s,{type:`submit`,children:`Save`})]})},B={render:()=>(0,w.jsx)(z,{}),play:async({canvasElement:e})=>{let t=k(e),n=t.getByRole(`checkbox`,{name:`Paperless billing`});await T(t.getByRole(`checkbox`,{name:`Instant appointments`})).toHaveAttribute(`aria-readonly`,`true`),await T(n).toBeDisabled(),await T(n.closest(`[data-slot=field]`)).toHaveAttribute(`data-disabled`)}},V={tags:j,render:()=>(0,w.jsx)(z,{}),play:async({canvasElement:e})=>{M.mockClear();let t=k(e),n=t.getByRole(`checkbox`,{name:`Instant appointments`});await D.click(n),await T(n).toBeChecked(),await D.click(t.getByRole(`button`,{name:`Save`})),await O(()=>T(M).toHaveBeenCalledWith({instantAppointments:!0,paperlessBilling:!0},T.anything()))}},H=E(),U=()=>{let e=f({defaultValues:{marketing:!1}});return(0,w.jsxs)(b.Root,{methods:e,"aria-label":`Preferences`,className:`flex max-w-120 flex-col gap-2`,children:[(0,w.jsx)(S,{name:`marketing`,label:`Product news`,description:`One email a month.`,checkboxProps:{"aria-describedby":`marketing-unsubscribe`,onCheckedChange:t=>H(e.getValues(`marketing`),t)}}),(0,w.jsx)(`p`,{id:`marketing-unsubscribe`,className:`text-sm text-text-input-placeholder`,children:`Unsubscribe from any email.`})]})},W={render:()=>(0,w.jsx)(U,{}),play:async({canvasElement:e})=>{let t=k(e);await T(t.getByRole(`checkbox`,{name:`Product news`})).toHaveAccessibleDescription(`One email a month. Unsubscribe from any email.`)}},G={tags:j,render:()=>(0,w.jsx)(U,{}),play:async({canvasElement:e})=>{H.mockClear();let t=k(e).getByRole(`checkbox`,{name:`Product news`});await D.click(t),await T(t).toBeChecked(),await T(H).toHaveBeenCalledTimes(1),await T(H).toHaveBeenLastCalledWith(!0,!0)}},K=[`Default`,`ValidatesOnSubmit`,`NestedAndEmpty`,`SubmitsNestedBooleans`,`DisabledAndReadOnly`,`SubmitsDisabledAndReadOnly`,`CheckboxProps`,`ChainsOnCheckedChange`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
	// The controls drive the field; the form owns the path, the value and the rule.
	render: args => <TermsForm {...args} />
}`,...P.parameters?.docs?.source},description:{story:"The field consumers write: a `name`, a `label` and the validation rule.\n`rules.required` fails while the box is clear, so sending with it clear\nrenders the error and marks the box invalid; checking it clears both and\n`true` reaches `onSubmit`.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => (
		<TermsForm description="The carrier reviews every request against them." required />
	),
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const box = canvas.getByRole('checkbox', { name: 'I accept the carrier terms' });

		await expect(box).not.toBeChecked();
		await expect(box).toHaveAttribute('aria-required', 'true');
		await expect(box).toHaveAccessibleDescription(
			'The carrier reviews every request against them.'
		);
		await expect(canvas.queryByRole('alert')).toBeNull();

		await userEvent.click(canvas.getByRole('button', { name: 'Send' }));

		await expect(await canvas.findByRole('alert')).toHaveTextContent(
			'Accept the terms to send the request.'
		);
		await expect(box).toHaveAttribute('aria-invalid', 'true');
		await expect(box).toHaveFocus();
		await expect(onSubmit).not.toHaveBeenCalled();

		await userEvent.click(box);

		await expect(box).toBeChecked();
		await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());
		await expect(box).not.toHaveAttribute('aria-invalid');

		await userEvent.click(canvas.getByRole('button', { name: 'Send' }));

		await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({ terms: true }, expect.anything()));
	}
}`,...F.parameters?.docs?.source},description:{story:"Sending with the box clear renders the error, marks the box invalid and\nfocuses it through react-hook-form's `ref`; checking it clears both and\n`true` reaches `onSubmit`.",...F.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
	render: () => <NotificationsForm />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const sms = canvas.getByRole('checkbox', { name: 'Text messages (optional)' });

		await expect(canvas.getByRole('checkbox', { name: 'Email notifications' })).toBeChecked();
		await expect(sms).not.toBeChecked();
		await expect(sms).not.toHaveAttribute('aria-required');
		await expect(
			canvas
				.getByRole('button', { name: 'More information Text messages (optional)' })
				.closest('label')
		).toBeNull();
	}
}`,...L.parameters?.docs?.source},description:{story:"`name` accepts nested paths typed against the form's values through the\ngeneric. A value the form has not set yet (`undefined`, or `null`) reads as\nunchecked, and the first click stores a boolean. `tooltip` is an info button beside\nthe label, a sibling of the `<label>`, so the accessible name stays the\nlabel text; `optional` appends a muted suffix to it.",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <NotificationsForm />,
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		await userEvent.click(canvas.getByRole('checkbox', { name: 'Email notifications' }));
		await userEvent.click(canvas.getByRole('checkbox', { name: 'Text messages (optional)' }));
		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith(
				{ notifications: { email: false, sms: true } },
				expect.anything()
			)
		);
	}
}`,...R.parameters?.docs?.source},description:{story:`Clicking both boxes submits booleans at their nested paths, the empty one included.`,...R.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
	render: () => <AgencyForm />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const paperless = canvas.getByRole('checkbox', { name: 'Paperless billing' });

		await expect(canvas.getByRole('checkbox', { name: 'Instant appointments' })).toHaveAttribute(
			'aria-readonly',
			'true'
		);
		await expect(paperless).toBeDisabled();
		await expect(paperless.closest('[data-slot=field]')).toHaveAttribute('data-disabled');
	}
}`,...B.parameters?.docs?.source},description:{story:"`disabled` disables the box and marks the field, and the value still\nreaches `onSubmit` — unlike react-hook-form's own `disabled` option, which\ndrops it. `readOnly` keeps the box focusable and announced, but a click\ndoes not toggle it.",...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <AgencyForm />,
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const instant = canvas.getByRole('checkbox', { name: 'Instant appointments' });

		await userEvent.click(instant);

		await expect(instant).toBeChecked();

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith(
				{ instantAppointments: true, paperlessBilling: true },
				expect.anything()
			)
		);
	}
}`,...V.parameters?.docs?.source},description:{story:`A click leaves the read-only box as it was, and both values are submitted.`,...V.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
	render: () => <MarketingForm />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(
			canvas.getByRole('checkbox', { name: 'Product news' })
		).toHaveAccessibleDescription('One email a month. Unsubscribe from any email.');
	}
}`,...W.parameters?.docs?.source},description:{story:"`checkboxProps` carries the box's own props — `aria-*`, `className`… — and\nits handlers. An `aria-describedby` joins the ids the field wires, and a\nconsumer `onCheckedChange` runs after react-hook-form's: by the time it\nfires, `getValues` already returns the new value.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <MarketingForm />,
	play: async ({ canvasElement }) => {
		onOwnCheckedChange.mockClear();
		const canvas = within(canvasElement);

		const box = canvas.getByRole('checkbox', { name: 'Product news' });

		await userEvent.click(box);

		await expect(box).toBeChecked();
		await expect(onOwnCheckedChange).toHaveBeenCalledTimes(1);
		await expect(onOwnCheckedChange).toHaveBeenLastCalledWith(true, true);
	}
}`,...G.parameters?.docs?.source},description:{story:"A consumer `onCheckedChange` runs after react-hook-form's, once the value is stored.",...G.parameters?.docs?.description}}}})))()}q();export{G as ChainsOnCheckedChange,W as CheckboxProps,P as Default,B as DisabledAndReadOnly,L as NestedAndEmpty,V as SubmitsDisabledAndReadOnly,R as SubmitsNestedBooleans,F as ValidatesOnSubmit,K as __namedExportsOrder,A as default};