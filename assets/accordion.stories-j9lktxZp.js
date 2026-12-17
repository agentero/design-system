import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{h as n}from"./iframe-CUUPalTc.js";import{n as r,t as i}from"./runtime-glbVCfgk.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";import{n as o,t as s}from"./chevron-down-B-Vh0oQQ.js";import{n as c,t as l}from"./dist-CzSrf1df.js";import{n as u,r as d}from"./dist-Cio9huq9.js";import{n as f,t as p}from"./dist-PHnjjG0M.js";import{a as ee,i as m,n as h,t as g}from"./dist-U8OslwHx.js";import{i as _,n as v,r as te,t as ne}from"./dist-Ch0P6jk-.js";import{r as re,t as y}from"./dist-DgAEwe7z.js";import{n as ie,t as ae}from"./dist-DYkzRHX2.js";import{n as oe,t as se}from"./dist-xk47CBbK.js";import{i as ce,n as le,r as b,t as ue}from"./dist-ibwR2ULo.js";function x(e){return e?`open`:`closed`}var S,C,de,w,T,fe,pe,me,E,he,ge,_e,ve,ye,be;function xe(){return(xe=t((()=>{S=e(n(),1),_(),c(),ne(),p(),u(),re(),ie(),se(),C=a(),de=Object.defineProperty,w=(e,t)=>de(e,`name`,{value:t,configurable:!0}),T=`Collapsible`,[fe,pe]=l(T),[me,E]=fe(T),he=S.forwardRef(w(function(e,t){let{__scopeCollapsible:n,open:r,defaultOpen:i,disabled:a,onOpenChange:o,...s}=e,[c,l]=v({prop:r,defaultProp:i??!1,onChange:o,caller:T});return(0,C.jsx)(me,{scope:n,disabled:a,contentId:oe(),open:c,onOpenToggle:S.useCallback(()=>l(e=>!e),[l]),children:(0,C.jsx)(y.div,{"data-state":x(c),"data-disabled":a?``:void 0,...s,ref:t})})},`Collapsible`)),ge=`CollapsibleTrigger`,_e=S.forwardRef(w(function(e,t){let{__scopeCollapsible:n,...r}=e,i=E(ge,n);return(0,C.jsx)(y.button,{type:`button`,"aria-controls":i.open?i.contentId:void 0,"aria-expanded":i.open||!1,"data-state":x(i.open),"data-disabled":i.disabled?``:void 0,disabled:i.disabled,...r,ref:t,onClick:te(e.onClick,i.onOpenToggle)})},`CollapsibleTrigger`)),ve=`CollapsibleContent`,ye=S.forwardRef(w(function(e,t){let{forceMount:n,...r}=e,i=E(ve,e.__scopeCollapsible);return(0,C.jsx)(ae,{present:n||i.open,children:({present:e})=>(0,C.jsx)(be,{...r,ref:t,present:e})})},`CollapsibleContent`)),be=S.forwardRef(w(function(e,t){let{__scopeCollapsible:n,present:r,children:i,...a}=e,o=E(ve,n),[s,c]=S.useState(r),l=S.useRef(null),u=d(t,l),p=S.useRef(0),ee=p.current,m=S.useRef(0),h=m.current,g=o.open||s,_=S.useRef(g),v=S.useRef(void 0);return S.useEffect(()=>{let e=requestAnimationFrame(()=>_.current=!1);return()=>cancelAnimationFrame(e)},[]),f(()=>{let e=l.current;if(e){v.current=v.current||{transitionDuration:e.style.transitionDuration,animationName:e.style.animationName},e.style.transitionDuration=`0s`,e.style.animationName=`none`;let t=e.getBoundingClientRect();p.current=t.height,m.current=t.width,_.current||(e.style.transitionDuration=v.current.transitionDuration,e.style.animationName=v.current.animationName),c(r)}},[o.open,r]),(0,C.jsx)(y.div,{"data-state":x(o.open),"data-disabled":o.disabled?``:void 0,id:o.contentId,hidden:!g,...a,ref:u,style:{"--radix-collapsible-content-height":ee?`${ee}px`:void 0,"--radix-collapsible-content-width":h?`${h}px`:void 0,...e.style},children:g&&i})},`CollapsibleContentImpl`)),w(x,`getState`)})))()}function D(e){return e?`open`:`closed`}var O,k,Se,A,Ce,j,we,M,Te,N,Ee,De,P,Oe,F,ke,I,Ae,je,Me,Ne,Pe,Fe,L,Ie,R,Le,z,Re,ze,Be,Ve,He,Ue,We;function Ge(){return(Ge=t((()=>{O=e(n(),1),c(),ee(),u(),_(),ne(),re(),xe(),se(),g(),k=a(),Se=Object.defineProperty,A=(e,t)=>Se(e,`name`,{value:t,configurable:!0}),Ce={Single:`single`,Multiple:`multiple`},j={Vertical:`vertical`,Horizontal:`horizontal`},we={LTR:`ltr`,RTL:`rtl`},M=`Accordion`,Te=[`Home`,`End`,`ArrowDown`,`ArrowUp`,`ArrowLeft`,`ArrowRight`],[N,{useGetCollection:Ee,createCollectionScope:De}]=m(M),[P,Oe]=l(M,[De,pe]),F=pe(),ke=O.forwardRef(A(function(e,t){let{type:n,...r}=e,i=r,a=r;return(0,k.jsx)(N.Provider,{scope:e.__scopeAccordion,children:n===Ce.Multiple?(0,k.jsx)(Pe,{...a,ref:t}):(0,k.jsx)(Ne,{...i,ref:t})})},`Accordion`)),[I,Ae]=P(M),[je,Me]=P(M,{collapsible:!1}),Ne=O.forwardRef(A(function(e,t){let{value:n,defaultValue:r,onValueChange:i=A(()=>{},`onValueChange`),collapsible:a=!1,...o}=e,[s,c]=v({prop:n,defaultProp:r??``,onChange:i,caller:M});return(0,k.jsx)(I,{scope:e.__scopeAccordion,value:O.useMemo(()=>s?[s]:[],[s]),onItemOpen:c,onItemClose:O.useCallback(()=>a&&c(``),[a,c]),children:(0,k.jsx)(je,{scope:e.__scopeAccordion,collapsible:a,children:(0,k.jsx)(Ie,{...o,ref:t})})})},`AccordionImplSingle`)),Pe=O.forwardRef(A(function(e,t){let{value:n,defaultValue:r,onValueChange:i=A(()=>{},`onValueChange`),...a}=e,[o,s]=v({prop:n,defaultProp:r??[],onChange:i,caller:M}),c=O.useCallback(e=>s((t=[])=>[...t,e]),[s]),l=O.useCallback(e=>s((t=[])=>t.filter(t=>t!==e)),[s]);return(0,k.jsx)(I,{scope:e.__scopeAccordion,value:o,onItemOpen:c,onItemClose:l,children:(0,k.jsx)(je,{scope:e.__scopeAccordion,collapsible:!0,children:(0,k.jsx)(Ie,{...a,ref:t})})})},`AccordionImplMultiple`)),[Fe,L]=P(M),Ie=O.forwardRef(A(function(e,t){let{__scopeAccordion:n,disabled:r,dir:i,orientation:a=j.Vertical,...o}=e,s=O.useRef(null),c=d(s,t),l=Ee(n),u=h(i)===we.LTR,f=te(e.onKeyDown,e=>{if(!Te.includes(e.key))return;let t=l(),n=e.target,r=t.filter(([,e])=>!e.element.disabled),i=r.findIndex(([,e])=>e.element===n),o=r.size;if(i===-1)return;e.preventDefault();let s=i,c=o-1,d=A(()=>{s=i+1,s>c&&(s=0)},`moveNext`),f=A(()=>{s=i-1,s<0&&(s=c)},`movePrev`);switch(e.key){case`Home`:s=0;break;case`End`:s=c;break;case`ArrowRight`:a===j.Horizontal&&(u?d():f());break;case`ArrowDown`:a===j.Vertical&&d();break;case`ArrowLeft`:a===j.Horizontal&&(u?f():d());break;case`ArrowUp`:a===j.Vertical&&f()}let p=s%o;r.at(p)?.element.focus()});return(0,k.jsx)(Fe,{scope:n,disabled:r,direction:i,orientation:a,children:(0,k.jsx)(N.Slot,{scope:n,children:(0,k.jsx)(y.div,{...o,"data-orientation":a,ref:c,onKeyDown:r?void 0:f})})})},`AccordionImpl`)),R=`AccordionItem`,[Le,z]=P(R),Re=O.forwardRef(A(function(e,t){let{__scopeAccordion:n,value:r,...i}=e,a=L(R,n),o=Ae(R,n),s=F(n),c=oe(),l=r&&o.value.includes(r)||!1,u=a.disabled||e.disabled;return(0,k.jsx)(Le,{scope:n,open:l,disabled:u,triggerId:c,children:(0,k.jsx)(he,{"data-orientation":a.orientation,"data-state":D(l),...s,...i,ref:t,disabled:u,open:l,onOpenChange:e=>{e?o.onItemOpen(r):o.onItemClose(r)}})})},`AccordionItem`)),ze=`AccordionHeader`,Be=O.forwardRef(A(function(e,t){let{__scopeAccordion:n,...r}=e,i=L(M,n),a=z(ze,n);return(0,k.jsx)(y.h3,{"data-orientation":i.orientation,"data-state":D(a.open),"data-disabled":a.disabled?``:void 0,...r,ref:t})},`AccordionHeader`)),Ve=`AccordionTrigger`,He=O.forwardRef(A(function(e,t){let{__scopeAccordion:n,...r}=e,i=L(M,n),a=z(Ve,n),o=Me(Ve,n),s=F(n);return(0,k.jsx)(N.ItemSlot,{scope:n,children:(0,k.jsx)(_e,{"aria-disabled":a.open&&!o.collapsible||void 0,"data-orientation":i.orientation,id:a.triggerId,...s,...r,ref:t})})},`AccordionTrigger`)),Ue=`AccordionContent`,We=O.forwardRef(A(function(e,t){let{__scopeAccordion:n,...r}=e,i=L(M,n),a=z(Ue,n),o=F(n);return(0,k.jsx)(ye,{role:`region`,"aria-labelledby":a.triggerId,"data-orientation":i.orientation,...o,...r,ref:t,style:{"--radix-accordion-content-height":`var(--radix-collapsible-content-height)`,"--radix-accordion-content-width":`var(--radix-collapsible-content-width)`,...e.style}})},`AccordionContent`)),A(D,`getState`)})))()}var B,Ke,qe,Je,Ye,V,Xe;function Ze(){return(Ze=t((()=>{Ge(),o(),ue(),ce(),B=a(),Ke=le({variants:{enclosed:{true:`rounded-lg border border-border-default-base-primary shadow-sm`}}}),qe=({className:e,enclosed:t,...n})=>(0,B.jsx)(ke,{"data-slot":`accordion-root`,className:b(Ke({enclosed:t}),e),...n}),qe.displayName=`Accordion.Root`,Je=({className:e,...t})=>(0,B.jsx)(Re,{"data-slot":`accordion-item`,className:b(`border-b border-border-default-base-primary last:border-b-0`,e),...t}),Je.displayName=`Accordion.Item`,Ye=({className:e,...t})=>(0,B.jsx)(Be,{"data-slot":`accordion-header`,className:b(`flex`,e),...t}),Ye.displayName=`Accordion.Header`,V=({className:e,children:t,asChild:n,...r})=>(0,B.jsx)(Ye,{children:(0,B.jsx)(He,{"data-slot":`accordion-trigger`,asChild:n,className:b(`group flex flex-1 cursor-pointer items-center justify-between p-4 transition-colors hover:text-text-default-base-secondary`,`focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring-button-primary`,`data-disabled:cursor-not-allowed data-disabled:pointer-events-none data-disabled:text-text-default-disable-primary`,e),...r,children:n?t:(0,B.jsxs)(B.Fragment,{children:[t,(0,B.jsx)(s,{"aria-hidden":!0,className:`size-3.5 shrink-0 group-data-[state=open]:rotate-180 motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out-quint`})]})})}),V.displayName=`Accordion.Trigger`,Xe=({className:e,children:t,...n})=>(0,B.jsx)(We,{"data-slot":`accordion-content`,className:b(`overflow-hidden px-4 text-sm`,`motion-safe:data-[state=open]:animate-accordion-down`,`motion-safe:data-[state=closed]:animate-accordion-up`,e),...n,children:(0,B.jsx)(`div`,{className:`pb-4`,children:t})}),Xe.displayName=`Accordion.Content`})))()}var H;function Qe(){return(Qe=t((()=>{Ze(),H={Root:qe,Item:Je,Trigger:V,Content:Xe}})))()}var U,W,G,$e,et,K,q,J,Y,X,Z,Q,$,tt;function nt(){return(nt=t((()=>{i(),o(),Qe(),U=a(),r(),{expect:W,userEvent:G,within:$e}=__STORYBOOK_MODULE_TEST__,et={parameters:{docs:{description:{component:'Accordion is a compound built on Radix UI: `Root` holds the `Item`s, each\nwith a `Trigger` and a `Content`. `type="single"` (with optional\n`collapsible`) opens one section at a time; `type="multiple"` opens them\nindependently. `enclosed` renders the group as a bordered card.'}}},title:`Components/Accordion`,component:H.Root,subcomponents:{"Accordion.Item":H.Item,"Accordion.Trigger":H.Trigger,"Accordion.Content":H.Content},tags:[`autodocs`]},K=[{value:`covered`,question:`What is covered?`,answer:`Your policy covers the dwelling, personal property, and liability up to the stated limits. Review your declarations page for exact figures.`},{value:`claim`,question:`How do I file a claim?`,answer:`Open a claim from the dashboard or call the carrier directly. You will need your policy number and the date of loss.`},{value:`payment`,question:`When is my payment due?`,answer:`Premiums are billed monthly on the policy anniversary day. You can switch to annual billing from the billing settings.`}],q={args:{type:`single`,collapsible:!0,enclosed:!1,disabled:!1},argTypes:{type:{control:`radio`,options:[`single`,`multiple`],description:`single = one item open at a time; multiple = items open independently`},collapsible:{control:`boolean`,description:`single only — allows closing the open item (reach an all-closed state)`},enclosed:{control:`boolean`,description:`Render the group as a bordered card`},disabled:{control:`boolean`,description:`Disable every item`}},render:e=>(0,U.jsx)(H.Root,{...e,children:K.map(({value:e,question:t,answer:n})=>(0,U.jsxs)(H.Item,{value:e,children:[(0,U.jsx)(H.Trigger,{children:t}),(0,U.jsx)(H.Content,{children:n})]},e))})},J={args:{type:`multiple`},render:()=>(0,U.jsx)(H.Root,{type:`multiple`,defaultValue:[`covered`,`payment`],children:K.map(({value:e,question:t,answer:n})=>(0,U.jsxs)(H.Item,{value:e,children:[(0,U.jsx)(H.Trigger,{children:t}),(0,U.jsx)(H.Content,{children:n})]},e))})},Y={args:{type:`multiple`},render:()=>(0,U.jsxs)(`div`,{className:`flex flex-col gap-8`,children:[(0,U.jsx)(H.Root,{type:`multiple`,defaultValue:[`covered`],children:K.map(({value:e,question:t,answer:n})=>(0,U.jsxs)(H.Item,{value:e,children:[(0,U.jsx)(H.Trigger,{children:t}),(0,U.jsx)(H.Content,{children:n})]},e))}),(0,U.jsx)(H.Root,{type:`multiple`,enclosed:!0,defaultValue:[`claim`],children:K.map(({value:e,question:t,answer:n})=>(0,U.jsxs)(H.Item,{value:e,children:[(0,U.jsx)(H.Trigger,{children:t}),(0,U.jsx)(H.Content,{children:n})]},e))})]})},X={args:{type:`single`,collapsible:!0},render:()=>(0,U.jsx)(H.Root,{type:`single`,collapsible:!0,defaultValue:`covered`,children:(0,U.jsxs)(H.Item,{value:`covered`,children:[(0,U.jsx)(H.Trigger,{asChild:!0,children:(0,U.jsxs)(`button`,{className:`group flex w-full items-center gap-2 py-4 text-left text-base font-semibold`,children:[(0,U.jsx)(s,{className:`size-3.5 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180`}),`What is covered?`]})}),(0,U.jsx)(H.Content,{children:K[0].answer})]})})},Z={args:{type:`single`,collapsible:!0},render:e=>(0,U.jsx)(H.Root,{...e,children:K.map(({value:e,question:t,answer:n})=>(0,U.jsxs)(H.Item,{value:e,children:[(0,U.jsx)(H.Trigger,{children:(0,U.jsx)(`span`,{className:`text-lg font-bold`,children:t})}),(0,U.jsx)(H.Content,{children:n})]},e))})},Q={args:{type:`single`,collapsible:!0},render:e=>(0,U.jsx)(H.Root,{...e,children:K.map(({value:e,question:t,answer:n})=>(0,U.jsxs)(H.Item,{value:e,children:[(0,U.jsx)(H.Trigger,{children:t}),(0,U.jsx)(H.Content,{children:n})]},e))}),play:async({canvasElement:e})=>{let t=$e(e),n=t.getByRole(`button`,{name:/what is covered/i});await W(n).toHaveAttribute(`aria-expanded`,`false`),await G.click(n),await W(n).toHaveAttribute(`aria-expanded`,`true`),await W(n).toHaveAttribute(`data-state`,`open`),await W(await t.findByText(/your policy covers the dwelling/i)).toBeVisible(),await G.click(n),await W(n).toHaveAttribute(`aria-expanded`,`false`)}},$={args:{type:`single`,collapsible:!1,defaultValue:`covered`},render:e=>(0,U.jsx)(H.Root,{...e,children:K.map(({value:e,question:t,answer:n})=>(0,U.jsxs)(H.Item,{value:e,children:[(0,U.jsx)(H.Trigger,{children:t}),(0,U.jsx)(H.Content,{children:n})]},e))}),play:async({canvasElement:e})=>{let t=$e(e).getByRole(`button`,{name:/what is covered/i});await W(t).toHaveAttribute(`aria-expanded`,`true`),await G.click(t),await W(t).toHaveAttribute(`aria-expanded`,`true`),await W(t).toHaveAttribute(`data-state`,`open`)}},tt=[`Default`,`Multiple`,`Enclosed`,`CustomTrigger`,`StyledTitles`,`ExpandCollapse`,`NonCollapsible`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
	args: {
		type: 'single',
		collapsible: true,
		enclosed: false,
		disabled: false
	},
	argTypes: {
		type: {
			control: 'radio',
			options: ['single', 'multiple'],
			description: 'single = one item open at a time; multiple = items open independently'
		},
		collapsible: {
			control: 'boolean',
			description: 'single only — allows closing the open item (reach an all-closed state)'
		},
		enclosed: { control: 'boolean', description: 'Render the group as a bordered card' },
		disabled: { control: 'boolean', description: 'Disable every item' }
	},
	render: args => (
		<Accordion.Root {...args}>
			{FAQS.map(({ value, question, answer }) => (
				<Accordion.Item key={value} value={value}>
					<Accordion.Trigger>{question}</Accordion.Trigger>
					<Accordion.Content>{answer}</Accordion.Content>
				</Accordion.Item>
			))}
		</Accordion.Root>
	)
}`,...q.parameters?.docs?.source},description:{story:"Exclusive accordion: one item open at a time, `collapsible` lets it close.",...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
	args: {
		type: 'multiple'
	},
	render: () => (
		<Accordion.Root type="multiple" defaultValue={['covered', 'payment']}>
			{FAQS.map(({ value, question, answer }) => (
				<Accordion.Item key={value} value={value}>
					<Accordion.Trigger>{question}</Accordion.Trigger>
					<Accordion.Content>{answer}</Accordion.Content>
				</Accordion.Item>
			))}
		</Accordion.Root>
	)
}`,...J.parameters?.docs?.source},description:{story:'`type="multiple"` lets several sections stay open at once.',...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
	args: {
		type: 'multiple'
	},
	render: () => (
		<div className="flex flex-col gap-8">
			<Accordion.Root type="multiple" defaultValue={['covered']}>
				{FAQS.map(({ value, question, answer }) => (
					<Accordion.Item key={value} value={value}>
						<Accordion.Trigger>{question}</Accordion.Trigger>
						<Accordion.Content>{answer}</Accordion.Content>
					</Accordion.Item>
				))}
			</Accordion.Root>
			<Accordion.Root type="multiple" enclosed defaultValue={['claim']}>
				{FAQS.map(({ value, question, answer }) => (
					<Accordion.Item key={value} value={value}>
						<Accordion.Trigger>{question}</Accordion.Trigger>
						<Accordion.Content>{answer}</Accordion.Content>
					</Accordion.Item>
				))}
			</Accordion.Root>
		</div>
	)
}`,...Y.parameters?.docs?.source},description:{story:"`enclosed` wraps the group in a bordered card (default borderless on top).",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
	args: {
		type: 'single',
		collapsible: true
	},
	render: () => (
		<Accordion.Root type="single" collapsible defaultValue="covered">
			<Accordion.Item value="covered">
				<Accordion.Trigger asChild>
					<button className="group flex w-full items-center gap-2 py-4 text-left text-base font-semibold">
						<ChevronDownIcon className="size-3.5 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180" />
						What is covered?
					</button>
				</Accordion.Trigger>
				<Accordion.Content>{FAQS[0].answer}</Accordion.Content>
			</Accordion.Item>
		</Accordion.Root>
	)
}`,...X.parameters?.docs?.source},description:{story:"`asChild` delegates the trigger to a custom element; the built-in chevron is omitted.",...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
	args: {
		type: 'single',
		collapsible: true
	},
	render: args => (
		<Accordion.Root {...args}>
			{FAQS.map(({ value, question, answer }) => (
				<Accordion.Item key={value} value={value}>
					<Accordion.Trigger>
						<span className="text-lg font-bold">{question}</span>
					</Accordion.Trigger>
					<Accordion.Content>{answer}</Accordion.Content>
				</Accordion.Item>
			))}
		</Accordion.Root>
	)
}`,...Z.parameters?.docs?.source},description:{story:"The consumer controls title weight/size via the children passed to `Trigger`.",...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
	args: {
		type: 'single',
		collapsible: true
	},
	render: args => (
		<Accordion.Root {...args}>
			{FAQS.map(({ value, question, answer }) => (
				<Accordion.Item key={value} value={value}>
					<Accordion.Trigger>{question}</Accordion.Trigger>
					<Accordion.Content>{answer}</Accordion.Content>
				</Accordion.Item>
			))}
		</Accordion.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const trigger = canvas.getByRole('button', { name: /what is covered/i });

		await expect(trigger).toHaveAttribute('aria-expanded', 'false');

		await userEvent.click(trigger);
		await expect(trigger).toHaveAttribute('aria-expanded', 'true');
		await expect(trigger).toHaveAttribute('data-state', 'open');
		await expect(await canvas.findByText(/your policy covers the dwelling/i)).toBeVisible();

		await userEvent.click(trigger);
		await expect(trigger).toHaveAttribute('aria-expanded', 'false');
	}
}`,...Q.parameters?.docs?.source},description:{story:"`collapsible` lets clicking the open item close it (reach an all-closed state).",...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
	args: {
		type: 'single',
		collapsible: false,
		defaultValue: 'covered'
	},
	render: args => (
		<Accordion.Root {...args}>
			{FAQS.map(({ value, question, answer }) => (
				<Accordion.Item key={value} value={value}>
					<Accordion.Trigger>{question}</Accordion.Trigger>
					<Accordion.Content>{answer}</Accordion.Content>
				</Accordion.Item>
			))}
		</Accordion.Root>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const trigger = canvas.getByRole('button', { name: /what is covered/i });

		await expect(trigger).toHaveAttribute('aria-expanded', 'true');

		await userEvent.click(trigger);
		await expect(trigger).toHaveAttribute('aria-expanded', 'true');
		await expect(trigger).toHaveAttribute('data-state', 'open');
	}
}`,...$.parameters?.docs?.source},description:{story:"Without `collapsible`, clicking the already-open item keeps it open.",...$.parameters?.docs?.description}}}})))()}nt();export{X as CustomTrigger,q as Default,Y as Enclosed,Q as ExpandCollapse,J as Multiple,$ as NonCollapsible,Z as StyledTitles,tt as __namedExportsOrder,et as default};