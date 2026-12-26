# @socialrows/n8n-nodes-socialrows

This is an n8n community node by [SocialRows](https://socialrows.com). It brings live public data from Instagram, TikTok, YouTube, X (Twitter), Facebook, Reddit, Threads, Bluesky and LinkedIn into your n8n workflows: posts, comments, profiles, followers, transcripts, search results and ads.

You need no account or app on these platforms, only a free SocialRows key.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/n8n-community-license/) workflow automation platform.

[Installation](#installation) · [Credentials](#credentials) · [Operations](#operations) · [Trigger](#trigger) · [Example workflows](#example-workflows) · [Costs](#costs) · [Compatibility](#compatibility) · [Resources](#resources)

## Installation

In n8n, open **Settings > Community Nodes > Install** and enter `@socialrows/n8n-nodes-socialrows`. More ways are in n8n's [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/).

## Credentials

1. Create a free account on [socialrows.com](https://socialrows.com/login). You need no card.
2. Open [API keys](https://socialrows.com/dashboard/api-keys) and copy your key.
3. In n8n, add a **SocialRows API** credential and paste the key. n8n tests it right away, and the test is free.

## Operations

Choose a platform, then what you want to get.

<!-- actions -->
- **All Platforms**: find a name everywhere, search everywhere
- **Bluesky**: followers, following, latest posts, people who liked a post, people who reposted, post with replies, profile, profile with statistics, quotes of a post, search accounts, search posts
- **Facebook**: ad, ads of a company, comments on a post, events, find advertisers, latest posts, latest reels, page details, photos, post, posts in a public group, profile with statistics, replies to a comment, search ads, search events, search Marketplace, transcript of a video, transcript of a video ad
- **Instagram**: comments on a post, followers, following, highlight items, highlights, latest posts, latest reels, live stories, people who liked a post, post or reel, posts from a place, posts with a hashtag, profile, profile with statistics, reels with a sound, replies to a comment, search accounts, search places, similar accounts, tagged posts, transcript of a reel, trending reels
- **LinkedIn**: ad, company details, company posts, job, post, profile, search ads, search jobs, search posts
- **Reddit**: comments of a user, comments on a post, popular posts, post, posts in a subreddit, posts of a user, search posts, search subreddits, search users, subreddit, topic with top comments, user profile
- **Threads**: latest posts, post, posts with a tag, profile, profile with statistics, replies of an account, search accounts, search posts
- **TikTok**: ad, ads of a company, comments on a video, followers, following, latest videos, playlists, popular hashtags, products of a shop, profile, profile with statistics, replies to a comment, search accounts, search ads, search hashtags, search shop products, search suggestions, search videos, transcript of a video, trending videos, video, videos with a hashtag, videos with a sound
- **X (Twitter)**: followers, following, latest posts, people who reposted, post, profile, profile with statistics, quotes of a post, replies to a post, search accounts, search posts, transcript of a video, trends
- **YouTube**: channel details, comments on a video, community posts, latest Shorts, latest videos, livestreams, playlist, profile with statistics, related videos, replies to a comment, search suggestions, search videos, sponsors of a video, transcript of a video, trending Shorts, video, videos in a playlist, videos with a hashtag
<!-- /actions -->
- **Account**: credits left

Lists have **Return All** and **Limit**. **Simplify** keeps the most useful fields, switch it off to get all of them, such as media links, hashtags and sounds. Fields have the same names on every platform, so a workflow for Instagram posts also works for TikTok videos.

You can also give the node to an AI agent in n8n as a tool.

## Trigger

**SocialRows Trigger** starts a workflow when there is something new:

- **New Post by Account** on all nine platforms
- **New Post with Search Term** on X, Reddit, Threads and Bluesky, for example your brand name
- **New Post in Subreddit**

The first check after you activate the workflow only remembers what is already there. From then on you get every new post once.

A check loads one page of posts. If all of them are new, it loads more pages until it reaches posts it already knows, at most 5 per check. Threads, LinkedIn and search on Bluesky only have one page. If a check may have missed posts, the first post it returns has a `notice` that says so. For busy subreddits and common words, check more often.

## Example workflows

**Tell the team when somebody mentions your brand**
SocialRows Trigger (New Post with Search Term, Reddit, your brand) > Slack (Send a message with `{{ $json.caption }}` and `{{ $json.content_url }}`)

**Collect the comments of your last posts in a spreadsheet**
Schedule Trigger > SocialRows (Instagram, Get Latest Posts) > SocialRows (Instagram, Get Comments on a Post, Post URL `{{ $json.content_url }}`) > Google Sheets (Append Row)

**Summarize new videos of a channel**
SocialRows Trigger (New Post by Account, YouTube) > SocialRows (YouTube, Get Transcript of a Video, Video URL `{{ $json.content_url }}`) > AI node (summarize `{{ $json.text }}`)

## Costs

The first 100 credits are free. After that you buy credits once, they never expire. Most operations cost 1 or 2 credits per page of results, and the number is shown next to each operation. Failed and empty requests are free. See [pricing](https://socialrows.com/pricing).

**Return All** can load thousands of pages for a big account. Set **Maximum Pages** in the options to keep control.

Every page the trigger loads costs credits too: 1 per page, or 2 for search on X. Most checks need one page, busy topics up to 5.

## Compatibility

Needs n8n 1.60 or newer. Tested with n8n 2.50.

## Resources

- [SocialRows docs](https://socialrows.com/docs) with every field and error
- [Guides](https://socialrows.com/guides)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
- Questions: hello@socialrows.com or an [issue](https://github.com/socialrows/n8n-nodes-socialrows/issues)

SocialRows reads public data only and isn't affiliated with the platforms or with n8n. Posts and comments are personal data, so keep only what you need and follow the laws that apply to you.

## License

[MIT](LICENSE)
