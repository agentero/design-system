import { expect, it } from 'vitest';

import { comboboxRecipe } from './combobox/combobox';
import { contentStyles, subContentStyles } from './dropdown-menu/dropdown-menu';
import { hoverCardRecipe } from './hover-card/hover-card';
import { popoverRecipe } from './popover/popover';
import { selectRecipe } from './select/select';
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
});
