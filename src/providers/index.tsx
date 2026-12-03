import type { PropsWithChildren } from 'react';

import { SessionProvider } from '@/entities/session';
import { TanstackQueryProvider } from '@/providers/tanstack-query';

export function AppProviders({ children }: PropsWithChildren) {
	return (
		<TanstackQueryProvider>
			<SessionProvider>{children}</SessionProvider>
		</TanstackQueryProvider>
	);
}
