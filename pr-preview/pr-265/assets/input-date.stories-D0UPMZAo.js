import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t}from"./iframe-DqTnIvyT.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,t as i}from"./button-D8NgtGwD.js";import{n as a,t as o}from"./label-CNlsSf6c.js";import{n as s,t as c}from"./field-BR0FWQbZ.js";import{n as l,t as u}from"./field-text-5j_-YQse.js";import{n as d,t as f}from"./input-date-CayssUyv.js";var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{p=t(),r(),s(),l(),a(),d(),m=n(),{expect:h,fn:g,userEvent:_,waitFor:v,within:y}=__STORYBOOK_MODULE_TEST__,b={title:`Components/InputDate`,component:f,tags:[`autodocs`],argTypes:{size:{control:`radio`,options:[`sm`,`md`,`lg`]},disabled:{control:`boolean`},readOnly:{control:`boolean`},"aria-invalid":{control:`boolean`},min:{control:`text`},max:{control:`text`}},args:{"aria-label":`Effective date`,onValueChange:g()},decorators:[e=>(0,m.jsx)(`div`,{className:`max-w-96`,children:(0,m.jsx)(e,{})})],parameters:{docs:{description:{component:"InputDate is a typed US date field: month, day and year as separate\nsegments in an `Input` frame. Its value is a `YYYY-MM-DD` string, and\n`onValueChange` receives it once the three segments are filled in."}}}},x=[`!dev`,`!autodocs`,`!manifest`],S=e=>{let[t,n,r]=y(e).getAllByRole(`spinbutton`);if(!t||!n||!r)throw Error(`InputDate renders three segments`);return[t,n,r]},C={},w={render:({"aria-label":e,...t})=>(0,m.jsxs)(u,{children:[(0,m.jsx)(o,{children:`Effective date`}),(0,m.jsx)(f,{...t}),(0,m.jsx)(c.Description,{children:`The day the policy starts.`})]})},T={render:({"aria-label":e,...t})=>(0,m.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,m.jsx)(f,{...t,size:`sm`,"aria-label":`Small date`}),(0,m.jsx)(f,{...t,size:`md`,"aria-label":`Medium date`}),(0,m.jsx)(f,{...t,size:`lg`,"aria-label":`Large date`})]})},E={render:({"aria-label":e,...t})=>(0,m.jsxs)(u,{invalid:!0,children:[(0,m.jsx)(o,{children:`Effective date`}),(0,m.jsx)(f,{...t,defaultValue:`2027-02-13`}),(0,m.jsx)(c.Error,{errors:[{message:`The policy cannot start on a weekend.`}]})]})},D={args:{disabled:!0,defaultValue:`2027-01-15`}},O={args:{readOnly:!0,defaultValue:`2027-01-15`}},k={tags:x,play:async({args:e,canvasElement:t})=>{let[n,r,i]=S(t);await _.click(n),await _.keyboard(`01152027`),await h(n).toHaveTextContent(`01`),await h(r).toHaveTextContent(`15`),await h(i).toHaveTextContent(`2027`),await h(i).toHaveFocus(),await h(e.onValueChange).toHaveBeenLastCalledWith(`2027-01-15`),await _.keyboard(`{Backspace}{Backspace}{Backspace}{Backspace}`),await h(e.onValueChange).toHaveBeenLastCalledWith(null),await h(n).toHaveTextContent(`01`),await h(r).toHaveTextContent(`15`)}},A={tags:x,args:{defaultValue:`2027-01-15`},play:async({args:e,canvasElement:t})=>{let[n,r,i]=S(t);await h(n).toHaveTextContent(`01`),await h(r).toHaveTextContent(`15`),await h(i).toHaveTextContent(`2027`),await h(e.onValueChange).not.toHaveBeenCalled(),await _.click(i),await _.keyboard(`{Backspace}{Backspace}{Backspace}{Backspace}`),await h(e.onValueChange).toHaveBeenLastCalledWith(null),await h(n).toHaveTextContent(`01`),await h(r).toHaveTextContent(`15`)}},j={tags:x,args:{value:`01/15/2027`},play:async({args:e,canvasElement:t})=>{let[n]=S(t);await h(n).toHaveTextContent(`mm`),await new Promise(e=>setTimeout(e,50)),await h(e.onValueChange).not.toHaveBeenCalled()}},M={tags:x,render:function(e){let[t,n]=(0,p.useState)(`2027-03-09`);return(0,m.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,m.jsx)(f,{...e,value:t,onValueChange:t=>{n(t),e.onValueChange?.(t)}}),(0,m.jsx)(`output`,{children:t??`empty`}),(0,m.jsx)(i,{type:`button`,onClick:()=>n(`2026-12-01`),children:`Load saved date`})]})},play:async({args:e,canvasElement:t})=>{let n=y(t),[r,i]=S(t);await h(r).toHaveTextContent(`03`),await h(i).toHaveTextContent(`09`),await _.click(i),await _.keyboard(`{Backspace}{Backspace}`),await h(e.onValueChange).toHaveBeenLastCalledWith(null),await h(n.getByText(`empty`)).toBeInTheDocument(),await h(r).toHaveTextContent(`03`),await h(S(t)[2]).toHaveTextContent(`2027`),await _.click(n.getByRole(`button`,{name:`Load saved date`})),await h(r).toHaveTextContent(`12`),await h(i).toHaveTextContent(`01`),await h(S(t)[2]).toHaveTextContent(`2026`)}},N={tags:x,play:async({args:e,canvasElement:t})=>{let[n]=S(t);await _.click(n),await _.keyboard(`02282027`),await h(e.onValueChange).toHaveBeenLastCalledWith(`2027-02-28`),await _.click(S(t)[1]),await _.keyboard(`30`),await h(e.onValueChange).toHaveBeenLastCalledWith(null)}},P={tags:x,args:{min:`2027-01-01`,max:`2027-12-31`},play:async({canvasElement:e})=>{let[t]=S(e),n=e.querySelector(`[data-slot=input-date]`);await _.click(t),await _.keyboard(`06152027`),await h(n).not.toHaveAttribute(`data-invalid`),await _.click(t),await _.keyboard(`06152028`),await h(n).toHaveAttribute(`data-invalid`),await h(t).toHaveAttribute(`aria-invalid`,`true`)}},F={tags:x,render:({"aria-label":e,...t})=>(0,m.jsxs)(u,{invalid:!0,required:!0,children:[(0,m.jsx)(o,{children:`Effective date`}),(0,m.jsx)(f,{...t}),(0,m.jsx)(c.Description,{children:`The day the policy starts.`}),(0,m.jsx)(c.Error,{children:`Enter the effective date.`})]}),play:async({canvasElement:e})=>{let t=y(e),n=t.getByRole(`group`,{name:`Effective date`}),[r]=S(e);await h(n).toHaveAccessibleDescription(/The day the policy starts\./),await _.click(t.getByText(`Effective date`)),await h(r).toHaveFocus(),await h(r).toHaveAttribute(`aria-invalid`,`true`),await h(r).toHaveAttribute(`aria-required`,`true`),await h(e.querySelector(`[data-slot=input-date]`)).toHaveAttribute(`data-invalid`)}},I={tags:x,args:{onBlur:g()},render:e=>(0,m.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,m.jsx)(f,{...e}),(0,m.jsx)(i,{type:`button`,children:`Next`})]}),play:async({args:e,canvasElement:t})=>{let[n]=S(t);await _.click(n),await _.tab(),await _.tab(),await h(e.onBlur).not.toHaveBeenCalled(),await _.tab(),await h(e.onBlur).toHaveBeenCalledTimes(1)}},L={tags:x,render:e=>{let t=e.onValueChange;return(0,m.jsxs)(`form`,{"aria-label":`Policy`,onSubmit:e=>{e.preventDefault(),t?.(new FormData(e.currentTarget).get(`effectiveDate`))},children:[(0,m.jsx)(f,{...e,onValueChange:void 0,name:`effectiveDate`}),(0,m.jsx)(i,{type:`submit`,children:`Save`})]})},play:async({args:e,canvasElement:t})=>{let n=y(t),[r]=S(t);await _.click(n.getByRole(`button`,{name:`Save`})),await h(e.onValueChange).toHaveBeenLastCalledWith(``),await _.click(r),await _.keyboard(`01152027`),await _.click(n.getByRole(`button`,{name:`Save`})),await h(e.onValueChange).toHaveBeenLastCalledWith(`2027-01-15`),await _.click(S(t)[2]),await _.keyboard(`{Backspace}{Backspace}{Backspace}{Backspace}`),await _.click(n.getByRole(`button`,{name:`Save`})),await h(e.onValueChange).toHaveBeenLastCalledWith(``)}},R={tags:x,render:e=>(0,m.jsxs)(`form`,{"aria-label":`Policy`,onSubmit:t=>{t.preventDefault(),e.onValueChange?.(new FormData(t.currentTarget).get(`effectiveDate`))},children:[(0,m.jsx)(f,{...e,onValueChange:void 0,name:`effectiveDate`,disabled:!0}),(0,m.jsx)(i,{type:`submit`,children:`Save`})]}),args:{defaultValue:`2027-01-15`},play:async({args:e,canvasElement:t})=>{await _.click(y(t).getByRole(`button`,{name:`Save`})),await h(e.onValueChange).toHaveBeenLastCalledWith(null)}},z={tags:x,render:e=>(0,m.jsxs)(`form`,{"aria-label":`Policy`,className:`flex flex-col gap-2`,children:[(0,m.jsx)(f,{...e,"aria-label":`Effective date`,name:`effectiveDate`}),(0,m.jsx)(f,{...e,"aria-label":`Renewal date`,defaultValue:`2028-01-15`}),(0,m.jsx)(i,{type:`reset`,children:`Reset`})]}),play:async({canvasElement:e})=>{let t=y(e),n=()=>y(t.getByRole(`group`,{name:`Effective date`})),r=()=>y(t.getByRole(`group`,{name:`Renewal date`}));await _.click(n().getAllByRole(`spinbutton`)[0]),await _.keyboard(`0115`),await _.click(r().getAllByRole(`spinbutton`)[2]),await _.keyboard(`{Backspace}`),await _.click(t.getByRole(`button`,{name:`Reset`})),await v(()=>h(n().getAllByRole(`spinbutton`)[0]).toHaveTextContent(`mm`)),await h(n().getAllByRole(`spinbutton`)[1]).toHaveTextContent(`dd`),await h(r().getAllByRole(`spinbutton`)[2]).toHaveTextContent(`2028`)}},B={tags:x,render:function(e){let t=(0,p.useRef)(null);return(0,m.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,m.jsx)(f,{...e,controlRef:t}),(0,m.jsx)(i,{type:`button`,onClick:()=>t.current?.focus(),children:`Focus the date`})]})},play:async({canvasElement:e})=>{let t=y(e);await _.click(t.getByRole(`button`,{name:`Focus the date`})),await v(()=>h(S(e)[0]).toHaveFocus())}},V={tags:x,render:e=>(0,m.jsxs)(`div`,{className:`flex flex-col gap-6`,children:[(0,m.jsxs)(`label`,{className:`flex flex-col gap-2 text-sm`,children:[`Wrapped date`,(0,m.jsx)(f,{...e})]}),(0,m.jsxs)(`div`,{"data-testid":`row`,className:`flex items-center gap-2`,children:[(0,m.jsx)(f,{"aria-label":`Row date`,className:`w-40`}),(0,m.jsx)(i,{children:`Go`})]})]}),play:async({canvasElement:e})=>{let t=y(e),[n,,r]=S(t.getByRole(`group`,{name:`Effective date`}));await _.click(r),await h(r).toHaveFocus(),await _.click(t.getByText(`Wrapped date`)),await h(n).toHaveFocus(),await _.keyboard(`01`),await h(n).toHaveTextContent(`01`);let i=t.getByRole(`group`,{name:`Row date`}).getBoundingClientRect(),a=t.getByRole(`button`,{name:`Go`}).getBoundingClientRect();await h(i.width).toBe(160),await h(a.left-i.right).toBe(8)}},H=[`Default`,`InAField`,`Sizes`,`Invalid`,`Disabled`,`ReadOnly`,`TypesADate`,`StartsFromADefaultValue`,`IgnoresAValueThatIsNotADate`,`Controlled`,`RejectsAMissingDay`,`OutsideTheBounds`,`TakesTheFieldWiring`,`BlursOnLeave`,`SubmitsWithANativeForm`,`LeavesADisabledDateOut`,`StartsOverOnAFormReset`,`FocusesThroughControlRef`,`InsideALabelAndARow`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{}`,...C.parameters?.docs?.source},description:{story:`An empty date field. Type the digits and the focus moves from month to day
to year; the arrow keys step the segment in focus.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: ({
    'aria-label': _ariaLabel,
    ...args
  }) => <FieldText>
            <Label>Effective date</Label>
            <InputDate {...args} />
            <Field.Description>The day the policy starts.</Field.Description>
        </FieldText>
}`,...w.parameters?.docs?.source},description:{story:"Inside a `FieldText`, with a label and a description: the field names the\ndate group after its label and describes it with the description.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: ({
    'aria-label': _ariaLabel,
    ...args
  }) => <div className="flex flex-col gap-4">
            <InputDate {...args} size="sm" aria-label="Small date" />
            <InputDate {...args} size="md" aria-label="Medium date" />
            <InputDate {...args} size="lg" aria-label="Large date" />
        </div>
}`,...T.parameters?.docs?.source},description:{story:"The three heights, `sm` (32px), `md` (40px, the default) and `lg` (48px),\nas on `Input`.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: ({
    'aria-label': _ariaLabel,
    ...args
  }) => <FieldText invalid>
            <Label>Effective date</Label>
            <InputDate {...args} defaultValue="2027-02-13" />
            <Field.Error errors={[{
      message: 'The policy cannot start on a weekend.'
    }]} />
        </FieldText>
}`,...E.parameters?.docs?.source},description:{story:"Inside an invalid `FieldText`, the field takes `aria-invalid`, which draws the\nerror border, and is described by the error, as an `Input` is.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    defaultValue: '2027-01-15'
  }
}`,...D.parameters?.docs?.source},description:{story:`A disabled field shows its date dimmed, leaves the tab order and is left out
of a form's data.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    readOnly: true,
    defaultValue: '2027-01-15'
  }
}`,...O.parameters?.docs?.source},description:{story:`A read-only field keeps its date focusable and submitted, but the segments
do not change.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  play: async ({
    args,
    canvasElement
  }) => {
    const [month, day, year] = segments(canvasElement);
    await userEvent.click(month);
    await userEvent.keyboard('01152027');
    await expect(month).toHaveTextContent('01');
    await expect(day).toHaveTextContent('15');
    await expect(year).toHaveTextContent('2027');
    await expect(year).toHaveFocus();
    await expect(args.onValueChange).toHaveBeenLastCalledWith('2027-01-15');
    await userEvent.keyboard('{Backspace}{Backspace}{Backspace}{Backspace}');
    await expect(args.onValueChange).toHaveBeenLastCalledWith(null);
    await expect(month).toHaveTextContent('01');
    await expect(day).toHaveTextContent('15');
  }
}`,...k.parameters?.docs?.source},description:{story:"Typing the eight digits fills the three segments and calls `onValueChange`\nwith the date as `YYYY-MM-DD`. A Backspace on the year empties the value\nagain while month and day stay.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  args: {
    defaultValue: '2027-01-15'
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const [month, day, year] = segments(canvasElement);
    await expect(month).toHaveTextContent('01');
    await expect(day).toHaveTextContent('15');
    await expect(year).toHaveTextContent('2027');
    await expect(args.onValueChange).not.toHaveBeenCalled();
    await userEvent.click(year);
    await userEvent.keyboard('{Backspace}{Backspace}{Backspace}{Backspace}');
    await expect(args.onValueChange).toHaveBeenLastCalledWith(null);
    await expect(month).toHaveTextContent('01');
    await expect(day).toHaveTextContent('15');
  }
}`,...A.parameters?.docs?.source},description:{story:"An uncontrolled field starts from `defaultValue`; clearing a segment calls\n`onValueChange` with `null` and keeps the other two.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  args: {
    value: '01/15/2027'
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const [month] = segments(canvasElement);
    await expect(month).toHaveTextContent('mm');
    await new Promise(resolve => setTimeout(resolve, 50));
    await expect(args.onValueChange).not.toHaveBeenCalled();
  }
}`,...j.parameters?.docs?.source},description:{story:"A value that is not `YYYY-MM-DD` shows as empty and is not reported back, so\na form holding one is not marked as changed.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: function Render(args) {
    const [date, setDate] = useState<string | null>('2027-03-09');
    return <div className="flex flex-col gap-2">
                <InputDate {...args} value={date} onValueChange={next => {
        setDate(next);
        args.onValueChange?.(next);
      }} />
                <output>{date ?? 'empty'}</output>
                <Button type="button" onClick={() => setDate('2026-12-01')}>
                    Load saved date
                </Button>
            </div>;
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const [month, day] = segments(canvasElement);
    await expect(month).toHaveTextContent('03');
    await expect(day).toHaveTextContent('09');
    await userEvent.click(day);
    await userEvent.keyboard('{Backspace}{Backspace}');
    await expect(args.onValueChange).toHaveBeenLastCalledWith(null);
    await expect(canvas.getByText('empty')).toBeInTheDocument();
    await expect(month).toHaveTextContent('03');
    await expect(segments(canvasElement)[2]).toHaveTextContent('2027');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Load saved date'
    }));
    await expect(month).toHaveTextContent('12');
    await expect(day).toHaveTextContent('01');
    await expect(segments(canvasElement)[2]).toHaveTextContent('2026');
  }
}`,...M.parameters?.docs?.source},description:{story:"A controlled field shows the date it is given. Clearing a segment calls\n`onValueChange` with `null` and leaves the other two segments as they were;\na new value from outside (a reset) fills all three.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  play: async ({
    args,
    canvasElement
  }) => {
    const [month] = segments(canvasElement);
    await userEvent.click(month);
    await userEvent.keyboard('02282027');
    await expect(args.onValueChange).toHaveBeenLastCalledWith('2027-02-28');
    await userEvent.click(segments(canvasElement)[1]);
    await userEvent.keyboard('30');
    await expect(args.onValueChange).toHaveBeenLastCalledWith(null);
  }
}`,...N.parameters?.docs?.source},description:{story:"A day the month does not have (February 30th) is not a date: `onValueChange` gets `null`.",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  args: {
    min: '2027-01-01',
    max: '2027-12-31'
  },
  play: async ({
    canvasElement
  }) => {
    const [month] = segments(canvasElement);
    const frame = canvasElement.querySelector('[data-slot=input-date]');
    await userEvent.click(month);
    await userEvent.keyboard('06152027');
    await expect(frame).not.toHaveAttribute('data-invalid');
    await userEvent.click(month);
    await userEvent.keyboard('06152028');
    await expect(frame).toHaveAttribute('data-invalid');
    await expect(month).toHaveAttribute('aria-invalid', 'true');
  }
}`,...P.parameters?.docs?.source},description:{story:"A date outside `min` and `max` marks the segments invalid and paints the frame.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: ({
    'aria-label': _ariaLabel,
    ...args
  }) => <FieldText invalid required>
            <Label>Effective date</Label>
            <InputDate {...args} />
            <Field.Description>The day the policy starts.</Field.Description>
            <Field.Error>Enter the effective date.</Field.Error>
        </FieldText>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('group', {
      name: 'Effective date'
    });
    const [month] = segments(canvasElement);
    await expect(group).toHaveAccessibleDescription(/The day the policy starts\\./);
    await userEvent.click(canvas.getByText('Effective date'));
    await expect(month).toHaveFocus();
    await expect(month).toHaveAttribute('aria-invalid', 'true');
    await expect(month).toHaveAttribute('aria-required', 'true');
    await expect(canvasElement.querySelector('[data-slot=input-date]')).toHaveAttribute('data-invalid');
  }
}`,...F.parameters?.docs?.source},description:{story:`Inside a \`FieldText\` the group takes its name from the label, its
description and states from the field, and a click on the label focuses the
month.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  args: {
    onBlur: fn()
  },
  render: args => <div className="flex flex-col gap-2">
            <InputDate {...args} />
            <Button type="button">Next</Button>
        </div>,
  play: async ({
    args,
    canvasElement
  }) => {
    const [month] = segments(canvasElement);
    await userEvent.click(month);
    await userEvent.tab();
    await userEvent.tab();
    await expect(args.onBlur).not.toHaveBeenCalled();
    await userEvent.tab();
    await expect(args.onBlur).toHaveBeenCalledTimes(1);
  }
}`,...I.parameters?.docs?.source},description:{story:"`onBlur` runs once the focus leaves the field, not while it moves between segments.",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: args => {
    const onSubmit = args.onValueChange;
    return <form aria-label="Policy" onSubmit={event => {
      event.preventDefault();
      onSubmit?.(new FormData(event.currentTarget).get('effectiveDate') as string);
    }}>
                <InputDate {...args} onValueChange={undefined} name="effectiveDate" />
                <Button type="submit">Save</Button>
            </form>;
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const [month] = segments(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save'
    }));
    await expect(args.onValueChange).toHaveBeenLastCalledWith('');
    await userEvent.click(month);
    await userEvent.keyboard('01152027');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save'
    }));
    await expect(args.onValueChange).toHaveBeenLastCalledWith('2027-01-15');
    await userEvent.click(segments(canvasElement)[2]);
    await userEvent.keyboard('{Backspace}{Backspace}{Backspace}{Backspace}');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save'
    }));
    await expect(args.onValueChange).toHaveBeenLastCalledWith('');
  }
}`,...L.parameters?.docs?.source},description:{story:"A native form submits the date as `YYYY-MM-DD` under `name`, and nothing while it is incomplete.",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: args => <form aria-label="Policy" onSubmit={event => {
    event.preventDefault();
    args.onValueChange?.(new FormData(event.currentTarget).get('effectiveDate') as string);
  }}>
            <InputDate {...args} onValueChange={undefined} name="effectiveDate" disabled />
            <Button type="submit">Save</Button>
        </form>,
  args: {
    defaultValue: '2027-01-15'
  },
  play: async ({
    args,
    canvasElement
  }) => {
    await userEvent.click(within(canvasElement).getByRole('button', {
      name: 'Save'
    }));
    await expect(args.onValueChange).toHaveBeenLastCalledWith(null);
  }
}`,...R.parameters?.docs?.source},description:{story:"A disabled field is left out of the form's data, as a disabled `Input` is.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: args => <form aria-label="Policy" className="flex flex-col gap-2">
            <InputDate {...args} aria-label="Effective date" name="effectiveDate" />
            <InputDate {...args} aria-label="Renewal date" defaultValue="2028-01-15" />
            <Button type="reset">Reset</Button>
        </form>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const effective = () => within(canvas.getByRole('group', {
      name: 'Effective date'
    }));
    const renewal = () => within(canvas.getByRole('group', {
      name: 'Renewal date'
    }));
    await userEvent.click(effective().getAllByRole('spinbutton')[0]!);
    await userEvent.keyboard('0115');
    await userEvent.click(renewal().getAllByRole('spinbutton')[2]!);
    await userEvent.keyboard('{Backspace}');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Reset'
    }));
    await waitFor(() => expect(effective().getAllByRole('spinbutton')[0]).toHaveTextContent('mm'));
    await expect(effective().getAllByRole('spinbutton')[1]).toHaveTextContent('dd');
    await expect(renewal().getAllByRole('spinbutton')[2]).toHaveTextContent('2028');
  }
}`,...z.parameters?.docs?.source},description:{story:"A native form reset starts the segments over, also when only some were\ntyped, and an uncontrolled field goes back to its `defaultValue`.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: function Render(args) {
    const control = useRef<InputDateControl>(null);
    return <div className="flex flex-col gap-2">
                <InputDate {...args} controlRef={control} />
                <Button type="button" onClick={() => control.current?.focus()}>
                    Focus the date
                </Button>
            </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Focus the date'
    }));
    await waitFor(() => expect(segments(canvasElement)[0]).toHaveFocus());
  }
}`,...B.parameters?.docs?.source},description:{story:"`controlRef` receives `{ focus }`, which focuses the month segment.",...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  tags: testOnly,
  render: args => <div className="flex flex-col gap-6">
            {/* oxlint-disable-next-line jsx-a11y/label-has-associated-control -- the case under test: a label wrapping a field that is not a native control */}
            <label className="flex flex-col gap-2 text-sm">
                Wrapped date
                <InputDate {...args} />
            </label>
            <div data-testid="row" className="flex items-center gap-2">
                <InputDate aria-label="Row date" className="w-40" />
                <Button>Go</Button>
            </div>
        </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const [month,, year] = segments(canvas.getByRole('group', {
      name: 'Effective date'
    }));
    await userEvent.click(year);
    await expect(year).toHaveFocus();
    await userEvent.click(canvas.getByText('Wrapped date'));
    await expect(month).toHaveFocus();
    await userEvent.keyboard('01');
    await expect(month).toHaveTextContent('01');
    const frame = canvas.getByRole('group', {
      name: 'Row date'
    }).getBoundingClientRect();
    const go = canvas.getByRole('button', {
      name: 'Go'
    }).getBoundingClientRect();
    await expect(frame.width).toBe(160);
    await expect(go.left - frame.right).toBe(8);
  }
}`,...V.parameters?.docs?.source},description:{story:"Inside a wrapping `<label>`, a click on a segment keeps the focus there and\na click on the label text focuses the month. A `className` sizes the frame,\nalso in a flex row.",...V.parameters?.docs?.description}}}})))()}U();export{I as BlursOnLeave,M as Controlled,C as Default,D as Disabled,B as FocusesThroughControlRef,j as IgnoresAValueThatIsNotADate,w as InAField,V as InsideALabelAndARow,E as Invalid,R as LeavesADisabledDateOut,P as OutsideTheBounds,O as ReadOnly,N as RejectsAMissingDay,T as Sizes,A as StartsFromADefaultValue,z as StartsOverOnAFormReset,L as SubmitsWithANativeForm,F as TakesTheFieldWiring,k as TypesADate,H as __namedExportsOrder,b as default};