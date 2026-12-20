import type {
	IDataObject,
	IExecuteFunctions,
	IHttpRequestMethods,
	IPollFunctions,
	JsonObject,
} from 'n8n-workflow';
import { NodeApiError, sleep } from 'n8n-workflow';

const BASE = 'https://api.socialrows.com/v1/';

export interface Page {
	data: IDataObject[];
	next_cursor: string | null;
	credits_used: number;
}

interface Answer {
	statusCode: number;
	headers: IDataObject;
	body: IDataObject;
}

const ADVICE: Record<number, string> = {
	400: 'Check the fields of this node.',
	401: "Open the credential and paste a key from https://socialrows.com/dashboard/api-keys into 'API Key'.",
	402: 'Get more credits at https://socialrows.com/dashboard/credits. Credits never expire.',
	404: "Check the spelling. Private accounts and deleted posts can't be read. This request was free.",
	429: 'Run fewer executions at the same time.',
	503: "Try again in a minute, or switch on 'Retry On Fail' in the settings of this node. This request was free.",
};

/** One request. A platform that is busy gets a second chance after a short wait. */
export async function request(
	this: IExecuteFunctions | IPollFunctions,
	path: string,
	qs: IDataObject = {},
	itemIndex = 0,
): Promise<IDataObject> {
	for (let attempt = 0; ; attempt++) {
		const answer = (await this.helpers.httpRequestWithAuthentication.call(this, 'socialRowsApi', {
			method: 'GET' as IHttpRequestMethods,
			url: BASE + path,
			qs,
			json: true,
			timeout: 120_000,
			returnFullResponse: true,
			ignoreHttpStatusErrors: true,
		})) as Answer;
		const status = answer.statusCode;
		if (status === 200) return answer.body;
		if (attempt === 0 && (status === 429 || status === 503)) {
			const wait = Number(answer.headers?.['retry-after']) || 5;
			await sleep(Math.min(wait, 30) * 1000);
			continue;
		}
		const said = (answer.body?.error as IDataObject | undefined)?.message as string | undefined;
		throw new NodeApiError(this.getNode(), (answer.body ?? {}) as JsonObject, {
			message: said ?? `SocialRows answered with status ${status}`,
			description: ADVICE[status] ?? 'Try again in a minute. This request was free.',
			httpCode: String(status),
			itemIndex,
		});
	}
}

export interface Limits {
	results: number;
	pages: number;
}

/**
 * Results from as many pages as needed. If a later page doesn't come, the results loaded so far are kept,
 * because they were paid for, and `stopped` says why there aren't more.
 */
export async function collect(
	this: IExecuteFunctions,
	path: string,
	qs: IDataObject,
	limits: Limits,
	itemIndex: number,
): Promise<{ rows: IDataObject[]; stopped?: string }> {
	const rows: IDataObject[] = [];
	let cursor: string | null = null;
	for (let page = 0; page < limits.pages && rows.length < limits.results; page++) {
		let answer: Page;
		try {
			answer = (await request.call(
				this,
				path,
				cursor ? { ...qs, cursor } : qs,
				itemIndex,
			)) as unknown as Page;
		} catch (error) {
			if (!rows.length) {
				throw new NodeApiError(this.getNode(), error as JsonObject, { itemIndex });
			}
			return { rows, stopped: (error as Error).message };
		}
		rows.push(...answer.data);
		if (!answer.next_cursor || answer.next_cursor === cursor) break;
		cursor = answer.next_cursor;
	}
	return { rows: rows.slice(0, limits.results) };
}
