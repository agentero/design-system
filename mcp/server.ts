import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
	STORYBOOK_MCP_INSTRUCTIONS,
	addGetDocumentationTool,
	addGetStoryDocumentationTool,
	addListAllDocumentationTool,
	type StorybookContext,
} from '@storybook/mcp';
import { ValibotJsonSchemaAdapter } from '@tmcp/adapter-valibot';
import { StdioTransport } from '@tmcp/transport-stdio';
import { McpServer } from 'tmcp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const pkg = JSON.parse(await fs.readFile(path.resolve(__dirname, '..', 'package.json'), 'utf-8'));

const adapter = new ValibotJsonSchemaAdapter();

const server = new McpServer(
	{
		name: pkg.name,
		version: pkg.version,
		description: pkg.description,
	},
	{
		adapter,
		instructions: STORYBOOK_MCP_INSTRUCTIONS,
		capabilities: {
			tools: { listChanged: true },
		},
	},
).withContext<StorybookContext>();

const context: StorybookContext = {
	// Paths come relative to the Storybook root: `./manifests/components.json`, and the
	// `./services/core/...` files its `$ref`s point to. Both trees sit next to this file.
	manifestProvider: async (_request: Request | undefined, manifestPath: string) => {
		const file = path.resolve(__dirname, manifestPath);
		if (!file.startsWith(__dirname + path.sep)) {
			throw new Error(`Manifest path outside the server: ${manifestPath}`);
		}
		return await fs.readFile(file, 'utf-8');
	},
};

await addListAllDocumentationTool(server);
await addGetDocumentationTool(server);
await addGetStoryDocumentationTool(server);

const transport = new StdioTransport(server);
transport.listen(context);
