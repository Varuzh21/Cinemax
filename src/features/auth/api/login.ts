import { api } from '@/features/auth/api/index';
import type { SignInValues } from '@/features/auth/schema/sign-in.schema';
import { type AuthTokens, authTokensSchema } from '@/shared/lib/auth-tokens';

export async function login(credentials: SignInValues): Promise<AuthTokens> {
	const { data } = await api.post<unknown>('/auth/login', credentials);

	return authTokensSchema.parse(data);
}
