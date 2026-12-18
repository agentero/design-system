import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-glbVCfgk.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,r as a}from"./merge-props-Dh2-a61V.js";import{n as o,t as s}from"./button-BMHkWvRM.js";import{n as c,t as l}from"./field-BLTdfy3c.js";import{a as u,r as d}from"./index.esm-B2JctnGY.js";import{n as f,t as p}from"./switch-IflATdje.js";import{n as m,t as h}from"./field-switch-B2c9l49N.js";import{n as g,o as _,r as v,s as y,t as b}from"./form-DVbe6Hxl.js";var x,S;function C(){return(C=e((()=>{i(),m(),_(),f(),x=r(),S=({switchProps:e,switchPosition:t=`end`,...n})=>{let{field:r,rootProps:i,shellProps:o}=y(n),s={name:r.name,checked:r.value===!0,onCheckedChange:r.onChange,onBlur:r.onBlur,ref:r.ref},c=(0,x.jsx)(p,{...a(s,e??{})}),l=t===`start`&&i.orientation!==`vertical`;return(0,x.jsxs)(h,{...i,children:[l&&c,(0,x.jsx)(v,{...o}),!l&&c]})},S.displayName=`FormSwitch`})))()}var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J;function Y(){return(Y=e((()=>{n(),d(),C(),o(),c(),g(),w=r(),t(),{expect:T,fn:E,userEvent:D,waitFor:O,within:k}=__STORYBOOK_MODULE_TEST__,A={parameters:{docs:{description:{component:"FormSwitch is a complete on/off field bound to one boolean react-hook-form\nvalue: label, `Switch`, helper text and validation error, laid out as in\n`FieldSwitch` and wired through `useController`. It renders inside a\n`Form.Root` and needs only a `name`; `required`, `invalid` and the error\nreach the label, the toggle's `aria-*` attributes and the message with no\nids written by hand.\n\nIt covers the common case. For another layout, compose `useController` with\nthe `FieldSwitch`, `Label`, `Switch` and `Field.*` primitives directly."}}},title:`Components/FormSwitch`,component:S,tags:[`autodocs`],argTypes:{name:{control:!1},label:{control:`text`},description:{control:`text`},tooltip:{control:`text`},orientation:{control:`radio`,options:[`horizontal`,`vertical`]},switchPosition:{control:`radio`,options:[`end`,`start`]},required:{control:`boolean`},optional:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`}},args:{name:`terms`,label:`I accept the carrier terms`,description:`The carrier reviews every request against them.`,orientation:`horizontal`,switchPosition:`end`,required:!0,optional:!1,disabled:!1,readOnly:!1}},j=[`!dev`,`!autodocs`,`!manifest`],M=E(),N=e=>{let t=u({defaultValues:{terms:!1}});return(0,w.jsxs)(b.Root,{methods:t,onSubmit:M,"aria-label":`Appointment request`,className:`flex max-w-120 flex-col items-start gap-7`,children:[(0,w.jsx)(S,{label:`I accept the carrier terms`,rules:{required:`Accept the terms to send the request.`},...e,name:`terms`}),(0,w.jsx)(s,{type:`submit`,children:`Send`})]})},P={render:e=>(0,w.jsx)(N,{...e})},F={tags:j,render:()=>(0,w.jsx)(N,{description:`The carrier reviews every request against them.`,required:!0}),play:async({canvasElement:e})=>{M.mockClear();let t=k(e),n=t.getByRole(`switch`,{name:`I accept the carrier terms`});await T(n).not.toBeChecked(),await T(n).toHaveAttribute(`aria-required`,`true`),await T(n).toHaveAccessibleDescription(`The carrier reviews every request against them.`),await T(t.queryByRole(`alert`)).toBeNull(),await D.click(t.getByRole(`button`,{name:`Send`})),await T(await t.findByRole(`alert`)).toHaveTextContent(`Accept the terms to send the request.`),await T(n).toHaveAttribute(`aria-invalid`,`true`),await T(n).toHaveFocus(),await T(M).not.toHaveBeenCalled(),await D.click(n),await T(n).toBeChecked(),await O(()=>T(t.queryByRole(`alert`)).toBeNull()),await T(n).not.toHaveAttribute(`aria-invalid`),await D.click(t.getByRole(`button`,{name:`Send`})),await O(()=>T(M).toHaveBeenCalledWith({terms:!0},T.anything()))}},I=()=>{let e=u({defaultValues:{notifications:{email:!0}}});return(0,w.jsxs)(b.Root,{methods:e,onSubmit:M,"aria-label":`Notifications`,className:`flex max-w-120 flex-col items-start gap-7`,children:[(0,w.jsxs)(l.Group,{children:[(0,w.jsx)(S,{name:`notifications.email`,label:`Email notifications`,description:`Get an email when a carrier returns a quote.`}),(0,w.jsx)(S,{name:`notifications.sms`,label:`Text messages`,tooltip:`Standard rates from your carrier apply.`,optional:!0})]}),(0,w.jsx)(s,{type:`submit`,children:`Save`})]})},L={render:()=>(0,w.jsx)(I,{}),play:async({canvasElement:e})=>{let t=k(e),n=t.getByRole(`switch`,{name:`Text messages (optional)`});await T(t.getByRole(`switch`,{name:`Email notifications`})).toBeChecked(),await T(n).not.toBeChecked(),await T(n).not.toHaveAttribute(`aria-required`),await T(t.getByRole(`button`,{name:`More information Text messages (optional)`}).closest(`label`)).toBeNull()}},R={tags:j,render:()=>(0,w.jsx)(I,{}),play:async({canvasElement:e})=>{M.mockClear();let t=k(e);await D.click(t.getByRole(`switch`,{name:`Email notifications`})),await D.click(t.getByRole(`switch`,{name:`Text messages (optional)`})),await D.click(t.getByRole(`button`,{name:`Save`})),await O(()=>T(M).toHaveBeenCalledWith({notifications:{email:!1,sms:!0}},T.anything()))}},z={render:()=>{let e=u({defaultValues:{paperlessBilling:!1}});return(0,w.jsx)(b.Root,{methods:e,"aria-label":`Billing`,className:`max-w-120`,children:(0,w.jsx)(S,{name:`paperlessBilling`,label:`Paperless billing`,description:`Invoices arrive by email only.`,switchPosition:`start`})})},play:async({canvasElement:e})=>{let t=k(e).getByRole(`switch`,{name:`Paperless billing`});await T(t.closest(`[data-slot=field]`).firstElementChild).toBe(t),await T(t).toHaveAccessibleDescription(`Invoices arrive by email only.`)}},B={render:()=>{let e=u({defaultValues:{skipLicenseCheck:!1}});return(0,w.jsx)(b.Root,{methods:e,"aria-label":`Qualification`,className:`max-w-120`,children:(0,w.jsx)(S,{name:`skipLicenseCheck`,label:`Skip the one-year license check`,description:`Only for agencies the carrier has approved by hand.`,orientation:`vertical`})})},play:async({canvasElement:e})=>{let t=k(e),n=t.getByRole(`switch`,{name:`Skip the one-year license check`}),r=t.getByText(`Only for agencies the carrier has approved by hand.`);await T(n.closest(`[data-slot=field]`)).toHaveAttribute(`data-orientation`,`vertical`),await T(n.getBoundingClientRect().top).toBeGreaterThanOrEqual(r.getBoundingClientRect().bottom)}},V=()=>{let e=u({defaultValues:{instantAppointments:!0,paperlessBilling:!0}});return(0,w.jsxs)(b.Root,{methods:e,onSubmit:M,"aria-label":`Agency`,className:`flex max-w-120 flex-col items-start gap-7`,children:[(0,w.jsxs)(l.Group,{children:[(0,w.jsx)(S,{name:`instantAppointments`,label:`Instant appointments`,readOnly:!0}),(0,w.jsx)(S,{name:`paperlessBilling`,label:`Paperless billing`,disabled:!0})]}),(0,w.jsx)(s,{type:`submit`,children:`Save`})]})},H={render:()=>(0,w.jsx)(V,{}),play:async({canvasElement:e})=>{let t=k(e),n=t.getByRole(`switch`,{name:`Paperless billing`});await T(t.getByRole(`switch`,{name:`Instant appointments`})).toHaveAttribute(`aria-readonly`,`true`),await T(n).toBeDisabled(),await T(n.closest(`[data-slot=field]`)).toHaveAttribute(`data-disabled`)}},U={tags:j,render:()=>(0,w.jsx)(V,{}),play:async({canvasElement:e})=>{M.mockClear();let t=k(e),n=t.getByRole(`switch`,{name:`Instant appointments`});await D.click(n),await T(n).toBeChecked(),await D.click(t.getByRole(`button`,{name:`Save`})),await O(()=>T(M).toHaveBeenCalledWith({instantAppointments:!0,paperlessBilling:!0},T.anything()))}},W=E(),G=()=>{let e=u({defaultValues:{marketing:!1}});return(0,w.jsxs)(b.Root,{methods:e,"aria-label":`Preferences`,className:`flex max-w-120 flex-col gap-2`,children:[(0,w.jsx)(S,{name:`marketing`,label:`Product news`,description:`One email a month.`,switchProps:{"aria-describedby":`marketing-unsubscribe`,onCheckedChange:t=>W(e.getValues(`marketing`),t)}}),(0,w.jsx)(`p`,{id:`marketing-unsubscribe`,className:`text-sm text-text-input-placeholder`,children:`Unsubscribe from any email.`})]})},K={render:()=>(0,w.jsx)(G,{}),play:async({canvasElement:e})=>{let t=k(e);await T(t.getByRole(`switch`,{name:`Product news`})).toHaveAccessibleDescription(`One email a month. Unsubscribe from any email.`)}},q={tags:j,render:()=>(0,w.jsx)(G,{}),play:async({canvasElement:e})=>{W.mockClear();let t=k(e).getByRole(`switch`,{name:`Product news`});await D.click(t),await T(t).toBeChecked(),await T(W).toHaveBeenCalledTimes(1),await T(W).toHaveBeenLastCalledWith(!0,!0)}},J=[`Default`,`ValidatesOnSubmit`,`NestedAndEmpty`,`SubmitsNestedBooleans`,`SwitchFirst`,`Vertical`,`DisabledAndReadOnly`,`SubmitsDisabledAndReadOnly`,`SwitchProps`,`ChainsOnCheckedChange`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
	// The controls drive the field; the form owns the path, the value and the rule.
	render: args => <TermsForm {...args} />
}`,...P.parameters?.docs?.source},description:{story:"The field consumers write: a `name`, a `label` and the validation rule.\n`rules.required` fails while the toggle is off, so sending with it off\nrenders the error and marks the toggle invalid; turning it on clears both\nand `true` reaches `onSubmit`.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => (
		<TermsForm description="The carrier reviews every request against them." required />
	),
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const toggle = canvas.getByRole('switch', { name: 'I accept the carrier terms' });

		await expect(toggle).not.toBeChecked();
		await expect(toggle).toHaveAttribute('aria-required', 'true');
		await expect(toggle).toHaveAccessibleDescription(
			'The carrier reviews every request against them.'
		);
		await expect(canvas.queryByRole('alert')).toBeNull();

		await userEvent.click(canvas.getByRole('button', { name: 'Send' }));

		await expect(await canvas.findByRole('alert')).toHaveTextContent(
			'Accept the terms to send the request.'
		);
		await expect(toggle).toHaveAttribute('aria-invalid', 'true');
		await expect(toggle).toHaveFocus();
		await expect(onSubmit).not.toHaveBeenCalled();

		await userEvent.click(toggle);

		await expect(toggle).toBeChecked();
		await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());
		await expect(toggle).not.toHaveAttribute('aria-invalid');

		await userEvent.click(canvas.getByRole('button', { name: 'Send' }));

		await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({ terms: true }, expect.anything()));
	}
}`,...F.parameters?.docs?.source},description:{story:"Sending with the toggle off renders the error, marks the toggle invalid and\nfocuses it through react-hook-form's `ref`; turning it on clears both and\n`true` reaches `onSubmit`.",...F.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
	render: () => <NotificationsForm />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const sms = canvas.getByRole('switch', { name: 'Text messages (optional)' });

		await expect(canvas.getByRole('switch', { name: 'Email notifications' })).toBeChecked();
		await expect(sms).not.toBeChecked();
		await expect(sms).not.toHaveAttribute('aria-required');
		await expect(
			canvas
				.getByRole('button', { name: 'More information Text messages (optional)' })
				.closest('label')
		).toBeNull();
	}
}`,...L.parameters?.docs?.source},description:{story:"`name` accepts nested paths typed against the form's values through the\ngeneric. A value the form has not set yet (`undefined`, or `null`) reads as\noff, and the first flip stores a boolean. `tooltip` is an info button beside\nthe label, a sibling of the `<label>`, so the accessible name stays the\nlabel text; `optional` appends a muted suffix to it.",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <NotificationsForm />,
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		await userEvent.click(canvas.getByRole('switch', { name: 'Email notifications' }));
		await userEvent.click(canvas.getByRole('switch', { name: 'Text messages (optional)' }));
		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith(
				{ notifications: { email: false, sms: true } },
				expect.anything()
			)
		);
	}
}`,...R.parameters?.docs?.source},description:{story:`Flipping both toggles submits booleans at their nested paths, the empty one included.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<BillingValues>({ defaultValues: { paperlessBilling: false } });

		return (
			<Form.Root methods={methods} aria-label="Billing" className="max-w-120">
				<FormSwitch
					name="paperlessBilling"
					label="Paperless billing"
					description="Invoices arrive by email only."
					switchPosition="start"
				/>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const toggle = canvas.getByRole('switch', { name: 'Paperless billing' });

		// The spacing is \`FieldSwitch\`'s; what \`switchPosition\` changes is the order.
		await expect(toggle.closest('[data-slot=field]')!.firstElementChild).toBe(toggle);
		await expect(toggle).toHaveAccessibleDescription('Invoices arrive by email only.');
	}
}`,...z.parameters?.docs?.source},description:{story:'`switchPosition="start"` puts the toggle before the label and its\ndescription, the same row in the other order.',...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
	render: () => {
		const methods = useForm<LicenseValues>({ defaultValues: { skipLicenseCheck: false } });

		return (
			<Form.Root methods={methods} aria-label="Qualification" className="max-w-120">
				<FormSwitch
					name="skipLicenseCheck"
					label="Skip the one-year license check"
					description="Only for agencies the carrier has approved by hand."
					orientation="vertical"
				/>
			</Form.Root>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const toggle = canvas.getByRole('switch', { name: 'Skip the one-year license check' });
		const description = canvas.getByText('Only for agencies the carrier has approved by hand.');

		await expect(toggle.closest('[data-slot=field]')).toHaveAttribute(
			'data-orientation',
			'vertical'
		);
		await expect(toggle.getBoundingClientRect().top).toBeGreaterThanOrEqual(
			description.getBoundingClientRect().bottom
		);
	}
}`,...B.parameters?.docs?.source},description:{story:`\`orientation="vertical"\` stacks the toggle under the label, its
description and its error, for a switch in a form column next to other
fields.`,...B.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
	render: () => <AgencyForm />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const paperless = canvas.getByRole('switch', { name: 'Paperless billing' });

		await expect(canvas.getByRole('switch', { name: 'Instant appointments' })).toHaveAttribute(
			'aria-readonly',
			'true'
		);
		await expect(paperless).toBeDisabled();
		await expect(paperless.closest('[data-slot=field]')).toHaveAttribute('data-disabled');
	}
}`,...H.parameters?.docs?.source},description:{story:"`disabled` disables the toggle and marks the field, and the value still\nreaches `onSubmit` — unlike react-hook-form's own `disabled` option, which\ndrops it. `readOnly` keeps the toggle focusable and announced, but a click\ndoes not flip it.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <AgencyForm />,
	play: async ({ canvasElement }) => {
		onSubmit.mockClear();
		const canvas = within(canvasElement);

		const instant = canvas.getByRole('switch', { name: 'Instant appointments' });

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
}`,...U.parameters?.docs?.source},description:{story:`A click leaves the read-only toggle as it was, and both values are submitted.`,...U.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
	render: () => <MarketingForm />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByRole('switch', { name: 'Product news' })).toHaveAccessibleDescription(
			'One email a month. Unsubscribe from any email.'
		);
	}
}`,...K.parameters?.docs?.source},description:{story:"`switchProps` carries the toggle's own props — `aria-*`, `className`… — and\nits handlers. An `aria-describedby` joins the ids the field wires, and a\nconsumer `onCheckedChange` runs after react-hook-form's: by the time it\nfires, `getValues` already returns the new value.",...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: () => <MarketingForm />,
	play: async ({ canvasElement }) => {
		onOwnCheckedChange.mockClear();
		const canvas = within(canvasElement);

		const toggle = canvas.getByRole('switch', { name: 'Product news' });

		await userEvent.click(toggle);

		await expect(toggle).toBeChecked();
		await expect(onOwnCheckedChange).toHaveBeenCalledTimes(1);
		await expect(onOwnCheckedChange).toHaveBeenLastCalledWith(true, true);
	}
}`,...q.parameters?.docs?.source},description:{story:"A consumer `onCheckedChange` runs after react-hook-form's, once the value is stored.",...q.parameters?.docs?.description}}}})))()}Y();export{q as ChainsOnCheckedChange,P as Default,H as DisabledAndReadOnly,L as NestedAndEmpty,U as SubmitsDisabledAndReadOnly,R as SubmitsNestedBooleans,z as SwitchFirst,K as SwitchProps,F as ValidatesOnSubmit,B as Vertical,J as __namedExportsOrder,A as default};