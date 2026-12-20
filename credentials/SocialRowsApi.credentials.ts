import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class SocialRowsApi implements ICredentialType {
	name = 'socialRowsApi';

	displayName = 'SocialRows API';

	icon: Icon = { light: 'file:../icons/socialrows.svg', dark: 'file:../icons/socialrows.dark.svg' };

	documentationUrl = 'https://socialrows.com/docs';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description:
				'Get a free key at <a href="https://socialrows.com/dashboard/api-keys">socialrows.com</a>. The first 100 requests are free, no card needed.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'X-API-Key': '={{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.socialrows.com/v1',
			url: '/credits',
		},
	};
}
