import { useQuery } from '@tanstack/react-query';

import { getCurrentUser } from '@/features/auth/api/current-user';

const CURRENT_USER_STALE_TIME_MS = 5 * 60 * 1000;

export const currentUserKey = ['auth', 'me'];

export function useCurrentUser() {
	return useQuery({
		queryKey: currentUserKey,
		queryFn: ({ signal }) => getCurrentUser(signal),
		staleTime: CURRENT_USER_STALE_TIME_MS,
	});
}
