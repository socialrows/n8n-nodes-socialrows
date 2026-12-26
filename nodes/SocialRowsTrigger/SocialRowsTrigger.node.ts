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

/** The most pages one check loads, so a very busy topic can't use up the credits. */
const MAX_PAGES = 5;

const HOUR = 3_600_000;

interface Source {
	path: string;
	/** Puts the newest first where the platform has a choice. */
	extra?: IDataObject;
	/** There is only one page, so it can be too short for everything new. */
	single?: boolean;
}

const SOURCES: Record<string, Record<string, Source>> = {
	post: {
		bluesky: { path: 'bluesky/posts' },
		facebook: { path: 'facebook/posts' },
		instagram: { path: 'instagram/posts' },
		linkedin: { path: 'linkedin/posts', single: true },
		reddit: { path: 'reddit/posts', extra: { sort: 'new' } },
		threads: { path: 'threads/posts', single: true },
		tiktok: { path: 'tiktok/posts' },
		x: { path: 'x/posts' },
		youtube: { path: 'youtube/posts' },
	},
	search: {
		bluesky: { path: 'bluesky/search', extra: { sort: 'latest' }, single: true },
		reddit: { path: 'reddit/search', extra: { sort: 'new' } },
		threads: { path: 'threads/search', single: true },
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
					`Every page of posts costs 1 credit, for search on X 2 credits. A check usually loads one page, so checking every hour uses about 720 credits a month. If there are more new posts than fit on a page, a check loads up to ${MAX_PAGES} pages.`,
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
		const { path, extra, single } = SOURCES[event][platform];

		const load = async (cursor?: string) => {
			const qs = { [option]: value, ...extra, ...(cursor ? { cursor } : {}) };
			const answer = await request.call(this, path, qs);
			const rows = (answer.data as IDataObject[]).filter((row) => row.platform_content_id);
			return { rows, next: answer.next_cursor as string | null };
		};
		let { rows, next } = await load();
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
		const id = (row: IDataObject) => String(row.platform_content_id);
		if (state.source !== source || !state.seen || !state.since) {
			// The first check only remembers what is already there.
			Object.assign(state, { source, since: Date.now(), seen: rows.map(id) });
			return null;
		}
		const seen = new Set(state.seen);
		const start = state.since - HOUR;
		const time = (row: IDataObject) =>
			row.published_at ? Date.parse(row.published_at as string) : NaN;
		const isNew = (row: IDataObject) => {
			if (seen.has(id(row))) return false;
			// When somebody deletes a post, an older one moves up into the list. That isn't new.
			const at = time(row);
			return Number.isNaN(at) || at >= start;
		};
		// The end of a page tells if the known posts are reached. Pinned posts and reposts can be old anywhere.
		const allNew = (page: IDataObject[]) => {
			const own = page.filter((row) => !row.is_pinned && !row.is_repost);
			const last = own.pop() ?? page[page.length - 1];
			if (!last || !isNew(last)) return false;
			// From before the start and next to known posts: an older post moved up, so there is nothing new behind it.
			return (
				time(last) >= (state.since as number) ||
				!page.some((row) => !row.is_pinned && seen.has(id(row)))
			);
		};

		const found = new Map(rows.map((row) => [id(row), row]));
		let more = allNew(rows);
		let missing = more && single ? 'this source only shows its newest posts' : '';
		for (let page = 1; more && next; page++) {
			if (page === MAX_PAGES) {
				missing = `one check loads at most ${MAX_PAGES} pages`;
				break;
			}
			const cursor: string = next;
			try {
				({ rows, next } = await load(cursor));
			} catch (error) {
				// The pages so far were paid for, so they are kept.
				missing = `a page didn't load: ${(error as Error).message}`;
				break;
			}
			const before = found.size;
			for (const row of rows) if (!found.has(id(row))) found.set(id(row), row);
			more = found.size > before && next !== cursor && allNew(rows);
		}

		const fresh = [...found.values()].filter(isNew).reverse();
		state.seen = [...new Set([...found.keys(), ...state.seen])].slice(0, REMEMBER);
		const out = give(fresh);
		if (out && missing) {
			const notice = `Older new posts may be missing, because ${missing}. Check more often to get all of them.`;
			this.logger.warn(`SocialRows Trigger, ${source}: ${notice}`);
			out[0][0].json = { ...out[0][0].json, notice };
		}
		return out;
	}
}
