import type {
	IDataObject,
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	JsonObject,
} from 'n8n-workflow';
import { NodeApiError, NodeConnectionTypes, NodeOperationError } from 'n8n-workflow';

import { collect, request } from './api';
import { operations, properties, resources } from './operations';
import { simplify } from './simplify';

export class SocialRows implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'SocialRows',
		name: 'socialRows',
		icon: {
			light: 'file:../../icons/socialrows.svg',
			dark: 'file:../../icons/socialrows.dark.svg',
		},
		group: ['input'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description:
			'Get live public data from Instagram, TikTok, YouTube, X, Facebook, Reddit, Threads, Bluesky and LinkedIn',
		defaults: {
			name: 'SocialRows',
		},
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		usableAsTool: true,
		credentials: [
			{
				name: 'socialRowsApi',
				required: true,
			},
		],
		properties: [
			{
				displayName: 'Platform',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: resources,
				default: 'instagram',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['account'] } },
				options: [
					{
						name: 'Get Credits',
						value: 'credits',
						action: 'Get credits left in account',
						description: 'See how many credits are left. Free.',
					},
				],
				default: 'credits',
			},
			...properties,
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const out: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			try {
				const resource = this.getNodeParameter('resource', i) as string;
				const name = this.getNodeParameter('operation', i) as string;
				let rows: IDataObject[];

				if (resource === 'account') {
					rows = [await request.call(this, 'credits', {}, i)];
				} else {
					const operation = operations[resource]?.[name];
					if (!operation) {
						throw new NodeOperationError(this.getNode(), `There is no operation '${name}' here`, {
							itemIndex: i,
						});
					}
					const options = this.getNodeParameter('options', i, {}) as IDataObject;
					const qs: IDataObject = {};
					const add = (option: string, value: unknown) => {
						const text = Array.isArray(value) ? value.join(',') : String(value ?? '').trim();
						if (text) qs[option] = text;
					};
					for (const [option, field] of Object.entries(operation.required)) {
						add(option, this.getNodeParameter(field, i));
					}
					for (const [option, field] of Object.entries(operation.optional)) {
						add(option, options[field]);
					}
					const all = operation.pages && (this.getNodeParameter('returnAll', i, false) as boolean);
					const limited = operation.pages && !all;
					const result = await collect.call(
						this,
						operation.path,
						qs,
						{
							results: limited ? (this.getNodeParameter('limit', i, 50) as number) : Infinity,
							pages: operation.pages ? ((options.maxPages as number) ?? Infinity) : 1,
						},
						i,
					);
					rows = result.rows;
					if (result.stopped) {
						this.addExecutionHints({
							message: `Not everything could be loaded: only the first ${rows.length} results are here. ${result.stopped}`,
							location: 'outputPane',
							type: 'warning',
						});
					}
					if (this.getNodeParameter('simplify', i, false) as boolean) {
						rows = rows.map((row) => simplify(row, resource === 'all'));
					}
				}
				out.push(...rows.map((json) => ({ json, pairedItem: { item: i } })));
			} catch (error) {
				if (this.continueOnFail()) {
					out.push({ json: { error: (error as Error).message }, pairedItem: { item: i } });
					continue;
				}
				if (error instanceof NodeOperationError) {
					throw new NodeOperationError(this.getNode(), error, { itemIndex: i });
				}
				throw new NodeApiError(this.getNode(), error as JsonObject, { itemIndex: i });
			}
		}

		return [out];
	}
}
