import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{n,r}from"./merge-props-CuI54S03.js";import{n as i,t as a}from"./button-Bh9deMYS.js";import{n as o,t as s}from"./field-VDJsY5iy.js";import{a as c,r as l}from"./index.esm-DdfFaTFS.js";import{i as u,n as d,o as f,s as p,t as m}from"./form-C5MGGWR_.js";import{i as h,n as g,r as _,t as v}from"./radio-group-CtTpo9O5.js";var y,b;function x(){return(x=e((()=>{n(),o(),f(),h(),y=t(),b=({children:e,radioGroupProps:t,...n})=>{let{field:i,rootProps:a,shellProps:o}=p(n),c={name:i.name,value:i.value??null,onValueChange:i.onChange,onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||i.onBlur()},controlRef:i.ref};return(0,y.jsx)(s.Root,{...a,children:(0,y.jsx)(u,{...o,children:(0,y.jsx)(_,{...r(c,t??{}),children:e})})})},b.displayName=`FormRadioGroup`;try{b.displayName=`FormRadioGroup`,b.__docgenInfo={description:"A complete radio group field bound to one react-hook-form value: a title,\nits helper text, the options passed as children and the validation error,\nwired through `useController`. It renders inside a `Form.Root`, which\nprovides the form, and needs only a `name`, which on a typed form must point\nat a string (`FormRadioGroupPath`). The `required`, `invalid` and error\nstates reach the title, the group's `aria-*` attributes and the message with\nno ids written by hand.\n\nThe title names the group through `aria-labelledby`: it is not a `<label>`,\nwhich names a single control. Its description sits under it and the error\nunder the options. The options stack by default; pass\n`radioGroupProps={{ orientation: 'horizontal' }}` for a few short ones side\nby side.\n\nThe form stores the picked option's `value`. An empty value (`undefined`,\n`null`) leaves every option unselected, and `rules.required` fails on it, so\nit is how a pick the user must make is validated. `''` can be an option's\nvalue, for a choice such as \"None\", but `rules.required` reads it as empty\ntoo: a required group with that option validates through `rules.validate`.\nA form validating on blur\nvalidates the group when the focus leaves it, not when the arrow keys move\nit from one option to the next.\n\nUse it for a pick from a handful of options that should all stay visible.\nFor a long list, use a select or a combobox; for several values, a checkbox\ngroup. For another layout, compose the primitives yourself: `useController`\nwith `Field.Root`, a title the group points at, `RadioGroup` (`field.ref` as\nits `controlRef`), `Field.Description` and `Field.Error`.\n\nErrors come from `useController`'s per-field state, never from\n`formState.errors`, so the message stays fresh under the React Compiler.",displayName:`FormRadioGroup`,filePath:`/home/runner/work/design-system/design-system/src/form-radio-group/form-radio-group.tsx`,methods:[],props:{disabled:{defaultValue:null,declarations:[{fileName:`design-system/src/field/field.tsx`,name:`TypeLiteral`},{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Disables the control through its context and sets `data-disabled` on the root.\nDisables the control and marks the field. Unlike react-hook-form's own\n`disabled` option, the value stays in the submitted data: disabling a\nfield is a presentation decision, not a change to the form's values.",name:`disabled`,required:!1,tags:{},type:{name:`boolean`}},required:{defaultValue:null,declarations:[{fileName:`design-system/src/field/field.tsx`,name:`TypeLiteral`},{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Single source of truth for a required field: the `Label` shows its\nasterisk and the control receives `required`, both through context.\nMarks the field required: an asterisk on the label and the native\n`required` attribute on the control, which assistive technology\nannounces. It does not validate — pair it with `rules.required` or a\nresolver — and it never triggers the browser bubble, since `Form.Root`\nrenders `noValidate`.",name:`required`,required:!1,tags:{},type:{name:`boolean`}},readOnly:{defaultValue:null,declarations:[{fileName:`design-system/src/field/field.tsx`,name:`TypeLiteral`}],description:"Makes the control read-only through its context (focusable and copyable,\nnot editable, still submitted) and sets `data-readonly` on the root.",name:`readOnly`,required:!1,tags:{},type:{name:`boolean`}},name:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Path of the value in the form, nested paths included (`'agency.npn'`).\nType it against the form's values by passing their type as the\ncomponent's first generic, or by passing `control`: the path must then\nexist and hold a value of the field's type.",name:`name`,required:!0,tags:{},type:{name:`string`}},control:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"The form's `control`, from `useForm()`. Defaults to the one the\nsurrounding `Form.Root` provides; pass it explicitly to get `name`\ninference without writing the generic, or when the field renders outside\na `Form.Root`. A `control` whose resolver transforms the values is\naccepted as is.",name:`control`,required:!1,tags:{},type:{name:`Control<TFieldValues, any, TTransformedValues>`}},rules:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"react-hook-form validation rules for this field (`required`, `pattern`,\n`validate`…), same as `register`'s. They only validate: `rules.required`\ndoes not mark the field `required` — that is a separate, visible decision.",name:`rules`,required:!1,tags:{},type:{name:`Omit<RegisterOptions<TFieldValues, TName>, "disabled" | "valueAsNumber" | "valueAsDate" | "setValueAs">`}},shouldUnregister:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Drops the value from the form when the field unmounts, react-hook-form's\n`shouldUnregister`. Defaults to `false`: a field revealed by another one\nkeeps its value while hidden.",name:`shouldUnregister`,required:!1,tags:{},type:{name:`boolean`}},label:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:`The caption, rendered as the field's label. Text in almost every case.`,name:`label`,required:!0,tags:{},type:{name:`ReactNode`}},description:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Helper text announced through the control's `aria-describedby`: under the\ncontrol and above the error in most fields, under the title in a group\nfield. Use it for guidance the user needs before filling the field; put\ndetails worth a click in `tooltip` instead.",name:`description`,required:!1,tags:{},type:{name:`ReactNode`}},tooltip:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:`Content of an info tooltip rendered beside the label, for details that
would clutter the description. The trigger is a sibling of the label, so
the field's accessible name stays the label text.`,name:`tooltip`,required:!1,tags:{},type:{name:`ReactNode`}},tooltipSide:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Preferred side of the tooltip. Defaults to `'top'`.",name:`tooltipSide`,required:!1,tags:{},type:{name:`enum`,raw:`"top" | "right" | "bottom" | "left"`,value:[{value:`"top"`},{value:`"right"`},{value:`"bottom"`},{value:`"left"`}]}},optional:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:'Appends a muted " (optional)" to the label. The forms mark optional fields\nrather than required ones; ignored when `required` is set.',name:`optional`,required:!1,tags:{},type:{name:`boolean`}},children:{defaultValue:null,declarations:[{fileName:`design-system/src/form-radio-group/form-radio-group.tsx`,name:`TypeLiteral`}],description:"The options: one `RadioGroup.Item` each.",name:`children`,required:!0,tags:{},type:{name:`ReactNode`}},radioGroupProps:{defaultValue:null,declarations:[{fileName:`design-system/src/form-radio-group/form-radio-group.tsx`,name:`TypeLiteral`}],description:"Everything else the `RadioGroup.Root` should receive, `orientation` included.",name:`radioGroupProps`,required:!1,tags:{},type:{name:`FormRadioGroupRootProps`}}},tags:{summary:`Title, RadioGroup, description and error bound to one react-hook-form field`,example:`<FormRadioGroup
  name="plan"
  label="Payment plan"
  required
  rules={{ required: 'Choose a payment plan.' }}>
  <RadioGroup.Item value="monthly">Monthly</RadioGroup.Item>
  <RadioGroup.Item value="annual">Annual</RadioGroup.Item>
</FormRadioGroup>`}}}catch{}})))()}var S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{l(),x(),i(),o(),d(),g(),S=t(),{expect:C,fn:w,userEvent:T,waitFor:E,within:D}=__STORYBOOK_MODULE_TEST__,O={title:`Components/FormRadioGroup`,component:b,tags:[`autodocs`],argTypes:{name:{control:!1},children:{control:!1},label:{control:`text`},description:{control:`text`},tooltip:{control:`text`},required:{control:`boolean`},optional:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`}},args:{name:`plan`,label:`Payment plan`,required:!0,optional:!1,disabled:!1,readOnly:!1,children:null},parameters:{docs:{description:{component:"FormRadioGroup is a complete radio group field bound to one react-hook-form\nvalue: a title, its helper text, the options and the validation error,\nwired through `useController`. It renders inside a `Form.Root`, needs only a\n`name`, and takes the options as children (`RadioGroup.Item`). The form\nstores the picked option's `value`; an empty value leaves every option\nunselected."}}}},k=[`!dev`,`!autodocs`,`!manifest`],A=w(),j=(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(v.Item,{value:`monthly`,children:`Monthly`}),(0,S.jsx)(v.Item,{value:`quarterly`,children:`Quarterly`}),(0,S.jsx)(v.Item,{value:`annual`,children:`Annual`})]}),M={render:e=>{let t=c({defaultValues:{plan:null}});return(0,S.jsxs)(m.Root,{methods:t,onSubmit:A,"aria-label":`Policy`,className:`flex max-w-112 flex-col items-start gap-7`,children:[(0,S.jsx)(b,{rules:{required:`Choose a payment plan.`},...e,name:`plan`,children:j}),(0,S.jsx)(a,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{A.mockClear();let t=D(e),n=t.getByRole(`radiogroup`,{name:`Payment plan`}),r=t.getByRole(`button`,{name:`Save`});await C(n).toHaveAttribute(`aria-required`,`true`),await T.click(r),await C(await t.findByRole(`alert`)).toHaveTextContent(`Choose a payment plan.`),await C(n).toHaveAttribute(`aria-invalid`,`true`),await C(n).toHaveAccessibleDescription(`Choose a payment plan.`),await C(A).not.toHaveBeenCalled(),await T.click(t.getByRole(`radio`,{name:`Annual`})),await E(()=>C(t.queryByRole(`alert`)).not.toBeInTheDocument()),await T.click(r),await E(()=>C(A).toHaveBeenCalledWith({plan:`annual`},C.anything()))}},N={render:()=>{let e=c();return(0,S.jsxs)(m.Root,{methods:e,onSubmit:A,"aria-label":`Billing`,className:`flex max-w-112 flex-col items-start gap-7`,children:[(0,S.jsxs)(b,{name:`payer`,label:`Who pays the premium`,optional:!0,description:`Leave it empty when the mortgage company pays.`,tooltip:`The payer receives the renewal notices.`,radioGroupProps:{orientation:`horizontal`},children:[(0,S.jsx)(v.Item,{value:`insured`,children:`Insured`}),(0,S.jsx)(v.Item,{value:`agency`,children:`Agency`})]}),(0,S.jsx)(a,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{A.mockClear();let t=D(e),n=t.getByRole(`radiogroup`,{name:`Who pays the premium (optional)`});await C(n).toHaveAttribute(`aria-orientation`,`horizontal`),await C(n).toHaveAccessibleDescription(`Leave it empty when the mortgage company pays.`),await T.click(t.getByRole(`button`,{name:`Save`})),await E(()=>C(A).toHaveBeenCalledWith({payer:void 0},C.anything()))}},P={render:()=>{let e=c({defaultValues:{plan:`monthly`}});return(0,S.jsxs)(m.Root,{methods:e,onSubmit:A,"aria-label":`Policy`,className:`flex max-w-112 flex-col items-start gap-7`,children:[(0,S.jsx)(b,{name:`plan`,label:`Payment plan`,children:j}),(0,S.jsxs)(`div`,{className:`flex gap-2`,children:[(0,S.jsx)(a,{type:`button`,onClick:()=>e.reset({plan:`annual`}),children:`Load saved plan`}),(0,S.jsx)(a,{type:`button`,variant:`secondary`,onClick:()=>e.reset({plan:null}),children:`Clear`})]})]})},play:async({canvasElement:e})=>{let t=D(e);await C(t.getByRole(`radio`,{name:`Monthly`})).toBeChecked(),await T.click(t.getByRole(`button`,{name:`Load saved plan`})),await E(()=>C(t.getByRole(`radio`,{name:`Annual`})).toBeChecked()),await T.click(t.getByRole(`button`,{name:`Clear`})),await E(()=>C(t.queryByRole(`radio`,{checked:!0})).not.toBeInTheDocument())}},F={render:()=>{let e=c({defaultValues:{plan:`annual`,term:`12`}});return(0,S.jsxs)(m.Root,{methods:e,onSubmit:A,"aria-label":`Policy`,className:`flex max-w-112 flex-col items-start gap-7`,children:[(0,S.jsxs)(s.Group,{children:[(0,S.jsx)(b,{name:`plan`,label:`Payment plan`,disabled:!0,children:j}),(0,S.jsxs)(b,{name:`term`,label:`Term`,readOnly:!0,radioGroupProps:{orientation:`horizontal`},children:[(0,S.jsx)(v.Item,{value:`6`,children:`6 months`}),(0,S.jsx)(v.Item,{value:`12`,children:`12 months`})]})]}),(0,S.jsx)(a,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{A.mockClear();let t=D(e);await C(t.getByRole(`radio`,{name:`Monthly`})).toBeDisabled(),await C(t.getByRole(`radiogroup`,{name:`Payment plan`}).closest(`[data-slot=field]`)).toHaveAttribute(`data-disabled`),await T.click(t.getByRole(`radio`,{name:`6 months`})),await C(t.getByRole(`radio`,{name:`12 months`})).toBeChecked(),await T.click(t.getByRole(`button`,{name:`Save`})),await E(()=>C(A).toHaveBeenCalledWith({plan:`annual`,term:`12`},C.anything()))}},I={tags:k,render:()=>{let e=c({defaultValues:{plan:null}});return(0,S.jsx)(m.Root,{methods:e,onSubmit:A,"aria-label":`Policy`,children:(0,S.jsx)(b,{name:`plan`,label:`Payment plan`,required:!0,tooltip:`Charged on the policy's start date.`,children:j})})},play:async({canvasElement:e})=>{let t=D(e),n=t.getByRole(`radiogroup`,{name:`Payment plan`}),r=e.querySelector(`#${CSS.escape(n.getAttribute(`aria-labelledby`)??``)}`);await C(r?.tagName).toBe(`SPAN`),await C(r).toHaveTextContent(`Payment plan*`),await C(Array.from(e.querySelectorAll(`label`)).every(e=>e.closest(`[data-slot=radio-group-item]`))).toBe(!0),await C(t.getByRole(`button`,{name:`More information`})).toBeInTheDocument()}},L=w(),R={tags:k,render:()=>{let e=c({defaultValues:{plan:null}});return(0,S.jsxs)(m.Root,{methods:e,onSubmit:A,"aria-label":`Policy`,className:`flex max-w-112 flex-col items-start gap-7`,children:[(0,S.jsx)(`p`,{id:`plan-billing-note`,className:`text-sm`,children:`Billed on the policy's start date.`}),(0,S.jsx)(b,{name:`plan`,label:`Payment plan`,description:`You can change it at renewal.`,radioGroupProps:{orientation:`horizontal`,className:`gap-x-8`,onValueChange:t=>L(t,e.getValues(`plan`)),"aria-describedby":`plan-billing-note`},children:j})]})},play:async({canvasElement:e})=>{L.mockClear();let t=D(e),n=t.getByRole(`radiogroup`,{name:`Payment plan`});await C(n).toHaveClass(`gap-x-8`),await C(n).toHaveAccessibleDescription(`You can change it at renewal. Billed on the policy's start date.`),await T.click(t.getByRole(`radio`,{name:`Quarterly`})),await E(()=>C(L).toHaveBeenCalledWith(`quarterly`,`quarterly`))}},z={tags:k,render:()=>{let e=c({defaultValues:{carrier:`acme`,term:null}});return(0,S.jsxs)(m.Root,{methods:e,onSubmit:A,"aria-label":`Quote`,className:`flex max-w-112 flex-col items-start gap-7`,children:[(0,S.jsxs)(s.Group,{children:[(0,S.jsxs)(b,{name:`carrier`,label:`Carrier`,children:[(0,S.jsx)(v.Item,{value:`acme`,children:`Acme Mutual`}),(0,S.jsx)(v.Item,{value:`harbor`,children:`Harbor Insurance`})]}),(0,S.jsxs)(b,{name:`term`,label:`Term`,required:!0,rules:{required:`Choose a term.`},children:[(0,S.jsx)(v.Item,{value:`6`,children:`6 months`}),(0,S.jsx)(v.Item,{value:`12`,children:`12 months`})]})]}),(0,S.jsx)(a,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{A.mockClear();let t=D(e);await T.click(t.getByRole(`button`,{name:`Save`})),await E(()=>C(t.getByRole(`radio`,{name:`6 months`})).toHaveFocus()),await C(A).not.toHaveBeenCalled()}},B={tags:k,render:()=>{let e=c({mode:`onTouched`,defaultValues:{plan:null}});return(0,S.jsxs)(m.Root,{methods:e,onSubmit:A,"aria-label":`Policy`,className:`flex max-w-112 flex-col items-start gap-7`,children:[(0,S.jsx)(b,{name:`plan`,label:`Payment plan`,rules:{validate:e=>e!==`quarterly`||`Quarterly is not offered.`},children:j}),(0,S.jsx)(a,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{let t=D(e),n=()=>e.querySelector(`[data-slot=field-error]`);await T.click(t.getByRole(`radio`,{name:`Monthly`})),await T.keyboard(`{ArrowDown}`),await C(t.getByRole(`radio`,{name:`Quarterly`})).toHaveFocus(),await C(n()).toBeNull(),await T.tab(),await C(await t.findByRole(`alert`)).toHaveTextContent(`Quarterly is not offered.`),await T.click(t.getByRole(`radio`,{name:`Annual`})),await E(()=>C(n()).toBeNull())}},V=[`Default`,`Horizontal`,`WithDefaultValue`,`DisabledAndReadOnly`,`TitleIsNotALabel`,`PropsChaining`,`FocusOnError`,`ValidatesOnLeave`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  // The controls drive the field; the form owns the path, the control and the rules.
  render: args => {
    const methods = useForm<PlanValues>({
      defaultValues: {
        plan: null
      }
    });
    return <Form.Root methods={methods} onSubmit={onSubmit} aria-label="Policy" className="flex max-w-112 flex-col items-start gap-7">
                <FormRadioGroup rules={{
        required: 'Choose a payment plan.'
      }} {...args} name="plan">
                    {planOptions}
                </FormRadioGroup>
                <Button type="submit">Save</Button>
            </Form.Root>;
  },
  play: async ({
    canvasElement
  }) => {
    onSubmit.mockClear();
    const canvas = within(canvasElement);
    const group = canvas.getByRole('radiogroup', {
      name: 'Payment plan'
    });
    const save = canvas.getByRole('button', {
      name: 'Save'
    });
    await expect(group).toHaveAttribute('aria-required', 'true');
    await userEvent.click(save);
    await expect(await canvas.findByRole('alert')).toHaveTextContent('Choose a payment plan.');
    await expect(group).toHaveAttribute('aria-invalid', 'true');
    await expect(group).toHaveAccessibleDescription('Choose a payment plan.');
    await expect(onSubmit).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole('radio', {
      name: 'Annual'
    }));
    await waitFor(() => expect(canvas.queryByRole('alert')).not.toBeInTheDocument());
    await userEvent.click(save);
    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({
      plan: 'annual'
    }, expect.anything()));
  }
}`,...M.parameters?.docs?.source},description:{story:`A required group. Submitting with nothing picked shows the error under the
options, and the form receives the picked option's \`value\`, not its label.

@summary Required group submitting the picked value`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => {
    const methods = useForm<PayerValues>();
    return <Form.Root methods={methods} onSubmit={onSubmit} aria-label="Billing" className="flex max-w-112 flex-col items-start gap-7">
                <FormRadioGroup<PayerValues> name="payer" label="Who pays the premium" optional description="Leave it empty when the mortgage company pays." tooltip="The payer receives the renewal notices." radioGroupProps={{
        orientation: 'horizontal'
      }}>
                    <RadioGroup.Item value="insured">Insured</RadioGroup.Item>
                    <RadioGroup.Item value="agency">Agency</RadioGroup.Item>
                </FormRadioGroup>
                <Button type="submit">Save</Button>
            </Form.Root>;
  },
  play: async ({
    canvasElement
  }) => {
    onSubmit.mockClear();
    const canvas = within(canvasElement);
    const group = canvas.getByRole('radiogroup', {
      name: 'Who pays the premium (optional)'
    });
    await expect(group).toHaveAttribute('aria-orientation', 'horizontal');
    await expect(group).toHaveAccessibleDescription('Leave it empty when the mortgage company pays.');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save'
    }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({
      payer: undefined
    }, expect.anything()));
  }
}`,...N.parameters?.docs?.source},description:{story:`A few short options side by side, through \`radioGroupProps.orientation\`,
under a title with helper text and a tooltip. The group is optional:
submitting without a pick sends the empty value.

@summary Options in a row, with helper text and a tooltip`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => {
    const methods = useForm<PlanValues>({
      defaultValues: {
        plan: 'monthly'
      }
    });
    return <Form.Root methods={methods} onSubmit={onSubmit} aria-label="Policy" className="flex max-w-112 flex-col items-start gap-7">
                <FormRadioGroup<PlanValues> name="plan" label="Payment plan">
                    {planOptions}
                </FormRadioGroup>
                <div className="flex gap-2">
                    <Button type="button" onClick={() => methods.reset({
          plan: 'annual'
        })}>
                        Load saved plan
                    </Button>
                    <Button type="button" variant="secondary" onClick={() => methods.reset({
          plan: null
        })}>
                        Clear
                    </Button>
                </div>
            </Form.Root>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('radio', {
      name: 'Monthly'
    })).toBeChecked();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Load saved plan'
    }));
    await waitFor(() => expect(canvas.getByRole('radio', {
      name: 'Annual'
    })).toBeChecked());
    await userEvent.click(canvas.getByRole('button', {
      name: 'Clear'
    }));
    await waitFor(() => expect(canvas.queryByRole('radio', {
      checked: true
    })).not.toBeInTheDocument());
  }
}`,...P.parameters?.docs?.source},description:{story:`The form owns the initial value: the group selects the option
\`defaultValues\` points at, and \`reset\` moves or clears it, as any value the
form writes.

@summary Default value and reset written by the form`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => {
    const methods = useForm<{
      plan: string;
      term: string;
    }>({
      defaultValues: {
        plan: 'annual',
        term: '12'
      }
    });
    return <Form.Root methods={methods} onSubmit={onSubmit} aria-label="Policy" className="flex max-w-112 flex-col items-start gap-7">
                <Field.Group>
                    <FormRadioGroup name="plan" label="Payment plan" disabled>
                        {planOptions}
                    </FormRadioGroup>
                    <FormRadioGroup name="term" label="Term" readOnly radioGroupProps={{
          orientation: 'horizontal'
        }}>
                        <RadioGroup.Item value="6">6 months</RadioGroup.Item>
                        <RadioGroup.Item value="12">12 months</RadioGroup.Item>
                    </FormRadioGroup>
                </Field.Group>
                <Button type="submit">Save</Button>
            </Form.Root>;
  },
  play: async ({
    canvasElement
  }) => {
    onSubmit.mockClear();
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('radio', {
      name: 'Monthly'
    })).toBeDisabled();
    await expect(canvas.getByRole('radiogroup', {
      name: 'Payment plan'
    }).closest('[data-slot=field]')).toHaveAttribute('data-disabled');
    await userEvent.click(canvas.getByRole('radio', {
      name: '6 months'
    }));
    await expect(canvas.getByRole('radio', {
      name: '12 months'
    })).toBeChecked();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save'
    }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({
      plan: 'annual',
      term: '12'
    }, expect.anything()));
  }
}`,...F.parameters?.docs?.source},description:{story:"`disabled` disables every option and marks the field; `readOnly` keeps the\noptions focusable but stops the pick from changing. Both values still reach\n`onSubmit` — unlike react-hook-form's own `disabled` option, which drops it.\n\n@summary Disabled and read-only groups whose values are still submitted",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => {
    const methods = useForm<PlanValues>({
      defaultValues: {
        plan: null
      }
    });
    return <Form.Root methods={methods} onSubmit={onSubmit} aria-label="Policy">
                <FormRadioGroup<PlanValues> name="plan" label="Payment plan" required tooltip="Charged on the policy's start date.">
                    {planOptions}
                </FormRadioGroup>
            </Form.Root>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('radiogroup', {
      name: 'Payment plan'
    });
    const title = canvasElement.querySelector(\`#\${CSS.escape(group.getAttribute('aria-labelledby') ?? '')}\`);
    await expect(title?.tagName).toBe('SPAN');
    await expect(title).toHaveTextContent('Payment plan*');
    await expect(Array.from(canvasElement.querySelectorAll('label')).every(label => label.closest('[data-slot=radio-group-item]'))).toBe(true);
    await expect(canvas.getByRole('button', {
      name: 'More information'
    })).toBeInTheDocument();
  }
}`,...I.parameters?.docs?.source},description:{story:"The title is not a `<label>`: a `<label for>` names one control and a group\nholds several. The group points at the title with `aria-labelledby`, and\nthe only labels on the page are the options' own.\n\n@summary Title named through aria-labelledby, not a label element",...I.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => {
    const methods = useForm<PlanValues>({
      defaultValues: {
        plan: null
      }
    });
    return <Form.Root methods={methods} onSubmit={onSubmit} aria-label="Policy" className="flex max-w-112 flex-col items-start gap-7">
                <p id="plan-billing-note" className="text-sm">
                    Billed on the policy&apos;s start date.
                </p>
                <FormRadioGroup<PlanValues> name="plan" label="Payment plan" description="You can change it at renewal." radioGroupProps={{
        orientation: 'horizontal',
        className: 'gap-x-8',
        onValueChange: value => onPlanChange(value, methods.getValues('plan')),
        'aria-describedby': 'plan-billing-note'
      }}>
                    {planOptions}
                </FormRadioGroup>
            </Form.Root>;
  },
  play: async ({
    canvasElement
  }) => {
    onPlanChange.mockClear();
    const canvas = within(canvasElement);
    const group = canvas.getByRole('radiogroup', {
      name: 'Payment plan'
    });
    await expect(group).toHaveClass('gap-x-8');
    await expect(group).toHaveAccessibleDescription("You can change it at renewal. Billed on the policy's start date.");
    await userEvent.click(canvas.getByRole('radio', {
      name: 'Quarterly'
    }));
    await waitFor(() => expect(onPlanChange).toHaveBeenCalledWith('quarterly', 'quarterly'));
  }
}`,...R.parameters?.docs?.source},description:{story:"`radioGroupProps` reach the group. `onValueChange` runs after\nreact-hook-form's, so the form already holds the new value when it runs, and\nan `aria-describedby` on the group joins the field's description instead of\nreplacing it.\n\n@summary Group props, with a chained handler",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => {
    const methods = useForm<QuoteValues>({
      defaultValues: {
        carrier: 'acme',
        term: null
      }
    });
    return <Form.Root methods={methods} onSubmit={onSubmit} aria-label="Quote" className="flex max-w-112 flex-col items-start gap-7">
                <Field.Group>
                    <FormRadioGroup<QuoteValues> name="carrier" label="Carrier">
                        <RadioGroup.Item value="acme">Acme Mutual</RadioGroup.Item>
                        <RadioGroup.Item value="harbor">Harbor Insurance</RadioGroup.Item>
                    </FormRadioGroup>
                    <FormRadioGroup<QuoteValues> name="term" label="Term" required rules={{
          required: 'Choose a term.'
        }}>
                        <RadioGroup.Item value="6">6 months</RadioGroup.Item>
                        <RadioGroup.Item value="12">12 months</RadioGroup.Item>
                    </FormRadioGroup>
                </Field.Group>
                <Button type="submit">Save</Button>
            </Form.Root>;
  },
  play: async ({
    canvasElement
  }) => {
    onSubmit.mockClear();
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save'
    }));
    await waitFor(() => expect(canvas.getByRole('radio', {
      name: '6 months'
    })).toHaveFocus());
    await expect(onSubmit).not.toHaveBeenCalled();
  }
}`,...z.parameters?.docs?.source},description:{story:"react-hook-form's `ref` reaches the group, so `setFocus` and the focus on\nthe first invalid field after submit land on the radio Tab would reach.\n\n@summary Focus on the first invalid field after submit",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => {
    const methods = useForm<PlanValues>({
      mode: 'onTouched',
      defaultValues: {
        plan: null
      }
    });
    return <Form.Root methods={methods} onSubmit={onSubmit} aria-label="Policy" className="flex max-w-112 flex-col items-start gap-7">
                <FormRadioGroup<PlanValues> name="plan" label="Payment plan" rules={{
        validate: value => value !== 'quarterly' || 'Quarterly is not offered.'
      }}>
                    {planOptions}
                </FormRadioGroup>
                <Button type="submit">Save</Button>
            </Form.Root>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const error = () => canvasElement.querySelector('[data-slot=field-error]');
    await userEvent.click(canvas.getByRole('radio', {
      name: 'Monthly'
    }));
    await userEvent.keyboard('{ArrowDown}');
    await expect(canvas.getByRole('radio', {
      name: 'Quarterly'
    })).toHaveFocus();
    await expect(error()).toBeNull();
    await userEvent.tab();
    await expect(await canvas.findByRole('alert')).toHaveTextContent('Quarterly is not offered.');
    await userEvent.click(canvas.getByRole('radio', {
      name: 'Annual'
    }));
    await waitFor(() => expect(error()).toBeNull());
  }
}`,...B.parameters?.docs?.source},description:{story:`In a form that validates on blur, the arrow keys moving the focus between
the options do not count as leaving the field. The error shows once the
focus leaves the group with nothing picked, and a pick clears it.

@summary Validation on blur waits until the focus leaves the group`,...B.parameters?.docs?.description}}}})))()}H();export{M as Default,F as DisabledAndReadOnly,z as FocusOnError,N as Horizontal,R as PropsChaining,I as TitleIsNotALabel,B as ValidatesOnLeave,P as WithDefaultValue,V as __namedExportsOrder,O as default};