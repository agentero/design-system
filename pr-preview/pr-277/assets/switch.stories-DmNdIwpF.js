import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-qc1W_3ub.js";import{n,t as r}from"./runtime-glbVCfgk.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{n as a,t as o}from"./switch-BBrfnKjv.js";var s,c,l,u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{r(),s=t(),a(),c=i(),n(),{expect:l,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f={parameters:{docs:{description:{component:`Two-state toggle for a setting that takes effect immediately. Prefer it over
a Checkbox for a single boolean that applies instantly, and pair it with a
\`<label htmlFor>\` to give it an accessible name.`}}},title:`Components/Switch`,component:o,tags:[`autodocs`],argTypes:{size:{control:`radio`,options:[`sm`,`md`]},checked:{control:`boolean`},disabled:{control:`boolean`}},args:{size:`md`,disabled:!1}},p={args:{defaultChecked:!0,"aria-label":`Toggle setting`}},m={render:()=>(0,c.jsxs)(`div`,{className:`flex items-center gap-6`,children:[(0,c.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,c.jsx)(o,{id:`size-sm`,size:`sm`,defaultChecked:!0}),(0,c.jsx)(`label`,{htmlFor:`size-sm`,className:`text-sm text-text-default-base-primary`,children:`Small`})]}),(0,c.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,c.jsx)(o,{id:`size-md`,size:`md`,defaultChecked:!0}),(0,c.jsx)(`label`,{htmlFor:`size-md`,className:`text-sm text-text-default-base-primary`,children:`Medium`})]})]})},h={render:e=>(0,c.jsxs)(`div`,{className:`flex items-center gap-6`,children:[(0,c.jsx)(o,{...e,defaultChecked:!1,"aria-label":`Off`}),(0,c.jsx)(o,{...e,defaultChecked:!0,"aria-label":`On`})]})},g={render:()=>(0,c.jsxs)(`div`,{className:`flex items-center gap-6`,children:[(0,c.jsx)(o,{disabled:!0,"aria-label":`Disabled off`}),(0,c.jsx)(o,{disabled:!0,defaultChecked:!0,"aria-label":`Disabled on`})]})},_={render:()=>{let[e,t]=(0,s.useState)(!1);return(0,c.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,c.jsx)(o,{id:`notifications`,checked:e,onCheckedChange:t}),(0,c.jsxs)(`label`,{htmlFor:`notifications`,className:`text-sm text-text-default-base-primary`,children:[`Notifications `,e?`on`:`off`]})]})}},v={render:()=>(0,c.jsxs)(`div`,{className:`flex items-center gap-6`,children:[(0,c.jsx)(o,{id:`email-alerts`,label:`Email`,defaultChecked:!0}),(0,c.jsx)(o,{id:`sms-alerts`,label:`SMS`,reverse:!0})]})},y={render:()=>(0,c.jsx)(o,{id:`instant-appointments`,label:`Instant appointments`,defaultChecked:!0,readOnly:!0}),play:async({canvasElement:e})=>{let t=d(e).getByRole(`switch`,{name:`Instant appointments`});await l(t).toHaveAttribute(`aria-readonly`,`true`),await l(t).toBeChecked(),await u.click(t),await l(t).toBeChecked(),await u.keyboard(` `),await l(t).toHaveFocus(),await l(t).toBeChecked()}},b={render:()=>(0,c.jsxs)(`div`,{className:`flex w-80 items-center justify-between gap-4 rounded-lg border border-border-default-base-primary bg-bg-default-base-primary p-4`,children:[(0,c.jsxs)(`div`,{className:`flex flex-col gap-0.5`,children:[(0,c.jsx)(`label`,{htmlFor:`marketing`,className:`text-sm font-medium text-text-default-base-primary`,children:`Marketing emails`}),(0,c.jsx)(`p`,{className:`text-xs text-text-default-base-secondary`,children:`Receive product updates and offers.`})]}),(0,c.jsx)(o,{id:`marketing`,defaultChecked:!0})]})},x=[`Default`,`Sizes`,`States`,`Disabled`,`Controlled`,`WithLabel`,`ReadOnly`,`SettingRow`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
	args: { defaultChecked: true, 'aria-label': 'Toggle setting' }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="flex items-center gap-6">
			<div className="flex items-center gap-2">
				<Switch id="size-sm" size="sm" defaultChecked />
				<label htmlFor="size-sm" className="text-sm text-text-default-base-primary">
					Small
				</label>
			</div>
			<div className="flex items-center gap-2">
				<Switch id="size-md" size="md" defaultChecked />
				<label htmlFor="size-md" className="text-sm text-text-default-base-primary">
					Medium
				</label>
			</div>
		</div>
	)
}`,...m.parameters?.docs?.source},description:{story:"The `sm` and `md` sizes compared.",...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
	render: args => (
		<div className="flex items-center gap-6">
			<Switch {...args} defaultChecked={false} aria-label="Off" />
			<Switch {...args} defaultChecked aria-label="On" />
		</div>
	)
}`,...h.parameters?.docs?.source},description:{story:`Unchecked and checked tracks.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="flex items-center gap-6">
			<Switch disabled aria-label="Disabled off" />
			<Switch disabled defaultChecked aria-label="Disabled on" />
		</div>
	)
}`,...g.parameters?.docs?.source},description:{story:`Disabled switches are dimmed and reject pointer and keyboard interaction.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
	render: () => {
		const [enabled, setEnabled] = useState(false);

		return (
			<div className="flex items-center gap-2">
				<Switch id="notifications" checked={enabled} onCheckedChange={setEnabled} />
				<label htmlFor="notifications" className="text-sm text-text-default-base-primary">
					Notifications {enabled ? 'on' : 'off'}
				</label>
			</div>
		);
	}
}`,..._.parameters?.docs?.source},description:{story:"Controlled switch wired to component state via `checked` + `onCheckedChange`.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="flex items-center gap-6">
			<Switch id="email-alerts" label="Email" defaultChecked />
			<Switch id="sms-alerts" label="SMS" reverse />
		</div>
	)
}`,...v.parameters?.docs?.source},description:{story:"The built-in `label` prop renders an associated text label beside the toggle\n(wired via `htmlFor`/`id`); `reverse` places the label before the toggle.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	render: () => (
		<Switch id="instant-appointments" label="Instant appointments" defaultChecked readOnly />
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const toggle = canvas.getByRole('switch', { name: 'Instant appointments' });

		await expect(toggle).toHaveAttribute('aria-readonly', 'true');
		await expect(toggle).toBeChecked();

		await userEvent.click(toggle);
		await expect(toggle).toBeChecked();

		await userEvent.keyboard(' ');
		await expect(toggle).toHaveFocus();
		await expect(toggle).toBeChecked();
	}
}`,...y.parameters?.docs?.source},description:{story:"`readOnly` keeps the toggle focusable and announced as read-only, but\nneither a click nor a key flips it. Use it to show a setting the viewer\ncannot change; `disabled` takes it out of the tab order instead.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div className="flex w-80 items-center justify-between gap-4 rounded-lg border border-border-default-base-primary bg-bg-default-base-primary p-4">
			<div className="flex flex-col gap-0.5">
				<label htmlFor="marketing" className="text-sm font-medium text-text-default-base-primary">
					Marketing emails
				</label>
				<p className="text-xs text-text-default-base-secondary">
					Receive product updates and offers.
				</p>
			</div>
			<Switch id="marketing" defaultChecked />
		</div>
	)
}`,...b.parameters?.docs?.source},description:{story:`Switch aligned in a labelled settings row.`,...b.parameters?.docs?.description}}}})))()}S();export{_ as Controlled,p as Default,g as Disabled,y as ReadOnly,b as SettingRow,m as Sizes,h as States,v as WithLabel,x as __namedExportsOrder,f as default};