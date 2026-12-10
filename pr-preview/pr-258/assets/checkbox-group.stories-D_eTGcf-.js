import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t}from"./iframe-Dq3xDw7O.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,t as i}from"./field-Jjom_-2C.js";import{n as a,t as o}from"./checkbox-group-nBPgXM5z.js";var s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{s=t(),a(),r(),c=n(),{expect:l,fn:u,userEvent:d,within:f}=__STORYBOOK_MODULE_TEST__,p={title:`Components/CheckboxGroup`,component:o.Root,tags:[`autodocs`],argTypes:{disabled:{control:`boolean`},orientation:{control:`inline-radio`,options:[`vertical`,`horizontal`]},"aria-invalid":{control:`boolean`},onValueChange:{action:`valueChange`}},args:{"aria-label":`Lines of business`,defaultValue:[`home`]},render:e=>(0,c.jsx)(o.Root,{...e,children:m.map(({value:e,label:t})=>(0,c.jsx)(o.Item,{value:e,children:t},e))}),parameters:{docs:{description:{component:"`Root` owns the checked values; each `Item` is a `Checkbox` with its label."}}}},m=[{value:`home`,label:`Home`},{value:`auto`,label:`Auto`},{value:`renters`,label:`Renters`}],h={args:{onValueChange:u()},play:async({args:e,canvasElement:t})=>{let n=f(t);await l(n.getByRole(`group`,{name:`Lines of business`})).toBeInTheDocument(),await l(n.getByRole(`checkbox`,{name:`Home`})).toBeChecked(),await d.click(n.getByRole(`checkbox`,{name:`Auto`})),await l(n.getByRole(`checkbox`,{name:`Auto`})).toBeChecked(),await l(e.onValueChange).toHaveBeenLastCalledWith([`home`,`auto`]),await d.click(n.getByText(`Home`)),await l(n.getByRole(`checkbox`,{name:`Home`})).not.toBeChecked(),await l(e.onValueChange).toHaveBeenLastCalledWith([`auto`]);let r=n.getByRole(`checkbox`,{name:`Renters`});await d.click(r.closest(`[data-slot=checkbox-group-item-control]`)),await l(r).toBeChecked()}},g={args:{defaultValue:[]},play:async({canvasElement:e})=>{let t=f(e);await d.tab(),await l(t.getByRole(`checkbox`,{name:`Home`})).toHaveFocus(),await d.tab(),await d.keyboard(` `),await l(t.getByRole(`checkbox`,{name:`Auto`})).toBeChecked(),await l(t.getByRole(`checkbox`,{name:`Home`})).not.toBeChecked()}},_={args:{"aria-label":void 0,"aria-labelledby":`lobs-heading`},render:e=>(0,c.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,c.jsx)(`span`,{id:`lobs-heading`,className:`text-sm font-semibold text-text-input-normal`,children:`Lines of business`}),(0,c.jsx)(o.Root,{...e,children:m.map(({value:e,label:t})=>(0,c.jsx)(o.Item,{value:e,children:t},e))})]}),play:async({canvasElement:e})=>{let t=f(e);await l(t.getByRole(`group`,{name:`Lines of business`})).toBeInTheDocument()}},v={render:()=>{let[e,t]=(0,s.useState)([`home`]),n=m.map(({value:e})=>e);return(0,c.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,c.jsx)(`button`,{type:`button`,className:`w-fit text-sm underline`,onClick:()=>t(e.length===n.length?[]:n),children:e.length===n.length?`Unselect all`:`Select all`}),(0,c.jsx)(o.Root,{"aria-label":`Lines of business`,value:e,onValueChange:t,children:m.map(({value:e,label:t})=>(0,c.jsx)(o.Item,{value:e,children:t},e))}),(0,c.jsx)(`output`,{className:`text-sm`,children:e.join(`, `)||`None`})]})},play:async({canvasElement:e})=>{let t=f(e);await d.click(t.getByRole(`button`,{name:`Select all`}));for(let{label:e}of m)await l(t.getByRole(`checkbox`,{name:e})).toBeChecked();await d.click(t.getByRole(`checkbox`,{name:`Auto`})),await l(t.getByRole(`status`)).toHaveTextContent(`home, renters`)}},y={args:{disabled:!0},play:async({canvasElement:e})=>{let t=f(e);for(let e of t.getAllByRole(`checkbox`))await l(e).toBeDisabled();await l(t.getByText(`Home`)).toHaveStyle({opacity:`0.5`})}},b={args:{"aria-label":void 0,onValueChange:u()},render:e=>(0,c.jsxs)(i.Root,{readOnly:!0,children:[(0,c.jsx)(i.Label,{children:`Lines of business`}),(0,c.jsx)(o.Root,{...e,children:m.map(({value:e,label:t})=>(0,c.jsx)(o.Item,{value:e,children:t},e))})]}),play:async({args:e,canvasElement:t})=>{let n=f(t),r=n.getByRole(`checkbox`,{name:`Auto`});await l(n.getByRole(`group`,{name:`Lines of business`})).toHaveAttribute(`data-readonly`),await l(r).toHaveAttribute(`aria-readonly`,`true`),await l(r).toBeEnabled(),await d.click(r),await d.click(n.getByText(`Home`)),await l(r).not.toBeChecked(),await l(n.getByRole(`checkbox`,{name:`Home`})).toBeChecked(),await l(e.onValueChange).not.toHaveBeenCalled()}},x={args:{defaultValue:[`auto`],onValueChange:u()},render:e=>(0,c.jsxs)(o.Root,{...e,children:[(0,c.jsx)(o.Item,{value:`home`,children:`Home`}),(0,c.jsx)(o.Item,{value:`auto`,disabled:!0,children:`Auto (required by your appointment)`}),(0,c.jsx)(o.Item,{value:`renters`,children:`Renters`})]}),play:async({args:e,canvasElement:t})=>{let n=f(t);await l(n.getByRole(`checkbox`,{name:/Auto/})).toBeDisabled(),await d.click(n.getByRole(`checkbox`,{name:`Home`})),await l(e.onValueChange).toHaveBeenLastCalledWith([`auto`,`home`])}},S={args:{"aria-invalid":!0,"aria-describedby":`lobs-error`,defaultValue:[]},render:e=>(0,c.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,c.jsx)(o.Root,{...e,children:m.map(({value:e,label:t})=>(0,c.jsx)(o.Item,{value:e,children:t},e))}),(0,c.jsx)(`p`,{id:`lobs-error`,className:`text-sm text-text-input-destructive`,children:`Select at least one line of business.`})]}),play:async({canvasElement:e})=>{let t=f(e),n=t.getByRole(`group`,{name:`Lines of business`});await l(n).not.toHaveAttribute(`aria-invalid`),await l(n).toHaveAccessibleDescription(`Select at least one line of business.`);for(let e of t.getAllByRole(`checkbox`))await l(e).toHaveAttribute(`aria-invalid`,`true`)}},C={render:()=>{let[e,t]=(0,s.useState)(null);return(0,c.jsxs)(`form`,{className:`flex flex-col gap-3`,onSubmit:e=>{e.preventDefault(),t(new FormData(e.currentTarget).getAll(`lobs`))},children:[(0,c.jsx)(o.Root,{"aria-label":`Lines of business`,name:`lobs`,defaultValue:[`home`],children:m.map(({value:e,label:t})=>(0,c.jsx)(o.Item,{value:e,children:t},e))}),(0,c.jsx)(`button`,{type:`submit`,className:`w-fit text-sm underline`,children:`Submit`}),e&&(0,c.jsx)(`output`,{className:`text-sm`,children:e.join(`, `)})]})},play:async({canvasElement:e})=>{let t=f(e);await d.click(t.getByRole(`checkbox`,{name:`Renters`})),await d.click(t.getByRole(`button`,{name:`Submit`})),await l(await t.findByRole(`status`)).toHaveTextContent(`home, renters`)}},w={render:e=>(0,c.jsx)(`div`,{className:`w-60`,children:(0,c.jsxs)(o.Root,{...e,children:[(0,c.jsx)(o.Item,{value:`home`,children:`Homeowners, including dwelling fire and condo unit owners policies`}),(0,c.jsx)(o.Item,{value:`auto`,children:`Auto`})]})}),play:async({canvasElement:e})=>{let t=f(e),n=t.getByRole(`checkbox`,{name:/Homeowners/}),r=t.getByText(/Homeowners/),i=n.parentElement.getBoundingClientRect(),a=n.getBoundingClientRect();await l(r.getBoundingClientRect().height).toBeGreaterThan(24),await l(i.top).toBe(r.getBoundingClientRect().top),await l(i.height).toBe(24),await l(a.top-i.top).toBe(4)}},T={args:{orientation:`horizontal`},play:async({canvasElement:e})=>{let t=f(e),[n,r]=t.getAllByRole(`checkbox`).map(e=>e.closest(`[data-slot=checkbox-group-item]`).getBoundingClientRect());await l(t.getByRole(`group`)).toHaveAttribute(`data-orientation`,`horizontal`),await l(r.top).toBe(n.top),await l(r.left-n.right).toBe(24)}},E={render:e=>(0,c.jsxs)(o.Root,{...e,children:[(0,c.jsx)(o.Item,{id:`lob-home`,value:`home`,children:`Home`}),(0,c.jsx)(o.Item,{value:`auto`,children:`Auto`})]}),play:async({canvasElement:e})=>{let t=f(e),n=t.getByRole(`checkbox`,{name:`Home`});await l(n).toHaveAttribute(`id`,`lob-home`),await l(n.closest(`[data-slot=checkbox-group-item]`)).toHaveAttribute(`data-state`,`checked`),await l(t.getByRole(`checkbox`,{name:`Auto`}).id).not.toBe(``)}},D={args:{"aria-label":void 0,defaultValue:[]},render:e=>(0,c.jsxs)(i.Root,{invalid:!0,children:[(0,c.jsxs)(i.Content,{children:[(0,c.jsx)(i.Label,{children:`Lines of business`}),(0,c.jsx)(i.Description,{children:`The lines this agency writes.`})]}),(0,c.jsx)(o.Root,{...e,children:m.map(({value:e,label:t})=>(0,c.jsx)(o.Item,{value:e,children:t},e))}),(0,c.jsx)(i.Error,{errors:[{message:`Select at least one line of business`}]})]}),play:async({canvasElement:e})=>{let t=f(e),n=t.getByRole(`group`,{name:`Lines of business`});await l(n).toHaveAccessibleDescription(/writes.*Select at least one|Select at least one.*writes/),await l(n).not.toHaveAttribute(`aria-invalid`);for(let e of t.getAllByRole(`checkbox`))await l(e).toHaveAttribute(`aria-invalid`,`true`)}},O={args:{"aria-label":`Lines written`,"aria-describedby":`lobs-note`,disabled:!1},render:e=>(0,c.jsxs)(i.Root,{disabled:!0,children:[(0,c.jsxs)(i.Content,{children:[(0,c.jsx)(i.Label,{children:`Lines of business`}),(0,c.jsx)(i.Description,{children:`The lines this agency writes.`})]}),(0,c.jsx)(`p`,{id:`lobs-note`,children:`Ask the principal before changing them.`}),(0,c.jsx)(o.Root,{...e,children:m.map(({value:e,label:t})=>(0,c.jsx)(o.Item,{value:e,children:t},e))})]}),play:async({canvasElement:e})=>{let t=f(e),n=t.getByRole(`group`,{name:`Lines written`});await l(n).not.toHaveAttribute(`aria-labelledby`),await l(n).toHaveAccessibleDescription(`The lines this agency writes. Ask the principal before changing them.`);for(let e of t.getAllByRole(`checkbox`))await l(e).toBeEnabled()}},k=[`Default`,`Keyboard`,`LabelledByHeading`,`Controlled`,`Disabled`,`ReadOnly`,`DisabledItem`,`Invalid`,`InForm`,`LongLabel`,`Horizontal`,`ItemId`,`InsideField`,`InsideFieldOverridden`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source},description:{story:`@summary Uncontrolled group with one item checked`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source},description:{story:`Tab moves between items and Space toggles the focused one, as with
standalone checkboxes.

@summary Keyboard navigation and toggling`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source},description:{story:`@summary Group named by a visible heading`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source},description:{story:`@summary Controlled group with a select-all parent`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source},description:{story:`@summary Whole group disabled`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source},description:{story:"Inside a read-only `Field.Root`, the items stay focusable but do not toggle,\nand each checkbox announces `aria-readonly` (a `group` cannot carry it).\n\n@summary Read-only through a surrounding Field",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source},description:{story:`\`disabled\` on one item leaves the rest interactive. A checked disabled item
stays in the value.

@summary One item disabled`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source},description:{story:`\`aria-invalid\` on the root reaches every checkbox, not the group element.

@summary Failed validation, forwarded to the items`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source},description:{story:"With `name`, each checked item submits `name=value`, so a native form reads\nthe selection with `FormData.getAll`.\n\n@summary Native form submission",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source},description:{story:`A long label wraps under itself and the box stays level with its first line.

@summary Wrapping label keeps the box on the first line`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source},description:{story:`Items laid in a row, 24px apart, wrapping when the row runs out of room.

@summary Items in a row`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source},description:{story:`@summary Item id reaches the checkbox`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source},description:{story:"Inside a `Field.Root`, label, messages, `invalid` and `disabled` reach the group with nothing wired by hand.\n\n@summary Wired to a surrounding Field",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source},description:{story:"`aria-label` and `disabled={false}` on the group win over the field. Its own\n`aria-describedby` joins the field's messages instead of replacing them.\n\n@summary Own props override the Field wiring",...O.parameters?.docs?.description}}}})))()}A();export{v as Controlled,h as Default,y as Disabled,x as DisabledItem,T as Horizontal,C as InForm,D as InsideField,O as InsideFieldOverridden,S as Invalid,E as ItemId,g as Keyboard,_ as LabelledByHeading,w as LongLabel,b as ReadOnly,k as __namedExportsOrder,p as default};