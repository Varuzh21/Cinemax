import type { CurrentUser } from '@/features/auth';
import { api } from '@/features/auth/api/index';
import { currentUserSchema } from '@/features/auth/schema/current-user.schema';

export async function getCurrentUser(
	signal: AbortSignal,
): Promise<CurrentUser> {
	const { data } = await api.get<unknown>('/auth/me', { signal });

	return currentUserSchema.parse(data);
}
