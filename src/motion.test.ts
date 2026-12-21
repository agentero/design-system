import { expect, it } from 'vitest';

import { comboboxRecipe } from './combobox/combobox';
import { contentStyles, subContentStyles } from './dropdown-menu/dropdown-menu';
import { hoverCardRecipe } from './hover-card/hover-card';
import { popoverRecipe } from './popover/popover';
import { selectRecipe } from './select/select';
import { switchRecipe } from './switch/switch';
import { tooltipRecipe } from './tooltip/tooltip';

// The motion rule in AGENTS.md ("Anchored surfaces share one motion"): every surface that opens
// from a trigger grows from it on the shared curve, and a reduced-motion preference turns it off.
// A surface with no motion at all, or one that ignores the preference, fails here.
const surfaces: [name: string, classes: string][] = [
	['Tooltip', tooltipRecipe()],
	['Popover', popoverRecipe()],
	['HoverCard', hoverCardRecipe()],
	['Combobox list', comboboxRecipe().content()],
	['Select list', selectRecipe().content()],
	['DropdownMenu.Content', contentStyles()],
	['DropdownMenu.SubContent', subContentStyles()]
];

it.each(surfaces)('%s grows from its trigger and honors reduced motion', (_name, classes) => {
	const tokens = classes.split(/\s+/);

	expect(tokens.some(token => /^(data-\[side=[a-z]+\]:)?origin-/.test(token))).toBe(true);
	expect(tokens.some(token => /animate-dropdown-slide-in|ease-out-quint/.test(token))).toBe(true);
	expect(tokens.some(token => token.startsWith('motion-reduce:'))).toBe(true);
	// It also plays an exit, so it never vanishes at once.
	expect(
		tokens.some(token =>
			/^data-(\[state=closed\]:(animate-dropdown-slide-out|opacity-0)|ending-style:opacity-0)$/.test(
				token
			)
		)
	).toBe(true);
});

it('Tooltip grows only on its first open, so the next one along a toolbar shows at once', () => {
	const tokens = tooltipRecipe().split(/\s+/);
	const entrances = tokens.filter(token => token.includes('animate-dropdown-slide-in'));

	expect(entrances.length).toBeGreaterThan(0);
	expect(entrances.every(token => token.startsWith('data-[state=delayed-open]:'))).toBe(true);
});

// A chevron that flips while its surface is open turns the same way everywhere: clockwise, in
// 200ms on the shared curve, and not at all under reduced motion. Accordion and Table's expand
// button keep the same classes inline, outside an exported recipe.
const chevrons: [name: string, classes: string][] = [
	['Select chevron', selectRecipe().icon()],
	['Combobox chevron', comboboxRecipe().trigger()]
];

it.each(chevrons)('%s turns like every other chevron', (_name, classes) => {
	const tokens = classes.split(/\s+/);

	expect(tokens).toContain('transition-transform');
	expect(tokens).toContain('duration-200');
	expect(tokens).toContain('ease-out-quint');
	expect(tokens).toContain('motion-reduce:transition-none');
	expect(tokens.some(token => token.endsWith(':rotate-180'))).toBe(true);
	expect(tokens.some(token => token.includes('-rotate-'))).toBe(false);
});

it('Switch slides its thumb on the shared curve and not under reduced motion', () => {
	const tokens = switchRecipe().thumb().split(/\s+/);

	expect(tokens).toContain('transition-transform');
	expect(tokens).toContain('ease-out-quint');
	expect(tokens).toContain('motion-reduce:transition-none');
});
