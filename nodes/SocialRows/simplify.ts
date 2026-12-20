import type { IDataObject } from 'n8n-workflow';

/** The first field tells what kind of record it is, the list says what is kept. */
const KINDS: Array<[string, string[]]> = [
	[
		'platform_comment_id',
		[
			'username',
			'text',
			'published_at',
			'like_count',
			'reply_count',
			'comment_url',
			'platform_comment_id',
			'platform_content_id',
			'parent_comment_id',
			'replies_token',
		],
	],
	[
		'ad_id',
		[
			'page_name',
			'title',
			'body',
			'call_to_action',
			'destination_url',
			'display_format',
			'started_at',
			'ended_at',
			'snapshot_url',
			'ad_id',
		],
	],
	[
		'product_id',
		[
			'title',
			'price',
			'old_price',
			'currency',
			'rating',
			'review_count',
			'sold_count',
			'shop_name',
			'product_url',
			'product_id',
		],
	],
	[
		'engagement_rate',
		[
			'username',
			'display_name',
			'follower_count',
			'engagement_rate',
			'typical_views',
			'typical_likes',
			'typical_comments',
			'posts_per_week',
			'best_post',
			'profile_url',
		],
	],
	[
		'platform_content_id',
		[
			'content_url',
			'username',
			'caption',
			'published_at',
			'view_count',
			'like_count',
			'comment_count',
			'share_count',
			'media_type',
			'platform_content_id',
		],
	],
	[
		'platform_user_id',
		[
			'username',
			'display_name',
			'biography',
			'follower_count',
			'following_count',
			'post_count',
			'verified',
			'website',
			'profile_url',
			'platform_user_id',
		],
	],
	[
		'platform_company_id',
		[
			'name',
			'tagline',
			'description',
			'industry',
			'employee_count',
			'follower_count',
			'headquarters',
			'website',
			'company_url',
			'platform_company_id',
		],
	],
	[
		'platform_community_id',
		[
			'name',
			'title',
			'description',
			'member_count',
			'created_at',
			'is_nsfw',
			'community_url',
			'platform_community_id',
		],
	],
	[
		'job_id',
		[
			'title',
			'company_name',
			'location',
			'published_on',
			'employment_type',
			'seniority',
			'description',
			'job_url',
			'job_id',
		],
	],
	[
		'event_id',
		[
			'name',
			'start_time',
			'place_name',
			'city',
			'host_name',
			'is_online',
			'interested_count',
			'going_count',
			'event_url',
			'event_id',
		],
	],
	[
		'listing_id',
		[
			'title',
			'price',
			'old_price',
			'currency',
			'location',
			'published_at',
			'is_sold',
			'thumbnail_url',
			'listing_url',
			'listing_id',
		],
	],
];

/** Lists inside a record that are the reason for the request, such as the replies to a post. */
const INSIDE = ['replies', 'top_comments'];

export function simplify(row: IDataObject, withPlatform = false): IDataObject {
	const kind = KINDS.find(([key]) => key in row);
	if (!kind) return row;
	const out: IDataObject = withPlatform ? { platform: row.platform } : {};
	for (const field of kind[1]) {
		if (field in row) out[field] = row[field];
	}
	for (const field of INSIDE) {
		if (Array.isArray(row[field])) {
			out[field] = (row[field] as IDataObject[]).map((x) => simplify(x));
		}
	}
	return out;
}
