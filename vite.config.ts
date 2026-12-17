/// <reference types="vitest/config" />
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import { build as esbuild } from 'esbuild';
import { globSync } from 'tinyglobby';
import type { Plugin } from 'vite';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

import rootPkg from './package.json' with { type: 'json' };

const __dirname =
	typeof globalThis.__dirname !== 'undefined'
		? globalThis.__dirname
		: path.dirname(fileURLToPath(import.meta.url));

const componentEntries = globSync('src/*/index.{ts,tsx}');

const entry = Object.fromEntries([
	...componentEntries.map(file => [`src/${path.basename(path.dirname(file))}/index`, `./${file}`]),
	['lib/index', './lib/index.ts']
]);

const externalDependencies = [
	...Object.keys(rootPkg.peerDependencies),
	...Object.keys(rootPkg.dependencies)
];

const isExternalDependency = (id: string) =>
	externalDependencies.some(dependency => id === dependency || id.startsWith(`${dependency}/`));

/** Package names under `dist/node_modules`, scoped ones as `@scope/name`. */
function bundledPackages(dir: string): string[] {
	return fs
		.readdirSync(dir)
		.flatMap(name =>
			name.startsWith('@')
				? fs.readdirSync(path.join(dir, name)).map(scoped => `${name}/${scoped}`)
				: [name]
		);
}

function cleanDist(): Plugin {
	return {
		name: 'clean-dist',
		closeBundle() {
			const distDir = path.resolve(__dirname, 'dist');

			const virtualDir = path.join(distDir, '_virtual');
			if (fs.existsSync(virtualDir)) {
				fs.rmSync(virtualDir, { recursive: true });
			}

			// Anything here is an import `isExternalDependency` did not recognise,
			// so Rollup bundled it. npm never publishes a nested node_modules, so
			// the published import would break in the app. Fail the
			// build instead of hiding the leak by deleting the directory.
			const bundledDir = path.join(distDir, 'node_modules');
			if (fs.existsSync(bundledDir)) {
				throw new Error(
					'dist/node_modules holds packages that were bundled instead of kept external:\n' +
						bundledPackages(bundledDir)
							.map(name => `  - ${name}`)
							.join('\n') +
						'\nDeclare each one under dependencies or peerDependencies in package.json.'
				);
			}
		}
	};
}

function bundleMcpServer(): Plugin {
	return {
		name: 'bundle-mcp-server',
		async closeBundle() {
			const distMcp = path.resolve(__dirname, 'dist', 'mcp');
			const manifestsSrc = path.resolve(__dirname, 'storybook-static', 'manifests');

			if (!fs.existsSync(path.join(manifestsSrc, 'components.json'))) {
				console.warn(
					'\n⚠ Skipping MCP server: storybook-static/manifests/components.json not found.' +
						'\n  Run "pnpm build-storybook" first to include the MCP server in the build.\n'
				);
				return;
			}

			await esbuild({
				entryPoints: [path.resolve(__dirname, 'mcp', 'server.ts')],
				bundle: true,
				platform: 'node',
				format: 'esm',
				target: 'node20',
				outfile: path.join(distMcp, 'server.mjs'),
				banner: { js: '#!/usr/bin/env node' }
			});

			// Since Storybook 11 the manifest keeps each component's docgen and stories in
			// `services/`, through a `$ref`, so both trees ship with the server.
			for (const dir of ['manifests', 'services']) {
				fs.cpSync(path.resolve(__dirname, 'storybook-static', dir), path.join(distMcp, dir), {
					recursive: true
				});
			}
		}
	};
}

function generatePackageJson(): Plugin {
	return {
		name: 'generate-package-json',
		closeBundle() {
			const pkg = JSON.parse(fs.readFileSync(path.resolve(__dirname, 'package.json'), 'utf-8'));

			const exports: Record<string, string | { types: string; import: string }> = {};

			for (const file of componentEntries) {
				const name = path.basename(path.dirname(file));
				exports[`./${name}`] = {
					types: `./src/${name}/index.d.ts`,
					import: `./src/${name}/index.js`
				};
			}

			exports['./lib'] = {
				types: './lib/index.d.ts',
				import: './lib/index.js'
			};

			exports['./theme.css'] = './theme/base.css';
			exports['./mcp'] = './mcp/server.mjs';
			exports['./package.json'] = './package.json';

			const distPkg = {
				name: pkg.name,
				version: pkg.version,
				description: pkg.description,
				type: pkg.type,
				license: pkg.license,
				sideEffects: false,
				homepage: pkg.homepage,
				repository: pkg.repository,
				bugs: pkg.bugs,
				keywords: pkg.keywords,
				exports,
				bin: { 'design-system-mcp': './mcp/server.mjs' },
				peerDependencies: pkg.peerDependencies,
				// Without this, optional peers (react-hook-form, @tanstack/react-table)
				// become hard requirements in the published package.
				peerDependenciesMeta: pkg.peerDependenciesMeta,
				dependencies: pkg.dependencies
			};

			const distDir = path.resolve(__dirname, 'dist');

			fs.writeFileSync(
				path.join(distDir, 'package.json'),
				JSON.stringify(distPkg, null, '\t') + '\n'
			);

			for (const file of ['README.md', 'LICENSE']) {
				const src = path.resolve(__dirname, file);
				if (fs.existsSync(src)) {
					fs.copyFileSync(src, path.join(distDir, file));
				}
			}

			const themeDir = path.join(distDir, 'theme');
			fs.mkdirSync(themeDir, { recursive: true });
			fs.copyFileSync(
				path.resolve(__dirname, 'themes', 'base.css'),
				path.join(themeDir, 'base.css')
			);
		}
	};
}

const isStorybook = process.env.STORYBOOK === 'true';

// https://vite.dev/config/
export default defineConfig({
	plugins: [
		react(),
		tailwindcss(),
		...(isStorybook
			? []
			: [
					dts({
						entryRoot: '.',
						exclude: ['**/*.stories.ts', '**/*.stories.tsx', '**/*.test.ts', '**/*.test.tsx'],
						// A declaration it cannot emit is only logged, and the entry ships without
						// its index.d.ts, so consumers get `any`. Fail the build instead.
						afterDiagnostic: diagnostics => {
							if (diagnostics.length) {
								throw new Error(
									`Declaration emit reported ${diagnostics.length} error(s); see the log above.`
								);
							}
						}
					}),
					generatePackageJson(),
					bundleMcpServer(),
					cleanDist()
				])
	],
	build: {
		sourcemap: false,
		lib: {
			entry,
			formats: ['es']
		},
		rollupOptions: {
			external: isExternalDependency,
			output: {
				preserveModules: true,
				preserveModulesRoot: '.'
			}
		}
	},
	test: {
		projects: [
			{
				// Node-side checks that don't need a browser (e.g. export-shape guards).
				test: {
					name: 'unit',
					environment: 'node',
					include: ['src/**/*.test.ts']
				}
			},
			{
				extends: true,
				plugins: [
					storybookTest({
						configDir: path.join(__dirname, '.storybook')
					})
				],
				test: {
					name: 'storybook',
					browser: {
						enabled: true,
						headless: true,
						provider: playwright({}),
						instances: [{ browser: 'chromium' }]
					}
				}
			}
		]
	}
});
