import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t}from"./iframe-DI3vvrpx.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,t as i}from"./button-EGTrzIov.js";import{n as a,t as o}from"./field-CABoUfpQ.js";import{a as s,r as c,t as l}from"./index.esm-Bvx9RGAa.js";import{n as u,t as d}from"./checkbox-group-DEmygeXO.js";var f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{f=t(),c(),u(),r(),a(),p=n(),{expect:m,fn:h,userEvent:g,within:_}=__STORYBOOK_MODULE_TEST__,v={title:`Components/CheckboxGroup`,component:d.Root,tags:[`autodocs`],argTypes:{disabled:{control:`boolean`},orientation:{control:`inline-radio`,options:[`vertical`,`horizontal`]},"aria-invalid":{control:`boolean`},onValueChange:{action:`valueChange`}},args:{"aria-label":`Lines of business`,defaultValue:[`home`]},render:e=>(0,p.jsx)(d.Root,{...e,children:y.map(({value:e,label:t})=>(0,p.jsx)(d.Item,{value:e,children:t},e))}),parameters:{docs:{description:{component:"`Root` owns the checked values; each `Item` is a `Checkbox` with its label."}}}},y=[{value:`home`,label:`Home`},{value:`auto`,label:`Auto`},{value:`renters`,label:`Renters`}],b={args:{onValueChange:h()},play:async({args:e,canvasElement:t})=>{let n=_(t);await m(n.getByRole(`group`,{name:`Lines of business`})).toBeInTheDocument(),await m(n.getByRole(`checkbox`,{name:`Home`})).toBeChecked(),await g.click(n.getByRole(`checkbox`,{name:`Auto`})),await m(n.getByRole(`checkbox`,{name:`Auto`})).toBeChecked(),await m(e.onValueChange).toHaveBeenLastCalledWith([`home`,`auto`]),await g.click(n.getByText(`Home`)),await m(n.getByRole(`checkbox`,{name:`Home`})).not.toBeChecked(),await m(e.onValueChange).toHaveBeenLastCalledWith([`auto`]);let r=n.getByRole(`checkbox`,{name:`Renters`});await g.click(r.closest(`[data-slot=checkbox-group-item-control]`)),await m(r).toBeChecked()}},x={args:{defaultValue:[]},play:async({canvasElement:e})=>{let t=_(e);await g.tab(),await m(t.getByRole(`checkbox`,{name:`Home`})).toHaveFocus(),await g.tab(),await g.keyboard(` `),await m(t.getByRole(`checkbox`,{name:`Auto`})).toBeChecked(),await m(t.getByRole(`checkbox`,{name:`Home`})).not.toBeChecked()}},S={args:{"aria-label":void 0,"aria-labelledby":`lobs-heading`},render:e=>(0,p.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,p.jsx)(`span`,{id:`lobs-heading`,className:`text-sm font-semibold text-text-input-normal`,children:`Lines of business`}),(0,p.jsx)(d.Root,{...e,children:y.map(({value:e,label:t})=>(0,p.jsx)(d.Item,{value:e,children:t},e))})]}),play:async({canvasElement:e})=>{let t=_(e);await m(t.getByRole(`group`,{name:`Lines of business`})).toBeInTheDocument()}},C={render:()=>{let[e,t]=(0,f.useState)([`home`]),n=y.map(({value:e})=>e);return(0,p.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,p.jsx)(`button`,{type:`button`,className:`w-fit text-sm underline`,onClick:()=>t(e.length===n.length?[]:n),children:e.length===n.length?`Unselect all`:`Select all`}),(0,p.jsx)(d.Root,{"aria-label":`Lines of business`,value:e,onValueChange:t,children:y.map(({value:e,label:t})=>(0,p.jsx)(d.Item,{value:e,children:t},e))}),(0,p.jsx)(`output`,{className:`text-sm`,children:e.join(`, `)||`None`})]})},play:async({canvasElement:e})=>{let t=_(e);await g.click(t.getByRole(`button`,{name:`Select all`}));for(let{label:e}of y)await m(t.getByRole(`checkbox`,{name:e})).toBeChecked();await g.click(t.getByRole(`checkbox`,{name:`Auto`})),await m(t.getByRole(`status`)).toHaveTextContent(`home, renters`)}},w={args:{disabled:!0},play:async({canvasElement:e})=>{let t=_(e);for(let e of t.getAllByRole(`checkbox`))await m(e).toBeDisabled();await m(t.getByText(`Home`)).toHaveStyle({opacity:`0.5`})}},T={args:{"aria-label":void 0,onValueChange:h()},render:e=>(0,p.jsxs)(o.Root,{readOnly:!0,children:[(0,p.jsx)(o.Label,{children:`Lines of business`}),(0,p.jsx)(d.Root,{...e,children:y.map(({value:e,label:t})=>(0,p.jsx)(d.Item,{value:e,children:t},e))})]}),play:async({args:e,canvasElement:t})=>{let n=_(t),r=n.getByRole(`checkbox`,{name:`Auto`});await m(n.getByRole(`group`,{name:`Lines of business`})).toHaveAttribute(`data-readonly`),await m(r).toHaveAttribute(`aria-readonly`,`true`),await m(r).toBeEnabled(),await g.click(r),await g.click(n.getByText(`Home`)),await m(r).not.toBeChecked(),await m(n.getByRole(`checkbox`,{name:`Home`})).toBeChecked(),await m(e.onValueChange).not.toHaveBeenCalled()}},E={args:{defaultValue:[`auto`],onValueChange:h()},render:e=>(0,p.jsxs)(d.Root,{...e,children:[(0,p.jsx)(d.Item,{value:`home`,children:`Home`}),(0,p.jsx)(d.Item,{value:`auto`,disabled:!0,children:`Auto (required by your appointment)`}),(0,p.jsx)(d.Item,{value:`renters`,children:`Renters`})]}),play:async({args:e,canvasElement:t})=>{let n=_(t);await m(n.getByRole(`checkbox`,{name:/Auto/})).toBeDisabled(),await g.click(n.getByRole(`checkbox`,{name:`Home`})),await m(e.onValueChange).toHaveBeenLastCalledWith([`auto`,`home`])}},D={args:{"aria-invalid":!0,"aria-describedby":`lobs-error`,defaultValue:[]},render:e=>(0,p.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,p.jsx)(d.Root,{...e,children:y.map(({value:e,label:t})=>(0,p.jsx)(d.Item,{value:e,children:t},e))}),(0,p.jsx)(`p`,{id:`lobs-error`,className:`text-sm text-text-input-destructive`,children:`Select at least one line of business.`})]}),play:async({canvasElement:e})=>{let t=_(e),n=t.getByRole(`group`,{name:`Lines of business`});await m(n).not.toHaveAttribute(`aria-invalid`),await m(n).toHaveAccessibleDescription(`Select at least one line of business.`);for(let e of t.getAllByRole(`checkbox`))await m(e).toHaveAttribute(`aria-invalid`,`true`)}},O={render:()=>{let[e,t]=(0,f.useState)(null);return(0,p.jsxs)(`form`,{className:`flex flex-col gap-3`,onSubmit:e=>{e.preventDefault(),t(new FormData(e.currentTarget).getAll(`lobs`))},children:[(0,p.jsx)(d.Root,{"aria-label":`Lines of business`,name:`lobs`,defaultValue:[`home`],children:y.map(({value:e,label:t})=>(0,p.jsx)(d.Item,{value:e,children:t},e))}),(0,p.jsx)(`button`,{type:`submit`,className:`w-fit text-sm underline`,children:`Submit`}),e&&(0,p.jsx)(`output`,{className:`text-sm`,children:e.join(`, `)})]})},play:async({canvasElement:e})=>{let t=_(e);await g.click(t.getByRole(`checkbox`,{name:`Renters`})),await g.click(t.getByRole(`button`,{name:`Submit`})),await m(await t.findByRole(`status`)).toHaveTextContent(`home, renters`)}},k={render:e=>(0,p.jsx)(`div`,{className:`w-60`,children:(0,p.jsxs)(d.Root,{...e,children:[(0,p.jsx)(d.Item,{value:`home`,children:`Homeowners, including dwelling fire and condo unit owners policies`}),(0,p.jsx)(d.Item,{value:`auto`,children:`Auto`})]})}),play:async({canvasElement:e})=>{let t=_(e),n=t.getByRole(`checkbox`,{name:/Homeowners/}),r=t.getByText(/Homeowners/),i=n.parentElement.getBoundingClientRect(),a=n.getBoundingClientRect();await m(r.getBoundingClientRect().height).toBeGreaterThan(24),await m(i.top).toBe(r.getBoundingClientRect().top),await m(i.height).toBe(24),await m(a.top-i.top).toBe(4)}},A={args:{orientation:`horizontal`},play:async({canvasElement:e})=>{let t=_(e),[n,r]=t.getAllByRole(`checkbox`).map(e=>e.closest(`[data-slot=checkbox-group-item]`).getBoundingClientRect());await m(t.getByRole(`group`)).toHaveAttribute(`data-orientation`,`horizontal`),await m(r.top).toBe(n.top),await m(r.left-n.right).toBe(24)}},j={render:e=>(0,p.jsxs)(d.Root,{...e,children:[(0,p.jsx)(d.Item,{id:`lob-home`,value:`home`,children:`Home`}),(0,p.jsx)(d.Item,{value:`auto`,children:`Auto`})]}),play:async({canvasElement:e})=>{let t=_(e),n=t.getByRole(`checkbox`,{name:`Home`});await m(n).toHaveAttribute(`id`,`lob-home`),await m(n.closest(`[data-slot=checkbox-group-item]`)).toHaveAttribute(`data-state`,`checked`),await m(t.getByRole(`checkbox`,{name:`Auto`}).id).not.toBe(``)}},M={args:{"aria-label":void 0,defaultValue:[]},render:e=>(0,p.jsxs)(o.Root,{invalid:!0,children:[(0,p.jsxs)(o.Content,{children:[(0,p.jsx)(o.Label,{children:`Lines of business`}),(0,p.jsx)(o.Description,{children:`The lines this agency writes.`})]}),(0,p.jsx)(d.Root,{...e,children:y.map(({value:e,label:t})=>(0,p.jsx)(d.Item,{value:e,children:t},e))}),(0,p.jsx)(o.Error,{errors:[{message:`Select at least one line of business`}]})]}),play:async({canvasElement:e})=>{let t=_(e),n=t.getByRole(`group`,{name:`Lines of business`});await m(n).toHaveAccessibleDescription(/writes.*Select at least one|Select at least one.*writes/),await m(n).not.toHaveAttribute(`aria-invalid`);for(let e of t.getAllByRole(`checkbox`))await m(e).toHaveAttribute(`aria-invalid`,`true`)}},N={args:{"aria-label":`Lines written`,"aria-describedby":`lobs-note`,disabled:!1},render:e=>(0,p.jsxs)(o.Root,{disabled:!0,children:[(0,p.jsxs)(o.Content,{children:[(0,p.jsx)(o.Label,{children:`Lines of business`}),(0,p.jsx)(o.Description,{children:`The lines this agency writes.`})]}),(0,p.jsx)(`p`,{id:`lobs-note`,children:`Ask the principal before changing them.`}),(0,p.jsx)(d.Root,{...e,children:y.map(({value:e,label:t})=>(0,p.jsx)(d.Item,{value:e,children:t},e))})]}),play:async({canvasElement:e})=>{let t=_(e),n=t.getByRole(`group`,{name:`Lines written`});await m(n).not.toHaveAttribute(`aria-labelledby`),await m(n).toHaveAccessibleDescription(`The lines this agency writes. Ask the principal before changing them.`);for(let e of t.getAllByRole(`checkbox`))await m(e).toBeEnabled()}},P={render:()=>{let{control:e,handleSubmit:t}=s({mode:`onBlur`,defaultValues:{lobs:[]}}),[n,r]=(0,f.useState)(null);return(0,p.jsxs)(`form`,{className:`flex flex-col items-start gap-6`,onSubmit:t(e=>r(e.lobs.join(`, `))),children:[(0,p.jsx)(l,{name:`lobs`,control:e,rules:{validate:e=>e.length>0||`Select at least one line of business`},render:({field:e,fieldState:t})=>(0,p.jsxs)(o.Root,{invalid:t.invalid,required:!0,children:[(0,p.jsx)(o.Label,{children:`Lines of business`}),(0,p.jsx)(d.Root,{controlRef:e.ref,value:e.value,onValueChange:e.onChange,onBlur:t=>{t.currentTarget.contains(t.relatedTarget)||e.onBlur()},children:y.map(({value:e,label:t})=>(0,p.jsx)(d.Item,{value:e,children:t},e))}),(0,p.jsx)(o.Error,{errors:[t.error]})]})}),(0,p.jsx)(i,{type:`submit`,children:`Submit`}),n&&(0,p.jsxs)(`output`,{className:`text-sm`,children:[`Submitted: `,n]})]})},play:async({canvasElement:e})=>{let t=_(e),n=t.getByRole(`group`,{name:/Lines of business/});await g.tab(),await g.tab(),await m(t.getByRole(`checkbox`,{name:`Auto`})).toHaveFocus(),await m(n).not.toHaveAccessibleDescription(),await g.tab(),await g.tab(),await m(t.getByRole(`button`,{name:`Submit`})).toHaveFocus(),await m(n).toHaveAccessibleDescription(`Select at least one line of business`),await g.click(t.getByRole(`checkbox`,{name:`Auto`})),await g.click(t.getByRole(`button`,{name:`Submit`})),await m(await t.findByRole(`status`)).toHaveTextContent(`auto`)}},F=[`Default`,`Keyboard`,`LabelledByHeading`,`Controlled`,`Disabled`,`ReadOnly`,`DisabledItem`,`Invalid`,`InForm`,`LongLabel`,`Horizontal`,`ItemId`,`InsideField`,`InsideFieldOverridden`,`WithReactHookForm`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    onValueChange: fn()
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('group', {
      name: 'Lines of business'
    })).toBeInTheDocument();
    await expect(canvas.getByRole('checkbox', {
      name: 'Home'
    })).toBeChecked();
    await userEvent.click(canvas.getByRole('checkbox', {
      name: 'Auto'
    }));
    await expect(canvas.getByRole('checkbox', {
      name: 'Auto'
    })).toBeChecked();
    await expect(args.onValueChange).toHaveBeenLastCalledWith(['home', 'auto']);
    await userEvent.click(canvas.getByText('Home'));
    await expect(canvas.getByRole('checkbox', {
      name: 'Home'
    })).not.toBeChecked();
    await expect(args.onValueChange).toHaveBeenLastCalledWith(['auto']);

    // The padding around the box and the gap before the text toggle too: the label wraps them.
    const renters = canvas.getByRole('checkbox', {
      name: 'Renters'
    });
    await userEvent.click(renters.closest('[data-slot=checkbox-group-item-control]')!);
    await expect(renters).toBeChecked();
  }
}`,...b.parameters?.docs?.source},description:{story:``,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: []
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.tab();
    await expect(canvas.getByRole('checkbox', {
      name: 'Home'
    })).toHaveFocus();
    await userEvent.tab();
    await userEvent.keyboard(' ');
    await expect(canvas.getByRole('checkbox', {
      name: 'Auto'
    })).toBeChecked();
    await expect(canvas.getByRole('checkbox', {
      name: 'Home'
    })).not.toBeChecked();
  }
}`,...x.parameters?.docs?.source},description:{story:`Tab moves between items and Space toggles the focused one, as with
standalone checkboxes.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': undefined,
    'aria-labelledby': 'lobs-heading'
  },
  render: args => <div className="flex flex-col gap-2">
            <span id="lobs-heading" className="text-sm font-semibold text-text-input-normal">
                Lines of business
            </span>
            <CheckboxGroup.Root {...args}>
                {LOBS.map(({
        value,
        label
      }) => <CheckboxGroup.Item key={value} value={value}>
                        {label}
                    </CheckboxGroup.Item>)}
            </CheckboxGroup.Root>
        </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('group', {
      name: 'Lines of business'
    })).toBeInTheDocument();
  }
}`,...S.parameters?.docs?.source},description:{story:``,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [selected, setSelected] = useState<string[]>(['home']);
    const allValues = LOBS.map(({
      value
    }) => value);
    return <div className="flex flex-col gap-3">
                <button type="button" className="w-fit text-sm underline" onClick={() => setSelected(selected.length === allValues.length ? [] : allValues)}>
                    {selected.length === allValues.length ? 'Unselect all' : 'Select all'}
                </button>
                <CheckboxGroup.Root aria-label="Lines of business" value={selected} onValueChange={setSelected}>
                    {LOBS.map(({
          value,
          label
        }) => <CheckboxGroup.Item key={value} value={value}>
                            {label}
                        </CheckboxGroup.Item>)}
                </CheckboxGroup.Root>
                <output className="text-sm">{selected.join(', ') || 'None'}</output>
            </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Select all'
    }));
    for (const {
      label
    } of LOBS) {
      await expect(canvas.getByRole('checkbox', {
        name: label
      })).toBeChecked();
    }
    await userEvent.click(canvas.getByRole('checkbox', {
      name: 'Auto'
    }));
    await expect(canvas.getByRole('status')).toHaveTextContent('home, renters');
  }
}`,...C.parameters?.docs?.source},description:{story:``,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    for (const checkbox of canvas.getAllByRole('checkbox')) {
      await expect(checkbox).toBeDisabled();
    }
    await expect(canvas.getByText('Home')).toHaveStyle({
      opacity: '0.5'
    });
  }
}`,...w.parameters?.docs?.source},description:{story:``,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': undefined,
    onValueChange: fn()
  },
  render: args => <Field.Root readOnly>
            <Field.Label>Lines of business</Field.Label>
            <CheckboxGroup.Root {...args}>
                {LOBS.map(({
        value,
        label
      }) => <CheckboxGroup.Item key={value} value={value}>
                        {label}
                    </CheckboxGroup.Item>)}
            </CheckboxGroup.Root>
        </Field.Root>,
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const auto = canvas.getByRole('checkbox', {
      name: 'Auto'
    });
    await expect(canvas.getByRole('group', {
      name: 'Lines of business'
    })).toHaveAttribute('data-readonly');
    await expect(auto).toHaveAttribute('aria-readonly', 'true');
    await expect(auto).toBeEnabled();
    await userEvent.click(auto);
    await userEvent.click(canvas.getByText('Home'));
    await expect(auto).not.toBeChecked();
    await expect(canvas.getByRole('checkbox', {
      name: 'Home'
    })).toBeChecked();
    await expect(args.onValueChange).not.toHaveBeenCalled();
  }
}`,...T.parameters?.docs?.source},description:{story:"Inside a read-only `Field.Root`, the items stay focusable but do not toggle,\nand each checkbox announces `aria-readonly` (a `group` cannot carry it).",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: ['auto'],
    onValueChange: fn()
  },
  render: args => <CheckboxGroup.Root {...args}>
            <CheckboxGroup.Item value="home">Home</CheckboxGroup.Item>
            <CheckboxGroup.Item value="auto" disabled>
                Auto (required by your appointment)
            </CheckboxGroup.Item>
            <CheckboxGroup.Item value="renters">Renters</CheckboxGroup.Item>
        </CheckboxGroup.Root>,
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('checkbox', {
      name: /Auto/
    })).toBeDisabled();
    await userEvent.click(canvas.getByRole('checkbox', {
      name: 'Home'
    }));
    await expect(args.onValueChange).toHaveBeenLastCalledWith(['auto', 'home']);
  }
}`,...E.parameters?.docs?.source},description:{story:"`disabled` on one item leaves the rest interactive. A checked disabled item\nstays in the value.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-invalid': true,
    'aria-describedby': 'lobs-error',
    defaultValue: []
  },
  render: args => <div className="flex flex-col gap-2">
            <CheckboxGroup.Root {...args}>
                {LOBS.map(({
        value,
        label
      }) => <CheckboxGroup.Item key={value} value={value}>
                        {label}
                    </CheckboxGroup.Item>)}
            </CheckboxGroup.Root>
            <p id="lobs-error" className="text-sm text-text-input-destructive">
                Select at least one line of business.
            </p>
        </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('group', {
      name: 'Lines of business'
    });
    await expect(group).not.toHaveAttribute('aria-invalid');
    await expect(group).toHaveAccessibleDescription('Select at least one line of business.');
    for (const checkbox of canvas.getAllByRole('checkbox')) {
      await expect(checkbox).toHaveAttribute('aria-invalid', 'true');
    }
  }
}`,...D.parameters?.docs?.source},description:{story:"`aria-invalid` on the root reaches every checkbox, not the group element.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [submitted, setSubmitted] = useState<string[] | null>(null);
    return <form className="flex flex-col gap-3" onSubmit={event => {
      event.preventDefault();
      setSubmitted(new FormData(event.currentTarget).getAll('lobs') as string[]);
    }}>
                <CheckboxGroup.Root aria-label="Lines of business" name="lobs" defaultValue={['home']}>
                    {LOBS.map(({
          value,
          label
        }) => <CheckboxGroup.Item key={value} value={value}>
                            {label}
                        </CheckboxGroup.Item>)}
                </CheckboxGroup.Root>
                <button type="submit" className="w-fit text-sm underline">
                    Submit
                </button>
                {submitted && <output className="text-sm">{submitted.join(', ')}</output>}
            </form>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('checkbox', {
      name: 'Renters'
    }));
    await userEvent.click(canvas.getByRole('button', {
      name: 'Submit'
    }));
    await expect(await canvas.findByRole('status')).toHaveTextContent('home, renters');
  }
}`,...O.parameters?.docs?.source},description:{story:"With `name`, each checked item submits `name=value`, so a native form reads\nthe selection with `FormData.getAll`.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: args => <div className="w-60">
            <CheckboxGroup.Root {...args}>
                <CheckboxGroup.Item value="home">
                    Homeowners, including dwelling fire and condo unit owners policies
                </CheckboxGroup.Item>
                <CheckboxGroup.Item value="auto">Auto</CheckboxGroup.Item>
            </CheckboxGroup.Root>
        </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByRole('checkbox', {
      name: /Homeowners/
    });
    const label = canvas.getByText(/Homeowners/);
    const slot = checkbox.parentElement!.getBoundingClientRect();
    const box = checkbox.getBoundingClientRect();
    await expect(label.getBoundingClientRect().height).toBeGreaterThan(24);
    await expect(slot.top).toBe(label.getBoundingClientRect().top);
    await expect(slot.height).toBe(24);
    await expect(box.top - slot.top).toBe(4);
  }
}`,...k.parameters?.docs?.source},description:{story:`A long label wraps under itself and the box stays level with its first line.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'horizontal'
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const [home, auto] = canvas.getAllByRole('checkbox').map(checkbox => checkbox.closest('[data-slot=checkbox-group-item]')!.getBoundingClientRect()) as [DOMRect, DOMRect];
    await expect(canvas.getByRole('group')).toHaveAttribute('data-orientation', 'horizontal');
    await expect(auto.top).toBe(home.top);
    await expect(auto.left - home.right).toBe(24);
  }
}`,...A.parameters?.docs?.source},description:{story:`Items laid in a row, 24px apart, wrapping when the row runs out of room.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: args => <CheckboxGroup.Root {...args}>
            <CheckboxGroup.Item id="lob-home" value="home">
                Home
            </CheckboxGroup.Item>
            <CheckboxGroup.Item value="auto">Auto</CheckboxGroup.Item>
        </CheckboxGroup.Root>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const home = canvas.getByRole('checkbox', {
      name: 'Home'
    });
    await expect(home).toHaveAttribute('id', 'lob-home');
    await expect(home.closest('[data-slot=checkbox-group-item]')).toHaveAttribute('data-state', 'checked');
    await expect(canvas.getByRole('checkbox', {
      name: 'Auto'
    }).id).not.toBe('');
  }
}`,...j.parameters?.docs?.source},description:{story:``,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': undefined,
    defaultValue: []
  },
  render: args => <Field.Root invalid>
            <Field.Content>
                <Field.Label>Lines of business</Field.Label>
                <Field.Description>The lines this agency writes.</Field.Description>
            </Field.Content>
            <CheckboxGroup.Root {...args}>
                {LOBS.map(({
        value,
        label
      }) => <CheckboxGroup.Item key={value} value={value}>
                        {label}
                    </CheckboxGroup.Item>)}
            </CheckboxGroup.Root>
            <Field.Error errors={[{
      message: 'Select at least one line of business'
    }]} />
        </Field.Root>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('group', {
      name: 'Lines of business'
    });
    await expect(group).toHaveAccessibleDescription(/writes.*Select at least one|Select at least one.*writes/);
    await expect(group).not.toHaveAttribute('aria-invalid');
    for (const checkbox of canvas.getAllByRole('checkbox')) {
      await expect(checkbox).toHaveAttribute('aria-invalid', 'true');
    }
  }
}`,...M.parameters?.docs?.source},description:{story:"Inside a `Field.Root`, label, messages, `invalid` and `disabled` reach the group with nothing wired by hand.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Lines written',
    'aria-describedby': 'lobs-note',
    disabled: false
  },
  render: args => <Field.Root disabled>
            <Field.Content>
                <Field.Label>Lines of business</Field.Label>
                <Field.Description>The lines this agency writes.</Field.Description>
            </Field.Content>
            <p id="lobs-note">Ask the principal before changing them.</p>
            <CheckboxGroup.Root {...args}>
                {LOBS.map(({
        value,
        label
      }) => <CheckboxGroup.Item key={value} value={value}>
                        {label}
                    </CheckboxGroup.Item>)}
            </CheckboxGroup.Root>
        </Field.Root>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('group', {
      name: 'Lines written'
    });
    await expect(group).not.toHaveAttribute('aria-labelledby');
    await expect(group).toHaveAccessibleDescription('The lines this agency writes. Ask the principal before changing them.');
    for (const checkbox of canvas.getAllByRole('checkbox')) {
      await expect(checkbox).toBeEnabled();
    }
  }
}`,...N.parameters?.docs?.source},description:{story:"`aria-label` and `disabled={false}` on the group win over the field. Its own\n`aria-describedby` joins the field's messages instead of replacing them.",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => {
    const {
      control,
      handleSubmit
    } = useForm<{
      lobs: string[];
    }>({
      mode: 'onBlur',
      defaultValues: {
        lobs: []
      }
    });
    const [submitted, setSubmitted] = useState<string | null>(null);
    return <form className="flex flex-col items-start gap-6" onSubmit={handleSubmit(data => setSubmitted(data.lobs.join(', ')))}>
                <Controller name="lobs" control={control} rules={{
        validate: lobs => lobs.length > 0 || 'Select at least one line of business'
      }} render={({
        field,
        fieldState
      }) => <Field.Root invalid={fieldState.invalid} required>
                            <Field.Label>Lines of business</Field.Label>
                            <CheckboxGroup.Root controlRef={field.ref} value={field.value} onValueChange={field.onChange} onBlur={event => {
          if (event.currentTarget.contains(event.relatedTarget)) return;
          field.onBlur();
        }}>
                                {LOBS.map(({
            value,
            label
          }) => <CheckboxGroup.Item key={value} value={value}>
                                        {label}
                                    </CheckboxGroup.Item>)}
                            </CheckboxGroup.Root>
                            <Field.Error errors={[fieldState.error]} />
                        </Field.Root>} />
                <Button type="submit">Submit</Button>
                {submitted && <output className="text-sm">Submitted: {submitted}</output>}
            </form>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('group', {
      name: /Lines of business/
    });
    await userEvent.tab();
    await userEvent.tab();
    await expect(canvas.getByRole('checkbox', {
      name: 'Auto'
    })).toHaveFocus();
    await expect(group).not.toHaveAccessibleDescription();
    await userEvent.tab();
    await userEvent.tab();
    await expect(canvas.getByRole('button', {
      name: 'Submit'
    })).toHaveFocus();
    await expect(group).toHaveAccessibleDescription('Select at least one line of business');
    await userEvent.click(canvas.getByRole('checkbox', {
      name: 'Auto'
    }));
    await userEvent.click(canvas.getByRole('button', {
      name: 'Submit'
    }));
    await expect(await canvas.findByRole('status')).toHaveTextContent('auto');
  }
}`,...P.parameters?.docs?.source},description:{story:"Wired to react-hook-form through `Controller`. Tab moves the focus from one\ncheckbox to the next, so a plain `onBlur={field.onBlur}` would validate on\nevery step: report the blur only when the focus leaves the group, as\n`FormCheckboxGroup` does.",...P.parameters?.docs?.description}}}})))()}I();export{C as Controlled,b as Default,w as Disabled,E as DisabledItem,A as Horizontal,O as InForm,M as InsideField,N as InsideFieldOverridden,D as Invalid,j as ItemId,x as Keyboard,S as LabelledByHeading,k as LongLabel,T as ReadOnly,P as WithReactHookForm,F as __namedExportsOrder,v as default};