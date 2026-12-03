import { useMutation } from '@tanstack/react-query';

import { useSession } from '@/entities/session';

import { login } from '@/features/auth/api/login';
import { getErrorMessage } from '../lib/get-error-message';

export function useSignIn() {
	const { signIn: startSession } = useSession();

	const mutation = useMutation({
		mutationFn: login,
		onSuccess: tokens => startSession(tokens),
	});

	return {
		signIn: mutation.mutate,
		isPending: mutation.isPending,
		serverError: getErrorMessage(mutation.error),
	};
}
