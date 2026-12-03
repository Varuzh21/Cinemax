import { create, type InternalAxiosRequestConfig, isAxiosError } from 'axios';
import {
	type AuthTokens,
	authTokensSchema,
	clearTokens,
	getAccessToken,
	getRefreshToken,
	saveTokens,
} from '@/shared/lib/auth-tokens';

import {
	type CurrentUser,
	currentUserSchema,
} from '../schema/current-user.schema';
import type { SignInValues } from '../schema/sign-in.schema';

const api = create({
	baseURL: 'https://dummyjson.com/',
	withCredentials: true,
	headers: {
		'Content-Type': 'application/json',
	},
});

api.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
	const accessToken = await getAccessToken();

	if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;

	return config;
});

api.interceptors.response.use(
	response => response,
	async (error: unknown) => {
		if (!isAxiosError(error) || error.response?.status !== 401) {
			throw error;
		}

		const originalRequest = error.config;

		if (!originalRequest || originalRequest.isRetry) {
			throw error;
		}

		const refreshToken = await getRefreshToken();

		if (!refreshToken) {
			throw error;
		}

		try {
			const { data } = await api.post(
				'/auth/refresh',
				{ refreshToken },
				{ isRetry: true },
			);

			await saveTokens(authTokensSchema.parse(data));
		} catch (refreshError) {
			await clearTokens();
			throw refreshError;
		}

		return api.request({ ...originalRequest, isRetry: true });
	},
);

export async function login(credentials: SignInValues): Promise<AuthTokens> {
	const { data } = await api.post<unknown>('/auth/login', credentials);

	return authTokensSchema.parse(data);
}

export async function getCurrentUser(
	signal: AbortSignal,
): Promise<CurrentUser> {
	const { data } = await api.get<unknown>('/auth/me', { signal });

	return currentUserSchema.parse(data);
}
