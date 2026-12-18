import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-Bs4aE9nD.js";import{n,t as r}from"./runtime-glbVCfgk.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{r as a,t as o}from"./label-CQr8El16.js";import{n as s,t as c}from"./checkbox-xug5zp0y.js";var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{r(),l=t(),a(),s(),u=i(),n(),{expect:d,userEvent:f,within:p}=__STORYBOOK_MODULE_TEST__,m={parameters:{docs:{description:{component:"Base control for a boolean the user confirms later. Headless: pair it with\na `Label` and `htmlFor`, or give it an `aria-label`. There is no `status`\nprop — set `aria-invalid` and the destructive treatment follows."}}},title:`Components/Checkbox`,component:c,tags:[`autodocs`],argTypes:{checked:{control:`radio`,options:[!0,!1,`indeterminate`]},defaultChecked:{control:`radio`,options:[!0,!1,`indeterminate`]},disabled:{control:`boolean`},required:{control:`boolean`},readOnly:{control:`boolean`},"aria-invalid":{control:`boolean`},onCheckedChange:{action:`checkedChange`}},args:{disabled:!1,"aria-label":`Select row`}},h={play:async({canvasElement:e})=>{let t=p(e).getByRole(`checkbox`,{name:`Select row`});await d(t).not.toBeChecked(),await f.click(t),await d(t).toBeChecked()}},g={args:{defaultChecked:!0}},_={args:{checked:`indeterminate`},play:async({canvasElement:e})=>{let t=p(e).getByRole(`checkbox`,{name:`Select row`});await d(t).toHaveAttribute(`aria-checked`,`mixed`)}},v={args:{defaultChecked:`indeterminate`},play:async({canvasElement:e})=>{let t=p(e).getByRole(`checkbox`,{name:`Select row`});await d(t).toHaveAttribute(`aria-checked`,`mixed`),await f.click(t),await d(t).toBeChecked(),await f.keyboard(` `),await d(t).toHaveAttribute(`aria-checked`,`false`)}},y={render:()=>(0,u.jsxs)(`div`,{className:`flex items-center gap-6`,children:[(0,u.jsx)(c,{disabled:!0,"aria-label":`Disabled unchecked`}),(0,u.jsx)(c,{disabled:!0,defaultChecked:!0,"aria-label":`Disabled checked`}),(0,u.jsx)(c,{disabled:!0,checked:`indeterminate`,"aria-label":`Disabled mixed`})]})},b={render:()=>(0,u.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,u.jsx)(c,{id:`instant-appointments`,defaultChecked:!0,readOnly:!0}),(0,u.jsx)(o,{htmlFor:`instant-appointments`,children:`Instant appointments`})]}),play:async({canvasElement:e})=>{let t=p(e).getByRole(`checkbox`,{name:`Instant appointments`});await d(t).toHaveAttribute(`aria-readonly`,`true`),await d(t).not.toBeDisabled(),await d(t).toBeChecked()}},x={tags:[`!dev`,`!autodocs`,`!manifest`],render:b.render,play:async({canvasElement:e})=>{let t=p(e),n=t.getByRole(`checkbox`,{name:`Instant appointments`});await f.click(n),await d(n).toBeChecked(),await f.click(t.getByText(`Instant appointments`)),await d(n).toBeChecked(),await f.keyboard(` `),await d(n).toHaveFocus(),await d(n).toBeChecked()}},S={render:()=>(0,u.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,u.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,u.jsx)(c,{id:`terms`,"aria-invalid":!0,"aria-describedby":`terms-error`,required:!0}),(0,u.jsx)(o,{htmlFor:`terms`,children:`I accept the terms of service`})]}),(0,u.jsx)(`p`,{id:`terms-error`,className:`text-sm text-text-input-destructive`,children:`You must accept the terms to continue.`})]})},C={render:()=>(0,u.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,u.jsx)(c,{id:`newsletter`,name:`newsletter`}),(0,u.jsx)(o,{htmlFor:`newsletter`,children:`Email me product updates`})]}),play:async({canvasElement:e})=>{let t=p(e);await f.click(t.getByText(`Email me product updates`)),await d(t.getByRole(`checkbox`,{name:`Email me product updates`})).toBeChecked()}},w={render:()=>{let[e,t]=(0,l.useState)(!1);return(0,u.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,u.jsx)(c,{id:`auto-renew`,checked:e,onCheckedChange:e=>t(e===!0)}),(0,u.jsxs)(o,{htmlFor:`auto-renew`,children:[`Auto-renew policy `,e?`(on)`:`(off)`]})]})}},T={render:()=>{let e=[`Openly`,`Lemonade`,`Bamboo`],[t,n]=(0,l.useState)([`Openly`]),r=t.length===e.length;return(0,u.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,u.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,u.jsx)(c,{id:`all-carriers`,checked:r?!0:t.length>0&&`indeterminate`,onCheckedChange:t=>n(t===!0?e:[])}),(0,u.jsx)(o,{htmlFor:`all-carriers`,children:`Select all carriers`})]}),(0,u.jsx)(`div`,{className:`ms-6 flex flex-col gap-2`,children:e.map(e=>(0,u.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,u.jsx)(c,{id:e,checked:t.includes(e),onCheckedChange:t=>n(n=>t===!0?[...n,e]:n.filter(t=>t!==e))}),(0,u.jsx)(o,{htmlFor:e,children:e})]},e))})]})},play:async({canvasElement:e})=>{let t=p(e),n=t.getByRole(`checkbox`,{name:`Select all carriers`});await d(n).toHaveAttribute(`aria-checked`,`mixed`),await f.click(n),await d(t.getByRole(`checkbox`,{name:`Bamboo`})).toBeChecked()}},E={render:()=>(0,u.jsx)(`div`,{className:`group`,"data-state":`checked`,children:(0,u.jsx)(c,{"aria-label":`Select carriers`,defaultChecked:`indeterminate`})}),play:async({canvasElement:e})=>{let t=p(e).getByRole(`checkbox`,{name:`Select carriers`}),[n,r]=t.querySelectorAll(`[data-slot=checkbox-indicator] svg`);await d(n).not.toBeVisible(),await d(r).toBeVisible(),await f.click(t),await d(n).toBeVisible(),await d(r).not.toBeVisible()}},D={render:()=>(0,u.jsx)(`div`,{className:`flex flex-col gap-6`,children:[!1,!0].map(e=>(0,u.jsx)(`div`,{className:`flex flex-col gap-4`,children:[!1,!0].map(t=>(0,u.jsx)(`div`,{className:`flex items-center gap-6`,children:[!1,!0,`indeterminate`].map(n=>(0,u.jsx)(c,{"aria-label":`${e?`Invalid`:`Valid`} ${t?`disabled`:`enabled`} ${n}`,checked:n,disabled:t,"aria-invalid":e},String(n)))},String(t)))},String(e)))}),play:async({canvasElement:e})=>{let t=p(e);for(let e of[{name:`Valid enabled`,border:`rgb(179, 184, 199)`,fill:`rgb(45, 48, 57)`,background:`rgb(255, 255, 255)`,cursor:`pointer`},{name:`Valid disabled`,border:`rgb(207, 210, 219)`,fill:`rgb(207, 210, 219)`,background:`rgb(247, 248, 250)`,cursor:`not-allowed`},{name:`Invalid enabled`,border:`rgb(217, 38, 38)`,fill:`rgb(217, 38, 38)`,background:`rgb(255, 255, 255)`,cursor:`pointer`},{name:`Invalid disabled`,border:`rgb(240, 168, 168)`,fill:`rgb(240, 168, 168)`,background:`rgb(247, 248, 250)`,cursor:`not-allowed`}])for(let n of[`false`,`true`,`indeterminate`]){let r=t.getByRole(`checkbox`,{name:`${e.name} ${n}`}),i=getComputedStyle(r);await d(r.getBoundingClientRect().width).toBe(16),await d(r.getBoundingClientRect().height).toBe(16),await d(i.borderRadius).toBe(`4px`),await d(i.borderWidth).toBe(`${Math.floor(1.5*devicePixelRatio)/devicePixelRatio}px`),await d(i.backgroundColor).toBe(n===`false`?e.background:e.fill),await d(i.borderColor).toBe(n===`false`?e.border:e.fill),await d(i.cursor).toBe(e.cursor)}}},O=[`Default`,`Checked`,`Indeterminate`,`UncontrolledIndeterminate`,`Disabled`,`ReadOnly`,`ReadOnlyIgnoresInput`,`Invalid`,`WithLabel`,`Controlled`,`SelectAll`,`InsideSelectedGroup`,`AllStates`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const checkbox = canvas.getByRole('checkbox', { name: 'Select row' });

		await expect(checkbox).not.toBeChecked();
		await userEvent.click(checkbox);
		await expect(checkbox).toBeChecked();
	}
}`,...h.parameters?.docs?.source},description:{story:``,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
	args: { defaultChecked: true }
}`,...g.parameters?.docs?.source},description:{story:``,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
	args: { checked: 'indeterminate' },
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const checkbox = canvas.getByRole('checkbox', { name: 'Select row' });

		await expect(checkbox).toHaveAttribute('aria-checked', 'mixed');
	}
}`,..._.parameters?.docs?.source},description:{story:`A state you set, never one the user clicks into: use it for a parent that
governs a partially selected group.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
	args: { defaultChecked: 'indeterminate' },
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const checkbox = canvas.getByRole('checkbox', { name: 'Select row' });

		await expect(checkbox).toHaveAttribute('aria-checked', 'mixed');
		await userEvent.click(checkbox);
		await expect(checkbox).toBeChecked();
		await userEvent.keyboard(' ');
		await expect(checkbox).toHaveAttribute('aria-checked', 'false');
	}
}`,...v.parameters?.docs?.source},description:{story:`Starts mixed without a controlled value, then toggles through checked and unchecked.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="flex items-center gap-6">
			<Checkbox disabled aria-label="Disabled unchecked" />
			<Checkbox disabled defaultChecked aria-label="Disabled checked" />
			<Checkbox disabled checked="indeterminate" aria-label="Disabled mixed" />
		</div>
	)
}`,...y.parameters?.docs?.source},description:{story:``,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="flex items-center gap-2">
			<Checkbox id="instant-appointments" defaultChecked readOnly />
			<Label htmlFor="instant-appointments">Instant appointments</Label>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const box = canvas.getByRole('checkbox', { name: 'Instant appointments' });

		await expect(box).toHaveAttribute('aria-readonly', 'true');
		await expect(box).not.toBeDisabled();
		await expect(box).toBeChecked();
	}
}`,...b.parameters?.docs?.source},description:{story:"`readOnly` keeps the box focusable and announced as read-only, but a click\nor Space leaves it as it was, and it does not darken on hover.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
	tags: ['!dev', '!autodocs', '!manifest'],
	render: ReadOnly.render,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const box = canvas.getByRole('checkbox', { name: 'Instant appointments' });

		await userEvent.click(box);
		await expect(box).toBeChecked();

		await userEvent.click(canvas.getByText('Instant appointments'));
		await expect(box).toBeChecked();

		await userEvent.keyboard(' ');
		await expect(box).toHaveFocus();
		await expect(box).toBeChecked();
	}
}`,...x.parameters?.docs?.source},description:{story:`A click on the box or its label, or Space, leaves a read-only box as it was.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="flex flex-col gap-2">
			<div className="flex items-center gap-2">
				<Checkbox id="terms" aria-invalid aria-describedby="terms-error" required />
				<Label htmlFor="terms">I accept the terms of service</Label>
			</div>
			<p id="terms-error" className="text-sm text-text-input-destructive">
				You must accept the terms to continue.
			</p>
		</div>
	)
}`,...S.parameters?.docs?.source},description:{story:``,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="flex items-center gap-2">
			<Checkbox id="newsletter" name="newsletter" />
			<Label htmlFor="newsletter">Email me product updates</Label>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await userEvent.click(canvas.getByText('Email me product updates'));
		await expect(canvas.getByRole('checkbox', { name: 'Email me product updates' })).toBeChecked();
	}
}`,...C.parameters?.docs?.source},description:{story:``,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [accepted, setAccepted] = useState(false);

		return (
			<div className="flex items-center gap-2">
				<Checkbox
					id="auto-renew"
					checked={accepted}
					onCheckedChange={value => setAccepted(value === true)}
				/>
				<Label htmlFor="auto-renew">Auto-renew policy {accepted ? '(on)' : '(off)'}</Label>
			</div>
		);
	}
}`,...w.parameters?.docs?.source},description:{story:``,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
	render: () => {
		const carriers = ['Openly', 'Lemonade', 'Bamboo'];
		const [selected, setSelected] = useState<string[]>(['Openly']);
		const allSelected = selected.length === carriers.length;

		return (
			<div className="flex flex-col gap-3">
				<div className="flex items-center gap-2">
					<Checkbox
						id="all-carriers"
						checked={allSelected ? true : selected.length > 0 ? 'indeterminate' : false}
						onCheckedChange={value => setSelected(value === true ? carriers : [])}
					/>
					<Label htmlFor="all-carriers">Select all carriers</Label>
				</div>
				<div className="ms-6 flex flex-col gap-2">
					{carriers.map(carrier => (
						<div key={carrier} className="flex items-center gap-2">
							<Checkbox
								id={carrier}
								checked={selected.includes(carrier)}
								onCheckedChange={value =>
									setSelected(prev =>
										value === true ? [...prev, carrier] : prev.filter(name => name !== carrier)
									)
								}
							/>
							<Label htmlFor={carrier}>{carrier}</Label>
						</div>
					))}
				</div>
			</div>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const selectAll = canvas.getByRole('checkbox', { name: 'Select all carriers' });

		await expect(selectAll).toHaveAttribute('aria-checked', 'mixed');
		await userEvent.click(selectAll);
		await expect(canvas.getByRole('checkbox', { name: 'Bamboo' })).toBeChecked();
	}
}`,...T.parameters?.docs?.source},description:{story:``,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="group" data-state="checked">
			<Checkbox aria-label="Select carriers" defaultChecked="indeterminate" />
		</div>
	),
	play: async ({ canvasElement }) => {
		const checkbox = within(canvasElement).getByRole('checkbox', { name: 'Select carriers' });
		const [check, minus] = checkbox.querySelectorAll('[data-slot=checkbox-indicator] svg');
		await expect(check).not.toBeVisible();
		await expect(minus).toBeVisible();
		await userEvent.click(checkbox);
		await expect(check).toBeVisible();
		await expect(minus).not.toBeVisible();
	}
}`,...E.parameters?.docs?.source},description:{story:`A surrounding selection container must not change the checkbox's own glyph.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="flex flex-col gap-6">
			{[false, true].map(invalid => (
				<div key={String(invalid)} className="flex flex-col gap-4">
					{[false, true].map(disabled => (
						<div key={String(disabled)} className="flex items-center gap-6">
							{([false, true, 'indeterminate'] as const).map(checked => (
								<Checkbox
									key={String(checked)}
									aria-label={\`\${invalid ? 'Invalid' : 'Valid'} \${disabled ? 'disabled' : 'enabled'} \${checked}\`}
									checked={checked}
									disabled={disabled}
									aria-invalid={invalid}
								/>
							))}
						</div>
					))}
				</div>
			))}
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const states = [
			{
				name: 'Valid enabled',
				border: 'rgb(179, 184, 199)',
				fill: 'rgb(45, 48, 57)',
				background: 'rgb(255, 255, 255)',
				cursor: 'pointer'
			},
			{
				name: 'Valid disabled',
				border: 'rgb(207, 210, 219)',
				fill: 'rgb(207, 210, 219)',
				background: 'rgb(247, 248, 250)',
				cursor: 'not-allowed'
			},
			{
				name: 'Invalid enabled',
				border: 'rgb(217, 38, 38)',
				fill: 'rgb(217, 38, 38)',
				background: 'rgb(255, 255, 255)',
				cursor: 'pointer'
			},
			{
				name: 'Invalid disabled',
				border: 'rgb(240, 168, 168)',
				fill: 'rgb(240, 168, 168)',
				background: 'rgb(247, 248, 250)',
				cursor: 'not-allowed'
			}
		];
		for (const state of states) {
			for (const value of ['false', 'true', 'indeterminate']) {
				const checkbox = canvas.getByRole('checkbox', { name: \`\${state.name} \${value}\` });
				const styles = getComputedStyle(checkbox);
				await expect(checkbox.getBoundingClientRect().width).toBe(16);
				await expect(checkbox.getBoundingClientRect().height).toBe(16);
				await expect(styles.borderRadius).toBe('4px');
				// Chrome snaps a border to whole device pixels: 1.5px renders as 1px at 1x.
				await expect(styles.borderWidth).toBe(
					\`\${Math.floor(1.5 * devicePixelRatio) / devicePixelRatio}px\`
				);
				await expect(styles.backgroundColor).toBe(
					value === 'false' ? state.background : state.fill
				);
				await expect(styles.borderColor).toBe(value === 'false' ? state.border : state.fill);
				await expect(styles.cursor).toBe(state.cursor);
			}
		}
	}
}`,...D.parameters?.docs?.source},description:{story:`Every value, enabled and disabled, valid and invalid, as the Portal UI
library's Base Checkbox draws them: a 16px box with a 1.5px border.`,...D.parameters?.docs?.description}}}})))()}k();export{D as AllStates,g as Checked,w as Controlled,h as Default,y as Disabled,_ as Indeterminate,E as InsideSelectedGroup,S as Invalid,b as ReadOnly,x as ReadOnlyIgnoresInput,T as SelectAll,v as UncontrolledIndeterminate,C as WithLabel,O as __namedExportsOrder,m as default};