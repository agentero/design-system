import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{a as n,i as r,n as i,o as a,r as o,t as s}from"./select-Db3PV_qa.js";import{n as c,r as l}from"./merge-props-CiTyYIpK.js";import{n as u,t as d}from"./button-B5Hj6siw.js";import{n as f,t as p}from"./field-DNPFWFBj.js";import{a as m,r as h}from"./index.esm-DuvF34rZ.js";import{a as g,i as _,n as v,o as y,t as b}from"./form-B7SDmITg.js";var x,S;function C(){return(C=e((()=>{c(),f(),g(),a(),x=t(),S=({children:e,selectProps:t,triggerProps:i,contentProps:a,...s})=>{let{field:c,rootProps:u,shellProps:d}=y(s),f={name:c.name,value:c.value??``,onValueChange:c.onChange},m={onBlur:e=>{let t=e.relatedTarget;t instanceof Element&&t.closest(`[data-slot=select-content]`)||c.onBlur()},ref:c.ref};return(0,x.jsx)(p.Root,{...u,children:(0,x.jsx)(_,{...d,wrapContent:!0,children:(0,x.jsxs)(r,{...l(f,t??{}),children:[(0,x.jsx)(n,{...l(m,i??{})}),(0,x.jsx)(o,{...a,children:e})]})})})},S.displayName=`FormSelect`;try{S.displayName=`FormSelect`,S.__docgenInfo={description:"A complete select field bound to one react-hook-form value: label, a\n`Select` with the options passed as children, helper text and validation\nerror, laid out in the standard order and wired through `useController`.\nIt renders inside a `Form.Root`, which provides the form, and needs only a\n`name`, which on a typed form must point at a string (`FormSelectPath`).\nThe `required`, `invalid` and error states reach the label, the trigger's\n`aria-*` attributes and the message with no ids written by hand.\n\nThe form stores the picked option's `value`. An empty value (`''`,\n`undefined`, `null`) shows `triggerProps.placeholder`; `rules.required`\nfails on it, so it is how a pick the user must make is validated. An\noption's `value` cannot be `''`: Radix keeps that for \"nothing picked\".\nA value the form writes (`defaultValues`, `reset`, `setValue`) that no option\nholds leaves the trigger blank and still passes `rules.required`, so keep\nthose values among the options.\n\nA form that validates on blur validates it when the focus leaves the select,\nnot when the list opens. There is no `readOnly`: the Radix select has no\nread-only state, so a value the user must not change is `disabled`.\n\nUse it for a pick from a short, known list in a form. For a long list or one\nthe user searches, use a combobox; for a handful of options that should all\nstay visible, use a radio group. For another layout, compose the\nprimitives yourself: `useController` with `Field.Root`, `Field.Label`,\n`Select`, `Field.Description` and `Field.Error`.\n\nErrors come from `useController`'s per-field state, never from\n`formState.errors`, so the message stays fresh under the React Compiler.",displayName:`FormSelect`,filePath:`/home/runner/work/design-system/design-system/src/form-select/form-select.tsx`,methods:[],props:{orientation:{defaultValue:null,declarations:[{fileName:`design-system/src/field/field.tsx`,name:`TypeLiteral`}],description:"Layout of the field. `vertical` (default) stacks label, control and\nmessages. `horizontal` is one row at every width: the first child fills it\nand the rest keep their natural width, aligned to the right, so the\ncontrols of stacked fields line up. `responsive` stacks below `28rem` and\nbehaves like `horizontal` from there, measured on the field itself, so it\nneeds no particular wrapper. In both, `Field.Content` groups a control with\nits messages, or a label with its description.",name:`orientation`,required:!1,tags:{},type:{name:`enum`,raw:`"horizontal" | "vertical" | "responsive"`,value:[{value:`"horizontal"`},{value:`"vertical"`},{value:`"responsive"`}]}},disabled:{defaultValue:null,declarations:[{fileName:`design-system/src/field/field.tsx`,name:`TypeLiteral`},{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Disables the control through its context and sets `data-disabled` on the root.\nDisables the control and marks the field. Unlike react-hook-form's own\n`disabled` option, the value stays in the submitted data: disabling a\nfield is a presentation decision, not a change to the form's values.",name:`disabled`,required:!1,tags:{},type:{name:`boolean`}},required:{defaultValue:null,declarations:[{fileName:`design-system/src/field/field.tsx`,name:`TypeLiteral`},{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Single source of truth for a required field: the `Label` shows its\nasterisk and the control receives `required`, both through context.\nMarks the field required: an asterisk on the label and the native\n`required` attribute on the control, which assistive technology\nannounces. It does not validate — pair it with `rules.required` or a\nresolver — and it never triggers the browser bubble, since `Form.Root`\nrenders `noValidate`.",name:`required`,required:!1,tags:{},type:{name:`boolean`}},controlId:{defaultValue:null,declarations:[{fileName:`design-system/src/field/field.tsx`,name:`TypeLiteral`}],description:"`id` for the control. Generated when omitted. Set it here, not on the\ncontrol, so the label and the messages keep pointing at the right element.",name:`controlId`,required:!1,tags:{},type:{name:`string`}},name:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Path of the value in the form, nested paths included (`'agency.npn'`).\nType it against the form's values by passing their type as the\ncomponent's first generic, or by passing `control`: the path must then\nexist and hold a value of the field's type.",name:`name`,required:!0,tags:{},type:{name:`string`}},control:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"The form's `control`, from `useForm()`. Defaults to the one the\nsurrounding `Form.Root` provides; pass it explicitly to get `name`\ninference without writing the generic, or when the field renders outside\na `Form.Root`. A `control` whose resolver transforms the values is\naccepted as is.",name:`control`,required:!1,tags:{},type:{name:`Control<TFieldValues, any, TTransformedValues>`}},rules:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"react-hook-form validation rules for this field (`required`, `pattern`,\n`validate`…), same as `register`'s. They only validate: `rules.required`\ndoes not mark the field `required` — that is a separate, visible decision.\nThey are skipped while the field is `disabled` or `readOnly`: the user\ncannot change the value, so a failing rule would block the submit with\nnothing to fix. A resolver's schema is not skipped; it decides on its own.",name:`rules`,required:!1,tags:{},type:{name:`Omit<RegisterOptions<TFieldValues, TName>, "disabled" | "valueAsNumber" | "valueAsDate" | "setValueAs">`}},shouldUnregister:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Drops the value from the form when the field unmounts, react-hook-form's\n`shouldUnregister`. Defaults to `false`: a field revealed by another one\nkeeps its value while hidden.",name:`shouldUnregister`,required:!1,tags:{},type:{name:`boolean`}},label:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:`The caption, rendered as the field's label. Text in almost every case.`,name:`label`,required:!0,tags:{},type:{name:`ReactNode`}},description:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Helper text shown under the control, above the error when there is one,\nand announced through its `aria-describedby`. Use it for guidance the\nuser needs before typing; put details worth a click in `tooltip` instead.",name:`description`,required:!1,tags:{},type:{name:`ReactNode`}},tooltip:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:`Content of an info tooltip rendered beside the label, for details that
would clutter the description. The trigger is a sibling of the label, so
the field's accessible name stays the label text.`,name:`tooltip`,required:!1,tags:{},type:{name:`ReactNode`}},tooltipSide:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Preferred side of the tooltip. Defaults to `'top'`.",name:`tooltipSide`,required:!1,tags:{},type:{name:`enum`,raw:`"top" | "right" | "bottom" | "left"`,value:[{value:`"top"`},{value:`"right"`},{value:`"bottom"`},{value:`"left"`}]}},optional:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:'Appends a muted " (optional)" to the label. The forms mark optional fields\nrather than required ones; ignored when `required` is set.',name:`optional`,required:!1,tags:{},type:{name:`boolean`}},children:{defaultValue:null,declarations:[{fileName:`design-system/src/form-select/form-select.tsx`,name:`TypeLiteral`}],description:"The options: `Select.Item`s, optionally in `Select.Group`s with a `Select.Separator` between them.",name:`children`,required:!0,tags:{},type:{name:`ReactNode`}},selectProps:{defaultValue:null,declarations:[{fileName:`design-system/src/form-select/form-select.tsx`,name:`TypeLiteral`}],description:"Everything else the `Select.Root` should receive.",name:`selectProps`,required:!1,tags:{},type:{name:`FormSelectRootProps`}},triggerProps:{defaultValue:null,declarations:[{fileName:`design-system/src/form-select/form-select.tsx`,name:`TypeLiteral`}],description:"Everything else the `Select.Trigger` should receive, `placeholder` included.",name:`triggerProps`,required:!1,tags:{},type:{name:`FormSelectTriggerProps`}},contentProps:{defaultValue:null,declarations:[{fileName:`design-system/src/form-select/form-select.tsx`,name:`TypeLiteral`}],description:"Everything else the `Select.Content` should receive.",name:`contentProps`,required:!1,tags:{},type:{name:`FormSelectContentProps`}}},tags:{summary:`Label, Select, description and error bound to one react-hook-form field`,example:`<FormSelect
  name="plan"
  label="Plan"
  required
  rules={{ required: 'Pick a plan.' }}
  triggerProps={{ placeholder: 'Select a plan' }}>
  <Select.Item value="monthly">Monthly</Select.Item>
  <Select.Item value="yearly">Yearly</Select.Item>
</FormSelect>`}}}catch{}})))()}var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{h(),C(),u(),f(),v(),i(),w=t(),{expect:T,fn:E,screen:D,userEvent:O,waitFor:k,within:A}=__STORYBOOK_MODULE_TEST__,j={title:`Components/FormSelect`,component:S,tags:[`autodocs`],argTypes:{name:{control:!1},children:{control:!1},orientation:{control:!1},label:{control:`text`},description:{control:`text`},tooltip:{control:`text`},required:{control:`boolean`},optional:{control:`boolean`},disabled:{control:`boolean`}},args:{name:`plan`,label:`Plan`,required:!0,optional:!1,disabled:!1,children:null},parameters:{docs:{description:{component:"FormSelect is a complete select field bound to one react-hook-form value:\nlabel, `Select`, helper text and validation error in the standard order,\nwired through `useController`. It renders inside a `Form.Root`, needs only a\n`name`, and takes the options as children (`Select.Item`, `Select.Group`).\nThe form stores the picked option's `value`; an empty value shows the\nplaceholder."}}}},M=E(),N=async e=>(await O.click(e),D.findByRole(`listbox`)),P=async(e,t)=>{let n=await N(e);await O.click(A(n).getByRole(`option`,{name:t})),await k(()=>T(D.queryByRole(`listbox`)).not.toBeInTheDocument())},F=(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(s.Item,{value:`monthly`,children:`Monthly`}),(0,w.jsx)(s.Item,{value:`yearly`,children:`Yearly`}),(0,w.jsx)(s.Item,{value:`two-years`,children:`Two years`})]}),I={render:e=>{let t=m({defaultValues:{plan:``}});return(0,w.jsxs)(b.Root,{methods:t,onSubmit:M,"aria-label":`Subscription`,className:`flex max-w-112 flex-col items-start gap-7`,children:[(0,w.jsx)(S,{rules:{required:`Pick a plan.`},triggerProps:{placeholder:`Select a plan`},...e,name:`plan`,children:F}),(0,w.jsx)(d,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{M.mockClear();let t=A(e),n=t.getByRole(`combobox`,{name:`Plan`}),r=t.getByRole(`button`,{name:`Save`});await T(n).toHaveTextContent(`Select a plan`),await T(n).toHaveAttribute(`aria-required`,`true`),await O.click(r),await T(await t.findByRole(`alert`)).toHaveTextContent(`Pick a plan.`),await T(n).toHaveAttribute(`aria-invalid`,`true`),await T(n).toHaveAccessibleDescription(`Pick a plan.`),await T(M).not.toHaveBeenCalled(),await P(n,`Yearly`),await T(n).toHaveTextContent(`Yearly`),await k(()=>T(t.queryByRole(`alert`)).not.toBeInTheDocument()),await O.click(r),await k(()=>T(M).toHaveBeenCalledWith({plan:`yearly`},T.anything()))}},L={render:()=>{let e=m({defaultValues:{timezone:``}});return(0,w.jsxs)(b.Root,{methods:e,onSubmit:M,"aria-label":`Profile`,className:`flex max-w-112 flex-col items-start gap-7`,children:[(0,w.jsxs)(S,{name:`timezone`,label:`Time zone`,optional:!0,description:`Used for the times in your quote emails.`,triggerProps:{placeholder:`Select a time zone`},children:[(0,w.jsx)(s.Item,{value:`America/New_York`,children:`Eastern`}),(0,w.jsx)(s.Item,{value:`America/Chicago`,children:`Central`}),(0,w.jsx)(s.Item,{value:`America/Los_Angeles`,children:`Pacific`})]}),(0,w.jsx)(d,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{M.mockClear();let t=A(e),n=t.getByRole(`combobox`,{name:`Time zone (optional)`});await T(n).toHaveAccessibleDescription(`Used for the times in your quote emails.`),await O.click(t.getByRole(`button`,{name:`Save`})),await k(()=>T(M).toHaveBeenCalledWith({timezone:``},T.anything()))}},R={render:()=>{let e=m({defaultValues:{plan:`monthly`}});return(0,w.jsxs)(b.Root,{methods:e,onSubmit:M,"aria-label":`Subscription`,className:`flex max-w-112 flex-col items-start gap-7`,children:[(0,w.jsx)(S,{name:`plan`,label:`Plan`,triggerProps:{placeholder:`Select a plan`},children:F}),(0,w.jsxs)(`div`,{className:`flex gap-2`,children:[(0,w.jsx)(d,{type:`button`,onClick:()=>e.reset({plan:`two-years`}),children:`Load saved plan`}),(0,w.jsx)(d,{type:`button`,variant:`secondary`,onClick:()=>e.reset({plan:``}),children:`Clear`})]})]})},play:async({canvasElement:e})=>{let t=A(e),n=t.getByRole(`combobox`,{name:`Plan`});await T(n).toHaveTextContent(`Monthly`),await O.click(t.getByRole(`button`,{name:`Load saved plan`})),await k(()=>T(n).toHaveTextContent(`Two years`)),await O.click(t.getByRole(`button`,{name:`Clear`})),await k(()=>T(n).toHaveTextContent(`Select a plan`))}},z={render:()=>{let e=m({defaultValues:{line:``}});return(0,w.jsx)(b.Root,{methods:e,onSubmit:M,"aria-label":`Line of business`,className:`flex max-w-112 flex-col items-start gap-7`,children:(0,w.jsxs)(S,{name:`line`,label:`Line of business`,triggerProps:{placeholder:`Select a line`,className:`w-64`},children:[(0,w.jsxs)(s.Group,{children:[(0,w.jsx)(s.GroupLabel,{children:`Personal`}),(0,w.jsx)(s.Item,{value:`home`,trailing:`HO3`,children:`Homeowners`}),(0,w.jsx)(s.Item,{value:`auto`,trailing:`PPA`,children:`Auto`})]}),(0,w.jsx)(s.Separator,{}),(0,w.jsxs)(s.Group,{children:[(0,w.jsx)(s.GroupLabel,{children:`Commercial`}),(0,w.jsx)(s.Item,{value:`bop`,trailing:`BOP`,children:`Business owners`})]})]})})},play:async({canvasElement:e})=>{let t=A(e).getByRole(`combobox`,{name:`Line of business`});await P(t,/^Business owners/),await T(t).toHaveTextContent(`Business owners`)}},B={render:()=>{let e=m({defaultValues:{plan:`yearly`}});return(0,w.jsxs)(b.Root,{methods:e,onSubmit:M,"aria-label":`Subscription`,className:`flex max-w-112 flex-col items-start gap-7`,children:[(0,w.jsx)(S,{name:`plan`,label:`Plan`,disabled:!0,children:F}),(0,w.jsx)(d,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{M.mockClear();let t=A(e),n=t.getByRole(`combobox`,{name:`Plan`});await T(n).toBeDisabled(),await T(n.closest(`[data-slot=field]`)).toHaveAttribute(`data-disabled`),await O.click(t.getByRole(`button`,{name:`Save`})),await k(()=>T(M).toHaveBeenCalledWith({plan:`yearly`},T.anything()))}},V=E(),H={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>{let e=m({defaultValues:{plan:``}});return(0,w.jsxs)(b.Root,{methods:e,onSubmit:M,"aria-label":`Subscription`,className:`flex max-w-112 flex-col items-start gap-7`,children:[(0,w.jsx)(`p`,{id:`plan-billing-note`,className:`text-sm`,children:`Billed on the first of each month.`}),(0,w.jsx)(S,{name:`plan`,label:`Plan`,controlId:`subscription-plan`,description:`You can change it at any time.`,selectProps:{onValueChange:t=>V(t,e.getValues(`plan`))},triggerProps:{placeholder:`Select a plan`,size:`sm`,"aria-describedby":`plan-billing-note`},contentProps:{"aria-label":`Plans`},children:F})]})},play:async({canvasElement:e})=>{V.mockClear();let t=A(e).getByRole(`combobox`,{name:`Plan`});await T(t).toHaveAttribute(`id`,`subscription-plan`),await T(t).toHaveAttribute(`data-size`,`sm`),await T(t).toHaveAccessibleDescription(`You can change it at any time. Billed on the first of each month.`);let n=await N(t);await T(n).toHaveAccessibleName(`Plans`),await O.click(A(n).getByRole(`option`,{name:`Monthly`})),await k(()=>T(V).toHaveBeenCalledWith(`monthly`,`monthly`))}},U={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>{let e=m({defaultValues:{carrier:`acme`,term:``}});return(0,w.jsxs)(b.Root,{methods:e,onSubmit:M,"aria-label":`Quote`,className:`flex max-w-112 flex-col items-start gap-7`,children:[(0,w.jsxs)(p.Group,{children:[(0,w.jsxs)(S,{name:`carrier`,label:`Carrier`,children:[(0,w.jsx)(s.Item,{value:`acme`,children:`Acme Mutual`}),(0,w.jsx)(s.Item,{value:`harbor`,children:`Harbor Insurance`})]}),(0,w.jsxs)(S,{name:`term`,label:`Term`,required:!0,rules:{required:`Pick a term.`},triggerProps:{placeholder:`Select a term`},children:[(0,w.jsx)(s.Item,{value:`6`,children:`6 months`}),(0,w.jsx)(s.Item,{value:`12`,children:`12 months`})]})]}),(0,w.jsx)(d,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{M.mockClear();let t=A(e);await O.click(t.getByRole(`button`,{name:`Save`})),await k(()=>T(t.getByRole(`combobox`,{name:`Term`})).toHaveFocus()),await T(M).not.toHaveBeenCalled()}},W={tags:[`!dev`,`!autodocs`,`!manifest`],render:()=>{let e=m({mode:`onTouched`,defaultValues:{plan:``}});return(0,w.jsxs)(b.Root,{methods:e,onSubmit:M,"aria-label":`Subscription`,className:`flex max-w-112 flex-col items-start gap-7`,children:[(0,w.jsx)(S,{name:`plan`,label:`Plan`,rules:{required:`Pick a plan.`},triggerProps:{placeholder:`Select a plan`},children:F}),(0,w.jsx)(d,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{let t=A(e),n=t.getByRole(`combobox`,{name:`Plan`}),r=()=>e.querySelector(`[data-slot=field-error]`);await N(n),await T(r()).toBeNull(),await O.keyboard(`{Escape}`),await k(()=>T(D.queryByRole(`listbox`)).not.toBeInTheDocument()),await T(r()).toBeNull(),await O.tab(),await T(await t.findByRole(`alert`)).toHaveTextContent(`Pick a plan.`),await P(n,`Monthly`),await k(()=>T(r()).toBeNull())}},G=[`Default`,`WithDescription`,`WithDefaultValue`,`WithGroups`,`Disabled`,`PropsChaining`,`FocusOnError`,`ValidatesOnLeave`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  // The controls drive the field; the form owns the path, the control and the rules.
  render: args => {
    const methods = useForm<PlanValues>({
      defaultValues: {
        plan: ''
      }
    });
    return <Form.Root methods={methods} onSubmit={onSubmit} aria-label="Subscription" className="flex max-w-112 flex-col items-start gap-7">
                <FormSelect rules={{
        required: 'Pick a plan.'
      }} triggerProps={{
        placeholder: 'Select a plan'
      }} {...args} name="plan">
                    {planOptions}
                </FormSelect>
                <Button type="submit">Save</Button>
            </Form.Root>;
  },
  play: async ({
    canvasElement
  }) => {
    onSubmit.mockClear();
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('combobox', {
      name: 'Plan'
    });
    const save = canvas.getByRole('button', {
      name: 'Save'
    });
    await expect(trigger).toHaveTextContent('Select a plan');
    await expect(trigger).toHaveAttribute('aria-required', 'true');
    await userEvent.click(save);
    await expect(await canvas.findByRole('alert')).toHaveTextContent('Pick a plan.');
    await expect(trigger).toHaveAttribute('aria-invalid', 'true');
    await expect(trigger).toHaveAccessibleDescription('Pick a plan.');
    await expect(onSubmit).not.toHaveBeenCalled();
    await pick(trigger, 'Yearly');
    await expect(trigger).toHaveTextContent('Yearly');
    await waitFor(() => expect(canvas.queryByRole('alert')).not.toBeInTheDocument());
    await userEvent.click(save);
    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({
      plan: 'yearly'
    }, expect.anything()));
  }
}`,...I.parameters?.docs?.source},description:{story:`A required select. Submitting with nothing picked shows the error, and the
form receives the picked option's \`value\`, not its label.

@summary Required select submitting the picked value`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => {
    const methods = useForm<ProfileValues>({
      defaultValues: {
        timezone: ''
      }
    });
    return <Form.Root methods={methods} onSubmit={onSubmit} aria-label="Profile" className="flex max-w-112 flex-col items-start gap-7">
                <FormSelect<ProfileValues> name="timezone" label="Time zone" optional description="Used for the times in your quote emails." triggerProps={{
        placeholder: 'Select a time zone'
      }}>
                    <Select.Item value="America/New_York">Eastern</Select.Item>
                    <Select.Item value="America/Chicago">Central</Select.Item>
                    <Select.Item value="America/Los_Angeles">Pacific</Select.Item>
                </FormSelect>
                <Button type="submit">Save</Button>
            </Form.Root>;
  },
  play: async ({
    canvasElement
  }) => {
    onSubmit.mockClear();
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('combobox', {
      name: 'Time zone (optional)'
    });
    await expect(trigger).toHaveAccessibleDescription('Used for the times in your quote emails.');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save'
    }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({
      timezone: ''
    }, expect.anything()));
  }
}`,...L.parameters?.docs?.source},description:{story:`An optional select with helper text under it. Submitting without a pick
sends the empty value.

@summary Optional select with helper text`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => {
    const methods = useForm<PlanValues>({
      defaultValues: {
        plan: 'monthly'
      }
    });
    return <Form.Root methods={methods} onSubmit={onSubmit} aria-label="Subscription" className="flex max-w-112 flex-col items-start gap-7">
                <FormSelect<PlanValues> name="plan" label="Plan" triggerProps={{
        placeholder: 'Select a plan'
      }}>
                    {planOptions}
                </FormSelect>
                <div className="flex gap-2">
                    <Button type="button" onClick={() => methods.reset({
          plan: 'two-years'
        })}>
                        Load saved plan
                    </Button>
                    <Button type="button" variant="secondary" onClick={() => methods.reset({
          plan: ''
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
    const trigger = canvas.getByRole('combobox', {
      name: 'Plan'
    });
    await expect(trigger).toHaveTextContent('Monthly');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Load saved plan'
    }));
    await waitFor(() => expect(trigger).toHaveTextContent('Two years'));
    await userEvent.click(canvas.getByRole('button', {
      name: 'Clear'
    }));
    await waitFor(() => expect(trigger).toHaveTextContent('Select a plan'));
  }
}`,...R.parameters?.docs?.source},description:{story:`The form owns the initial value: the select shows the option \`defaultValues\`
points at, and \`reset\` moves it, as any value the form writes. An empty
value shows the placeholder.

@summary Default value and reset written by the form`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => {
    const methods = useForm<LineValues>({
      defaultValues: {
        line: ''
      }
    });
    return <Form.Root methods={methods} onSubmit={onSubmit} aria-label="Line of business" className="flex max-w-112 flex-col items-start gap-7">
                <FormSelect<LineValues> name="line" label="Line of business" triggerProps={{
        placeholder: 'Select a line',
        className: 'w-64'
      }}>
                    <Select.Group>
                        <Select.GroupLabel>Personal</Select.GroupLabel>
                        <Select.Item value="home" trailing="HO3">
                            Homeowners
                        </Select.Item>
                        <Select.Item value="auto" trailing="PPA">
                            Auto
                        </Select.Item>
                    </Select.Group>
                    <Select.Separator />
                    <Select.Group>
                        <Select.GroupLabel>Commercial</Select.GroupLabel>
                        <Select.Item value="bop" trailing="BOP">
                            Business owners
                        </Select.Item>
                    </Select.Group>
                </FormSelect>
            </Form.Root>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('combobox', {
      name: 'Line of business'
    });
    await pick(trigger, /^Business owners/);
    await expect(trigger).toHaveTextContent('Business owners');
  }
}`,...z.parameters?.docs?.source},description:{story:`The children are any \`Select\` content: groups under a heading, a separator
between them, and text at the end of a row.

@summary Options in groups, with trailing text`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => {
    const methods = useForm<PlanValues>({
      defaultValues: {
        plan: 'yearly'
      }
    });
    return <Form.Root methods={methods} onSubmit={onSubmit} aria-label="Subscription" className="flex max-w-112 flex-col items-start gap-7">
                <FormSelect<PlanValues> name="plan" label="Plan" disabled>
                    {planOptions}
                </FormSelect>
                <Button type="submit">Save</Button>
            </Form.Root>;
  },
  play: async ({
    canvasElement
  }) => {
    onSubmit.mockClear();
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('combobox', {
      name: 'Plan'
    });
    await expect(trigger).toBeDisabled();
    await expect(trigger.closest('[data-slot=field]')).toHaveAttribute('data-disabled');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save'
    }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({
      plan: 'yearly'
    }, expect.anything()));
  }
}`,...B.parameters?.docs?.source},description:{story:"`disabled` disables the trigger and marks the field, and the value still\nreaches `onSubmit` — unlike react-hook-form's own `disabled` option, which\ndrops it.\n\n@summary Disabled select whose value is still submitted",...B.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!manifest'],
  render: () => {
    const methods = useForm<PlanValues>({
      defaultValues: {
        plan: ''
      }
    });
    return <Form.Root methods={methods} onSubmit={onSubmit} aria-label="Subscription" className="flex max-w-112 flex-col items-start gap-7">
                <p id="plan-billing-note" className="text-sm">
                    Billed on the first of each month.
                </p>
                <FormSelect<PlanValues> name="plan" label="Plan" controlId="subscription-plan" description="You can change it at any time." selectProps={{
        onValueChange: value => onPlanChange(value, methods.getValues('plan'))
      }} triggerProps={{
        placeholder: 'Select a plan',
        size: 'sm',
        'aria-describedby': 'plan-billing-note'
      }} contentProps={{
        'aria-label': 'Plans'
      }}>
                    {planOptions}
                </FormSelect>
            </Form.Root>;
  },
  play: async ({
    canvasElement
  }) => {
    onPlanChange.mockClear();
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('combobox', {
      name: 'Plan'
    });
    await expect(trigger).toHaveAttribute('id', 'subscription-plan');
    await expect(trigger).toHaveAttribute('data-size', 'sm');
    await expect(trigger).toHaveAccessibleDescription('You can change it at any time. Billed on the first of each month.');
    const list = await open(trigger);
    await expect(list).toHaveAccessibleName('Plans');
    await userEvent.click(within(list).getByRole('option', {
      name: 'Monthly'
    }));
    await waitFor(() => expect(onPlanChange).toHaveBeenCalledWith('monthly', 'monthly'));
  }
}`,...H.parameters?.docs?.source},description:{story:"Root props such as `controlId` reach the field, and `selectProps`,\n`triggerProps` and `contentProps` reach the three parts of the select.\n`onValueChange` runs after react-hook-form's, so the form already holds the\nnew value when it runs, and an `aria-describedby` on the trigger joins the\nfield's description instead of replacing it.\n\n@summary Root, trigger and content props, with chained handlers",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!manifest'],
  render: () => {
    const methods = useForm<QuoteValues>({
      defaultValues: {
        carrier: 'acme',
        term: ''
      }
    });
    return <Form.Root methods={methods} onSubmit={onSubmit} aria-label="Quote" className="flex max-w-112 flex-col items-start gap-7">
                <Field.Group>
                    <FormSelect<QuoteValues> name="carrier" label="Carrier">
                        <Select.Item value="acme">Acme Mutual</Select.Item>
                        <Select.Item value="harbor">Harbor Insurance</Select.Item>
                    </FormSelect>
                    <FormSelect<QuoteValues> name="term" label="Term" required rules={{
          required: 'Pick a term.'
        }} triggerProps={{
          placeholder: 'Select a term'
        }}>
                        <Select.Item value="6">6 months</Select.Item>
                        <Select.Item value="12">12 months</Select.Item>
                    </FormSelect>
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
    await waitFor(() => expect(canvas.getByRole('combobox', {
      name: 'Term'
    })).toHaveFocus());
    await expect(onSubmit).not.toHaveBeenCalled();
  }
}`,...U.parameters?.docs?.source},description:{story:"react-hook-form's `ref` reaches the trigger, so `setFocus` and the focus on\nthe first invalid field after submit both work.\n\n@summary Focus on the first invalid field after submit",...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!manifest'],
  render: () => {
    const methods = useForm<PlanValues>({
      mode: 'onTouched',
      defaultValues: {
        plan: ''
      }
    });
    return <Form.Root methods={methods} onSubmit={onSubmit} aria-label="Subscription" className="flex max-w-112 flex-col items-start gap-7">
                <FormSelect<PlanValues> name="plan" label="Plan" rules={{
        required: 'Pick a plan.'
      }} triggerProps={{
        placeholder: 'Select a plan'
      }}>
                    {planOptions}
                </FormSelect>
                <Button type="submit">Save</Button>
            </Form.Root>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('combobox', {
      name: 'Plan'
    });
    // While the list is open, Radix hides the rest of the page from the accessibility tree.
    const error = () => canvasElement.querySelector('[data-slot=field-error]');
    await open(trigger);
    await expect(error()).toBeNull();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    await expect(error()).toBeNull();
    await userEvent.tab();
    await expect(await canvas.findByRole('alert')).toHaveTextContent('Pick a plan.');
    await pick(trigger, 'Monthly');
    await waitFor(() => expect(error()).toBeNull());
  }
}`,...W.parameters?.docs?.source},description:{story:`In a form that validates on blur, opening the list does not count as
leaving the field: the focus only moves to its options. The error shows once
the focus leaves the select with nothing picked, and a pick clears it.

@summary Validation on blur waits until the focus leaves the select`,...W.parameters?.docs?.description}}}})))()}K();export{I as Default,B as Disabled,U as FocusOnError,H as PropsChaining,W as ValidatesOnLeave,R as WithDefaultValue,L as WithDescription,z as WithGroups,G as __namedExportsOrder,j as default};