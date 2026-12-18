import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t}from"./iframe-Bs4aE9nD.js";import{n,t as r}from"./runtime-glbVCfgk.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{n as a,t as o}from"./button-BMHkWvRM.js";import{n as s,t as c}from"./avatar-BcC0QQAi.js";var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{r(),l=t(),a(),s(),u=i(),n(),{expect:d,waitFor:f,within:p}=__STORYBOOK_MODULE_TEST__,m=`https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?&w=256&h=256&q=70&crop=focalpoint&fp-x=0.5&fp-y=0.3&fp-z=1&fit=crop`,h={parameters:{docs:{description:{component:"Avatar displays a user's profile image, initials, or a fallback icon.\nUse for user identification in lists, headers, cards, and comment threads.\nSupports multiple shapes (`circle`, `square`, `pillow`, `pentagon`),\ncontent types (`photo`, `initials`, `isotype`), and sizes from `xs` (24px)\nto `4xl` (128px)."}}},title:`Components/Avatar`,component:c,tags:[`autodocs`],argTypes:{size:{control:`select`,options:[`xs`,`sm`,`md`,`lg`,`xl`,`2xl`,`3xl`,`4xl`]},variant:{control:`radio`,options:[`circle`,`square`,`pillow`,`pentagon`]},type:{control:`radio`,options:[`photo`,`initials`,`isotype`],description:"Content type the avatar represents. `photo` fills the shape, `initials` shows text, `isotype` renders a brand icon smaller than the shape so it sits centered inside."}},args:{fallback:`JD`,size:`md`,variant:`circle`,type:`photo`}},g={},_={args:{src:`https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?&w=256&h=256&q=70&crop=focalpoint&fp-x=0.5&fp-y=0.3&fp-z=1&fit=crop`,alt:`Alex Morgan`}},v={tags:[`!manifest`],args:{size:`xl`,alt:`Alex Morgan`,fallback:`AM`},render:e=>{let[t,n]=(0,l.useState)(0);return(0,u.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`1rem`},children:[(0,l.createElement)(c,{...e,key:t,src:`${m}&reload=${t}`}),(0,u.jsx)(o,{variant:`secondary`,size:`sm`,onClick:()=>n(t+1),children:`Reload photo`})]})}},y={args:{src:`https://broken-url.example/photo.jpg`,fallback:`AM`},play:async({canvasElement:e})=>{let t=p(e);await f(()=>d(t.getByText(`AM`)).toBeVisible(),{timeout:1e4}),await d(t.queryByRole(`img`)).toBeNull()}},b={args:{variant:`circle`,fallback:`CR`}},x={args:{variant:`square`,fallback:`WS`}},S={args:{variant:`pillow`,fallback:`PL`}},C={args:{variant:`pentagon`,fallback:`PT`}},w={args:{type:`photo`,src:`https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?&w=256&h=256&q=70&crop=focalpoint&fp-x=0.5&fp-y=0.3&fp-z=1&fit=crop`,alt:`Alex Morgan`,fallback:`AM`}},T={args:{type:`initials`,fallback:`JD`}},E={args:{type:`isotype`,variant:`square`,src:`https://cdn.simpleicons.org/figma`,alt:`Figma`,fallback:`FG`}},D={render:()=>(0,u.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`1rem`},children:[(0,u.jsx)(c,{size:`lg`,type:`photo`,src:`https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?&w=256&h=256&q=70&crop=focalpoint&fp-x=0.5&fp-y=0.3&fp-z=1&fit=crop`,alt:`Alex Morgan`,fallback:`AM`}),(0,u.jsx)(c,{size:`lg`,type:`initials`,fallback:`JD`}),(0,u.jsx)(c,{size:`lg`,type:`isotype`,variant:`square`,src:`https://cdn.simpleicons.org/figma`,alt:`Figma`,fallback:`FG`})]})},O={render:()=>(0,u.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`1rem`},children:[`xs`,`sm`,`md`,`lg`,`xl`,`2xl`,`3xl`,`4xl`].map(e=>(0,u.jsx)(c,{size:e,type:`isotype`,variant:`square`,src:`https://cdn.simpleicons.org/figma`,alt:`Figma`,fallback:`FG`},e))})},k={args:{size:`xs`,fallback:`XS`}},A={args:{size:`sm`,fallback:`SM`}},j={args:{size:`lg`,fallback:`LG`}},M={args:{size:`xl`,fallback:`XL`}},N={args:{colorize:`jane doe`,fallback:`JD`}},P={render:()=>(0,u.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`1rem`},children:[`alice`,`bob`,`carol`,`dave`,`eve`,`frank`,`grace`,`henry`,`iris`].map(e=>(0,u.jsx)(c,{size:`lg`,colorize:e,fallback:e.slice(0,2).toUpperCase()},e))})},F={render:()=>(0,u.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`1rem`},children:[`xs`,`sm`,`md`,`lg`,`xl`,`2xl`,`3xl`,`4xl`].map(e=>(0,u.jsx)(c,{size:e,fallback:e.toUpperCase()},e))})},I={render:()=>(0,u.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`1rem`},children:[`xs`,`sm`,`md`,`lg`,`xl`,`2xl`,`3xl`,`4xl`].map(e=>(0,u.jsx)(c,{size:e,src:`https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?&w=256&h=256&q=70&crop=focalpoint&fp-x=0.5&fp-y=0.3&fp-z=1&fit=crop`,alt:`Alex Morgan`,fallback:`AM`},e))})},L={render:()=>(0,u.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`1rem`},children:[`circle`,`square`,`pillow`,`pentagon`].map(e=>(0,u.jsx)(c,{size:`lg`,variant:e,fallback:e.slice(0,2).toUpperCase()},e))})},R={render:()=>(0,u.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`1rem`},children:[`circle`,`square`,`pillow`,`pentagon`].map(e=>(0,u.jsx)(c,{size:`lg`,variant:e,src:`https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?&w=256&h=256&q=70&crop=focalpoint&fp-x=0.5&fp-y=0.3&fp-z=1&fit=crop`,alt:`Alex Morgan`,fallback:`AM`},e))})},z=[`Default`,`WithImage`,`WithLateLoadingImage`,`WithFallbackInitials`,`Circle`,`Square`,`Pillow`,`Pentagon`,`TypePhoto`,`TypeInitials`,`TypeIsotype`,`AllTypes`,`AllSizesIsotype`,`SizeXs`,`SizeSm`,`SizeLg`,`SizeXl`,`Colorized`,`AllColorized`,`AllSizes`,`AllSizesWithImage`,`AllVariants`,`AllVariantsWithImage`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{}`,...g.parameters?.docs?.source},description:{story:`The default avatar with fallback initials. Renders as a medium circle
when no image source is provided.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
	args: {
		src: 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?&w=256&h=256&q=70&crop=focalpoint&fp-x=0.5&fp-y=0.3&fp-z=1&fit=crop',
		alt: 'Alex Morgan'
	}
}`,..._.parameters?.docs?.source},description:{story:`Avatar displaying a user profile photo. The image fills the avatar shape
and the fallback is hidden while the image loads successfully.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
	tags: ['!manifest'],
	args: {
		size: 'xl',
		alt: 'Alex Morgan',
		fallback: 'AM'
	},
	render: args => {
		const [reloads, setReloads] = useState(0);

		return (
			<div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
				<Avatar {...args} key={reloads} src={\`\${PROFILE_PHOTO}&reload=\${reloads}\`} />
				<Button variant="secondary" size="sm" onClick={() => setReloads(reloads + 1)}>
					Reload photo
				</Button>
			</div>
		);
	}
}`,...v.parameters?.docs?.source},description:{story:`A photo that has to load fades in, and the avatar stays empty until it
arrives: the fallback is not shown for a loading image. A cached photo is
there on the first paint and does not fade. Each reload asks for a URL the
browser has not cached, so the photo loads again.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	args: {
		src: 'https://broken-url.example/photo.jpg',
		fallback: 'AM'
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await waitFor(() => expect(canvas.getByText('AM')).toBeVisible(), { timeout: 10000 });
		await expect(canvas.queryByRole('img')).toBeNull();
	}
}`,...y.parameters?.docs?.source},description:{story:"When the image fails to load, the fallback content is displayed.\nPass initials, an icon, or any ReactNode as the `fallback` prop.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'circle',
		fallback: 'CR'
	}
}`,...b.parameters?.docs?.source},description:{story:`The circle variant is the default shape, ideal for user profile photos.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'square',
		fallback: 'WS'
	}
}`,...x.parameters?.docs?.source},description:{story:`The square variant uses a rounded rectangle, suitable for workspace,
team, or organization icons.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'pillow',
		fallback: 'PL'
	}
}`,...S.parameters?.docs?.source},description:{story:`The pillow variant uses a soft, organic squircle shape for a
friendly and distinctive appearance.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	args: {
		variant: 'pentagon',
		fallback: 'PT'
	}
}`,...C.parameters?.docs?.source},description:{story:`The pentagon variant uses a five-sided mask for a unique visual identity.
Note: the border is hidden in this variant due to the mask shape.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	args: {
		type: 'photo',
		src: 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?&w=256&h=256&q=70&crop=focalpoint&fp-x=0.5&fp-y=0.3&fp-z=1&fit=crop',
		alt: 'Alex Morgan',
		fallback: 'AM'
	}
}`,...w.parameters?.docs?.source},description:{story:"The `photo` type is the default. The image fills the avatar shape edge-to-edge,\nwhich is ideal for user profile photographs.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
	args: {
		type: 'initials',
		fallback: 'JD'
	}
}`,...T.parameters?.docs?.source},description:{story:`The \`initials\` type is intended when no image is available and the avatar
stands in for a user with their initials. The fallback text is centered
within the avatar shape.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	args: {
		type: 'isotype',
		variant: 'square',
		src: 'https://cdn.simpleicons.org/figma',
		alt: 'Figma',
		fallback: 'FG'
	}
}`,...E.parameters?.docs?.source},description:{story:`The \`isotype\` type renders the image smaller than the avatar shape so a
brand or organization icon sits centered inside the container rather than
filling it. Use for workspace, team, or company avatars where a logo
should remain legible inside the bounding shape.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
			<Avatar
				size="lg"
				type="photo"
				src="https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?&w=256&h=256&q=70&crop=focalpoint&fp-x=0.5&fp-y=0.3&fp-z=1&fit=crop"
				alt="Alex Morgan"
				fallback="AM"
			/>
			<Avatar size="lg" type="initials" fallback="JD" />
			<Avatar
				size="lg"
				type="isotype"
				variant="square"
				src="https://cdn.simpleicons.org/figma"
				alt="Figma"
				fallback="FG"
			/>
		</div>
	)
}`,...D.parameters?.docs?.source},description:{story:"All content types shown side by side: `photo` fills the shape, `initials`\ncenters text, and `isotype` shrinks a brand icon inside the bounding shape.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
			{(['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl'] as const).map(size => (
				<Avatar
					key={size}
					size={size}
					type="isotype"
					variant="square"
					src="https://cdn.simpleicons.org/figma"
					alt="Figma"
					fallback="FG"
				/>
			))}
		</div>
	)
}`,...O.parameters?.docs?.source},description:{story:"The isotype icon scales proportionally smaller than the avatar shape at\nevery size, keeping a consistent inset around the logo from `xs` (24px)\nto `4xl` (128px).",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
	args: { size: 'xs', fallback: 'XS' }
}`,...k.parameters?.docs?.source},description:{story:`Extra-small avatar (24px) for dense lists and inline indicators.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
	args: { size: 'sm', fallback: 'SM' }
}`,...A.parameters?.docs?.source},description:{story:`Small avatar (32px) for compact layouts and table rows.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
	args: { size: 'lg', fallback: 'LG' }
}`,...j.parameters?.docs?.source},description:{story:`Large avatar (48px) for profile sections and detail views.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
	args: { size: 'xl', fallback: 'XL' }
}`,...M.parameters?.docs?.source},description:{story:`Extra-large avatar (64px) for hero sections and prominent display.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
	args: {
		colorize: 'jane doe',
		fallback: 'JD'
	}
}`,...N.parameters?.docs?.source},description:{story:`The \`colorize\` prop deterministically maps a string (typically a user name)
to a color from the palette, applying a tinted background and matching
text color. Useful for distinguishing users in lists without profile photos.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
			{['alice', 'bob', 'carol', 'dave', 'eve', 'frank', 'grace', 'henry', 'iris'].map(name => (
				<Avatar key={name} size="lg" colorize={name} fallback={name.slice(0, 2).toUpperCase()} />
			))}
		</div>
	)
}`,...P.parameters?.docs?.source},description:{story:`Multiple colorized avatars showing how different names map to different
colors from the palette for visual distinction.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
			{(['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl'] as const).map(size => (
				<Avatar key={size} size={size} fallback={size.toUpperCase()} />
			))}
		</div>
	)
}`,...F.parameters?.docs?.source},description:{story:"All available sizes displayed together for visual comparison.\nSizes range from `xs` (24px) to `4xl` (128px).",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
			{(['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl'] as const).map(size => (
				<Avatar
					key={size}
					size={size}
					src="https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?&w=256&h=256&q=70&crop=focalpoint&fp-x=0.5&fp-y=0.3&fp-z=1&fit=crop"
					alt="Alex Morgan"
					fallback="AM"
				/>
			))}
		</div>
	)
}`,...I.parameters?.docs?.source},description:{story:"All sizes with a profile image to verify image scaling and quality\nacross the full size range from `xs` (24px) to `4xl` (128px).",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
			{(['circle', 'square', 'pillow', 'pentagon'] as const).map(variant => (
				<Avatar
					key={variant}
					size="lg"
					variant={variant}
					fallback={variant.slice(0, 2).toUpperCase()}
				/>
			))}
		</div>
	)
}`,...L.parameters?.docs?.source},description:{story:`All available shape variants displayed together for visual comparison.
Each variant serves a different use case: user photos, workspaces,
friendly branding, and unique identity.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
	render: () => (
		<div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
			{(['circle', 'square', 'pillow', 'pentagon'] as const).map(variant => (
				<Avatar
					key={variant}
					size="lg"
					variant={variant}
					src="https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?&w=256&h=256&q=70&crop=focalpoint&fp-x=0.5&fp-y=0.3&fp-z=1&fit=crop"
					alt="Alex Morgan"
					fallback="AM"
				/>
			))}
		</div>
	)
}`,...R.parameters?.docs?.source},description:{story:`All shape variants with a profile image to show how each mask clips
the photo. Particularly useful for verifying the pentagon mask and
pillow shape render correctly with real imagery.`,...R.parameters?.docs?.description}}}})))()}B();export{P as AllColorized,F as AllSizes,O as AllSizesIsotype,I as AllSizesWithImage,D as AllTypes,L as AllVariants,R as AllVariantsWithImage,b as Circle,N as Colorized,g as Default,C as Pentagon,S as Pillow,j as SizeLg,A as SizeSm,M as SizeXl,k as SizeXs,x as Square,T as TypeInitials,E as TypeIsotype,w as TypePhoto,y as WithFallbackInitials,_ as WithImage,v as WithLateLoadingImage,z as __namedExportsOrder,h as default};