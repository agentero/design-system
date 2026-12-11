import type { StorybookConfig } from '@storybook/react-vite';
import type { Plugin } from 'vite';

// A story's JSDoc ends in an `@summary` line, which the components manifest
// needs (`scripts/check-manifest.mjs`). Storybook copies the whole comment into
// the story's description on the Docs page, where the tag shows as text, so
// the line is dropped from the description in the bundle. The manifest is
// built from the source files and keeps it.
const hideSummaryInDocs = (): Plugin => ({
	name: 'hide-summary-in-docs',
	enforce: 'post',
	transform: {
		// After Storybook has copied the comment into the story's parameters.
		order: 'post',
		handler(code, id) {
			if (!/\.stories\.[jt]sx?(\?|$)/.test(id) || !code.includes('@summary')) return;
			// Only inside the description string: in a comment the tag follows a
			// real line break, never an escaped `\n` or the opening quote.
			const stripped = code
				.replace(/(?:\\n)+@summary (?:\\(?!n)[^\n]|[^"\\\n])*/g, '')
				.replace(/(story:\s*)(["'`])@summary (?:\\[^\n]|(?!\2)[^\\\n])*\2/g, '$1$2$2');
			return { code: stripped, map: null };
		}
	}
});

const config: StorybookConfig = {
	stories: ['../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
	addons: [
		'@storybook/addon-docs',
		'@storybook/addon-a11y',
		'@storybook/addon-vitest',
		'@storybook/addon-mcp',
		'@chromatic-com/storybook'
	],
	framework: '@storybook/react-vite',
	features: { experimentalReactComponentMeta: true },
	typescript: {
		reactDocgen: 'react-docgen-typescript',
		reactDocgenTypescriptOptions: {
			// In a file whose only other export is a `tv` recipe, the parser names
			// the recipe after the first `displayName` it finds and drops the real
			// component as a duplicate, leaving its props table empty.
			componentNameResolver: exp => (/Recipe$/.test(exp.getName()) ? exp.getName() : undefined)
		}
	},
	viteFinal: config => ({ ...config, plugins: [...(config.plugins ?? []), hideSummaryInDocs()] })
};
export default config;
