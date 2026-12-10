import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{n,r}from"./merge-props-BLuicg9P.js";import{n as i,t as a}from"./button-CWNAKWwM.js";import{n as o,t as s}from"./field-Jjom_-2C.js";import{i as c,n as l,r as u,t as d}from"./checkbox-group-nBPgXM5z.js";import{a as f,r as p}from"./index.esm-Cx7CPUj2.js";import{i as m,n as h,o as g,s as _,t as v}from"./form-B6bWLlCW.js";var y,b;function x(){return(x=e((()=>{n(),c(),o(),g(),y=t(),b=({children:e,checkboxGroupProps:t,...n})=>{let{field:i,rootProps:a,shellProps:o}=_(n),c={name:i.name,value:i.value??[],onValueChange:i.onChange,onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||i.onBlur()},controlRef:i.ref};return(0,y.jsx)(s.Root,{...a,children:(0,y.jsx)(m,{...o,children:(0,y.jsx)(u,{...r(c,t??{}),children:e})})})},b.displayName=`FormCheckboxGroup`;try{b.displayName=`FormCheckboxGroup`,b.__docgenInfo={description:"A complete checkbox group field bound to one react-hook-form value: a\ntitle, its helper text, the options passed as children and the validation\nerror, wired through `useController`. It renders inside a `Form.Root`, which\nprovides the form, and needs only a `name`, which on a typed form must point\nat a list of strings (`FormCheckboxGroupPath`). The `required`, `invalid`\nand error states reach the title, the checkboxes' `aria-*` attributes and\nthe message with no ids written by hand.\n\nThe title names the group through `aria-labelledby`, as in\n[FormRadioGroup](?path=/docs/components-formradiogroup--docs). The options\nstack by default; pass `checkboxGroupProps={{ orientation: 'horizontal' }}`\nfor a few short ones in a row.\n\nThe form stores the checked options' `value`s. An empty value (`undefined`,\n`null`) leaves every option unchecked and reaches the form as `[]` on the\nfirst change. `rules.required` fails on an empty list, so it is how \"check\nat least one\" is validated; mark the title with `required` as well.\n\nA form validating on blur validates the group when the focus leaves it, not\nwhen it moves from one checkbox to the next.\n\nUse it for several values from a handful of options that should all stay\nvisible. For one value, use a radio group; for a long list, a combobox with\nmultiple selection.\n\nErrors come from `useController`'s per-field state, never from\n`formState.errors`, so the message stays fresh under the React Compiler.",displayName:`FormCheckboxGroup`,filePath:`/home/runner/work/design-system/design-system/src/form-checkbox-group/form-checkbox-group.tsx`,methods:[],props:{readOnly:{defaultValue:null,declarations:[{fileName:`design-system/src/field/field.tsx`,name:`TypeLiteral`}],description:"Makes the control read-only through its context (focusable and copyable,\nnot editable, still submitted) and sets `data-readonly` on the root.",name:`readOnly`,required:!1,tags:{},type:{name:`boolean`}},name:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Path of the value in the form, nested paths included (`'agency.npn'`).\nType it against the form's values by passing their type as the\ncomponent's first generic, or by passing `control`: the path must then\nexist and hold a value of the field's type.",name:`name`,required:!0,tags:{},type:{name:`string`}},control:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"The form's `control`, from `useForm()`. Defaults to the one the\nsurrounding `Form.Root` provides; pass it explicitly to get `name`\ninference without writing the generic, or when the field renders outside\na `Form.Root`. A `control` whose resolver transforms the values is\naccepted as is.",name:`control`,required:!1,tags:{},type:{name:`Control<TFieldValues, any, TTransformedValues>`}},rules:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"react-hook-form validation rules for this field (`required`, `pattern`,\n`validate`…), same as `register`'s. They only validate: `rules.required`\ndoes not mark the field `required` — that is a separate, visible decision.\nThey are skipped while the field is `disabled` or `readOnly`: the user\ncannot change the value, so a failing rule would block the submit with\nnothing to fix. A resolver's schema is not skipped; it decides on its own.",name:`rules`,required:!1,tags:{},type:{name:`Omit<RegisterOptions<TFieldValues, TName>, "disabled" | "valueAsNumber" | "valueAsDate" | "setValueAs">`}},shouldUnregister:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Drops the value from the form when the field unmounts, react-hook-form's\n`shouldUnregister`. Defaults to `false`: a field revealed by another one\nkeeps its value while hidden.",name:`shouldUnregister`,required:!1,tags:{},type:{name:`boolean`}},label:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:`The caption: the field's label, or the title a group field's options are
named after. Text in almost every case.`,name:`label`,required:!0,tags:{},type:{name:`ReactNode`}},description:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Helper text announced through the control's `aria-describedby`: under the\ncontrol and above the error in most fields, under the title in a group\nfield. Use it for guidance the user needs before filling the field; put\ndetails worth a click in `tooltip` instead.",name:`description`,required:!1,tags:{},type:{name:`ReactNode`}},tooltip:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:`Content of an info tooltip rendered beside the label, for details that
would clutter the description. The trigger is a sibling of the label, so
the field's accessible name stays the label text.`,name:`tooltip`,required:!1,tags:{},type:{name:`ReactNode`}},tooltipSide:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Preferred side of the tooltip. Defaults to `'top'`.",name:`tooltipSide`,required:!1,tags:{},type:{name:`enum`,raw:`"top" | "right" | "bottom" | "left"`,value:[{value:`"top"`},{value:`"right"`},{value:`"bottom"`},{value:`"left"`}]}},optional:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:'Appends a muted " (optional)" to the label. The forms mark optional fields\nrather than required ones; ignored when `required` is set.',name:`optional`,required:!1,tags:{},type:{name:`boolean`}},required:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:"Marks the field required: an asterisk on the caption and `required` on\nthe control (`aria-required` on a group), which assistive technology\nannounces. It does not validate — pair it with `rules.required` or a\nresolver — and it never triggers the browser bubble, since `Form.Root`\nrenders `noValidate`.",name:`required`,required:!1,tags:{},type:{name:`boolean`}},disabled:{defaultValue:null,declarations:[{fileName:`design-system/src/form/form-field.tsx`,name:`TypeLiteral`}],description:`Disables the control and marks the field. Unlike react-hook-form's own
\`disabled\` option, the value stays in the submitted data: disabling a
field is a presentation decision, not a change to the form's values.`,name:`disabled`,required:!1,tags:{},type:{name:`boolean`}},children:{defaultValue:null,declarations:[{fileName:`design-system/src/form-checkbox-group/form-checkbox-group.tsx`,name:`TypeLiteral`}],description:"The options: one `CheckboxGroup.Item` each.",name:`children`,required:!0,tags:{},type:{name:`ReactNode`}},checkboxGroupProps:{defaultValue:null,declarations:[{fileName:`design-system/src/form-checkbox-group/form-checkbox-group.tsx`,name:`TypeLiteral`}],description:"Everything else the `CheckboxGroup.Root` should receive, `orientation` included.",name:`checkboxGroupProps`,required:!1,tags:{},type:{name:`FormCheckboxGroupRootProps`}}},tags:{summary:`Title, CheckboxGroup, description and error bound to one react-hook-form field`,example:`<FormCheckboxGroup
  name="lines"
  label="Lines of business"
  required
  rules={{ required: 'Choose at least one line.' }}>
  <CheckboxGroup.Item value="home">Home</CheckboxGroup.Item>
  <CheckboxGroup.Item value="auto">Auto</CheckboxGroup.Item>
</FormCheckboxGroup>`}}}catch{}})))()}var S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{p(),x(),i(),l(),o(),h(),S=t(),{expect:C,fn:w,userEvent:T,waitFor:E,within:D}=__STORYBOOK_MODULE_TEST__,O={title:`Components/FormCheckboxGroup`,component:b,tags:[`autodocs`],argTypes:{name:{control:!1},children:{control:!1},label:{control:`text`},description:{control:`text`},tooltip:{control:`text`},required:{control:`boolean`},optional:{control:`boolean`},disabled:{control:`boolean`},readOnly:{control:`boolean`}},args:{name:`lines`,label:`Lines of business`,description:`The lines the agency writes.`,required:!0,optional:!1,disabled:!1,readOnly:!1,children:null},parameters:{docs:{description:{component:"FormCheckboxGroup is a complete checkbox group field bound to one\nreact-hook-form value: a title, its helper text, the options and the\nvalidation error, wired through `useController`. It renders inside a\n`Form.Root`, needs only a `name`, and takes the options as children\n(`CheckboxGroup.Item`). The form stores the checked options' `value`s."}}}},k=[`!dev`,`!autodocs`,`!manifest`],A=w(),j=(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(d.Item,{value:`home`,children:`Home`}),(0,S.jsx)(d.Item,{value:`auto`,children:`Auto`}),(0,S.jsx)(d.Item,{value:`umbrella`,children:`Umbrella`})]}),M=({lines:e=[],mode:t,resettable:n,...r})=>{let i=f({defaultValues:{lines:e},mode:t});return(0,S.jsxs)(v.Root,{methods:i,onSubmit:A,"aria-label":`Agency`,className:`flex max-w-112 flex-col items-start gap-7`,children:[(0,S.jsx)(b,{label:`Lines of business`,rules:{required:`Choose at least one line.`},...r,name:`lines`,children:j}),(0,S.jsxs)(`div`,{className:`flex gap-2`,children:[(0,S.jsx)(a,{type:`submit`,children:`Save`}),n&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(a,{type:`button`,variant:`secondary`,onClick:()=>i.reset({lines:[`home`,`umbrella`]}),children:`Load saved lines`}),(0,S.jsx)(a,{type:`button`,variant:`secondary`,onClick:()=>i.reset({lines:[]}),children:`Clear`})]})]})]})},N={render:e=>(0,S.jsx)(M,{...e})},P={tags:k,render:()=>(0,S.jsx)(M,{required:!0,description:`The lines the agency writes.`}),play:async({canvasElement:e})=>{A.mockClear();let t=D(e),n=t.getByRole(`group`,{name:`Lines of business`}),r=t.getByRole(`button`,{name:`Save`});await C(n).toHaveAccessibleDescription(`The lines the agency writes.`),await T.click(r),await C(await t.findByRole(`alert`)).toHaveTextContent(`Choose at least one line.`),await C(t.getByRole(`checkbox`,{name:`Home`})).toHaveAttribute(`aria-invalid`,`true`),await C(n).toHaveAccessibleDescription(`The lines the agency writes. Choose at least one line.`),await C(A).not.toHaveBeenCalled(),await T.click(t.getByRole(`checkbox`,{name:`Umbrella`})),await T.click(t.getByRole(`checkbox`,{name:`Home`})),await E(()=>C(t.queryByRole(`alert`)).not.toBeInTheDocument()),await T.click(r),await E(()=>C(A).toHaveBeenCalledWith({lines:[`umbrella`,`home`]},C.anything()))}},F={tags:k,render:()=>(0,S.jsx)(M,{lines:[`auto`],resettable:!0}),play:async({canvasElement:e})=>{let t=D(e);await C(t.getByRole(`checkbox`,{name:`Auto`})).toBeChecked(),await T.click(t.getByRole(`button`,{name:`Load saved lines`})),await E(()=>C(t.getByRole(`checkbox`,{name:`Umbrella`})).toBeChecked()),await C(t.getByRole(`checkbox`,{name:`Home`})).toBeChecked(),await C(t.getByRole(`checkbox`,{name:`Auto`})).not.toBeChecked(),await T.click(t.getByRole(`button`,{name:`Clear`})),await E(()=>C(t.queryByRole(`checkbox`,{checked:!0})).not.toBeInTheDocument())}},I={tags:k,render:()=>{let e=f({defaultValues:{lines:[`home`],states:[`ca`]}});return(0,S.jsxs)(v.Root,{methods:e,onSubmit:A,"aria-label":`Agency`,children:[(0,S.jsxs)(s.Group,{children:[(0,S.jsx)(b,{name:`lines`,label:`Lines of business`,disabled:!0,children:j}),(0,S.jsxs)(b,{name:`states`,label:`States`,readOnly:!0,children:[(0,S.jsx)(d.Item,{value:`ca`,children:`California`}),(0,S.jsx)(d.Item,{value:`tx`,children:`Texas`})]})]}),(0,S.jsx)(a,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{A.mockClear();let t=D(e);await C(t.getByRole(`checkbox`,{name:`Auto`})).toBeDisabled(),await C(t.getByText(`Auto`).dispatchEvent(new MouseEvent(`mousedown`,{bubbles:!0,cancelable:!0}))).toBe(!1),await C(t.getByRole(`group`,{name:`Lines of business`}).closest(`[data-slot=field]`)).toHaveAttribute(`data-disabled`),await T.click(t.getByRole(`checkbox`,{name:`Texas`})),await C(t.getByRole(`checkbox`,{name:`Texas`})).not.toBeChecked(),await T.click(t.getByRole(`button`,{name:`Save`})),await E(()=>C(A).toHaveBeenCalledWith({lines:[`home`],states:[`ca`]},C.anything()))}},L=w(),R={tags:k,render:()=>{let e=f({defaultValues:{lines:[]}});return(0,S.jsxs)(v.Root,{methods:e,"aria-label":`Agency`,className:`flex flex-col gap-7`,children:[(0,S.jsx)(`p`,{id:`lines-appointments-note`,className:`text-sm`,children:`Each line needs its own appointment.`}),(0,S.jsx)(b,{name:`lines`,label:`Lines of business`,description:`The lines the agency writes.`,checkboxGroupProps:{orientation:`horizontal`,onValueChange:t=>L(t,e.getValues(`lines`)),"aria-describedby":`lines-appointments-note`},children:j})]})},play:async({canvasElement:e})=>{L.mockClear();let t=D(e),n=t.getByRole(`group`,{name:`Lines of business`});await C(n).toHaveAttribute(`data-orientation`,`horizontal`),await C(n).toHaveAccessibleDescription(`The lines the agency writes. Each line needs its own appointment.`),await T.click(t.getByRole(`checkbox`,{name:`Auto`})),await E(()=>C(L).toHaveBeenCalledWith([`auto`],[`auto`]))}},z={tags:k,render:()=>{let e=f({defaultValues:{carrier:[`acme`],lines:[]}});return(0,S.jsxs)(v.Root,{methods:e,onSubmit:A,"aria-label":`Appointment`,children:[(0,S.jsxs)(s.Group,{children:[(0,S.jsxs)(b,{name:`carrier`,label:`Carriers`,children:[(0,S.jsx)(d.Item,{value:`acme`,children:`Acme Mutual`}),(0,S.jsx)(d.Item,{value:`harbor`,children:`Harbor Insurance`})]}),(0,S.jsxs)(b,{name:`lines`,label:`Lines of business`,required:!0,rules:{required:`Choose at least one line.`},children:[(0,S.jsx)(d.Item,{value:`home`,disabled:!0,children:`Home`}),(0,S.jsx)(d.Item,{value:`auto`,children:`Auto`})]})]}),(0,S.jsx)(a,{type:`submit`,children:`Save`})]})},play:async({canvasElement:e})=>{A.mockClear();let t=D(e);await T.click(t.getByRole(`button`,{name:`Save`})),await E(()=>C(t.getByRole(`checkbox`,{name:`Auto`})).toHaveFocus()),await C(A).not.toHaveBeenCalled()}},B={tags:k,render:()=>(0,S.jsx)(M,{mode:`onBlur`,rules:{validate:e=>!e.includes(`umbrella`)||`Umbrella is not offered.`}}),play:async({canvasElement:e})=>{let t=D(e),n=()=>e.querySelector(`[data-slot=field-error]`);await T.click(t.getByRole(`checkbox`,{name:`Home`}));let r=t.getByText(`Umbrella`);r.dispatchEvent(new MouseEvent(`mousedown`,{bubbles:!0,cancelable:!0})),await C(t.getByRole(`checkbox`,{name:`Umbrella`})).toHaveFocus(),await T.click(r),await C(t.getByRole(`checkbox`,{name:`Umbrella`})).toBeChecked(),await C(n()).toBeNull();let i=t.getByRole(`checkbox`,{name:`Auto`});i.dispatchEvent(new MouseEvent(`mousedown`,{bubbles:!0,cancelable:!0})),await C(i).toHaveFocus(),await T.click(i),await C(n()).toBeNull(),await T.tab(),await C(n()).toBeNull(),await T.tab(),await C(await t.findByRole(`alert`)).toHaveTextContent(`Umbrella is not offered.`)}},V=[`Default`,`ValidatesOnSubmit`,`ResetMovesSelection`,`SubmitsDisabledAndReadOnly`,`PropsChaining`,`FocusOnError`,`ValidatesOnLeave`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  // The controls drive the field; the form owns the path, the value and the rule.
  render: args => <LinesForm {...args} />
}`,...N.parameters?.docs?.source},description:{story:`The field consumers write: a \`name\`, a title, the options as children and
the validation rule. Saving with nothing checked shows the error under the
options; the form receives the checked options' \`value\`s, not their labels.

@summary Required group submitting the checked values`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <LinesForm required description="The lines the agency writes." />,
  play: async ({
    canvasElement
  }) => {
    onSubmit.mockClear();
    const canvas = within(canvasElement);
    const group = canvas.getByRole('group', {
      name: 'Lines of business'
    });
    const save = canvas.getByRole('button', {
      name: 'Save'
    });
    await expect(group).toHaveAccessibleDescription('The lines the agency writes.');
    await userEvent.click(save);
    await expect(await canvas.findByRole('alert')).toHaveTextContent('Choose at least one line.');
    await expect(canvas.getByRole('checkbox', {
      name: 'Home'
    })).toHaveAttribute('aria-invalid', 'true');
    await expect(group).toHaveAccessibleDescription('The lines the agency writes. Choose at least one line.');
    await expect(onSubmit).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole('checkbox', {
      name: 'Umbrella'
    }));
    await userEvent.click(canvas.getByRole('checkbox', {
      name: 'Home'
    }));
    await waitFor(() => expect(canvas.queryByRole('alert')).not.toBeInTheDocument());
    await userEvent.click(save);
    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({
      lines: ['umbrella', 'home']
    }, expect.anything()));
  }
}`,...P.parameters?.docs?.source},description:{story:`Saving with nothing checked shows the error under the options and marks
every checkbox invalid; a check clears both, and \`onSubmit\` receives the
checked values.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <LinesForm lines={['auto']} resettable />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('checkbox', {
      name: 'Auto'
    })).toBeChecked();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Load saved lines'
    }));
    await waitFor(() => expect(canvas.getByRole('checkbox', {
      name: 'Umbrella'
    })).toBeChecked());
    await expect(canvas.getByRole('checkbox', {
      name: 'Home'
    })).toBeChecked();
    await expect(canvas.getByRole('checkbox', {
      name: 'Auto'
    })).not.toBeChecked();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Clear'
    }));
    await waitFor(() => expect(canvas.queryByRole('checkbox', {
      checked: true
    })).not.toBeInTheDocument());
  }
}`,...F.parameters?.docs?.source},description:{story:"`reset` checks the values it writes, and `[]` clears them.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => {
    const methods = useForm<{
      lines: string[];
      states: string[];
    }>({
      defaultValues: {
        lines: ['home'],
        states: ['ca']
      }
    });
    return <Form.Root methods={methods} onSubmit={onSubmit} aria-label="Agency">
                <Field.Group>
                    <FormCheckboxGroup name="lines" label="Lines of business" disabled>
                        {lineOptions}
                    </FormCheckboxGroup>
                    <FormCheckboxGroup name="states" label="States" readOnly>
                        <CheckboxGroup.Item value="ca">California</CheckboxGroup.Item>
                        <CheckboxGroup.Item value="tx">Texas</CheckboxGroup.Item>
                    </FormCheckboxGroup>
                </Field.Group>
                <Button type="submit">Save</Button>
            </Form.Root>;
  },
  play: async ({
    canvasElement
  }) => {
    onSubmit.mockClear();
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('checkbox', {
      name: 'Auto'
    })).toBeDisabled();
    // A press on a disabled option keeps the focus where it was instead of
    // dropping it on <body>.
    await expect(canvas.getByText('Auto').dispatchEvent(new MouseEvent('mousedown', {
      bubbles: true,
      cancelable: true
    }))).toBe(false);
    await expect(canvas.getByRole('group', {
      name: 'Lines of business'
    }).closest('[data-slot=field]')).toHaveAttribute('data-disabled');
    await userEvent.click(canvas.getByRole('checkbox', {
      name: 'Texas'
    }));
    await expect(canvas.getByRole('checkbox', {
      name: 'Texas'
    })).not.toBeChecked();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save'
    }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({
      lines: ['home'],
      states: ['ca']
    }, expect.anything()));
  }
}`,...I.parameters?.docs?.source},description:{story:"`disabled` disables every option and `readOnly` stops the checks from\nchanging; both values still reach `onSubmit`, unlike with react-hook-form's\nown `disabled` option, which drops it.",...I.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => {
    const methods = useForm<LinesValues>({
      defaultValues: {
        lines: []
      }
    });
    return <Form.Root methods={methods} aria-label="Agency" className="flex flex-col gap-7">
                <p id="lines-appointments-note" className="text-sm">
                    Each line needs its own appointment.
                </p>
                <FormCheckboxGroup<LinesValues> name="lines" label="Lines of business" description="The lines the agency writes." checkboxGroupProps={{
        orientation: 'horizontal',
        onValueChange: value => onLinesChange(value, methods.getValues('lines')),
        'aria-describedby': 'lines-appointments-note'
      }}>
                    {lineOptions}
                </FormCheckboxGroup>
            </Form.Root>;
  },
  play: async ({
    canvasElement
  }) => {
    onLinesChange.mockClear();
    const canvas = within(canvasElement);
    const group = canvas.getByRole('group', {
      name: 'Lines of business'
    });
    await expect(group).toHaveAttribute('data-orientation', 'horizontal');
    await expect(group).toHaveAccessibleDescription('The lines the agency writes. Each line needs its own appointment.');
    await userEvent.click(canvas.getByRole('checkbox', {
      name: 'Auto'
    }));
    await waitFor(() => expect(onLinesChange).toHaveBeenCalledWith(['auto'], ['auto']));
  }
}`,...R.parameters?.docs?.source},description:{story:"`checkboxGroupProps` reach the group. `onValueChange` runs after\nreact-hook-form's, so the form already holds the new value when it runs, and\nan `aria-describedby` on the group joins the field's description instead of\nreplacing it.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => {
    const methods = useForm<AppointmentValues>({
      defaultValues: {
        carrier: ['acme'],
        lines: []
      }
    });
    return <Form.Root methods={methods} onSubmit={onSubmit} aria-label="Appointment">
                <Field.Group>
                    <FormCheckboxGroup<AppointmentValues> name="carrier" label="Carriers">
                        <CheckboxGroup.Item value="acme">Acme Mutual</CheckboxGroup.Item>
                        <CheckboxGroup.Item value="harbor">Harbor Insurance</CheckboxGroup.Item>
                    </FormCheckboxGroup>
                    <FormCheckboxGroup<AppointmentValues> name="lines" label="Lines of business" required rules={{
          required: 'Choose at least one line.'
        }}>
                        <CheckboxGroup.Item value="home" disabled>
                            Home
                        </CheckboxGroup.Item>
                        <CheckboxGroup.Item value="auto">Auto</CheckboxGroup.Item>
                    </FormCheckboxGroup>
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
    await waitFor(() => expect(canvas.getByRole('checkbox', {
      name: 'Auto'
    })).toHaveFocus());
    await expect(onSubmit).not.toHaveBeenCalled();
  }
}`,...z.parameters?.docs?.source},description:{story:"react-hook-form's `ref` reaches the group, so a failed submit focuses the\nfirst enabled checkbox of the first invalid group.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: () => <LinesForm mode="onBlur" rules={{
    validate: value => !value.includes('umbrella') || 'Umbrella is not offered.'
  }} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const error = () => canvasElement.querySelector('[data-slot=field-error]');
    await userEvent.click(canvas.getByRole('checkbox', {
      name: 'Home'
    }));

    // A browser blurs the checkbox on the press, before the click; user-event
    // does not, so the press is dispatched by hand: the focus must already be
    // on the option pressed, never outside the group.
    const umbrella = canvas.getByText('Umbrella');
    umbrella.dispatchEvent(new MouseEvent('mousedown', {
      bubbles: true,
      cancelable: true
    }));
    await expect(canvas.getByRole('checkbox', {
      name: 'Umbrella'
    })).toHaveFocus();
    await userEvent.click(umbrella);
    await expect(canvas.getByRole('checkbox', {
      name: 'Umbrella'
    })).toBeChecked();
    await expect(error()).toBeNull();

    // The same on the box, which Safari never focuses on a click.
    const auto = canvas.getByRole('checkbox', {
      name: 'Auto'
    });
    auto.dispatchEvent(new MouseEvent('mousedown', {
      bubbles: true,
      cancelable: true
    }));
    await expect(auto).toHaveFocus();
    await userEvent.click(auto);
    await expect(error()).toBeNull();
    await userEvent.tab();
    await expect(error()).toBeNull();
    await userEvent.tab();
    await expect(await canvas.findByRole('alert')).toHaveTextContent('Umbrella is not offered.');
  }
}`,...B.parameters?.docs?.source},description:{story:`In a form that validates on blur, moving between the options does not count
as leaving the field, whether by Tab or by a press on an option's text or
box. The rule runs once the focus leaves the group.`,...B.parameters?.docs?.description}}}})))()}H();export{N as Default,z as FocusOnError,R as PropsChaining,F as ResetMovesSelection,I as SubmitsDisabledAndReadOnly,B as ValidatesOnLeave,P as ValidatesOnSubmit,V as __namedExportsOrder,O as default};