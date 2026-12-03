import { create } from 'axios';
import { env } from '@/shared/config/env';

export const api = create({
	baseURL: env.EXPO_PUBLIC_API_URL,
	withCredentials: true,
	headers: {
		'Content-Type': 'application/json',
	},
});
