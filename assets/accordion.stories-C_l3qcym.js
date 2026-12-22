import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{h as n}from"./iframe-BsO7frKD.js";import{n as r,t as i}from"./runtime-DrI35A4S.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";import{n as o,t as s}from"./chevron-down-CT3jG1_r.js";import{n as c,t as l}from"./dist-9aBDrsYr.js";import{n as u,r as d}from"./dist-DoOIw2GF.js";import{n as f,t as p}from"./dist-R4x0Q7z5.js";import{a as ee,i as m,n as h,t as g}from"./dist-DNQmMI67.js";import{i as _,n as v,r as te,t as ne}from"./dist-CDWInc04.js";import{r as re,t as y}from"./dist-CiOF_oxX.js";import{n as ie,t as ae}from"./dist-DcVlGB8N.js";import{n as oe,t as se}from"./dist-Bs_BaxCr.js";import{i as ce,n as le,r as b,t as ue}from"./dist-Dsw84dVk.js";function x(e){return e?`open`:`closed`}var S,C,de,w,T,et,tt,nt,E,rt,it,at,ot,st,ct;function lt(){return(lt=t((()=>{S=e(n(),1),_(),c(),ne(),p(),u(),re(),ie(),se(),C=a(),de=Object.defineProperty,w=(e,t)=>de(e,`name`,{value:t,configurable:!0}),T=`Collapsible`,[et,tt]=l(T),[nt,E]=et(T),rt=S.forwardRef(w(function(e,t){let{__scopeCollapsible:n,open:r,defaultOpen:i,disabled:a,onOpenChange:o,...s}=e,[c,l]=v({prop:r,defaultProp:i??!1,onChange:o,caller:T});return C.jsx(nt,{scope:n,disabled:a,contentId:oe(),open:c,onOpenToggle:S.useCallback(()=>l(e=>!e),[l]),children:C.jsx(y.div,{"data-state":x(c),"data-disabled":a?``:void 0,...s,ref:t})})},`Collapsible`)),it=`CollapsibleTrigger`,at=S.forwardRef(w(function(e,t){let{__scopeCollapsible:n,...r}=e,i=E(it,n);return C.jsx(y.button,{type:`button`,"aria-controls":i.open?i.contentId:void 0,"aria-expanded":i.open||!1,"data-state":x(i.open),"data-disabled":i.disabled?``:void 0,disabled:i.disabled,...r,ref:t,onClick:te(e.onClick,i.onOpenToggle)})},`CollapsibleTrigger`)),ot=`CollapsibleContent`,st=S.forwardRef(w(function(e,t){let{forceMount:n,...r}=e,i=E(ot,e.__scopeCollapsible);return C.jsx(ae,{present:n||i.open,children:({present:e})=>C.jsx(ct,{...r,ref:t,present:e})})},`CollapsibleContent`)),ct=S.forwardRef(w(function(e,t){let{__scopeCollapsible:n,present:r,children:i,...a}=e,o=E(ot,n),[s,c]=S.useState(r),l=S.useRef(null),u=d(t,l),p=S.useRef(0),ee=p.current,m=S.useRef(0),h=m.current,g=o.open||s,_=S.useRef(g),v=S.useRef(void 0);return S.useEffect(()=>{let e=requestAnimationFrame(()=>_.current=!1);return()=>cancelAnimationFrame(e)},[]),f(()=>{let e=l.current;if(e){v.current=v.current||{transitionDuration:e.style.transitionDuration,animationName:e.style.animationName},e.style.transitionDuration=`0s`,e.style.animationName=`none`;let t=e.getBoundingClientRect();p.current=t.height,m.current=t.width,_.current||(e.style.transitionDuration=v.current.transitionDuration,e.style.animationName=v.current.animationName),c(r)}},[o.open,r]),C.jsx(y.div,{"data-state":x(o.open),"data-disabled":o.disabled?``:void 0,id:o.contentId,hidden:!g,...a,ref:u,style:{"--radix-collapsible-content-height":ee?`${ee}px`:void 0,"--radix-collapsible-content-width":h?`${h}px`:void 0,...e.style},children:g&&i})},`CollapsibleContentImpl`)),w(x,`getState`)})))()}function D(e){return e?`open`:`closed`}var O,k,ut,A,dt,j,en,M,tn,N,nn,rn,P,an,F,on,I,sn,cn,ln,un,dn,er,L,tr,R,nr,z,rr,ir,ar,or,sr,cr,lr;function ur(){return(ur=t((()=>{O=e(n(),1),c(),ee(),u(),_(),ne(),re(),lt(),se(),g(),k=a(),ut=Object.defineProperty,A=(e,t)=>ut(e,`name`,{value:t,configurable:!0}),dt={Single:`single`,Multiple:`multiple`},j={Vertical:`vertical`,Horizontal:`horizontal`},en={LTR:`ltr`,RTL:`rtl`},M=`Accordion`,tn=[`Home`,`End`,`ArrowDown`,`ArrowUp`,`ArrowLeft`,`ArrowRight`],[N,{useGetCollection:nn,createCollectionScope:rn}]=m(M),[P,an]=l(M,[rn,tt]),F=tt(),on=O.forwardRef(A(function(e,t){let{type:n,...r}=e,i=r,a=r;return k.jsx(N.Provider,{scope:e.__scopeAccordion,children:n===dt.Multiple?k.jsx(dn,{...a,ref:t}):k.jsx(un,{...i,ref:t})})},`Accordion`)),[I,sn]=P(M),[cn,ln]=P(M,{collapsible:!1}),un=O.forwardRef(A(function(e,t){let{value:n,defaultValue:r,onValueChange:i=A(()=>{},`onValueChange`),collapsible:a=!1,...o}=e,[s,c]=v({prop:n,defaultProp:r??``,onChange:i,caller:M});return k.jsx(I,{scope:e.__scopeAccordion,value:O.useMemo(()=>s?[s]:[],[s]),onItemOpen:c,onItemClose:O.useCallback(()=>a&&c(``),[a,c]),children:k.jsx(cn,{scope:e.__scopeAccordion,collapsible:a,children:k.jsx(tr,{...o,ref:t})})})},`AccordionImplSingle`)),dn=O.forwardRef(A(function(e,t){let{value:n,defaultValue:r,onValueChange:i=A(()=>{},`onValueChange`),...a}=e,[o,s]=v({prop:n,defaultProp:r??[],onChange:i,caller:M}),c=O.useCallback(e=>s((t=[])=>[...t,e]),[s]),l=O.useCallback(e=>s((t=[])=>t.filter(t=>t!==e)),[s]);return k.jsx(I,{scope:e.__scopeAccordion,value:o,onItemOpen:c,onItemClose:l,children:k.jsx(cn,{scope:e.__scopeAccordion,collapsible:!0,children:k.jsx(tr,{...a,ref:t})})})},`AccordionImplMultiple`)),[er,L]=P(M),tr=O.forwardRef(A(function(e,t){let{__scopeAccordion:n,disabled:r,dir:i,orientation:a=j.Vertical,...o}=e,s=O.useRef(null),c=d(s,t),l=nn(n),u=h(i)===en.LTR,f=te(e.onKeyDown,e=>{if(!tn.includes(e.key))return;let t=l(),n=e.target,r=t.filter(([,e])=>!e.element.disabled),i=r.findIndex(([,e])=>e.element===n),o=r.size;if(i===-1)return;e.preventDefault();let s=i,c=o-1,d=A(()=>{(s=i+1)>c&&(s=0)},`moveNext`),f=A(()=>{(s=i-1)<0&&(s=c)},`movePrev`);switch(e.key){case`Home`:s=0;break;case`End`:s=c;break;case`ArrowRight`:a===j.Horizontal&&(u?d():f());break;case`ArrowDown`:a===j.Vertical&&d();break;case`ArrowLeft`:a===j.Horizontal&&(u?f():d());break;case`ArrowUp`:a===j.Vertical&&f()}let p=s%o;r.at(p)?.element.focus()});return k.jsx(er,{scope:n,disabled:r,direction:i,orientation:a,children:k.jsx(N.Slot,{scope:n,children:k.jsx(y.div,{...o,"data-orientation":a,ref:c,onKeyDown:r?void 0:f})})})},`AccordionImpl`)),R=`AccordionItem`,[nr,z]=P(R),rr=O.forwardRef(A(function(e,t){let{__scopeAccordion:n,value:r,...i}=e,a=L(R,n),o=sn(R,n),s=F(n),c=oe(),l=r&&o.value.includes(r)||!1,u=a.disabled||e.disabled;return k.jsx(nr,{scope:n,open:l,disabled:u,triggerId:c,children:k.jsx(rt,{"data-orientation":a.orientation,"data-state":D(l),...s,...i,ref:t,disabled:u,open:l,onOpenChange:e=>{e?o.onItemOpen(r):o.onItemClose(r)}})})},`AccordionItem`)),ir=`AccordionHeader`,ar=O.forwardRef(A(function(e,t){let{__scopeAccordion:n,...r}=e,i=L(M,n),a=z(ir,n);return k.jsx(y.h3,{"data-orientation":i.orientation,"data-state":D(a.open),"data-disabled":a.disabled?``:void 0,...r,ref:t})},`AccordionHeader`)),or=`AccordionTrigger`,sr=O.forwardRef(A(function(e,t){let{__scopeAccordion:n,...r}=e,i=L(M,n),a=z(or,n),o=ln(or,n),s=F(n);return k.jsx(N.ItemSlot,{scope:n,children:k.jsx(at,{"aria-disabled":a.open&&!o.collapsible||void 0,"data-orientation":i.orientation,id:a.triggerId,...s,...r,ref:t})})},`AccordionTrigger`)),cr=`AccordionContent`,lr=O.forwardRef(A(function(e,t){let{__scopeAccordion:n,...r}=e,i=L(M,n),a=z(cr,n),o=F(n);return k.jsx(st,{role:`region`,"aria-labelledby":a.triggerId,"data-orientation":i.orientation,...o,...r,ref:t,style:{"--radix-accordion-content-height":`var(--radix-collapsible-content-height)`,"--radix-accordion-content-width":`var(--radix-collapsible-content-width)`,...e.style}})},`AccordionContent`)),A(D,`getState`)})))()}var B,dr,ei,ti,ni,V,ri;function ii(){return(ii=t((()=>{ur(),o(),ue(),ce(),B=a(),dr=le({variants:{enclosed:{true:`rounded-lg border border-border-default-base-primary shadow-sm`}}}),ei=({className:e,enclosed:t,...n})=>B.jsx(on,{"data-slot":`accordion-root`,className:b(dr({enclosed:t}),e),...n}),ei.displayName=`Accordion.Root`,ti=({className:e,...t})=>B.jsx(rr,{"data-slot":`accordion-item`,className:b(`border-b border-border-default-base-primary last:border-b-0`,e),...t}),ti.displayName=`Accordion.Item`,ni=({className:e,...t})=>B.jsx(ar,{"data-slot":`accordion-header`,className:b(`flex`,e),...t}),ni.displayName=`Accordion.Header`,V=({className:e,children:t,asChild:n,...r})=>B.jsx(ni,{children:B.jsx(sr,{"data-slot":`accordion-trigger`,asChild:n,className:b(`group flex flex-1 cursor-pointer items-center justify-between p-4 transition-colors hover:text-text-default-base-secondary`,`focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring-button-primary`,`data-disabled:cursor-not-allowed data-disabled:pointer-events-none data-disabled:text-text-default-disable-primary`,e),...r,children:n?t:B.jsxs(B.Fragment,{children:[t,B.jsx(s,{"aria-hidden":!0,className:`size-3.5 shrink-0 group-data-[state=open]:rotate-180 motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out-quint`})]})})}),V.displayName=`Accordion.Trigger`,ri=({className:e,children:t,...n})=>B.jsx(lr,{"data-slot":`accordion-content`,className:b(`overflow-hidden px-4 text-sm`,`motion-safe:data-[state=open]:animate-accordion-down`,`motion-safe:data-[state=closed]:animate-accordion-up`,e),...n,children:B.jsx(`div`,{className:`pb-4`,children:t})}),ri.displayName=`Accordion.Content`})))()}var H;function ai(){return(ai=t((()=>{ii(),H={Root:ei,Item:ti,Trigger:V,Content:ri}})))()}var U,W,G,oi,si,K,q,J,Y,X,Z,Q,$,ci;function li(){return(li=t((()=>{i(),o(),ai(),U=a(),r(),{expect:W,userEvent:G,within:oi}=__STORYBOOK_MODULE_TEST__,si={parameters:{docs:{description:{component:'Accordion is a compound built on Radix UI: `Root` holds the `Item`s, each\nwith a `Trigger` and a `Content`. `type="single"` (with optional\n`collapsible`) opens one section at a time; `type="multiple"` opens them\nindependently. `enclosed` renders the group as a bordered card.'}}},title:`Components/Accordion`,component:H.Root,subcomponents:{"Accordion.Item":H.Item,"Accordion.Trigger":H.Trigger,"Accordion.Content":H.Content},tags:[`autodocs`]},K=[{value:`covered`,question:`What is covered?`,answer:`Your policy covers the dwelling, personal property, and liability up to the stated limits. Review your declarations page for exact figures.`},{value:`claim`,question:`How do I file a claim?`,answer:`Open a claim from the dashboard or call the carrier directly. You will need your policy number and the date of loss.`},{value:`payment`,question:`When is my payment due?`,answer:`Premiums are billed monthly on the policy anniversary day. You can switch to annual billing from the billing settings.`}],q={args:{type:`single`,collapsible:!0,enclosed:!1,disabled:!1},argTypes:{type:{control:`radio`,options:[`single`,`multiple`],description:`single = one item open at a time; multiple = items open independently`},collapsible:{control:`boolean`,description:`single only — allows closing the open item (reach an all-closed state)`},enclosed:{control:`boolean`,description:`Render the group as a bordered card`},disabled:{control:`boolean`,description:`Disable every item`}},render:e=>U.jsx(H.Root,{...e,children:K.map(({value:e,question:t,answer:n})=>U.jsxs(H.Item,{value:e,children:[U.jsx(H.Trigger,{children:t}),U.jsx(H.Content,{children:n})]},e))})},J={args:{type:`multiple`},render:()=>U.jsx(H.Root,{type:`multiple`,defaultValue:[`covered`,`payment`],children:K.map(({value:e,question:t,answer:n})=>U.jsxs(H.Item,{value:e,children:[U.jsx(H.Trigger,{children:t}),U.jsx(H.Content,{children:n})]},e))})},Y={args:{type:`multiple`},render:()=>U.jsxs(`div`,{className:`flex flex-col gap-8`,children:[U.jsx(H.Root,{type:`multiple`,defaultValue:[`covered`],children:K.map(({value:e,question:t,answer:n})=>U.jsxs(H.Item,{value:e,children:[U.jsx(H.Trigger,{children:t}),U.jsx(H.Content,{children:n})]},e))}),U.jsx(H.Root,{type:`multiple`,enclosed:!0,defaultValue:[`claim`],children:K.map(({value:e,question:t,answer:n})=>U.jsxs(H.Item,{value:e,children:[U.jsx(H.Trigger,{children:t}),U.jsx(H.Content,{children:n})]},e))})]})},X={args:{type:`single`,collapsible:!0},render:()=>U.jsx(H.Root,{type:`single`,collapsible:!0,defaultValue:`covered`,children:U.jsxs(H.Item,{value:`covered`,children:[U.jsx(H.Trigger,{asChild:!0,children:U.jsxs(`button`,{className:`group flex w-full items-center gap-2 py-4 text-left text-base font-semibold`,children:[U.jsx(s,{className:`size-3.5 shrink-0 transition-transform duration-200 ease-out-quint group-data-[state=open]:rotate-180 motion-reduce:transition-none`}),`What is covered?`]})}),U.jsx(H.Content,{children:K[0].answer})]})})},Z={args:{type:`single`,collapsible:!0},render:e=>U.jsx(H.Root,{...e,children:K.map(({value:e,question:t,answer:n})=>U.jsxs(H.Item,{value:e,children:[U.jsx(H.Trigger,{children:U.jsx(`span`,{className:`text-lg font-bold`,children:t})}),U.jsx(H.Content,{children:n})]},e))})},Q={args:{type:`single`,collapsible:!0},render:e=>U.jsx(H.Root,{...e,children:K.map(({value:e,question:t,answer:n})=>U.jsxs(H.Item,{value:e,children:[U.jsx(H.Trigger,{children:t}),U.jsx(H.Content,{children:n})]},e))}),play:async({canvasElement:e})=>{let t=oi(e),n=t.getByRole(`button`,{name:/what is covered/i});await W(n).toHaveAttribute(`aria-expanded`,`false`),await G.click(n),await W(n).toHaveAttribute(`aria-expanded`,`true`),await W(n).toHaveAttribute(`data-state`,`open`),await W(await t.findByText(/your policy covers the dwelling/i)).toBeVisible(),await G.click(n),await W(n).toHaveAttribute(`aria-expanded`,`false`)}},$={args:{type:`single`,collapsible:!1,defaultValue:`covered`},render:e=>U.jsx(H.Root,{...e,children:K.map(({value:e,question:t,answer:n})=>U.jsxs(H.Item,{value:e,children:[U.jsx(H.Trigger,{children:t}),U.jsx(H.Content,{children:n})]},e))}),play:async({canvasElement:e})=>{let t=oi(e).getByRole(`button`,{name:/what is covered/i});await W(t).toHaveAttribute(`aria-expanded`,`true`),await G.click(t),await W(t).toHaveAttribute(`aria-expanded`,`true`),await W(t).toHaveAttribute(`data-state`,`open`)}},ci=[`Default`,`Multiple`,`Enclosed`,`CustomTrigger`,`StyledTitles`,`ExpandCollapse`,`NonCollapsible`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
						<ChevronDownIcon className="size-3.5 shrink-0 transition-transform duration-200 ease-out-quint group-data-[state=open]:rotate-180 motion-reduce:transition-none" />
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
}`,...$.parameters?.docs?.source},description:{story:"Without `collapsible`, clicking the already-open item keeps it open.",...$.parameters?.docs?.description}}}})))()}li();export{X as CustomTrigger,q as Default,Y as Enclosed,Q as ExpandCollapse,J as Multiple,$ as NonCollapsible,Z as StyledTitles,ci as __namedExportsOrder,si as default};