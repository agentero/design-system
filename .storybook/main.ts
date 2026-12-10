import type { StorybookConfig } from '@storybook/react-vite';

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
	}
};
export default config;
