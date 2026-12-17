import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-CE1Ul4RX.js";import{n,t as r}from"./runtime-Bwvn7AEw.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{n as a,t as o}from"./button-BIMrC4dg.js";import{r as s,t as c}from"./label-DlOVTTPH.js";import{n as l,t as u}from"./field-ChK2rl4l.js";import{n as d,t as f}from"./field-text-BaI4AD6W.js";import{n as p,t as m}from"./input-date-DwqKRfAU.js";var h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{r(),h=t(),a(),l(),d(),s(),p(),g=i(),n(),{expect:_,fn:v,userEvent:y,waitFor:b,within:x}=__STORYBOOK_MODULE_TEST__,S={title:`Components/InputDate`,component:m,tags:[`autodocs`],argTypes:{size:{control:`radio`,options:[`sm`,`md`,`lg`]},disabled:{control:`boolean`},readOnly:{control:`boolean`},"aria-invalid":{control:`boolean`},min:{control:`text`},max:{control:`text`}},args:{"aria-label":`Effective date`,onValueChange:v()},decorators:[e=>(0,g.jsx)(`div`,{className:`max-w-96`,children:(0,g.jsx)(e,{})})],parameters:{docs:{description:{component:"InputDate is a typed US date field: month, day and year as separate\nsegments in an `Input` frame. Its value is a `YYYY-MM-DD` string, and\n`onValueChange` receives it once the three segments are filled in."}}}},C=[`!dev`,`!autodocs`,`!manifest`],w=e=>{let[t,n,r]=x(e).getAllByRole(`spinbutton`);if(!t||!n||!r)throw Error(`InputDate renders three segments`);return[t,n,r]},T={},E={render:({"aria-label":e,...t})=>(0,g.jsxs)(f,{children:[(0,g.jsx)(c,{children:`Effective date`}),(0,g.jsx)(m,{...t}),(0,g.jsx)(u.Description,{children:`The day the policy starts.`})]})},D={render:({"aria-label":e,...t})=>(0,g.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,g.jsx)(m,{...t,size:`sm`,"aria-label":`Small date`}),(0,g.jsx)(m,{...t,size:`md`,"aria-label":`Medium date`}),(0,g.jsx)(m,{...t,size:`lg`,"aria-label":`Large date`})]})},O={render:({"aria-label":e,...t})=>(0,g.jsxs)(f,{invalid:!0,children:[(0,g.jsx)(c,{children:`Effective date`}),(0,g.jsx)(m,{...t,defaultValue:`2027-02-13`}),(0,g.jsx)(u.Error,{errors:[{message:`The policy cannot start on a weekend.`}]})]})},k={args:{disabled:!0,defaultValue:`2027-01-15`}},A={args:{readOnly:!0,defaultValue:`2027-01-15`}},j={tags:C,play:async({args:e,canvasElement:t})=>{let[n,r,i]=w(t);await y.click(n),await y.keyboard(`01152027`),await _(n).toHaveTextContent(`01`),await _(r).toHaveTextContent(`15`),await _(i).toHaveTextContent(`2027`),await _(i).toHaveFocus(),await _(e.onValueChange).toHaveBeenLastCalledWith(`2027-01-15`),await y.keyboard(`{Backspace}{Backspace}{Backspace}{Backspace}`),await _(e.onValueChange).toHaveBeenLastCalledWith(null),await _(n).toHaveTextContent(`01`),await _(r).toHaveTextContent(`15`)}},M={tags:C,args:{defaultValue:`2027-01-15`},play:async({args:e,canvasElement:t})=>{let[n,r,i]=w(t);await _(n).toHaveTextContent(`01`),await _(r).toHaveTextContent(`15`),await _(i).toHaveTextContent(`2027`),await _(e.onValueChange).not.toHaveBeenCalled(),await y.click(i),await y.keyboard(`{Backspace}{Backspace}{Backspace}{Backspace}`),await _(e.onValueChange).toHaveBeenLastCalledWith(null),await _(n).toHaveTextContent(`01`),await _(r).toHaveTextContent(`15`)}},N={tags:C,args:{value:`01/15/2027`},play:async({args:e,canvasElement:t})=>{let[n]=w(t);await _(n).toHaveTextContent(`mm`),await new Promise(e=>setTimeout(e,50)),await _(e.onValueChange).not.toHaveBeenCalled()}},P={tags:C,render:function(e){let[t,n]=(0,h.useState)(`2027-03-09`);return(0,g.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,g.jsx)(m,{...e,value:t,onValueChange:t=>{n(t),e.onValueChange?.(t)}}),(0,g.jsx)(`output`,{children:t??`empty`}),(0,g.jsx)(o,{type:`button`,onClick:()=>n(`2026-12-01`),children:`Load saved date`})]})},play:async({args:e,canvasElement:t})=>{let n=x(t),[r,i]=w(t);await _(r).toHaveTextContent(`03`),await _(i).toHaveTextContent(`09`),await y.click(i),await y.keyboard(`{Backspace}{Backspace}`),await _(e.onValueChange).toHaveBeenLastCalledWith(null),await _(n.getByText(`empty`)).toBeInTheDocument(),await _(r).toHaveTextContent(`03`),await _(w(t)[2]).toHaveTextContent(`2027`),await y.click(n.getByRole(`button`,{name:`Load saved date`})),await _(r).toHaveTextContent(`12`),await _(i).toHaveTextContent(`01`),await _(w(t)[2]).toHaveTextContent(`2026`)}},F={tags:C,play:async({args:e,canvasElement:t})=>{let[n]=w(t);await y.click(n),await y.keyboard(`02282027`),await _(e.onValueChange).toHaveBeenLastCalledWith(`2027-02-28`),await y.click(w(t)[1]),await y.keyboard(`30`),await _(e.onValueChange).toHaveBeenLastCalledWith(null)}},I={tags:C,args:{min:`2027-01-01`,max:`2027-12-31`},play:async({canvasElement:e})=>{let[t]=w(e),n=e.querySelector(`[data-slot=input-date]`);await y.click(t),await y.keyboard(`06152027`),await _(n).not.toHaveAttribute(`data-invalid`),await y.click(t),await y.keyboard(`06152028`),await _(n).toHaveAttribute(`data-invalid`),await _(t).toHaveAttribute(`aria-invalid`,`true`)}},L={tags:C,render:({"aria-label":e,...t})=>(0,g.jsxs)(f,{invalid:!0,required:!0,children:[(0,g.jsx)(c,{children:`Effective date`}),(0,g.jsx)(m,{...t}),(0,g.jsx)(u.Description,{children:`The day the policy starts.`}),(0,g.jsx)(u.Error,{children:`Enter the effective date.`})]}),play:async({canvasElement:e})=>{let t=x(e),n=t.getByRole(`group`,{name:`Effective date`}),[r]=w(e);await _(n).toHaveAccessibleDescription(/The day the policy starts\./),await y.click(t.getByText(`Effective date`)),await _(r).toHaveFocus(),await _(r).toHaveAttribute(`aria-invalid`,`true`),await _(r).toHaveAttribute(`aria-required`,`true`),await _(e.querySelector(`[data-slot=input-date]`)).toHaveAttribute(`data-invalid`)}},R={tags:C,args:{onBlur:v()},render:e=>(0,g.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,g.jsx)(m,{...e}),(0,g.jsx)(o,{type:`button`,children:`Next`})]}),play:async({args:e,canvasElement:t})=>{let[n]=w(t);await y.click(n),await y.tab(),await y.tab(),await _(e.onBlur).not.toHaveBeenCalled(),await y.tab(),await _(e.onBlur).toHaveBeenCalledTimes(1)}},z={tags:C,render:e=>{let t=e.onValueChange;return(0,g.jsxs)(`form`,{"aria-label":`Policy`,onSubmit:e=>{e.preventDefault(),t?.(new FormData(e.currentTarget).get(`effectiveDate`))},children:[(0,g.jsx)(m,{...e,onValueChange:void 0,name:`effectiveDate`}),(0,g.jsx)(o,{type:`submit`,children:`Save`})]})},play:async({args:e,canvasElement:t})=>{let n=x(t),[r]=w(t);await y.click(n.getByRole(`button`,{name:`Save`})),await _(e.onValueChange).toHaveBeenLastCalledWith(``),await y.click(r),await y.keyboard(`01152027`),await y.click(n.getByRole(`button`,{name:`Save`})),await _(e.onValueChange).toHaveBeenLastCalledWith(`2027-01-15`),await y.click(w(t)[2]),await y.keyboard(`{Backspace}{Backspace}{Backspace}{Backspace}`),await y.click(n.getByRole(`button`,{name:`Save`})),await _(e.onValueChange).toHaveBeenLastCalledWith(``)}},B={tags:C,render:e=>(0,g.jsxs)(`form`,{"aria-label":`Policy`,onSubmit:t=>{t.preventDefault(),e.onValueChange?.(new FormData(t.currentTarget).get(`effectiveDate`))},children:[(0,g.jsx)(m,{...e,onValueChange:void 0,name:`effectiveDate`,disabled:!0}),(0,g.jsx)(o,{type:`submit`,children:`Save`})]}),args:{defaultValue:`2027-01-15`},play:async({args:e,canvasElement:t})=>{await y.click(x(t).getByRole(`button`,{name:`Save`})),await _(e.onValueChange).toHaveBeenLastCalledWith(null)}},V={tags:C,render:e=>(0,g.jsxs)(`form`,{"aria-label":`Policy`,className:`flex flex-col gap-2`,children:[(0,g.jsx)(m,{...e,"aria-label":`Effective date`,name:`effectiveDate`}),(0,g.jsx)(m,{...e,"aria-label":`Renewal date`,defaultValue:`2028-01-15`}),(0,g.jsx)(o,{type:`reset`,children:`Reset`})]}),play:async({canvasElement:e})=>{let t=x(e),n=()=>x(t.getByRole(`group`,{name:`Effective date`})),r=()=>x(t.getByRole(`group`,{name:`Renewal date`}));await y.click(n().getAllByRole(`spinbutton`)[0]),await y.keyboard(`0115`),await y.click(r().getAllByRole(`spinbutton`)[2]),await y.keyboard(`{Backspace}`),await y.click(t.getByRole(`button`,{name:`Reset`})),await b(()=>_(n().getAllByRole(`spinbutton`)[0]).toHaveTextContent(`mm`)),await _(n().getAllByRole(`spinbutton`)[1]).toHaveTextContent(`dd`),await _(r().getAllByRole(`spinbutton`)[2]).toHaveTextContent(`2028`)}},H={tags:C,render:function(e){let t=(0,h.useRef)(null);return(0,g.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,g.jsx)(m,{...e,controlRef:t}),(0,g.jsx)(o,{type:`button`,onClick:()=>t.current?.focus(),children:`Focus the date`})]})},play:async({canvasElement:e})=>{let t=x(e);await y.click(t.getByRole(`button`,{name:`Focus the date`})),await b(()=>_(w(e)[0]).toHaveFocus())}},U={tags:C,render:e=>(0,g.jsxs)(`div`,{className:`flex flex-col gap-6`,children:[(0,g.jsxs)(`label`,{className:`flex flex-col gap-2 text-sm`,children:[`Wrapped date`,(0,g.jsx)(m,{...e})]}),(0,g.jsxs)(`div`,{"data-testid":`row`,className:`flex items-center gap-2`,children:[(0,g.jsx)(m,{"aria-label":`Row date`,className:`w-40`}),(0,g.jsx)(o,{children:`Go`})]})]}),play:async({canvasElement:e})=>{let t=x(e),[n,,r]=w(t.getByRole(`group`,{name:`Effective date`}));await y.click(r),await _(r).toHaveFocus(),await y.click(t.getByText(`Wrapped date`)),await _(n).toHaveFocus(),await y.keyboard(`01`),await _(n).toHaveTextContent(`01`);let i=t.getByRole(`group`,{name:`Row date`}).getBoundingClientRect(),a=t.getByRole(`button`,{name:`Go`}).getBoundingClientRect();await _(i.width).toBe(160),await _(a.left-i.right).toBe(8)}},W=[`Default`,`InAField`,`Sizes`,`Invalid`,`Disabled`,`ReadOnly`,`TypesADate`,`StartsFromADefaultValue`,`IgnoresAValueThatIsNotADate`,`Controlled`,`RejectsAMissingDay`,`OutsideTheBounds`,`TakesTheFieldWiring`,`BlursOnLeave`,`SubmitsWithANativeForm`,`LeavesADisabledDateOut`,`StartsOverOnAFormReset`,`FocusesThroughControlRef`,`InsideALabelAndARow`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{}`,...T.parameters?.docs?.source},description:{story:`An empty date field. Type the digits and the focus moves from month to day
to year; the arrow keys step the segment in focus.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	render: ({ 'aria-label': _ariaLabel, ...args }) => (
		<FieldText>
			<Label>Effective date</Label>
			<InputDate {...args} />
			<Field.Description>The day the policy starts.</Field.Description>
		</FieldText>
	)
}`,...E.parameters?.docs?.source},description:{story:"Inside a `FieldText`, with a label and a description: the field names the\ndate group after its label and describes it with the description.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
	render: ({ 'aria-label': _ariaLabel, ...args }) => (
		<div className="flex flex-col gap-4">
			<InputDate {...args} size="sm" aria-label="Small date" />
			<InputDate {...args} size="md" aria-label="Medium date" />
			<InputDate {...args} size="lg" aria-label="Large date" />
		</div>
	)
}`,...D.parameters?.docs?.source},description:{story:"The three heights, `sm` (32px), `md` (40px, the default) and `lg` (48px),\nas on `Input`.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
	render: ({ 'aria-label': _ariaLabel, ...args }) => (
		<FieldText invalid>
			<Label>Effective date</Label>
			<InputDate {...args} defaultValue="2027-02-13" />
			<Field.Error errors={[{ message: 'The policy cannot start on a weekend.' }]} />
		</FieldText>
	)
}`,...O.parameters?.docs?.source},description:{story:"Inside an invalid `FieldText`, the field takes `aria-invalid`, which draws the\nerror border, and is described by the error, as an `Input` is.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
	args: { disabled: true, defaultValue: '2027-01-15' }
}`,...k.parameters?.docs?.source},description:{story:`A disabled field shows its date dimmed, leaves the tab order and is left out
of a form's data.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
	args: { readOnly: true, defaultValue: '2027-01-15' }
}`,...A.parameters?.docs?.source},description:{story:`A read-only field keeps its date focusable and submitted, but the segments
do not change.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	play: async ({ args, canvasElement }) => {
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
}`,...j.parameters?.docs?.source},description:{story:"Typing the eight digits fills the three segments and calls `onValueChange`\nwith the date as `YYYY-MM-DD`. A Backspace on the year empties the value\nagain while month and day stay.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	args: { defaultValue: '2027-01-15' },
	play: async ({ args, canvasElement }) => {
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
}`,...M.parameters?.docs?.source},description:{story:"An uncontrolled field starts from `defaultValue`; clearing a segment calls\n`onValueChange` with `null` and keeps the other two.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	args: { value: '01/15/2027' },
	play: async ({ args, canvasElement }) => {
		const [month] = segments(canvasElement);
		await expect(month).toHaveTextContent('mm');
		await new Promise(resolve => setTimeout(resolve, 50));
		await expect(args.onValueChange).not.toHaveBeenCalled();
	}
}`,...N.parameters?.docs?.source},description:{story:"A value that is not `YYYY-MM-DD` shows as empty and is not reported back, so\na form holding one is not marked as changed.",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: function Render(args) {
		const [date, setDate] = useState<string | null>('2027-03-09');

		return (
			<div className="flex flex-col gap-2">
				<InputDate
					{...args}
					value={date}
					onValueChange={next => {
						setDate(next);
						args.onValueChange?.(next);
					}}
				/>
				<output>{date ?? 'empty'}</output>
				<Button type="button" onClick={() => setDate('2026-12-01')}>
					Load saved date
				</Button>
			</div>
		);
	},
	play: async ({ args, canvasElement }) => {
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

		await userEvent.click(canvas.getByRole('button', { name: 'Load saved date' }));
		await expect(month).toHaveTextContent('12');
		await expect(day).toHaveTextContent('01');
		await expect(segments(canvasElement)[2]).toHaveTextContent('2026');
	}
}`,...P.parameters?.docs?.source},description:{story:"A controlled field shows the date it is given. Clearing a segment calls\n`onValueChange` with `null` and leaves the other two segments as they were;\na new value from outside (a reset) fills all three.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	play: async ({ args, canvasElement }) => {
		const [month] = segments(canvasElement);

		await userEvent.click(month);
		await userEvent.keyboard('02282027');
		await expect(args.onValueChange).toHaveBeenLastCalledWith('2027-02-28');

		await userEvent.click(segments(canvasElement)[1]);
		await userEvent.keyboard('30');
		await expect(args.onValueChange).toHaveBeenLastCalledWith(null);
	}
}`,...F.parameters?.docs?.source},description:{story:"A day the month does not have (February 30th) is not a date: `onValueChange` gets `null`.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	args: { min: '2027-01-01', max: '2027-12-31' },
	play: async ({ canvasElement }) => {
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
}`,...I.parameters?.docs?.source},description:{story:"A date outside `min` and `max` marks the segments invalid and paints the frame.",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: ({ 'aria-label': _ariaLabel, ...args }) => (
		<FieldText invalid required>
			<Label>Effective date</Label>
			<InputDate {...args} />
			<Field.Description>The day the policy starts.</Field.Description>
			<Field.Error>Enter the effective date.</Field.Error>
		</FieldText>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const group = canvas.getByRole('group', { name: 'Effective date' });
		const [month] = segments(canvasElement);

		await expect(group).toHaveAccessibleDescription(/The day the policy starts\\./);

		await userEvent.click(canvas.getByText('Effective date'));
		await expect(month).toHaveFocus();
		await expect(month).toHaveAttribute('aria-invalid', 'true');
		await expect(month).toHaveAttribute('aria-required', 'true');
		await expect(canvasElement.querySelector('[data-slot=input-date]')).toHaveAttribute(
			'data-invalid'
		);
	}
}`,...L.parameters?.docs?.source},description:{story:`Inside a \`FieldText\` the group takes its name from the label, its
description and states from the field, and a click on the label focuses the
month.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	args: { onBlur: fn() },
	render: args => (
		<div className="flex flex-col gap-2">
			<InputDate {...args} />
			<Button type="button">Next</Button>
		</div>
	),
	play: async ({ args, canvasElement }) => {
		const [month] = segments(canvasElement);

		await userEvent.click(month);
		await userEvent.tab();
		await userEvent.tab();
		await expect(args.onBlur).not.toHaveBeenCalled();

		await userEvent.tab();
		await expect(args.onBlur).toHaveBeenCalledTimes(1);
	}
}`,...R.parameters?.docs?.source},description:{story:"`onBlur` runs once the focus leaves the field, not while it moves between segments.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: args => {
		const onSubmit = args.onValueChange;

		return (
			<form
				aria-label="Policy"
				onSubmit={event => {
					event.preventDefault();
					onSubmit?.(new FormData(event.currentTarget).get('effectiveDate') as string);
				}}>
				<InputDate {...args} onValueChange={undefined} name="effectiveDate" />
				<Button type="submit">Save</Button>
			</form>
		);
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		const [month] = segments(canvasElement);

		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));
		await expect(args.onValueChange).toHaveBeenLastCalledWith('');

		await userEvent.click(month);
		await userEvent.keyboard('01152027');
		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));
		await expect(args.onValueChange).toHaveBeenLastCalledWith('2027-01-15');

		await userEvent.click(segments(canvasElement)[2]);
		await userEvent.keyboard('{Backspace}{Backspace}{Backspace}{Backspace}');
		await userEvent.click(canvas.getByRole('button', { name: 'Save' }));
		await expect(args.onValueChange).toHaveBeenLastCalledWith('');
	}
}`,...z.parameters?.docs?.source},description:{story:"A native form submits the date as `YYYY-MM-DD` under `name`, and nothing while it is incomplete.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: args => (
		<form
			aria-label="Policy"
			onSubmit={event => {
				event.preventDefault();
				args.onValueChange?.(new FormData(event.currentTarget).get('effectiveDate') as string);
			}}>
			<InputDate {...args} onValueChange={undefined} name="effectiveDate" disabled />
			<Button type="submit">Save</Button>
		</form>
	),
	args: { defaultValue: '2027-01-15' },
	play: async ({ args, canvasElement }) => {
		await userEvent.click(within(canvasElement).getByRole('button', { name: 'Save' }));
		await expect(args.onValueChange).toHaveBeenLastCalledWith(null);
	}
}`,...B.parameters?.docs?.source},description:{story:"A disabled field is left out of the form's data, as a disabled `Input` is.",...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: args => (
		<form aria-label="Policy" className="flex flex-col gap-2">
			<InputDate {...args} aria-label="Effective date" name="effectiveDate" />
			<InputDate {...args} aria-label="Renewal date" defaultValue="2028-01-15" />
			<Button type="reset">Reset</Button>
		</form>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const effective = () => within(canvas.getByRole('group', { name: 'Effective date' }));
		const renewal = () => within(canvas.getByRole('group', { name: 'Renewal date' }));

		await userEvent.click(effective().getAllByRole('spinbutton')[0]!);
		await userEvent.keyboard('0115');
		await userEvent.click(renewal().getAllByRole('spinbutton')[2]!);
		await userEvent.keyboard('{Backspace}');
		await userEvent.click(canvas.getByRole('button', { name: 'Reset' }));

		await waitFor(() => expect(effective().getAllByRole('spinbutton')[0]).toHaveTextContent('mm'));
		await expect(effective().getAllByRole('spinbutton')[1]).toHaveTextContent('dd');
		await expect(renewal().getAllByRole('spinbutton')[2]).toHaveTextContent('2028');
	}
}`,...V.parameters?.docs?.source},description:{story:"A native form reset starts the segments over, also when only some were\ntyped, and an uncontrolled field goes back to its `defaultValue`.",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: function Render(args) {
		const control = useRef<InputDateControl>(null);

		return (
			<div className="flex flex-col gap-2">
				<InputDate {...args} controlRef={control} />
				<Button type="button" onClick={() => control.current?.focus()}>
					Focus the date
				</Button>
			</div>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await userEvent.click(canvas.getByRole('button', { name: 'Focus the date' }));
		await waitFor(() => expect(segments(canvasElement)[0]).toHaveFocus());
	}
}`,...H.parameters?.docs?.source},description:{story:"`controlRef` receives `{ focus }`, which focuses the month segment.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
	tags: testOnly,
	render: args => (
		<div className="flex flex-col gap-6">
			{/* oxlint-disable-next-line jsx-a11y/label-has-associated-control -- the case under test: a label wrapping a field that is not a native control */}
			<label className="flex flex-col gap-2 text-sm">
				Wrapped date
				<InputDate {...args} />
			</label>
			<div data-testid="row" className="flex items-center gap-2">
				<InputDate aria-label="Row date" className="w-40" />
				<Button>Go</Button>
			</div>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const [month, , year] = segments(canvas.getByRole('group', { name: 'Effective date' }));

		await userEvent.click(year);
		await expect(year).toHaveFocus();
		await userEvent.click(canvas.getByText('Wrapped date'));
		await expect(month).toHaveFocus();
		await userEvent.keyboard('01');
		await expect(month).toHaveTextContent('01');

		const frame = canvas.getByRole('group', { name: 'Row date' }).getBoundingClientRect();
		const go = canvas.getByRole('button', { name: 'Go' }).getBoundingClientRect();
		await expect(frame.width).toBe(160);
		await expect(go.left - frame.right).toBe(8);
	}
}`,...U.parameters?.docs?.source},description:{story:"Inside a wrapping `<label>`, a click on a segment keeps the focus there and\na click on the label text focuses the month. A `className` sizes the frame,\nalso in a flex row.",...U.parameters?.docs?.description}}}})))()}G();export{R as BlursOnLeave,P as Controlled,T as Default,k as Disabled,H as FocusesThroughControlRef,N as IgnoresAValueThatIsNotADate,E as InAField,U as InsideALabelAndARow,O as Invalid,B as LeavesADisabledDateOut,I as OutsideTheBounds,A as ReadOnly,F as RejectsAMissingDay,D as Sizes,M as StartsFromADefaultValue,V as StartsOverOnAFormReset,z as SubmitsWithANativeForm,L as TakesTheFieldWiring,j as TypesADate,W as __namedExportsOrder,S as default};