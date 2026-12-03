import {
	createContext,
	type PropsWithChildren,
	useCallback,
	useMemo,
	useState,
} from 'react';

import { queryClient } from '@/shared/api';

import {
	type AuthTokens,
	clearTokens,
	getAccessTokenSync,
	saveTokens,
} from '@/shared/lib/auth-tokens';

type SessionContextValue = {
	isSignedIn: boolean;
	signIn: (payload: AuthTokens) => Promise<void>;
	signOut: () => Promise<void>;
};

export const SessionContext = createContext<SessionContextValue | null>(null);

function hasStoredAccessToken() {
	return getAccessTokenSync() !== null;
}

export function SessionProvider({ children }: PropsWithChildren) {
	const [isSignedIn, setIsSignedIn] = useState(hasStoredAccessToken);

	const signIn = useCallback(async (tokens: AuthTokens) => {
		await saveTokens(tokens);
		setIsSignedIn(true);
	}, []);

	const signOut = useCallback(async () => {
		await clearTokens();
		queryClient.clear();
		setIsSignedIn(false);
	}, []);

	const value = useMemo<SessionContextValue>(
		() => ({ isSignedIn, signIn, signOut }),
		[isSignedIn, signIn, signOut],
	);

	return <SessionContext value={value}>{children}</SessionContext>;
}
