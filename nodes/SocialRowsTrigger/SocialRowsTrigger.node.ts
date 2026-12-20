import type {
	IDataObject,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	IPollFunctions,
} from 'n8n-workflow';
import { NodeConnectionTypes } from 'n8n-workflow';

import { request } from '../SocialRows/api';
import { simplify } from '../SocialRows/simplify';

/** How many posts are remembered, so nothing starts the workflow twice. */
const REMEMBER = 2000;

const HOUR = 3_600_000;

interface Source {
	path: string;
	/** Puts the newest first where the platform has a choice. */
	extra?: IDataObject;
}

const SOURCES: Record<string, Record<string, Source>> = {
	post: {
		bluesky: { path: 'bluesky/posts' },
		facebook: { path: 'facebook/posts' },
		instagram: { path: 'instagram/posts' },
		linkedin: { path: 'linkedin/posts' },
		reddit: { path: 'reddit/posts', extra: { sort: 'new' } },
		threads: { path: 'threads/posts' },
		tiktok: { path: 'tiktok/posts' },
		x: { path: 'x/posts' },
		youtube: { path: 'youtube/posts' },
	},
	search: {
		bluesky: { path: 'bluesky/search', extra: { sort: 'latest' } },
		reddit: { path: 'reddit/search', extra: { sort: 'new' } },
		threads: { path: 'threads/search' },
		x: { path: 'x/search', extra: { sort: 'latest' } },
	},
	subreddit: {
		reddit: { path: 'reddit/subreddit-posts', extra: { sort: 'new' } },
	},
};

interface State extends IDataObject {
	source?: string;
	since?: number;
	seen?: string[];
}

export class SocialRowsTrigger implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'SocialRows Trigger',
		name: 'socialRowsTrigger',
		icon: {
			light: 'file:../../icons/socialrows.svg',
			dark: 'file:../../icons/socialrows.dark.svg',
		},
		group: ['trigger'],
		version: 1,
		subtitle: '={{$parameter["event"]}}',
		description:
			'Get live data from Instagram, TikTok, YouTube, X, Reddit and more, or start a workflow on new posts',
		defaults: {
			name: 'SocialRows Trigger',
		},
		polling: true,
		inputs: [],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'socialRowsApi',
				required: true,
			},
		],
		properties: [
			{
				displayName:
					'Every check costs 1 credit, for search on X 3 credits. Checking every hour uses about 720 credits a month.',
				name: 'costNotice',
				type: 'notice',
				default: '',
			},
			{
				displayName: 'Event',
				name: 'event',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'New Post by Account',
						value: 'post',
						description: 'When an account publishes a post or video',
					},
					{
						name: 'New Post in Subreddit',
						value: 'subreddit',
						description: 'When somebody posts in a subreddit',
					},
					{
						name: 'New Post with Search Term',
						value: 'search',
						description: 'When a new post contains your words, for example the name of your brand',
					},
				],
				default: 'post',
			},
			{
				displayName: 'Platform',
				name: 'platform',
				type: 'options',
				required: true,
				options: [
					{ name: 'Bluesky', value: 'bluesky' },
					{ name: 'Facebook', value: 'facebook' },
					{ name: 'Instagram', value: 'instagram' },
					{ name: 'LinkedIn', value: 'linkedin' },
					{ name: 'Reddit', value: 'reddit' },
					{ name: 'Threads', value: 'threads' },
					{ name: 'TikTok', value: 'tiktok' },
					{ name: 'X (Twitter)', value: 'x' },
					{ name: 'YouTube', value: 'youtube' },
				],
				default: 'instagram',
				displayOptions: { show: { event: ['post'] } },
			},
			{
				displayName: 'Platform',
				name: 'platform',
				type: 'options',
				required: true,
				options: [
					{ name: 'Bluesky', value: 'bluesky' },
					{ name: 'Reddit', value: 'reddit' },
					{ name: 'Threads', value: 'threads' },
					{ name: 'X (Twitter)', value: 'x' },
				],
				default: 'reddit',
				displayOptions: { show: { event: ['search'] } },
			},
			{
				displayName: 'Username',
				name: 'username',
				type: 'string',
				required: true,
				default: '',
				placeholder: 'e.g. nasa',
				description:
					'The account name, with or without @. For LinkedIn the company name in its link.',
				displayOptions: { show: { event: ['post'] } },
			},
			{
				displayName: 'Subreddit',
				name: 'subreddit',
				type: 'string',
				required: true,
				default: '',
				placeholder: 'e.g. nasa',
				description: 'The name, with or without r/',
				displayOptions: { show: { event: ['subreddit'] } },
			},
			{
				displayName: 'Search Term',
				name: 'query',
				type: 'string',
				required: true,
				default: '',
				placeholder: 'e.g. running shoes',
				description: 'One or more words to look for',
				displayOptions: { show: { event: ['search'] } },
			},
			{
				displayName: 'Simplify',
				name: 'simplify',
				type: 'boolean',
				default: true,
				description:
					'Whether to return a simplified version of the response instead of the raw data',
			},
		],
	};

	async poll(this: IPollFunctions): Promise<INodeExecutionData[][] | null> {
		const event = this.getNodeParameter('event') as string;
		const platform =
			event === 'subreddit' ? 'reddit' : (this.getNodeParameter('platform') as string);
		const option = { post: 'username', search: 'query', subreddit: 'subreddit' }[event] as string;
		const value = (this.getNodeParameter(option) as string).trim();
		const { path, extra } = SOURCES[event][platform];

		const answer = await request.call(this, path, { [option]: value, ...extra });
		const rows = (answer.data as IDataObject[]).filter((row) => row.platform_content_id);
		const give = (list: IDataObject[]) =>
			list.length
				? [
						list.map((row) => ({
							json: (this.getNodeParameter('simplify') as boolean) ? simplify(row, true) : row,
						})),
					]
				: null;

		// A test shows what a new post looks like and changes nothing.
		if (this.getMode() === 'manual') return give(rows.slice(0, 5));

		const state = this.getWorkflowStaticData('node') as State;
		const source = `${path} ${value}`;
		const ids = rows.map((row) => String(row.platform_content_id));
		if (state.source !== source || !state.seen || !state.since) {
			// The first check only remembers what is already there.
			Object.assign(state, { source, since: Date.now(), seen: ids });
			return null;
		}
		const seen = new Set(state.seen);
		const start = state.since - HOUR;
		const fresh = rows.filter((row) => {
			if (seen.has(String(row.platform_content_id))) return false;
			// When somebody deletes a post, an older one moves up into the list. That isn't new.
			const at = row.published_at ? Date.parse(row.published_at as string) : NaN;
			return Number.isNaN(at) || at >= start;
		});
		state.seen = [...new Set([...ids, ...state.seen])].slice(0, REMEMBER);
		return give(fresh.reverse());
	}
}
