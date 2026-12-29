import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{M as r}from"./iframe-CnCNwqEy.js";import{n as e,t}from"./runtime-BO5rn7dc.js";import{t as i}from"./jsx-runtime-CKGfaFLx.js";import{n as a,t as o}from"./pagination-QVwt9Ago.js";var s,c,l,u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=n((()=>{t(),s=r(),a(),c=i(),e(),{expect:l,fn:u,userEvent:d,within:f}=__STORYBOOK_MODULE_TEST__,p={parameters:{docs:{description:{component:`Pagination is a 1-indexed paged navigation control with previous/next icon
buttons, numeric page buttons, and a leading "X - Y of Z" entries summary.
The page list collapses long ranges with \`…\` ellipses so the control stays
compact regardless of total page count. Use it for lists, tables, or grids
that are split across pages.`}}},title:`Components/Pagination`,component:o,tags:[`autodocs`],argTypes:{currentPage:{control:{type:`number`,min:0,step:1}},totalCount:{control:{type:`number`,min:0,step:10}},pageSize:{control:{type:`number`,min:1,step:1}},onPageChange:{table:{disable:!0}},className:{table:{disable:!0}}},args:{currentPage:1,totalCount:1e3,pageSize:10,onPageChange:n=>console.log(`onPageChange`,n)}},m={args:{onPageChange:u()},argTypes:{onPageChange:{control:!1,action:`onPageChange`}},parameters:{a11y:{test:`error`}},play:async({canvasElement:n,args:r})=>{let e=f(n),t=e.getByRole(`navigation`,{name:`Pagination`});await l(t).toBeInTheDocument(),await l(e.getByText(/1 - 10 of 1,000/)).toBeInTheDocument();let i=e.getByRole(`button`,{name:`Go to previous page`}),a=e.getByRole(`button`,{name:`Go to next page`});await l(i).toBeDisabled(),await l(a).toBeEnabled();let o=e.getByRole(`button`,{name:`1`}),s=e.getByRole(`button`,{name:`2`});await l(o).toHaveAttribute(`aria-current`,`page`),await l(s).not.toHaveAttribute(`aria-current`),await d.click(e.getByRole(`button`,{name:`3`})),await l(r.onPageChange).toHaveBeenLastCalledWith(3),await d.click(a),await l(r.onPageChange).toHaveBeenLastCalledWith(2)}},h={args:{currentPage:2,totalCount:30,pageSize:10}},g={args:{currentPage:2,totalCount:1e3,pageSize:10}},_={args:{currentPage:99,totalCount:1e3,pageSize:10}},v={args:{currentPage:50,totalCount:1e3,pageSize:10}},y={args:{currentPage:100,totalCount:1e3,pageSize:10,onPageChange:u()},argTypes:{onPageChange:{control:!1,action:`onPageChange`}},play:async({canvasElement:n,args:r})=>{let e=f(n),t=e.getByRole(`button`,{name:`Go to previous page`}),i=e.getByRole(`button`,{name:`Go to next page`});await l(t).toBeEnabled(),await l(i).toBeDisabled(),await l(e.getByRole(`button`,{name:`100`})).toHaveAttribute(`aria-current`,`page`),await d.click(t),await l(r.onPageChange).toHaveBeenLastCalledWith(99)}},b={render:({totalCount:n,pageSize:r})=>{let[e,t]=s.useState(1);return c.jsx(o,{currentPage:e,totalCount:n,pageSize:r,onPageChange:t})},play:async({canvasElement:n})=>{let r=f(n);await l(await r.findByRole(`button`,{current:`page`})).toHaveTextContent(`1`);let e=r.getByRole(`button`,{name:`Go to next page`});await d.click(e),await d.click(e),await l(await r.findByRole(`button`,{current:`page`})).toHaveTextContent(`3`),await l(r.getByText(/21 - 30 of 1,000/)).toBeInTheDocument()}},x=[`Default`,`FewPages`,`DotsRight`,`DotsLeft`,`DotsBoth`,`LastPage`,`Controlled`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
	args: { onPageChange: fn() },
	argTypes: { onPageChange: { control: false, action: 'onPageChange' } },
	parameters: { a11y: { test: 'error' } },
	play: async ({ canvasElement, args }) => {
		const canvas = within(canvasElement);

		const nav = canvas.getByRole('navigation', { name: 'Pagination' });
		await expect(nav).toBeInTheDocument();
		await expect(canvas.getByText(/1 - 10 of 1,000/)).toBeInTheDocument();

		const prev = canvas.getByRole('button', { name: 'Go to previous page' });
		const next = canvas.getByRole('button', { name: 'Go to next page' });
		await expect(prev).toBeDisabled();
		await expect(next).toBeEnabled();

		const page1 = canvas.getByRole('button', { name: '1' });
		const page2 = canvas.getByRole('button', { name: '2' });
		await expect(page1).toHaveAttribute('aria-current', 'page');
		await expect(page2).not.toHaveAttribute('aria-current');

		await userEvent.click(canvas.getByRole('button', { name: '3' }));
		await expect(args.onPageChange).toHaveBeenLastCalledWith(3);

		await userEvent.click(next);
		await expect(args.onPageChange).toHaveBeenLastCalledWith(2);
	}
}`,...m.parameters?.docs?.source},description:{story:`Default args playground. The first page of a 1,000-item list paged 10 at a
time — renders pages 1–5, an ellipsis, and the last page (100), with the
previous-page button disabled because we're on page 1.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
	args: { currentPage: 2, totalCount: 30, pageSize: 10 }
}`,...h.parameters?.docs?.source},description:{story:"Short list whose total pages fit in the visible window — no ellipsis is\nrendered. Exercises the `totalPageNumbers >= totalPageCount` branch in\n`getPages`.",...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
	args: { currentPage: 2, totalCount: 1000, pageSize: 10 }
}`,...g.parameters?.docs?.source},description:{story:`Current page sits near the start of the range — left ellipsis is hidden,
right ellipsis is shown, and the last page button anchors the right edge.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
	args: { currentPage: 99, totalCount: 1000, pageSize: 10 }
}`,..._.parameters?.docs?.source},description:{story:`Current page sits near the end of the range — left ellipsis is shown, right
ellipsis is hidden, and the first page button anchors the left edge.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
	args: { currentPage: 50, totalCount: 1000, pageSize: 10 }
}`,...v.parameters?.docs?.source},description:{story:`Current page sits in the middle of the range — both ellipses are visible,
with the first and last page buttons anchoring each edge.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	args: {
		currentPage: 100,
		totalCount: 1000,
		pageSize: 10,
		onPageChange: fn()
	},
	argTypes: { onPageChange: { control: false, action: 'onPageChange' } },
	play: async ({ canvasElement, args }) => {
		const canvas = within(canvasElement);

		const prev = canvas.getByRole('button', { name: 'Go to previous page' });
		const next = canvas.getByRole('button', { name: 'Go to next page' });
		await expect(prev).toBeEnabled();
		await expect(next).toBeDisabled();

		await expect(canvas.getByRole('button', { name: '100' })).toHaveAttribute(
			'aria-current',
			'page'
		);

		await userEvent.click(prev);
		await expect(args.onPageChange).toHaveBeenLastCalledWith(99);
	}
}`,...y.parameters?.docs?.source},description:{story:`Last page selected — the next-page button is disabled and the active page
indicator sits on the trailing number.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	render: ({ totalCount, pageSize }) => {
		const [page, setPage] = useState(1);

		return (
			<Pagination
				currentPage={page}
				totalCount={totalCount}
				pageSize={pageSize}
				onPageChange={setPage}
			/>
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(await canvas.findByRole('button', { current: 'page' })).toHaveTextContent('1');

		const next = canvas.getByRole('button', { name: 'Go to next page' });
		await userEvent.click(next);
		await userEvent.click(next);

		await expect(await canvas.findByRole('button', { current: 'page' })).toHaveTextContent('3');
		await expect(canvas.getByText(/21 - 30 of 1,000/)).toBeInTheDocument();
	}
}`,...b.parameters?.docs?.source},description:{story:`Interactive controlled example. Local \`useState\` owns the page; clicking a
page, previous, or next button updates it so the active page indicator and
entries summary follow along.`,...b.parameters?.docs?.description}}}})))()}S();export{b as Controlled,m as Default,v as DotsBoth,_ as DotsLeft,g as DotsRight,h as FewPages,y as LastPage,x as __namedExportsOrder,p as default};