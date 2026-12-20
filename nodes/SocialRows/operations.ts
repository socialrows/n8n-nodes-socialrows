// Made by a program from the list of SocialRows endpoints. Don't edit it by hand.
import type { INodeProperties, INodePropertyOptions } from 'n8n-workflow';

export interface Operation {
	path: string;
	pages: boolean;
	/** Our option and the field in n8n that fills it. */
	required: Record<string, string>;
	optional: Record<string, string>;
}

export const resources: INodePropertyOptions[] = [
	{
		name: 'Account',
		value: 'account',
	},
	{
		name: 'All Platforms',
		value: 'all',
	},
	{
		name: 'Bluesky',
		value: 'bluesky',
	},
	{
		name: 'Facebook',
		value: 'facebook',
	},
	{
		name: 'Instagram',
		value: 'instagram',
	},
	{
		name: 'LinkedIn',
		value: 'linkedin',
	},
	{
		name: 'Reddit',
		value: 'reddit',
	},
	{
		name: 'Threads',
		value: 'threads',
	},
	{
		name: 'TikTok',
		value: 'tiktok',
	},
	{
		name: 'X (Twitter)',
		value: 'x',
	},
	{
		name: 'YouTube',
		value: 'youtube',
	},
];

export const operations: Record<string, Record<string, Operation>> = {
	all: {
		search: {
			path: 'search',
			pages: false,
			required: {
				query: 'query',
			},
			optional: {
				platforms: 'platforms',
				sort: 'sort',
			},
		},
		accounts: {
			path: 'accounts',
			pages: false,
			required: {
				username: 'username',
			},
			optional: {},
		},
	},
	bluesky: {
		profileStats: {
			path: 'bluesky/profile/stats',
			pages: false,
			required: {
				username: 'username',
			},
			optional: {},
		},
		profile: {
			path: 'bluesky/profile',
			pages: false,
			required: {
				username: 'username',
			},
			optional: {},
		},
		followers: {
			path: 'bluesky/followers',
			pages: true,
			required: {
				username: 'username',
			},
			optional: {},
		},
		following: {
			path: 'bluesky/following',
			pages: true,
			required: {
				username: 'username',
			},
			optional: {},
		},
		searchUsers: {
			path: 'bluesky/search-users',
			pages: true,
			required: {
				query: 'query',
			},
			optional: {},
		},
		posts: {
			path: 'bluesky/posts',
			pages: true,
			required: {
				username: 'username',
			},
			optional: {},
		},
		post: {
			path: 'bluesky/post',
			pages: false,
			required: {
				url: 'url',
			},
			optional: {},
		},
		likers: {
			path: 'bluesky/likers',
			pages: true,
			required: {
				url: 'url',
			},
			optional: {},
		},
		reposters: {
			path: 'bluesky/reposters',
			pages: true,
			required: {
				url: 'url',
			},
			optional: {},
		},
		quotes: {
			path: 'bluesky/quotes',
			pages: true,
			required: {
				url: 'url',
			},
			optional: {},
		},
		search: {
			path: 'bluesky/search',
			pages: false,
			required: {
				query: 'query',
			},
			optional: {
				sort: 'sort',
			},
		},
	},
	facebook: {
		profileStats: {
			path: 'facebook/profile/stats',
			pages: false,
			required: {
				username: 'username',
			},
			optional: {},
		},
		profile: {
			path: 'facebook/profile',
			pages: false,
			required: {
				username: 'username',
			},
			optional: {},
		},
		posts: {
			path: 'facebook/posts',
			pages: true,
			required: {
				username: 'username',
			},
			optional: {},
		},
		reels: {
			path: 'facebook/reels',
			pages: true,
			required: {
				username: 'username',
			},
			optional: {},
		},
		photos: {
			path: 'facebook/photos',
			pages: true,
			required: {
				username: 'username',
			},
			optional: {},
		},
		events: {
			path: 'facebook/events',
			pages: true,
			required: {
				username: 'username',
			},
			optional: {},
		},
		post: {
			path: 'facebook/post',
			pages: false,
			required: {
				url: 'url',
			},
			optional: {},
		},
		comments: {
			path: 'facebook/comments',
			pages: true,
			required: {
				url: 'url',
			},
			optional: {},
		},
		commentReplies: {
			path: 'facebook/comment-replies',
			pages: true,
			required: {
				replies_token: 'repliesOf',
			},
			optional: {},
		},
		transcript: {
			path: 'facebook/transcript',
			pages: false,
			required: {
				url: 'url',
			},
			optional: {},
		},
		eventsSearch: {
			path: 'facebook/events-search',
			pages: true,
			required: {
				query: 'query',
			},
			optional: {},
		},
		marketplace: {
			path: 'facebook/marketplace',
			pages: true,
			required: {
				query: 'query',
				location: 'location',
			},
			optional: {},
		},
		groupPosts: {
			path: 'facebook/group-posts',
			pages: true,
			required: {
				url: 'url',
			},
			optional: {},
		},
		adsSearch: {
			path: 'facebook/ads/search',
			pages: true,
			required: {
				query: 'query',
			},
			optional: {
				country: 'country',
				status: 'status',
			},
		},
		adsCompanies: {
			path: 'facebook/ads/companies',
			pages: false,
			required: {
				query: 'query',
			},
			optional: {},
		},
		adsCompany: {
			path: 'facebook/ads/company',
			pages: true,
			required: {
				company_id: 'companyId',
			},
			optional: {
				country: 'country',
				status: 'status',
			},
		},
		adsAd: {
			path: 'facebook/ads/ad',
			pages: false,
			required: {
				ad_id: 'adId',
			},
			optional: {},
		},
		adsTranscript: {
			path: 'facebook/ads/transcript',
			pages: false,
			required: {
				ad_id: 'adId',
			},
			optional: {},
		},
	},
	instagram: {
		profileStats: {
			path: 'instagram/profile/stats',
			pages: false,
			required: {
				username: 'username',
			},
			optional: {},
		},
		profile: {
			path: 'instagram/profile',
			pages: false,
			required: {
				username: 'username',
			},
			optional: {},
		},
		followers: {
			path: 'instagram/followers',
			pages: true,
			required: {
				username: 'username',
			},
			optional: {},
		},
		following: {
			path: 'instagram/following',
			pages: true,
			required: {
				username: 'username',
			},
			optional: {},
		},
		similarAccounts: {
			path: 'instagram/similar-accounts',
			pages: false,
			required: {
				username: 'username',
			},
			optional: {},
		},
		searchUsers: {
			path: 'instagram/search-users',
			pages: false,
			required: {
				query: 'query',
			},
			optional: {},
		},
		posts: {
			path: 'instagram/posts',
			pages: true,
			required: {
				username: 'username',
			},
			optional: {},
		},
		reels: {
			path: 'instagram/reels',
			pages: true,
			required: {
				username: 'username',
			},
			optional: {},
		},
		post: {
			path: 'instagram/post',
			pages: false,
			required: {
				url: 'url',
			},
			optional: {},
		},
		tagged: {
			path: 'instagram/tagged',
			pages: true,
			required: {
				username: 'username',
			},
			optional: {},
		},
		hashtag: {
			path: 'instagram/hashtag',
			pages: true,
			required: {
				hashtag: 'hashtag',
			},
			optional: {},
		},
		transcript: {
			path: 'instagram/transcript',
			pages: false,
			required: {
				url: 'url',
			},
			optional: {},
		},
		trendingReels: {
			path: 'instagram/trending-reels',
			pages: false,
			required: {},
			optional: {},
		},
		soundReels: {
			path: 'instagram/sound-reels',
			pages: true,
			required: {
				sound_id: 'soundId',
			},
			optional: {},
		},
		stories: {
			path: 'instagram/stories',
			pages: false,
			required: {
				username: 'username',
			},
			optional: {},
		},
		highlights: {
			path: 'instagram/highlights',
			pages: false,
			required: {
				username: 'username',
			},
			optional: {},
		},
		highlightItems: {
			path: 'instagram/highlight-items',
			pages: false,
			required: {
				highlight_id: 'highlightId',
			},
			optional: {},
		},
		comments: {
			path: 'instagram/comments',
			pages: true,
			required: {
				url: 'url',
			},
			optional: {},
		},
		commentReplies: {
			path: 'instagram/comment-replies',
			pages: true,
			required: {
				url: 'url',
				comment_id: 'commentId',
			},
			optional: {},
		},
		likers: {
			path: 'instagram/likers',
			pages: false,
			required: {
				url: 'url',
			},
			optional: {},
		},
		places: {
			path: 'instagram/places',
			pages: false,
			required: {
				query: 'query',
			},
			optional: {},
		},
		placePosts: {
			path: 'instagram/place-posts',
			pages: true,
			required: {
				place_id: 'placeId',
			},
			optional: {},
		},
	},
	linkedin: {
		company: {
			path: 'linkedin/company',
			pages: false,
			required: {
				username: 'username',
			},
			optional: {},
		},
		posts: {
			path: 'linkedin/posts',
			pages: false,
			required: {
				username: 'username',
			},
			optional: {},
		},
		profile: {
			path: 'linkedin/profile',
			pages: false,
			required: {
				username: 'username',
			},
			optional: {},
		},
		post: {
			path: 'linkedin/post',
			pages: false,
			required: {
				url: 'url',
			},
			optional: {},
		},
		search: {
			path: 'linkedin/search',
			pages: true,
			required: {
				query: 'query',
			},
			optional: {},
		},
		jobsSearch: {
			path: 'linkedin/jobs/search',
			pages: true,
			required: {
				query: 'query',
			},
			optional: {
				location: 'location',
			},
		},
		jobsJob: {
			path: 'linkedin/jobs/job',
			pages: false,
			required: {
				url: 'url',
			},
			optional: {},
		},
		adsSearch: {
			path: 'linkedin/ads/search',
			pages: true,
			required: {
				query: 'query',
			},
			optional: {
				country: 'country',
			},
		},
		adsAd: {
			path: 'linkedin/ads/ad',
			pages: false,
			required: {
				ad_id: 'adId',
			},
			optional: {},
		},
	},
	reddit: {
		topic: {
			path: 'reddit/topic',
			pages: false,
			required: {
				query: 'query',
			},
			optional: {
				subreddit: 'subreddit',
				sort: 'sort',
				time: 'time',
			},
		},
		subredditPosts: {
			path: 'reddit/subreddit-posts',
			pages: true,
			required: {
				subreddit: 'subreddit',
			},
			optional: {
				sort: 'sort',
				time: 'time',
			},
		},
		subreddit: {
			path: 'reddit/subreddit',
			pages: false,
			required: {
				subreddit: 'subreddit',
			},
			optional: {},
		},
		searchSubreddits: {
			path: 'reddit/search-subreddits',
			pages: true,
			required: {
				query: 'query',
			},
			optional: {},
		},
		post: {
			path: 'reddit/post',
			pages: false,
			required: {
				url: 'url',
			},
			optional: {},
		},
		comments: {
			path: 'reddit/comments',
			pages: true,
			required: {
				url: 'url',
			},
			optional: {
				sort: 'sort',
			},
		},
		search: {
			path: 'reddit/search',
			pages: true,
			required: {
				query: 'query',
			},
			optional: {
				subreddit: 'subreddit',
				sort: 'sort',
				time: 'time',
			},
		},
		popular: {
			path: 'reddit/popular',
			pages: true,
			required: {},
			optional: {
				sort: 'sort',
				time: 'time',
			},
		},
		profile: {
			path: 'reddit/profile',
			pages: false,
			required: {
				username: 'username',
			},
			optional: {},
		},
		posts: {
			path: 'reddit/posts',
			pages: true,
			required: {
				username: 'username',
			},
			optional: {
				sort: 'sort',
				time: 'time',
			},
		},
		userComments: {
			path: 'reddit/user-comments',
			pages: true,
			required: {
				username: 'username',
			},
			optional: {
				sort: 'sort',
				time: 'time',
			},
		},
		searchUsers: {
			path: 'reddit/search-users',
			pages: true,
			required: {
				query: 'query',
			},
			optional: {},
		},
	},
	threads: {
		profileStats: {
			path: 'threads/profile/stats',
			pages: false,
			required: {
				username: 'username',
			},
			optional: {},
		},
		profile: {
			path: 'threads/profile',
			pages: false,
			required: {
				username: 'username',
			},
			optional: {},
		},
		posts: {
			path: 'threads/posts',
			pages: false,
			required: {
				username: 'username',
			},
			optional: {},
		},
		replies: {
			path: 'threads/replies',
			pages: false,
			required: {
				username: 'username',
			},
			optional: {},
		},
		searchUsers: {
			path: 'threads/search-users',
			pages: false,
			required: {
				query: 'query',
			},
			optional: {},
		},
		post: {
			path: 'threads/post',
			pages: false,
			required: {
				url: 'url',
			},
			optional: {},
		},
		search: {
			path: 'threads/search',
			pages: false,
			required: {
				query: 'query',
			},
			optional: {},
		},
		tag: {
			path: 'threads/tag',
			pages: false,
			required: {
				hashtag: 'hashtag',
			},
			optional: {},
		},
	},
	tiktok: {
		profileStats: {
			path: 'tiktok/profile/stats',
			pages: false,
			required: {
				username: 'username',
			},
			optional: {},
		},
		profile: {
			path: 'tiktok/profile',
			pages: false,
			required: {
				username: 'username',
			},
			optional: {},
		},
		followers: {
			path: 'tiktok/followers',
			pages: true,
			required: {
				username: 'username',
			},
			optional: {},
		},
		following: {
			path: 'tiktok/following',
			pages: true,
			required: {
				username: 'username',
			},
			optional: {},
		},
		searchUsers: {
			path: 'tiktok/search-users',
			pages: true,
			required: {
				query: 'query',
			},
			optional: {},
		},
		playlists: {
			path: 'tiktok/playlists',
			pages: true,
			required: {
				username: 'username',
			},
			optional: {},
		},
		posts: {
			path: 'tiktok/posts',
			pages: true,
			required: {
				username: 'username',
			},
			optional: {},
		},
		post: {
			path: 'tiktok/post',
			pages: false,
			required: {
				url: 'url',
			},
			optional: {},
		},
		transcript: {
			path: 'tiktok/transcript',
			pages: false,
			required: {
				url: 'url',
			},
			optional: {},
		},
		comments: {
			path: 'tiktok/comments',
			pages: true,
			required: {
				url: 'url',
			},
			optional: {},
		},
		commentReplies: {
			path: 'tiktok/comment-replies',
			pages: true,
			required: {
				url: 'url',
				comment_id: 'commentId',
			},
			optional: {},
		},
		search: {
			path: 'tiktok/search',
			pages: true,
			required: {
				query: 'query',
			},
			optional: {
				country: 'country',
			},
		},
		hashtag: {
			path: 'tiktok/hashtag',
			pages: true,
			required: {
				hashtag: 'hashtag',
			},
			optional: {},
		},
		soundVideos: {
			path: 'tiktok/sound-videos',
			pages: true,
			required: {
				sound_id: 'soundId',
			},
			optional: {},
		},
		trending: {
			path: 'tiktok/trending',
			pages: false,
			required: {},
			optional: {
				country: 'country',
			},
		},
		popularHashtags: {
			path: 'tiktok/popular-hashtags',
			pages: false,
			required: {},
			optional: {
				country: 'country',
			},
		},
		searchHashtags: {
			path: 'tiktok/search-hashtags',
			pages: true,
			required: {
				query: 'query',
			},
			optional: {},
		},
		suggestions: {
			path: 'tiktok/suggestions',
			pages: false,
			required: {
				query: 'query',
			},
			optional: {},
		},
		shopSearch: {
			path: 'tiktok/shop/search',
			pages: true,
			required: {
				query: 'query',
			},
			optional: {
				country: 'country',
			},
		},
		shopProducts: {
			path: 'tiktok/shop/products',
			pages: true,
			required: {
				url: 'url',
			},
			optional: {
				country: 'country',
			},
		},
		adsSearch: {
			path: 'tiktok/ads/search',
			pages: true,
			required: {
				query: 'query',
			},
			optional: {
				country: 'country',
			},
		},
		adsCompany: {
			path: 'tiktok/ads/company',
			pages: true,
			required: {
				company: 'company',
			},
			optional: {
				country: 'country',
			},
		},
		adsAd: {
			path: 'tiktok/ads/ad',
			pages: false,
			required: {
				ad_id: 'adId',
			},
			optional: {},
		},
	},
	x: {
		profileStats: {
			path: 'x/profile/stats',
			pages: false,
			required: {
				username: 'username',
			},
			optional: {},
		},
		profile: {
			path: 'x/profile',
			pages: false,
			required: {
				username: 'username',
			},
			optional: {},
		},
		followers: {
			path: 'x/followers',
			pages: true,
			required: {
				username: 'username',
			},
			optional: {},
		},
		following: {
			path: 'x/following',
			pages: true,
			required: {
				username: 'username',
			},
			optional: {},
		},
		searchUsers: {
			path: 'x/search-users',
			pages: false,
			required: {
				query: 'query',
			},
			optional: {},
		},
		posts: {
			path: 'x/posts',
			pages: true,
			required: {
				username: 'username',
			},
			optional: {},
		},
		post: {
			path: 'x/post',
			pages: false,
			required: {
				url: 'url',
			},
			optional: {},
		},
		replies: {
			path: 'x/replies',
			pages: true,
			required: {
				url: 'url',
			},
			optional: {},
		},
		quotes: {
			path: 'x/quotes',
			pages: true,
			required: {
				url: 'url',
			},
			optional: {},
		},
		reposters: {
			path: 'x/reposters',
			pages: true,
			required: {
				url: 'url',
			},
			optional: {},
		},
		transcript: {
			path: 'x/transcript',
			pages: false,
			required: {
				url: 'url',
			},
			optional: {},
		},
		search: {
			path: 'x/search',
			pages: true,
			required: {
				query: 'query',
			},
			optional: {
				sort: 'sort',
			},
		},
		trends: {
			path: 'x/trends',
			pages: false,
			required: {},
			optional: {
				country: 'country',
			},
		},
	},
	youtube: {
		profileStats: {
			path: 'youtube/profile/stats',
			pages: false,
			required: {
				username: 'username',
			},
			optional: {},
		},
		profile: {
			path: 'youtube/profile',
			pages: false,
			required: {
				username: 'username',
			},
			optional: {},
		},
		posts: {
			path: 'youtube/posts',
			pages: true,
			required: {
				username: 'username',
			},
			optional: {},
		},
		shorts: {
			path: 'youtube/shorts',
			pages: true,
			required: {
				username: 'username',
			},
			optional: {},
		},
		lives: {
			path: 'youtube/lives',
			pages: true,
			required: {
				username: 'username',
			},
			optional: {},
		},
		communityPosts: {
			path: 'youtube/community-posts',
			pages: true,
			required: {
				username: 'username',
			},
			optional: {},
		},
		sponsors: {
			path: 'youtube/sponsors',
			pages: false,
			required: {
				url: 'url',
			},
			optional: {},
		},
		post: {
			path: 'youtube/post',
			pages: false,
			required: {
				url: 'url',
			},
			optional: {},
		},
		transcript: {
			path: 'youtube/transcript',
			pages: false,
			required: {
				url: 'url',
			},
			optional: {
				language: 'language',
			},
		},
		comments: {
			path: 'youtube/comments',
			pages: true,
			required: {
				url: 'url',
			},
			optional: {},
		},
		commentReplies: {
			path: 'youtube/comment-replies',
			pages: true,
			required: {
				url: 'url',
				comment_id: 'commentId',
			},
			optional: {},
		},
		related: {
			path: 'youtube/related',
			pages: false,
			required: {
				url: 'url',
			},
			optional: {},
		},
		search: {
			path: 'youtube/search',
			pages: true,
			required: {
				query: 'query',
			},
			optional: {},
		},
		hashtag: {
			path: 'youtube/hashtag',
			pages: true,
			required: {
				hashtag: 'hashtag',
			},
			optional: {},
		},
		trendingShorts: {
			path: 'youtube/trending-shorts',
			pages: false,
			required: {},
			optional: {},
		},
		suggestions: {
			path: 'youtube/suggestions',
			pages: false,
			required: {
				query: 'query',
			},
			optional: {},
		},
		playlist: {
			path: 'youtube/playlist',
			pages: false,
			required: {
				url: 'url',
			},
			optional: {},
		},
		playlistItems: {
			path: 'youtube/playlist-items',
			pages: true,
			required: {
				url: 'url',
			},
			optional: {},
		},
	},
};

export const properties: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['all'],
			},
		},
		options: [
			{
				name: 'Find a Name Everywhere',
				value: 'accounts',
				action: 'Find name everywhere',
				description: 'Where a username exists on nine platforms, with its followers. 3 credits.',
			},
			{
				name: 'Search Everywhere',
				value: 'search',
				action: 'Search everywhere',
				description: 'One word on TikTok, YouTube, Reddit, Threads, Bluesky and LinkedIn, up to 10 posts from each. X is optional and costs 3 credits more. 5 credits.',
			},
		],
		default: 'accounts',
	},
	{
		displayName: 'Username',
		name: 'username',
		type: 'string',
		default: '',
		placeholder: 'e.g. nasa',
		description: 'The account name, with or without @',
		required: true,
		displayOptions: {
			show: {
				resource: ['all'],
				operation: ['accounts'],
			},
		},
	},
	{
		displayName: 'Search Term',
		name: 'query',
		type: 'string',
		default: '',
		placeholder: 'e.g. running shoes',
		description: 'One or more words to look for',
		required: true,
		displayOptions: {
			show: {
				resource: ['all'],
				operation: ['search'],
			},
		},
	},
	{
		displayName: 'Simplify',
		name: 'simplify',
		type: 'boolean',
		default: true,
		description: 'Whether to return a simplified version of the response instead of the raw data',
		displayOptions: {
			show: {
				resource: ['all'],
				operation: ['search'],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		options: [
			{
				displayName: 'Platforms',
				name: 'platforms',
				type: 'multiOptions',
				options: [
					{
						name: 'Bluesky',
						value: 'bluesky',
					},
					{
						name: 'LinkedIn',
						value: 'linkedin',
					},
					{
						name: 'Reddit',
						value: 'reddit',
					},
					{
						name: 'Threads',
						value: 'threads',
					},
					{
						name: 'TikTok',
						value: 'tiktok',
					},
					{
						name: 'X (Twitter)',
						value: 'x',
					},
					{
						name: 'YouTube',
						value: 'youtube',
					},
				],
				default: [],
				description: 'Where to look. Without it you get all except X, which costs 3 credits more.',
			},
			{
				displayName: 'Sort',
				name: 'sort',
				type: 'options',
				options: [
					{
						name: 'Newest',
						value: 'newest',
					},
					{
						name: 'Popular',
						value: 'popular',
					},
				],
				default: 'newest',
				description: "The order. Without it you get the platform's own choice.",
			},
		],
		displayOptions: {
			show: {
				resource: ['all'],
				operation: ['search'],
			},
		},
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['bluesky'],
			},
		},
		options: [
			{
				name: 'Get Followers',
				value: 'followers',
				action: 'Get followers',
				description: 'Accounts that follow someone, page by page. 1 credit per page.',
			},
			{
				name: 'Get Following',
				value: 'following',
				action: 'Get following',
				description: 'Accounts someone follows. 1 credit per page.',
			},
			{
				name: 'Get Latest Posts',
				value: 'posts',
				action: 'Get latest posts',
				description: 'Text, likes, reposts, replies and media. 1 credit per page.',
			},
			{
				name: 'Get People Who Liked a Post',
				value: 'likers',
				action: 'Get people who liked post',
				description: 'Accounts behind the likes. 1 credit per page.',
			},
			{
				name: 'Get People Who Reposted',
				value: 'reposters',
				action: 'Get people who reposted',
				description: 'Accounts that passed it on. 1 credit per page.',
			},
			{
				name: 'Get Post with Replies',
				value: 'post',
				action: 'Get post with replies',
				description: 'The post and the replies below it. 1 credit.',
			},
			{
				name: 'Get Profile',
				value: 'profile',
				action: 'Get profile',
				description: 'Bio, followers, following and post count. 1 credit.',
			},
			{
				name: 'Get Profile with Statistics',
				value: 'profileStats',
				action: 'Get profile with statistics',
				description: 'Profile, engagement rate, typical likes, posts per week and best post. 2 credits.',
			},
			{
				name: 'Get Quotes of a Post',
				value: 'quotes',
				action: 'Get quotes of post',
				description: 'Posts that quote it, with their text. 1 credit per page.',
			},
			{
				name: 'Search Accounts',
				value: 'searchUsers',
				action: 'Search accounts',
				description: 'Accounts matching a name or word. 1 credit per page.',
			},
			{
				name: 'Search Posts',
				value: 'search',
				action: 'Search posts',
				description: 'Posts matching any words. 1 credit.',
			},
		],
		default: 'posts',
	},
	{
		displayName: 'Username',
		name: 'username',
		type: 'string',
		default: '',
		placeholder: 'e.g. nytimes.com',
		description: 'The account name, with or without @',
		required: true,
		displayOptions: {
			show: {
				resource: ['bluesky'],
				operation: ['followers', 'following', 'posts', 'profile', 'profileStats'],
			},
		},
	},
	{
		displayName: 'Post URL',
		name: 'url',
		type: 'string',
		default: '',
		placeholder: 'e.g. https://bsky.app/profile/uahirise.bsky.social/post/3n4bzc72ztk2d',
		description: 'The link to it, copied from the address bar or the share button',
		required: true,
		displayOptions: {
			show: {
				resource: ['bluesky'],
				operation: ['likers', 'reposters', 'post', 'quotes'],
			},
		},
	},
	{
		displayName: 'Search Term',
		name: 'query',
		type: 'string',
		default: '',
		placeholder: 'e.g. nasa',
		description: 'One or more words to look for',
		required: true,
		displayOptions: {
			show: {
				resource: ['bluesky'],
				operation: ['searchUsers', 'search'],
			},
		},
	},
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: ['bluesky'],
				operation: ['followers', 'following', 'posts', 'likers', 'reposters', 'quotes', 'searchUsers'],
			},
		},
	},
	{
		displayName: "Every page costs credits. A big account or a popular post can have thousands of pages, so set 'Maximum Pages' in the options below.",
		name: 'pagesNotice',
		type: 'notice',
		default: '',
		displayOptions: {
			show: {
				resource: ['bluesky'],
				operation: ['followers', 'following', 'posts', 'likers', 'reposters', 'quotes', 'searchUsers'],
				returnAll: [true],
			},
		},
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: {
			minValue: 1,
		},
		default: 50,
		description: 'Max number of results to return',
		displayOptions: {
			show: {
				resource: ['bluesky'],
				operation: ['followers', 'following', 'posts', 'likers', 'reposters', 'quotes', 'searchUsers'],
				returnAll: [false],
			},
		},
	},
	{
		displayName: 'Simplify',
		name: 'simplify',
		type: 'boolean',
		default: true,
		description: 'Whether to return a simplified version of the response instead of the raw data',
		displayOptions: {
			show: {
				resource: ['bluesky'],
				operation: [
					'followers',
					'following',
					'posts',
					'likers',
					'reposters',
					'post',
					'profile',
					'profileStats',
					'quotes',
					'searchUsers',
					'search',
				],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		options: [
			{
				displayName: 'Maximum Pages',
				name: 'maxPages',
				type: 'number',
				typeOptions: {
					minValue: 1,
				},
				default: 10,
				description: 'Stop after this many pages, to keep control of your credits',
			},
		],
		displayOptions: {
			show: {
				resource: ['bluesky'],
				operation: ['followers', 'following', 'posts', 'likers', 'reposters', 'quotes', 'searchUsers'],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		options: [
			{
				displayName: 'Sort',
				name: 'sort',
				type: 'options',
				options: [
					{
						name: 'Latest',
						value: 'latest',
					},
					{
						name: 'Top',
						value: 'top',
					},
				],
				default: 'top',
				description: "The order. Without it you get the platform's own choice.",
			},
		],
		displayOptions: {
			show: {
				resource: ['bluesky'],
				operation: ['search'],
			},
		},
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['facebook'],
			},
		},
		options: [
			{
				name: 'Find Advertisers',
				value: 'adsCompanies',
				action: 'Find advertisers',
				description: 'Pages that run ads, with their IDs. 1 credit.',
			},
			{
				name: 'Get Ad',
				value: 'adsAd',
				action: 'Get ad',
				description: 'Text, pictures, dates and platforms. 2 credits.',
			},
			{
				name: 'Get Ads of a Company',
				value: 'adsCompany',
				action: 'Get ads of company',
				description: 'Every ad one Page is running. 1 credit per page.',
			},
			{
				name: 'Get Comments on a Post',
				value: 'comments',
				action: 'Get comments on post',
				description: 'Text, author, reactions and time. 2 credits per page.',
			},
			{
				name: 'Get Events',
				value: 'events',
				action: 'Get events',
				description: 'Dates, places and who is hosting. 2 credits per page.',
			},
			{
				name: 'Get Latest Posts',
				value: 'posts',
				action: 'Get latest posts',
				description: 'Text, reactions, comments and shares. 1 credit per page.',
			},
			{
				name: 'Get Latest Reels',
				value: 'reels',
				action: 'Get latest reels',
				description: 'Views, captions, length and video files. 2 credits per page.',
			},
			{
				name: 'Get Page Details',
				value: 'profile',
				action: 'Get page details',
				description: 'Followers, description and picture. 1 credit.',
			},
			{
				name: 'Get Photos',
				value: 'photos',
				action: 'Get photos',
				description: 'Pictures of a Page in full size, with a description. 2 credits per page.',
			},
			{
				name: 'Get Post',
				value: 'post',
				action: 'Get post',
				description: 'Everything about a single link. 2 credits.',
			},
			{
				name: 'Get Posts in a Public Group',
				value: 'groupPosts',
				action: 'Get posts in public group',
				description: 'What members of a public group post. 2 credits per page.',
			},
			{
				name: 'Get Profile with Statistics',
				value: 'profileStats',
				action: 'Get profile with statistics',
				description: 'Profile, engagement rate, typical views, posts per week and best post. 3 credits.',
			},
			{
				name: 'Get Replies to a Comment',
				value: 'commentReplies',
				action: 'Get replies to comment',
				description: 'The conversation under one comment. 2 credits per page.',
			},
			{
				name: 'Get Transcript of a Video',
				value: 'transcript',
				action: 'Get transcript of video',
				description: 'The spoken words of a video. 2 credits.',
			},
			{
				name: 'Get Transcript of a Video Ad',
				value: 'adsTranscript',
				action: 'Get transcript of video ad',
				description: 'The spoken words of an ad. 2 credits.',
			},
			{
				name: 'Search Ads',
				value: 'adsSearch',
				action: 'Search ads',
				description: 'Ads matching a word or brand. 1 credit per page.',
			},
			{
				name: 'Search Events',
				value: 'eventsSearch',
				action: 'Search events',
				description: 'Events by word and city. 2 credits per page.',
			},
			{
				name: 'Search Marketplace',
				value: 'marketplace',
				action: 'Search marketplace',
				description: 'Things for sale near a city. 1 credit per page.',
			},
		],
		default: 'posts',
	},
	{
		displayName: 'Search Term',
		name: 'query',
		type: 'string',
		default: '',
		placeholder: 'e.g. nike',
		description: 'One or more words to look for',
		required: true,
		displayOptions: {
			show: {
				resource: ['facebook'],
				operation: ['adsCompanies', 'adsSearch', 'eventsSearch', 'marketplace'],
			},
		},
	},
	{
		displayName: 'Ad ID',
		name: 'adId',
		type: 'string',
		default: '',
		placeholder: 'e.g. 1841713136987087',
		description: 'The ID from an ad search',
		required: true,
		displayOptions: {
			show: {
				resource: ['facebook'],
				operation: ['adsAd', 'adsTranscript'],
			},
		},
	},
	{
		displayName: 'Company ID',
		name: 'companyId',
		type: 'string',
		default: '',
		placeholder: 'e.g. 15087023444',
		description: 'The ID from an ad or the advertiser search',
		required: true,
		displayOptions: {
			show: {
				resource: ['facebook'],
				operation: ['adsCompany'],
			},
		},
	},
	{
		displayName: 'Post URL',
		name: 'url',
		type: 'string',
		default: '',
		placeholder: 'e.g. https://www.facebook.com/NASA/posts/pfbid06KXuP67UybqmBGmdSN8nFtjmv8iVgavNoZ29YYgECr1C3tSppzWNqqfzeRK1Quqtl',
		description: 'The link to it, copied from the address bar or the share button',
		required: true,
		displayOptions: {
			show: {
				resource: ['facebook'],
				operation: ['comments', 'post', 'transcript'],
			},
		},
	},
	{
		displayName: 'Username',
		name: 'username',
		type: 'string',
		default: '',
		placeholder: 'e.g. madisonsquaregarden',
		description: 'The account name, with or without @',
		required: true,
		displayOptions: {
			show: {
				resource: ['facebook'],
				operation: ['events', 'posts', 'reels', 'profile', 'photos', 'profileStats'],
			},
		},
	},
	{
		displayName: 'Group URL',
		name: 'url',
		type: 'string',
		default: '',
		placeholder: 'e.g. https://www.facebook.com/groups/1270525996445602/',
		description: 'The link to it, copied from the address bar or the share button',
		required: true,
		displayOptions: {
			show: {
				resource: ['facebook'],
				operation: ['groupPosts'],
			},
		},
	},
	{
		displayName: 'Replies Token',
		name: 'repliesOf',
		type: 'string',
		default: '',
		placeholder: 'e.g. ZmVlZGJhY2s6cGZiaWQwdUtXdWRZS05EckdZakNvYnlqeWRWRjFoYkNUQ3RBZXI1YXc1dmtVZkJFcUxwREdVdXE5d2hiWEFmenhXUDdlU0FtQkNGQmZWQ0JYQWtKZ1kyVFhLYmczRWREdFVLOUFodmZs~MjoxNzk3MzgzNTEwOgGAIF8xzPXXsnKQvj6kVF4tz7gmRmerLE34-FmagWbM~aHR0cHM6Ly93d3cuZmFjZWJvb2suY29tL05BU0EvcG9zdHMvcGZiaWQwNktYdVA2N1V5YnFtQkdtZFNOOG5GdGptdjhpVmdhdk5vWjI5WVlnRUNyMUMzdFNwcHpXTnFxZnplUksxUXVxdGx8MTYzMzk5NzU4MTMyNTA3OQ',
		description: "The 'replies_token' of the comment, from the list of comments",
		required: true,
		displayOptions: {
			show: {
				resource: ['facebook'],
				operation: ['commentReplies'],
			},
		},
	},
	{
		displayName: 'Location',
		name: 'location',
		type: 'string',
		default: '',
		placeholder: 'e.g. Berlin',
		description: 'A city or region',
		required: true,
		displayOptions: {
			show: {
				resource: ['facebook'],
				operation: ['marketplace'],
			},
		},
	},
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: ['facebook'],
				operation: [
					'adsCompany',
					'comments',
					'events',
					'posts',
					'reels',
					'photos',
					'groupPosts',
					'commentReplies',
					'adsSearch',
					'eventsSearch',
					'marketplace',
				],
			},
		},
	},
	{
		displayName: "Every page costs credits. A big account or a popular post can have thousands of pages, so set 'Maximum Pages' in the options below.",
		name: 'pagesNotice',
		type: 'notice',
		default: '',
		displayOptions: {
			show: {
				resource: ['facebook'],
				operation: [
					'adsCompany',
					'comments',
					'events',
					'posts',
					'reels',
					'photos',
					'groupPosts',
					'commentReplies',
					'adsSearch',
					'eventsSearch',
					'marketplace',
				],
				returnAll: [true],
			},
		},
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: {
			minValue: 1,
		},
		default: 50,
		description: 'Max number of results to return',
		displayOptions: {
			show: {
				resource: ['facebook'],
				operation: [
					'adsCompany',
					'comments',
					'events',
					'posts',
					'reels',
					'photos',
					'groupPosts',
					'commentReplies',
					'adsSearch',
					'eventsSearch',
					'marketplace',
				],
				returnAll: [false],
			},
		},
	},
	{
		displayName: 'Simplify',
		name: 'simplify',
		type: 'boolean',
		default: true,
		description: 'Whether to return a simplified version of the response instead of the raw data',
		displayOptions: {
			show: {
				resource: ['facebook'],
				operation: [
					'adsAd',
					'adsCompany',
					'comments',
					'events',
					'posts',
					'reels',
					'profile',
					'post',
					'groupPosts',
					'profileStats',
					'commentReplies',
					'adsSearch',
					'eventsSearch',
					'marketplace',
				],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		options: [
			{
				displayName: 'Country Code',
				name: 'country',
				type: 'string',
				default: '',
				placeholder: 'e.g. US',
				description: 'Two letters, such as US or DE. Without it you get the United States.',
			},
			{
				displayName: 'Maximum Pages',
				name: 'maxPages',
				type: 'number',
				typeOptions: {
					minValue: 1,
				},
				default: 10,
				description: 'Stop after this many pages, to keep control of your credits',
			},
			{
				displayName: 'Status',
				name: 'status',
				type: 'options',
				options: [
					{
						name: 'Active',
						value: 'active',
					},
					{
						name: 'All',
						value: 'all',
					},
					{
						name: 'Inactive',
						value: 'inactive',
					},
				],
				default: 'active',
				description: 'Which ads you want. Without it you get the ones running now.',
			},
		],
		displayOptions: {
			show: {
				resource: ['facebook'],
				operation: ['adsCompany', 'adsSearch'],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		options: [
			{
				displayName: 'Maximum Pages',
				name: 'maxPages',
				type: 'number',
				typeOptions: {
					minValue: 1,
				},
				default: 10,
				description: 'Stop after this many pages, to keep control of your credits',
			},
		],
		displayOptions: {
			show: {
				resource: ['facebook'],
				operation: [
					'comments',
					'events',
					'posts',
					'reels',
					'photos',
					'groupPosts',
					'commentReplies',
					'eventsSearch',
					'marketplace',
				],
			},
		},
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['instagram'],
			},
		},
		options: [
			{
				name: 'Get Comments on a Post',
				value: 'comments',
				action: 'Get comments on post',
				description: 'Text, author, likes and time. 1 credit per page.',
			},
			{
				name: 'Get Followers',
				value: 'followers',
				action: 'Get followers',
				description: 'Accounts that follow someone, page by page. 2 credits per page.',
			},
			{
				name: 'Get Following',
				value: 'following',
				action: 'Get following',
				description: 'Accounts someone follows. 2 credits per page.',
			},
			{
				name: 'Get Highlight Items',
				value: 'highlightItems',
				action: 'Get highlight items',
				description: 'Every picture and video in one highlight. 1 credit.',
			},
			{
				name: 'Get Highlights',
				value: 'highlights',
				action: 'Get highlights',
				description: 'Titles and covers of saved stories. 1 credit.',
			},
			{
				name: 'Get Latest Posts',
				value: 'posts',
				action: 'Get latest posts',
				description: 'Captions, likes, comments, pictures and videos. 1 credit per page.',
			},
			{
				name: 'Get Latest Reels',
				value: 'reels',
				action: 'Get latest reels',
				description: 'Views, likes, comments, shares and saves. 2 credits per page.',
			},
			{
				name: 'Get Live Stories',
				value: 'stories',
				action: 'Get live stories',
				description: 'Every story that is up right now. 2 credits.',
			},
			{
				name: 'Get People Who Liked a Post',
				value: 'likers',
				action: 'Get people who liked post',
				description: 'Accounts behind the likes. 2 credits.',
			},
			{
				name: 'Get Post or Reel',
				value: 'post',
				action: 'Get post or reel',
				description: 'Everything about a single link. 2 credits.',
			},
			{
				name: 'Get Posts From a Place',
				value: 'placePosts',
				action: 'Get posts from place',
				description: 'What people post at a location. 2 credits per page.',
			},
			{
				name: 'Get Posts with a Hashtag',
				value: 'hashtag',
				action: 'Get posts with hashtag',
				description: 'Recent and popular posts for a tag. 2 credits per page.',
			},
			{
				name: 'Get Profile',
				value: 'profile',
				action: 'Get profile',
				description: 'Bio, links, followers, following and post count. 1 credit.',
			},
			{
				name: 'Get Profile with Statistics',
				value: 'profileStats',
				action: 'Get profile with statistics',
				description: 'Profile, engagement rate, typical views, posts per week and best post. 3 credits.',
			},
			{
				name: 'Get Reels with a Sound',
				value: 'soundReels',
				action: 'Get reels with sound',
				description: 'Everyone who used the same audio. 1 credit per page.',
			},
			{
				name: 'Get Replies to a Comment',
				value: 'commentReplies',
				action: 'Get replies to comment',
				description: 'The conversation under one comment. 2 credits per page.',
			},
			{
				name: 'Get Similar Accounts',
				value: 'similarAccounts',
				action: 'Get similar accounts',
				description: 'Accounts Instagram suggests next to this one. 2 credits.',
			},
			{
				name: 'Get Tagged Posts',
				value: 'tagged',
				action: 'Get tagged posts',
				description: 'Posts where someone tagged the account. 2 credits per page.',
			},
			{
				name: 'Get Transcript of a Reel',
				value: 'transcript',
				action: 'Get transcript of reel',
				description: 'The spoken words of a reel as text. 2 credits.',
			},
			{
				name: 'Get Trending Reels',
				value: 'trendingReels',
				action: 'Get trending reels',
				description: 'What Instagram features right now, worldwide. 2 credits.',
			},
			{
				name: 'Search Accounts',
				value: 'searchUsers',
				action: 'Search accounts',
				description: 'Accounts matching a name or word. 2 credits.',
			},
			{
				name: 'Search Places',
				value: 'places',
				action: 'Search places',
				description: 'Cafes, cities and venues with their IDs. 2 credits.',
			},
		],
		default: 'posts',
	},
	{
		displayName: 'Post URL',
		name: 'url',
		type: 'string',
		default: '',
		placeholder: 'e.g. https://www.instagram.com/p/DgqSvVqn29N/',
		description: 'The link to it, copied from the address bar or the share button',
		required: true,
		displayOptions: {
			show: {
				resource: ['instagram'],
				operation: ['comments', 'likers', 'post', 'commentReplies'],
			},
		},
	},
	{
		displayName: 'Username',
		name: 'username',
		type: 'string',
		default: '',
		placeholder: 'e.g. nasa',
		description: 'The account name, with or without @',
		required: true,
		displayOptions: {
			show: {
				resource: ['instagram'],
				operation: [
					'followers',
					'following',
					'highlights',
					'posts',
					'reels',
					'stories',
					'profile',
					'profileStats',
					'similarAccounts',
					'tagged',
				],
			},
		},
	},
	{
		displayName: 'Highlight ID',
		name: 'highlightId',
		type: 'string',
		default: '',
		placeholder: 'e.g. 18418674406093901',
		description: 'The ID from the list of highlights',
		required: true,
		displayOptions: {
			show: {
				resource: ['instagram'],
				operation: ['highlightItems'],
			},
		},
	},
	{
		displayName: 'Place ID',
		name: 'placeId',
		type: 'string',
		default: '',
		placeholder: 'e.g. 213385402',
		description: 'The ID from the place search',
		required: true,
		displayOptions: {
			show: {
				resource: ['instagram'],
				operation: ['placePosts'],
			},
		},
	},
	{
		displayName: 'Hashtag',
		name: 'hashtag',
		type: 'string',
		default: '',
		placeholder: 'e.g. running',
		description: 'The tag, without #',
		required: true,
		displayOptions: {
			show: {
				resource: ['instagram'],
				operation: ['hashtag'],
			},
		},
	},
	{
		displayName: 'Sound ID',
		name: 'soundId',
		type: 'string',
		default: '',
		placeholder: 'e.g. 40589494567365256',
		description: 'The ID of the sound, from any post that uses it',
		required: true,
		displayOptions: {
			show: {
				resource: ['instagram'],
				operation: ['soundReels'],
			},
		},
	},
	{
		displayName: 'Comment ID',
		name: 'commentId',
		type: 'string',
		default: '',
		placeholder: 'e.g. 18362394208223928',
		description: "The 'platform_comment_id' of the comment",
		required: true,
		displayOptions: {
			show: {
				resource: ['instagram'],
				operation: ['commentReplies'],
			},
		},
	},
	{
		displayName: 'Reel URL',
		name: 'url',
		type: 'string',
		default: '',
		placeholder: 'e.g. https://www.instagram.com/reel/Dg745GERLp5/',
		description: 'The link to it, copied from the address bar or the share button',
		required: true,
		displayOptions: {
			show: {
				resource: ['instagram'],
				operation: ['transcript'],
			},
		},
	},
	{
		displayName: 'Search Term',
		name: 'query',
		type: 'string',
		default: '',
		placeholder: 'e.g. running',
		description: 'One or more words to look for',
		required: true,
		displayOptions: {
			show: {
				resource: ['instagram'],
				operation: ['searchUsers', 'places'],
			},
		},
	},
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: ['instagram'],
				operation: [
					'comments',
					'followers',
					'following',
					'posts',
					'reels',
					'placePosts',
					'hashtag',
					'soundReels',
					'commentReplies',
					'tagged',
				],
			},
		},
	},
	{
		displayName: "Every page costs credits. A big account or a popular post can have thousands of pages, so set 'Maximum Pages' in the options below.",
		name: 'pagesNotice',
		type: 'notice',
		default: '',
		displayOptions: {
			show: {
				resource: ['instagram'],
				operation: [
					'comments',
					'followers',
					'following',
					'posts',
					'reels',
					'placePosts',
					'hashtag',
					'soundReels',
					'commentReplies',
					'tagged',
				],
				returnAll: [true],
			},
		},
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: {
			minValue: 1,
		},
		default: 50,
		description: 'Max number of results to return',
		displayOptions: {
			show: {
				resource: ['instagram'],
				operation: [
					'comments',
					'followers',
					'following',
					'posts',
					'reels',
					'placePosts',
					'hashtag',
					'soundReels',
					'commentReplies',
					'tagged',
				],
				returnAll: [false],
			},
		},
	},
	{
		displayName: 'Simplify',
		name: 'simplify',
		type: 'boolean',
		default: true,
		description: 'Whether to return a simplified version of the response instead of the raw data',
		displayOptions: {
			show: {
				resource: ['instagram'],
				operation: [
					'followers',
					'following',
					'highlightItems',
					'posts',
					'reels',
					'stories',
					'likers',
					'post',
					'placePosts',
					'hashtag',
					'profile',
					'profileStats',
					'soundReels',
					'similarAccounts',
					'tagged',
					'trendingReels',
					'searchUsers',
				],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		options: [
			{
				displayName: 'Maximum Pages',
				name: 'maxPages',
				type: 'number',
				typeOptions: {
					minValue: 1,
				},
				default: 10,
				description: 'Stop after this many pages, to keep control of your credits',
			},
		],
		displayOptions: {
			show: {
				resource: ['instagram'],
				operation: [
					'comments',
					'followers',
					'following',
					'posts',
					'reels',
					'placePosts',
					'hashtag',
					'soundReels',
					'commentReplies',
					'tagged',
				],
			},
		},
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['linkedin'],
			},
		},
		options: [
			{
				name: 'Get Ad',
				value: 'adsAd',
				action: 'Get ad',
				description: 'Text, advertiser, dates and targeting. 2 credits.',
			},
			{
				name: 'Get Company Details',
				value: 'company',
				action: 'Get company details',
				description: 'Industry, size, followers, website and offices. 1 credit.',
			},
			{
				name: 'Get Company Posts',
				value: 'posts',
				action: 'Get company posts',
				description: 'Text, reactions, comments and media. 1 credit.',
			},
			{
				name: 'Get Job',
				value: 'jobsJob',
				action: 'Get job',
				description: 'Description, seniority, type and industry. 1 credit.',
			},
			{
				name: 'Get Post',
				value: 'post',
				action: 'Get post',
				description: 'Text, reactions and first comments. 1 credit.',
			},
			{
				name: 'Get Profile',
				value: 'profile',
				action: 'Get profile',
				description: 'Name, headline, about, followers, jobs with titles and schools. 1 credit.',
			},
			{
				name: 'Search Ads',
				value: 'adsSearch',
				action: 'Search ads',
				description: 'Ads matching a word, by country. 2 credits per page.',
			},
			{
				name: 'Search Jobs',
				value: 'jobsSearch',
				action: 'Search jobs',
				description: 'Open jobs by title, company or city. 1 credit per page.',
			},
			{
				name: 'Search Posts',
				value: 'search',
				action: 'Search posts',
				description: 'Public posts matching any words. 2 credits per page.',
			},
		],
		default: 'posts',
	},
	{
		displayName: 'Ad ID',
		name: 'adId',
		type: 'string',
		default: '',
		placeholder: 'e.g. 1666278373',
		description: 'The ID from an ad search',
		required: true,
		displayOptions: {
			show: {
				resource: ['linkedin'],
				operation: ['adsAd'],
			},
		},
	},
	{
		displayName: 'Username',
		name: 'username',
		type: 'string',
		default: '',
		placeholder: 'e.g. nasa',
		description: 'The account name, with or without @',
		required: true,
		displayOptions: {
			show: {
				resource: ['linkedin'],
				operation: ['company', 'posts', 'profile'],
			},
		},
	},
	{
		displayName: 'Job URL',
		name: 'url',
		type: 'string',
		default: '',
		placeholder: 'e.g. https://www.linkedin.com/jobs/view/4498139603',
		description: 'The link to it, copied from the address bar or the share button',
		required: true,
		displayOptions: {
			show: {
				resource: ['linkedin'],
				operation: ['jobsJob'],
			},
		},
	},
	{
		displayName: 'Post URL',
		name: 'url',
		type: 'string',
		default: '',
		placeholder: 'e.g. https://www.linkedin.com/posts/nasa_so-there-are-a-number-of-challenges-that-activity-7537550841499570176-Dl5a',
		description: 'The link to it, copied from the address bar or the share button',
		required: true,
		displayOptions: {
			show: {
				resource: ['linkedin'],
				operation: ['post'],
			},
		},
	},
	{
		displayName: 'Search Term',
		name: 'query',
		type: 'string',
		default: '',
		placeholder: 'e.g. running',
		description: 'One or more words to look for',
		required: true,
		displayOptions: {
			show: {
				resource: ['linkedin'],
				operation: ['adsSearch', 'jobsSearch', 'search'],
			},
		},
	},
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: ['linkedin'],
				operation: ['adsSearch', 'jobsSearch', 'search'],
			},
		},
	},
	{
		displayName: "Every page costs credits. A big account or a popular post can have thousands of pages, so set 'Maximum Pages' in the options below.",
		name: 'pagesNotice',
		type: 'notice',
		default: '',
		displayOptions: {
			show: {
				resource: ['linkedin'],
				operation: ['adsSearch', 'jobsSearch', 'search'],
				returnAll: [true],
			},
		},
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: {
			minValue: 1,
		},
		default: 50,
		description: 'Max number of results to return',
		displayOptions: {
			show: {
				resource: ['linkedin'],
				operation: ['adsSearch', 'jobsSearch', 'search'],
				returnAll: [false],
			},
		},
	},
	{
		displayName: 'Simplify',
		name: 'simplify',
		type: 'boolean',
		default: true,
		description: 'Whether to return a simplified version of the response instead of the raw data',
		displayOptions: {
			show: {
				resource: ['linkedin'],
				operation: [
					'adsAd',
					'company',
					'posts',
					'jobsJob',
					'post',
					'profile',
					'adsSearch',
					'jobsSearch',
					'search',
				],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		options: [
			{
				displayName: 'Country Code',
				name: 'country',
				type: 'string',
				default: '',
				placeholder: 'e.g. US',
				description: 'Two letters, such as US or DE. Without it you get the United States.',
			},
			{
				displayName: 'Maximum Pages',
				name: 'maxPages',
				type: 'number',
				typeOptions: {
					minValue: 1,
				},
				default: 10,
				description: 'Stop after this many pages, to keep control of your credits',
			},
		],
		displayOptions: {
			show: {
				resource: ['linkedin'],
				operation: ['adsSearch'],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		options: [
			{
				displayName: 'Location',
				name: 'location',
				type: 'string',
				default: '',
				placeholder: 'e.g. Berlin',
				description: 'A city or region',
			},
			{
				displayName: 'Maximum Pages',
				name: 'maxPages',
				type: 'number',
				typeOptions: {
					minValue: 1,
				},
				default: 10,
				description: 'Stop after this many pages, to keep control of your credits',
			},
		],
		displayOptions: {
			show: {
				resource: ['linkedin'],
				operation: ['jobsSearch'],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		options: [
			{
				displayName: 'Maximum Pages',
				name: 'maxPages',
				type: 'number',
				typeOptions: {
					minValue: 1,
				},
				default: 10,
				description: 'Stop after this many pages, to keep control of your credits',
			},
		],
		displayOptions: {
			show: {
				resource: ['linkedin'],
				operation: ['search'],
			},
		},
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['reddit'],
			},
		},
		options: [
			{
				name: 'Get Comments of a User',
				value: 'userComments',
				action: 'Get comments of user',
				description: 'Everything someone has answered. 1 credit per page.',
			},
			{
				name: 'Get Comments on a Post',
				value: 'comments',
				action: 'Get comments on post',
				description: 'The whole discussion, with replies under replies. 1 credit per page.',
			},
			{
				name: 'Get Popular Posts',
				value: 'popular',
				action: 'Get popular posts',
				description: "What is on Reddit's front page. 1 credit per page.",
			},
			{
				name: 'Get Post',
				value: 'post',
				action: 'Get post',
				description: 'Title, text, score, upvote ratio and pictures. 1 credit.',
			},
			{
				name: 'Get Posts in a Subreddit',
				value: 'subredditPosts',
				action: 'Get posts in subreddit',
				description: 'Hot, new, top or rising posts. 1 credit per page.',
			},
			{
				name: 'Get Posts of a User',
				value: 'posts',
				action: 'Get posts of user',
				description: 'Everything someone has posted. 1 credit per page.',
			},
			{
				name: 'Get Subreddit',
				value: 'subreddit',
				action: 'Get subreddit',
				description: 'Members, description and rules. 1 credit.',
			},
			{
				name: 'Get Topic with Top Comments',
				value: 'topic',
				action: 'Get topic with top comments',
				description: 'Search results with the best comments of each post. 3 credits.',
			},
			{
				name: 'Get User Profile',
				value: 'profile',
				action: 'Get user profile',
				description: 'Karma, join date and bio. 1 credit.',
			},
			{
				name: 'Search Posts',
				value: 'search',
				action: 'Search posts',
				description: 'Posts matching any words, in one subreddit or all. 1 credit per page.',
			},
			{
				name: 'Search Subreddits',
				value: 'searchSubreddits',
				action: 'Search subreddits',
				description: 'Communities matching a word. 1 credit per page.',
			},
			{
				name: 'Search Users',
				value: 'searchUsers',
				action: 'Search users',
				description: 'Accounts matching a name. 1 credit per page.',
			},
		],
		default: 'posts',
	},
	{
		displayName: 'Username',
		name: 'username',
		type: 'string',
		default: '',
		placeholder: 'e.g. spez',
		description: 'The account name, with or without @',
		required: true,
		displayOptions: {
			show: {
				resource: ['reddit'],
				operation: ['userComments', 'posts', 'profile'],
			},
		},
	},
	{
		displayName: 'Post URL',
		name: 'url',
		type: 'string',
		default: '',
		placeholder: 'e.g. https://www.reddit.com/r/nasa/comments/1yfdu3e/',
		description: 'The link to it, copied from the address bar or the share button',
		required: true,
		displayOptions: {
			show: {
				resource: ['reddit'],
				operation: ['comments', 'post'],
			},
		},
	},
	{
		displayName: 'Subreddit',
		name: 'subreddit',
		type: 'string',
		default: '',
		placeholder: 'e.g. nasa',
		description: 'The name, with or without r/',
		required: true,
		displayOptions: {
			show: {
				resource: ['reddit'],
				operation: ['subredditPosts', 'subreddit'],
			},
		},
	},
	{
		displayName: 'Search Term',
		name: 'query',
		type: 'string',
		default: '',
		placeholder: 'e.g. marathon tips',
		description: 'One or more words to look for',
		required: true,
		displayOptions: {
			show: {
				resource: ['reddit'],
				operation: ['topic', 'search', 'searchSubreddits', 'searchUsers'],
			},
		},
	},
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: ['reddit'],
				operation: [
					'userComments',
					'comments',
					'popular',
					'subredditPosts',
					'posts',
					'search',
					'searchSubreddits',
					'searchUsers',
				],
			},
		},
	},
	{
		displayName: "Every page costs credits. A big account or a popular post can have thousands of pages, so set 'Maximum Pages' in the options below.",
		name: 'pagesNotice',
		type: 'notice',
		default: '',
		displayOptions: {
			show: {
				resource: ['reddit'],
				operation: [
					'userComments',
					'comments',
					'popular',
					'subredditPosts',
					'posts',
					'search',
					'searchSubreddits',
					'searchUsers',
				],
				returnAll: [true],
			},
		},
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: {
			minValue: 1,
		},
		default: 50,
		description: 'Max number of results to return',
		displayOptions: {
			show: {
				resource: ['reddit'],
				operation: [
					'userComments',
					'comments',
					'popular',
					'subredditPosts',
					'posts',
					'search',
					'searchSubreddits',
					'searchUsers',
				],
				returnAll: [false],
			},
		},
	},
	{
		displayName: 'Simplify',
		name: 'simplify',
		type: 'boolean',
		default: true,
		description: 'Whether to return a simplified version of the response instead of the raw data',
		displayOptions: {
			show: {
				resource: ['reddit'],
				operation: [
					'userComments',
					'comments',
					'popular',
					'post',
					'subredditPosts',
					'posts',
					'subreddit',
					'topic',
					'profile',
					'search',
					'searchSubreddits',
					'searchUsers',
				],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		options: [
			{
				displayName: 'Maximum Pages',
				name: 'maxPages',
				type: 'number',
				typeOptions: {
					minValue: 1,
				},
				default: 10,
				description: 'Stop after this many pages, to keep control of your credits',
			},
			{
				displayName: 'Sort',
				name: 'sort',
				type: 'options',
				options: [
					{
						name: 'Controversial',
						value: 'controversial',
					},
					{
						name: 'Hot',
						value: 'hot',
					},
					{
						name: 'New',
						value: 'new',
					},
					{
						name: 'Top',
						value: 'top',
					},
				],
				default: 'new',
				description: "The order. Without it you get the platform's own choice.",
			},
			{
				displayName: 'Time Range',
				name: 'time',
				type: 'options',
				options: [
					{
						name: 'All',
						value: 'all',
					},
					{
						name: 'Day',
						value: 'day',
					},
					{
						name: 'Hour',
						value: 'hour',
					},
					{
						name: 'Month',
						value: 'month',
					},
					{
						name: 'Week',
						value: 'week',
					},
					{
						name: 'Year',
						value: 'year',
					},
				],
				default: 'hour',
				description: 'Only from this period. Reddit uses it together with top.',
			},
		],
		displayOptions: {
			show: {
				resource: ['reddit'],
				operation: ['userComments', 'posts'],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		options: [
			{
				displayName: 'Maximum Pages',
				name: 'maxPages',
				type: 'number',
				typeOptions: {
					minValue: 1,
				},
				default: 10,
				description: 'Stop after this many pages, to keep control of your credits',
			},
			{
				displayName: 'Sort',
				name: 'sort',
				type: 'options',
				options: [
					{
						name: 'Best',
						value: 'best',
					},
					{
						name: 'Controversial',
						value: 'controversial',
					},
					{
						name: 'New',
						value: 'new',
					},
					{
						name: 'Old',
						value: 'old',
					},
					{
						name: 'Top',
						value: 'top',
					},
				],
				default: 'best',
				description: "The order. Without it you get the platform's own choice.",
			},
		],
		displayOptions: {
			show: {
				resource: ['reddit'],
				operation: ['comments'],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		options: [
			{
				displayName: 'Maximum Pages',
				name: 'maxPages',
				type: 'number',
				typeOptions: {
					minValue: 1,
				},
				default: 10,
				description: 'Stop after this many pages, to keep control of your credits',
			},
			{
				displayName: 'Sort',
				name: 'sort',
				type: 'options',
				options: [
					{
						name: 'Hot',
						value: 'hot',
					},
					{
						name: 'New',
						value: 'new',
					},
					{
						name: 'Rising',
						value: 'rising',
					},
					{
						name: 'Top',
						value: 'top',
					},
				],
				default: 'hot',
				description: "The order. Without it you get the platform's own choice.",
			},
			{
				displayName: 'Time Range',
				name: 'time',
				type: 'options',
				options: [
					{
						name: 'All',
						value: 'all',
					},
					{
						name: 'Day',
						value: 'day',
					},
					{
						name: 'Hour',
						value: 'hour',
					},
					{
						name: 'Month',
						value: 'month',
					},
					{
						name: 'Week',
						value: 'week',
					},
					{
						name: 'Year',
						value: 'year',
					},
				],
				default: 'hour',
				description: 'Only from this period. Reddit uses it together with top.',
			},
		],
		displayOptions: {
			show: {
				resource: ['reddit'],
				operation: ['popular', 'subredditPosts'],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		options: [
			{
				displayName: 'Sort',
				name: 'sort',
				type: 'options',
				options: [
					{
						name: 'Comments',
						value: 'comments',
					},
					{
						name: 'New',
						value: 'new',
					},
					{
						name: 'Relevance',
						value: 'relevance',
					},
					{
						name: 'Top',
						value: 'top',
					},
				],
				default: 'relevance',
				description: "The order. Without it you get the platform's own choice.",
			},
			{
				displayName: 'Subreddit',
				name: 'subreddit',
				type: 'string',
				default: '',
				placeholder: 'e.g. nasa',
				description: 'The name, with or without r/',
			},
			{
				displayName: 'Time Range',
				name: 'time',
				type: 'options',
				options: [
					{
						name: 'All',
						value: 'all',
					},
					{
						name: 'Day',
						value: 'day',
					},
					{
						name: 'Hour',
						value: 'hour',
					},
					{
						name: 'Month',
						value: 'month',
					},
					{
						name: 'Week',
						value: 'week',
					},
					{
						name: 'Year',
						value: 'year',
					},
				],
				default: 'hour',
				description: 'Only from this period. Reddit uses it together with top.',
			},
		],
		displayOptions: {
			show: {
				resource: ['reddit'],
				operation: ['topic'],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		options: [
			{
				displayName: 'Maximum Pages',
				name: 'maxPages',
				type: 'number',
				typeOptions: {
					minValue: 1,
				},
				default: 10,
				description: 'Stop after this many pages, to keep control of your credits',
			},
			{
				displayName: 'Sort',
				name: 'sort',
				type: 'options',
				options: [
					{
						name: 'Comments',
						value: 'comments',
					},
					{
						name: 'New',
						value: 'new',
					},
					{
						name: 'Relevance',
						value: 'relevance',
					},
					{
						name: 'Top',
						value: 'top',
					},
				],
				default: 'relevance',
				description: "The order. Without it you get the platform's own choice.",
			},
			{
				displayName: 'Subreddit',
				name: 'subreddit',
				type: 'string',
				default: '',
				placeholder: 'e.g. nasa',
				description: 'The name, with or without r/',
			},
			{
				displayName: 'Time Range',
				name: 'time',
				type: 'options',
				options: [
					{
						name: 'All',
						value: 'all',
					},
					{
						name: 'Day',
						value: 'day',
					},
					{
						name: 'Hour',
						value: 'hour',
					},
					{
						name: 'Month',
						value: 'month',
					},
					{
						name: 'Week',
						value: 'week',
					},
					{
						name: 'Year',
						value: 'year',
					},
				],
				default: 'hour',
				description: 'Only from this period. Reddit uses it together with top.',
			},
		],
		displayOptions: {
			show: {
				resource: ['reddit'],
				operation: ['search'],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		options: [
			{
				displayName: 'Maximum Pages',
				name: 'maxPages',
				type: 'number',
				typeOptions: {
					minValue: 1,
				},
				default: 10,
				description: 'Stop after this many pages, to keep control of your credits',
			},
		],
		displayOptions: {
			show: {
				resource: ['reddit'],
				operation: ['searchSubreddits', 'searchUsers'],
			},
		},
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['threads'],
			},
		},
		options: [
			{
				name: 'Get Latest Posts',
				value: 'posts',
				action: 'Get latest posts',
				description: 'Text, likes, pictures and time. 1 credit.',
			},
			{
				name: 'Get Post',
				value: 'post',
				action: 'Get post',
				description: 'Likes, quotes, reposts, media and the first replies. 2 credits.',
			},
			{
				name: 'Get Posts with a Tag',
				value: 'tag',
				action: 'Get posts with tag',
				description: 'What is posted under a topic. 1 credit.',
			},
			{
				name: 'Get Profile',
				value: 'profile',
				action: 'Get profile',
				description: 'Name, bio, followers and the verified mark. 1 credit.',
			},
			{
				name: 'Get Profile with Statistics',
				value: 'profileStats',
				action: 'Get profile with statistics',
				description: 'Profile, engagement rate, typical likes, posts per week and best post. 2 credits.',
			},
			{
				name: 'Get Replies of an Account',
				value: 'replies',
				action: 'Get replies of account',
				description: 'What someone answers to others, with the post it belongs to. 1 credit.',
			},
			{
				name: 'Search Accounts',
				value: 'searchUsers',
				action: 'Search accounts',
				description: 'Accounts matching a name or word. 1 credit.',
			},
			{
				name: 'Search Posts',
				value: 'search',
				action: 'Search posts',
				description: 'Posts matching any words. 1 credit.',
			},
		],
		default: 'posts',
	},
	{
		displayName: 'Username',
		name: 'username',
		type: 'string',
		default: '',
		placeholder: 'e.g. nasa',
		description: 'The account name, with or without @',
		required: true,
		displayOptions: {
			show: {
				resource: ['threads'],
				operation: ['posts', 'profile', 'profileStats', 'replies'],
			},
		},
	},
	{
		displayName: 'Post URL',
		name: 'url',
		type: 'string',
		default: '',
		placeholder: 'e.g. https://www.threads.com/@nasa/post/DgyGwCYEa2f',
		description: 'The link to it, copied from the address bar or the share button',
		required: true,
		displayOptions: {
			show: {
				resource: ['threads'],
				operation: ['post'],
			},
		},
	},
	{
		displayName: 'Hashtag',
		name: 'hashtag',
		type: 'string',
		default: '',
		placeholder: 'e.g. running',
		description: 'The tag, without #',
		required: true,
		displayOptions: {
			show: {
				resource: ['threads'],
				operation: ['tag'],
			},
		},
	},
	{
		displayName: 'Search Term',
		name: 'query',
		type: 'string',
		default: '',
		placeholder: 'e.g. running',
		description: 'One or more words to look for',
		required: true,
		displayOptions: {
			show: {
				resource: ['threads'],
				operation: ['searchUsers', 'search'],
			},
		},
	},
	{
		displayName: 'Simplify',
		name: 'simplify',
		type: 'boolean',
		default: true,
		description: 'Whether to return a simplified version of the response instead of the raw data',
		displayOptions: {
			show: {
				resource: ['threads'],
				operation: ['posts', 'post', 'tag', 'profile', 'profileStats', 'replies', 'searchUsers', 'search'],
			},
		},
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['tiktok'],
			},
		},
		options: [
			{
				name: 'Get Ad',
				value: 'adsAd',
				action: 'Get ad',
				description: 'Text, video and dates. 2 credits.',
			},
			{
				name: 'Get Ads of a Company',
				value: 'adsCompany',
				action: 'Get ads of company',
				description: 'Every ad one advertiser shows. 2 credits per page.',
			},
			{
				name: 'Get Comments on a Video',
				value: 'comments',
				action: 'Get comments on video',
				description: 'Text, author, likes and time. 1 credit per page.',
			},
			{
				name: 'Get Followers',
				value: 'followers',
				action: 'Get followers',
				description: 'Accounts that follow someone, page by page. 1 credit per page.',
			},
			{
				name: 'Get Following',
				value: 'following',
				action: 'Get following',
				description: 'Accounts someone follows. 1 credit per page.',
			},
			{
				name: 'Get Latest Videos',
				value: 'posts',
				action: 'Get latest videos',
				description: 'Views, likes, shares, saves and length. 1 credit per page.',
			},
			{
				name: 'Get Playlists',
				value: 'playlists',
				action: 'Get playlists',
				description: 'Playlists a creator has made. 1 credit per page.',
			},
			{
				name: 'Get Popular Hashtags',
				value: 'popularHashtags',
				action: 'Get popular hashtags',
				description: 'The top tags of the week. 2 credits.',
			},
			{
				name: 'Get Products of a Shop',
				value: 'shopProducts',
				action: 'Get products of shop',
				description: 'Everything one shop sells. 2 credits per page.',
			},
			{
				name: 'Get Profile',
				value: 'profile',
				action: 'Get profile',
				description: 'Bio, followers, total likes and video count. 1 credit.',
			},
			{
				name: 'Get Profile with Statistics',
				value: 'profileStats',
				action: 'Get profile with statistics',
				description: 'Profile, engagement rate, typical views, posts per week and best post. 2 credits.',
			},
			{
				name: 'Get Replies to a Comment',
				value: 'commentReplies',
				action: 'Get replies to comment',
				description: 'The conversation under one comment. 1 credit per page.',
			},
			{
				name: 'Get Search Suggestions',
				value: 'suggestions',
				action: 'Get search suggestions',
				description: 'What TikTok suggests while people type. 1 credit.',
			},
			{
				name: 'Get Transcript of a Video',
				value: 'transcript',
				action: 'Get transcript of video',
				description: 'The spoken words, with timestamps. 1 credit.',
			},
			{
				name: 'Get Trending Videos',
				value: 'trending',
				action: 'Get trending videos',
				description: 'What TikTok is pushing in a country. 1 credit.',
			},
			{
				name: 'Get Video',
				value: 'post',
				action: 'Get video',
				description: 'Everything about a single link. 1 credit.',
			},
			{
				name: 'Get Videos with a Hashtag',
				value: 'hashtag',
				action: 'Get videos with hashtag',
				description: 'What is posted under a tag. 1 credit per page.',
			},
			{
				name: 'Get Videos with a Sound',
				value: 'soundVideos',
				action: 'Get videos with sound',
				description: 'Everyone who used the same music. 1 credit per page.',
			},
			{
				name: 'Search Accounts',
				value: 'searchUsers',
				action: 'Search accounts',
				description: 'Accounts matching a name or word. 1 credit per page.',
			},
			{
				name: 'Search Ads',
				value: 'adsSearch',
				action: 'Search ads',
				description: 'Ads matching a word or brand. 2 credits per page.',
			},
			{
				name: 'Search Hashtags',
				value: 'searchHashtags',
				action: 'Search hashtags',
				description: 'Tags matching a word, with their views. 1 credit per page.',
			},
			{
				name: 'Search Shop Products',
				value: 'shopSearch',
				action: 'Search shop products',
				description: 'Products with price, rating and units sold. 2 credits per page.',
			},
			{
				name: 'Search Videos',
				value: 'search',
				action: 'Search videos',
				description: 'Videos matching any words. 1 credit per page.',
			},
		],
		default: 'posts',
	},
	{
		displayName: 'Ad ID',
		name: 'adId',
		type: 'string',
		default: '',
		placeholder: 'e.g. 1882711219715345',
		description: 'The ID from an ad search',
		required: true,
		displayOptions: {
			show: {
				resource: ['tiktok'],
				operation: ['adsAd'],
			},
		},
	},
	{
		displayName: 'Company',
		name: 'company',
		type: 'string',
		default: '',
		placeholder: 'e.g. ACT Running',
		description: 'Name of the advertiser',
		required: true,
		displayOptions: {
			show: {
				resource: ['tiktok'],
				operation: ['adsCompany'],
			},
		},
	},
	{
		displayName: 'Video URL',
		name: 'url',
		type: 'string',
		default: '',
		placeholder: 'e.g. https://www.tiktok.com/@nasa/video/7718139637323058445',
		description: 'The link to it, copied from the address bar or the share button',
		required: true,
		displayOptions: {
			show: {
				resource: ['tiktok'],
				operation: ['comments', 'commentReplies', 'transcript', 'post'],
			},
		},
	},
	{
		displayName: 'Username',
		name: 'username',
		type: 'string',
		default: '',
		placeholder: 'e.g. nasa',
		description: 'The account name, with or without @',
		required: true,
		displayOptions: {
			show: {
				resource: ['tiktok'],
				operation: ['followers', 'following', 'posts', 'playlists', 'profile', 'profileStats'],
			},
		},
	},
	{
		displayName: 'Shop URL',
		name: 'url',
		type: 'string',
		default: '',
		placeholder: 'e.g. https://www.tiktok.com/shop/store/goli-nutrition/7495794203056835079',
		description: 'The link to it, copied from the address bar or the share button',
		required: true,
		displayOptions: {
			show: {
				resource: ['tiktok'],
				operation: ['shopProducts'],
			},
		},
	},
	{
		displayName: 'Comment ID',
		name: 'commentId',
		type: 'string',
		default: '',
		placeholder: 'e.g. 7718984403775357714',
		description: "The 'platform_comment_id' of the comment",
		required: true,
		displayOptions: {
			show: {
				resource: ['tiktok'],
				operation: ['commentReplies'],
			},
		},
	},
	{
		displayName: 'Search Term',
		name: 'query',
		type: 'string',
		default: '',
		placeholder: 'e.g. running',
		description: 'One or more words to look for',
		required: true,
		displayOptions: {
			show: {
				resource: ['tiktok'],
				operation: ['suggestions', 'searchUsers', 'adsSearch', 'searchHashtags', 'shopSearch', 'search'],
			},
		},
	},
	{
		displayName: 'Hashtag',
		name: 'hashtag',
		type: 'string',
		default: '',
		placeholder: 'e.g. running',
		description: 'The tag, without #',
		required: true,
		displayOptions: {
			show: {
				resource: ['tiktok'],
				operation: ['hashtag'],
			},
		},
	},
	{
		displayName: 'Sound ID',
		name: 'soundId',
		type: 'string',
		default: '',
		placeholder: 'e.g. 7223823859698894850',
		description: 'The ID of the sound, from any post that uses it',
		required: true,
		displayOptions: {
			show: {
				resource: ['tiktok'],
				operation: ['soundVideos'],
			},
		},
	},
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: ['tiktok'],
				operation: [
					'adsCompany',
					'comments',
					'followers',
					'following',
					'posts',
					'playlists',
					'shopProducts',
					'commentReplies',
					'hashtag',
					'soundVideos',
					'searchUsers',
					'adsSearch',
					'searchHashtags',
					'shopSearch',
					'search',
				],
			},
		},
	},
	{
		displayName: "Every page costs credits. A big account or a popular post can have thousands of pages, so set 'Maximum Pages' in the options below.",
		name: 'pagesNotice',
		type: 'notice',
		default: '',
		displayOptions: {
			show: {
				resource: ['tiktok'],
				operation: [
					'adsCompany',
					'comments',
					'followers',
					'following',
					'posts',
					'playlists',
					'shopProducts',
					'commentReplies',
					'hashtag',
					'soundVideos',
					'searchUsers',
					'adsSearch',
					'searchHashtags',
					'shopSearch',
					'search',
				],
				returnAll: [true],
			},
		},
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: {
			minValue: 1,
		},
		default: 50,
		description: 'Max number of results to return',
		displayOptions: {
			show: {
				resource: ['tiktok'],
				operation: [
					'adsCompany',
					'comments',
					'followers',
					'following',
					'posts',
					'playlists',
					'shopProducts',
					'commentReplies',
					'hashtag',
					'soundVideos',
					'searchUsers',
					'adsSearch',
					'searchHashtags',
					'shopSearch',
					'search',
				],
				returnAll: [false],
			},
		},
	},
	{
		displayName: 'Simplify',
		name: 'simplify',
		type: 'boolean',
		default: true,
		description: 'Whether to return a simplified version of the response instead of the raw data',
		displayOptions: {
			show: {
				resource: ['tiktok'],
				operation: [
					'adsAd',
					'adsCompany',
					'followers',
					'following',
					'posts',
					'shopProducts',
					'profile',
					'profileStats',
					'trending',
					'post',
					'hashtag',
					'soundVideos',
					'searchUsers',
					'adsSearch',
					'shopSearch',
					'search',
				],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		options: [
			{
				displayName: 'Country Code',
				name: 'country',
				type: 'string',
				default: '',
				placeholder: 'e.g. US',
				description: 'Two letters, such as US or DE. Without it you get the United States.',
			},
			{
				displayName: 'Maximum Pages',
				name: 'maxPages',
				type: 'number',
				typeOptions: {
					minValue: 1,
				},
				default: 10,
				description: 'Stop after this many pages, to keep control of your credits',
			},
		],
		displayOptions: {
			show: {
				resource: ['tiktok'],
				operation: ['adsCompany', 'shopProducts', 'adsSearch', 'shopSearch', 'search'],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		options: [
			{
				displayName: 'Maximum Pages',
				name: 'maxPages',
				type: 'number',
				typeOptions: {
					minValue: 1,
				},
				default: 10,
				description: 'Stop after this many pages, to keep control of your credits',
			},
		],
		displayOptions: {
			show: {
				resource: ['tiktok'],
				operation: [
					'comments',
					'followers',
					'following',
					'posts',
					'playlists',
					'commentReplies',
					'hashtag',
					'soundVideos',
					'searchUsers',
					'searchHashtags',
				],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		options: [
			{
				displayName: 'Country Code',
				name: 'country',
				type: 'string',
				default: '',
				placeholder: 'e.g. US',
				description: 'Two letters, such as US or DE. Without it you get the United States.',
			},
		],
		displayOptions: {
			show: {
				resource: ['tiktok'],
				operation: ['popularHashtags', 'trending'],
			},
		},
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['x'],
			},
		},
		options: [
			{
				name: 'Get Followers',
				value: 'followers',
				action: 'Get followers',
				description: 'Accounts that follow someone, page by page. 1 credit per page.',
			},
			{
				name: 'Get Following',
				value: 'following',
				action: 'Get following',
				description: 'Accounts someone follows. 1 credit per page.',
			},
			{
				name: 'Get Latest Posts',
				value: 'posts',
				action: 'Get latest posts',
				description: 'Text, likes, reposts, views and media. 1 credit per page.',
			},
			{
				name: 'Get People Who Reposted',
				value: 'reposters',
				action: 'Get people who reposted',
				description: 'Accounts that passed it on. 1 credit per page.',
			},
			{
				name: 'Get Post',
				value: 'post',
				action: 'Get post',
				description: 'Everything about a single link. 1 credit.',
			},
			{
				name: 'Get Profile',
				value: 'profile',
				action: 'Get profile',
				description: 'Bio, followers, location and join date. 1 credit.',
			},
			{
				name: 'Get Profile with Statistics',
				value: 'profileStats',
				action: 'Get profile with statistics',
				description: 'Profile, engagement rate, typical views, posts per week and best post. 2 credits.',
			},
			{
				name: 'Get Quotes of a Post',
				value: 'quotes',
				action: 'Get quotes of post',
				description: 'Posts that quote it, with their text. 1 credit per page.',
			},
			{
				name: 'Get Replies to a Post',
				value: 'replies',
				action: 'Get replies to post',
				description: 'What people answer. 1 credit per page.',
			},
			{
				name: 'Get Transcript of a Video',
				value: 'transcript',
				action: 'Get transcript of video',
				description: 'The spoken words of a video post. 1 credit.',
			},
			{
				name: 'Get Trends',
				value: 'trends',
				action: 'Get trends',
				description: 'What X is talking about right now. 1 credit.',
			},
			{
				name: 'Search Accounts',
				value: 'searchUsers',
				action: 'Search accounts',
				description: 'Accounts matching a name or word. 1 credit.',
			},
			{
				name: 'Search Posts',
				value: 'search',
				action: 'Search posts',
				description: 'Posts matching words, accounts or dates. 3 credits per page.',
			},
		],
		default: 'posts',
	},
	{
		displayName: 'Username',
		name: 'username',
		type: 'string',
		default: '',
		placeholder: 'e.g. NASA',
		description: 'The account name, with or without @',
		required: true,
		displayOptions: {
			show: {
				resource: ['x'],
				operation: ['followers', 'following', 'posts', 'profile', 'profileStats'],
			},
		},
	},
	{
		displayName: 'Post URL',
		name: 'url',
		type: 'string',
		default: '',
		placeholder: 'e.g. https://x.com/NASA/status/2130037478379663637',
		description: 'The link to it, copied from the address bar or the share button',
		required: true,
		displayOptions: {
			show: {
				resource: ['x'],
				operation: ['reposters', 'post', 'quotes', 'replies', 'transcript'],
			},
		},
	},
	{
		displayName: 'Search Term',
		name: 'query',
		type: 'string',
		default: '',
		placeholder: 'e.g. running',
		description: 'One or more words to look for',
		required: true,
		displayOptions: {
			show: {
				resource: ['x'],
				operation: ['searchUsers', 'search'],
			},
		},
	},
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: ['x'],
				operation: ['followers', 'following', 'posts', 'reposters', 'quotes', 'replies', 'search'],
			},
		},
	},
	{
		displayName: "Every page costs credits. A big account or a popular post can have thousands of pages, so set 'Maximum Pages' in the options below.",
		name: 'pagesNotice',
		type: 'notice',
		default: '',
		displayOptions: {
			show: {
				resource: ['x'],
				operation: ['followers', 'following', 'posts', 'reposters', 'quotes', 'replies', 'search'],
				returnAll: [true],
			},
		},
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: {
			minValue: 1,
		},
		default: 50,
		description: 'Max number of results to return',
		displayOptions: {
			show: {
				resource: ['x'],
				operation: ['followers', 'following', 'posts', 'reposters', 'quotes', 'replies', 'search'],
				returnAll: [false],
			},
		},
	},
	{
		displayName: 'Simplify',
		name: 'simplify',
		type: 'boolean',
		default: true,
		description: 'Whether to return a simplified version of the response instead of the raw data',
		displayOptions: {
			show: {
				resource: ['x'],
				operation: [
					'followers',
					'following',
					'posts',
					'reposters',
					'post',
					'profile',
					'profileStats',
					'quotes',
					'replies',
					'searchUsers',
					'search',
				],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		options: [
			{
				displayName: 'Maximum Pages',
				name: 'maxPages',
				type: 'number',
				typeOptions: {
					minValue: 1,
				},
				default: 10,
				description: 'Stop after this many pages, to keep control of your credits',
			},
		],
		displayOptions: {
			show: {
				resource: ['x'],
				operation: ['followers', 'following', 'posts', 'reposters', 'quotes', 'replies'],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		options: [
			{
				displayName: 'Country Code',
				name: 'country',
				type: 'string',
				default: '',
				placeholder: 'e.g. US',
				description: 'Two letters, such as US or DE. Without it you get the United States.',
			},
		],
		displayOptions: {
			show: {
				resource: ['x'],
				operation: ['trends'],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		options: [
			{
				displayName: 'Maximum Pages',
				name: 'maxPages',
				type: 'number',
				typeOptions: {
					minValue: 1,
				},
				default: 10,
				description: 'Stop after this many pages, to keep control of your credits',
			},
			{
				displayName: 'Sort',
				name: 'sort',
				type: 'options',
				options: [
					{
						name: 'Latest',
						value: 'latest',
					},
					{
						name: 'Top',
						value: 'top',
					},
				],
				default: 'top',
				description: "The order. Without it you get the platform's own choice.",
			},
		],
		displayOptions: {
			show: {
				resource: ['x'],
				operation: ['search'],
			},
		},
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['youtube'],
			},
		},
		options: [
			{
				name: 'Get Channel Details',
				value: 'profile',
				action: 'Get channel details',
				description: 'Subscribers, number of videos, description and links. 1 credit.',
			},
			{
				name: 'Get Comments on a Video',
				value: 'comments',
				action: 'Get comments on video',
				description: 'Text, author, likes and time. 1 credit per page.',
			},
			{
				name: 'Get Community Posts',
				value: 'communityPosts',
				action: 'Get community posts',
				description: 'Text posts, polls and pictures. 1 credit per page.',
			},
			{
				name: 'Get Latest Shorts',
				value: 'shorts',
				action: 'Get latest shorts',
				description: 'Views and titles of recent Shorts. 1 credit per page.',
			},
			{
				name: 'Get Latest Videos',
				value: 'posts',
				action: 'Get latest videos',
				description: 'Titles, views, likes and length. 1 credit per page.',
			},
			{
				name: 'Get Livestreams',
				value: 'lives',
				action: 'Get livestreams',
				description: 'Past and current streams with start times. 1 credit per page.',
			},
			{
				name: 'Get Playlist',
				value: 'playlist',
				action: 'Get playlist',
				description: 'Title, owner and number of videos. 1 credit.',
			},
			{
				name: 'Get Profile with Statistics',
				value: 'profileStats',
				action: 'Get profile with statistics',
				description: 'Profile, engagement rate, typical views, posts per week and best post. 2 credits.',
			},
			{
				name: 'Get Related Videos',
				value: 'related',
				action: 'Get related videos',
				description: 'What YouTube suggests next. 1 credit.',
			},
			{
				name: 'Get Replies to a Comment',
				value: 'commentReplies',
				action: 'Get replies to comment',
				description: 'The conversation under one comment. 1 credit per page.',
			},
			{
				name: 'Get Search Suggestions',
				value: 'suggestions',
				action: 'Get search suggestions',
				description: 'What YouTube suggests while people type. 1 credit.',
			},
			{
				name: 'Get Sponsors of a Video',
				value: 'sponsors',
				action: 'Get sponsors of video',
				description: 'Brands named as sponsor, with the words that say so. 2 credits.',
			},
			{
				name: 'Get Transcript of a Video',
				value: 'transcript',
				action: 'Get transcript of video',
				description: 'The spoken words, with timestamps. 1 credit.',
			},
			{
				name: 'Get Trending Shorts',
				value: 'trendingShorts',
				action: 'Get trending shorts',
				description: 'Shorts that are taking off right now. 2 credits.',
			},
			{
				name: 'Get Video',
				value: 'post',
				action: 'Get video',
				description: 'Everything about a single link. 1 credit.',
			},
			{
				name: 'Get Videos in a Playlist',
				value: 'playlistItems',
				action: 'Get videos in playlist',
				description: 'Every video, in order. 1 credit per page.',
			},
			{
				name: 'Get Videos with a Hashtag',
				value: 'hashtag',
				action: 'Get videos with hashtag',
				description: 'What is posted under a tag. 1 credit per page.',
			},
			{
				name: 'Search Videos',
				value: 'search',
				action: 'Search videos',
				description: 'Videos matching any words. 1 credit per page.',
			},
		],
		default: 'posts',
	},
	{
		displayName: 'Username',
		name: 'username',
		type: 'string',
		default: '',
		placeholder: 'e.g. NASA',
		description: 'The account name, with or without @',
		required: true,
		displayOptions: {
			show: {
				resource: ['youtube'],
				operation: ['profile', 'communityPosts', 'shorts', 'posts', 'lives', 'profileStats'],
			},
		},
	},
	{
		displayName: 'Video URL',
		name: 'url',
		type: 'string',
		default: '',
		placeholder: 'e.g. https://www.youtube.com/watch?v=dQw4w9WgXcQ',
		description: 'The link to it, copied from the address bar or the share button',
		required: true,
		displayOptions: {
			show: {
				resource: ['youtube'],
				operation: ['comments', 'related', 'commentReplies', 'sponsors', 'transcript', 'post'],
			},
		},
	},
	{
		displayName: 'Playlist URL',
		name: 'url',
		type: 'string',
		default: '',
		placeholder: 'e.g. https://www.youtube.com/playlist?list=PLF98rxtslw6s',
		description: 'The link to it, copied from the address bar or the share button',
		required: true,
		displayOptions: {
			show: {
				resource: ['youtube'],
				operation: ['playlist', 'playlistItems'],
			},
		},
	},
	{
		displayName: 'Comment ID',
		name: 'commentId',
		type: 'string',
		default: '',
		placeholder: 'e.g. UgwW_cL1iucaVqoLCZV4AaABAg',
		description: "The 'platform_comment_id' of the comment",
		required: true,
		displayOptions: {
			show: {
				resource: ['youtube'],
				operation: ['commentReplies'],
			},
		},
	},
	{
		displayName: 'Search Term',
		name: 'query',
		type: 'string',
		default: '',
		placeholder: 'e.g. running',
		description: 'One or more words to look for',
		required: true,
		displayOptions: {
			show: {
				resource: ['youtube'],
				operation: ['suggestions', 'search'],
			},
		},
	},
	{
		displayName: 'Hashtag',
		name: 'hashtag',
		type: 'string',
		default: '',
		placeholder: 'e.g. running',
		description: 'The tag, without #',
		required: true,
		displayOptions: {
			show: {
				resource: ['youtube'],
				operation: ['hashtag'],
			},
		},
	},
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: ['youtube'],
				operation: [
					'comments',
					'communityPosts',
					'shorts',
					'posts',
					'lives',
					'commentReplies',
					'playlistItems',
					'hashtag',
					'search',
				],
			},
		},
	},
	{
		displayName: "Every page costs credits. A big account or a popular post can have thousands of pages, so set 'Maximum Pages' in the options below.",
		name: 'pagesNotice',
		type: 'notice',
		default: '',
		displayOptions: {
			show: {
				resource: ['youtube'],
				operation: [
					'comments',
					'communityPosts',
					'shorts',
					'posts',
					'lives',
					'commentReplies',
					'playlistItems',
					'hashtag',
					'search',
				],
				returnAll: [true],
			},
		},
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: {
			minValue: 1,
		},
		default: 50,
		description: 'Max number of results to return',
		displayOptions: {
			show: {
				resource: ['youtube'],
				operation: [
					'comments',
					'communityPosts',
					'shorts',
					'posts',
					'lives',
					'commentReplies',
					'playlistItems',
					'hashtag',
					'search',
				],
				returnAll: [false],
			},
		},
	},
	{
		displayName: 'Simplify',
		name: 'simplify',
		type: 'boolean',
		default: true,
		description: 'Whether to return a simplified version of the response instead of the raw data',
		displayOptions: {
			show: {
				resource: ['youtube'],
				operation: [
					'profile',
					'comments',
					'communityPosts',
					'shorts',
					'posts',
					'lives',
					'profileStats',
					'related',
					'commentReplies',
					'trendingShorts',
					'post',
					'playlistItems',
					'hashtag',
					'search',
				],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		options: [
			{
				displayName: 'Maximum Pages',
				name: 'maxPages',
				type: 'number',
				typeOptions: {
					minValue: 1,
				},
				default: 10,
				description: 'Stop after this many pages, to keep control of your credits',
			},
		],
		displayOptions: {
			show: {
				resource: ['youtube'],
				operation: [
					'comments',
					'communityPosts',
					'shorts',
					'posts',
					'lives',
					'commentReplies',
					'playlistItems',
					'hashtag',
					'search',
				],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		options: [
			{
				displayName: 'Language Code',
				name: 'language',
				type: 'string',
				default: '',
				placeholder: 'e.g. en',
				description: 'Two letters, such as en or de. Without it you get the spoken language.',
			},
		],
		displayOptions: {
			show: {
				resource: ['youtube'],
				operation: ['transcript'],
			},
		},
	},
];
