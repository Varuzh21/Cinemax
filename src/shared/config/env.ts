import { z } from 'zod';

const envSchema = z.object({
	EXPO_PUBLIC_API_URL: z.url(),
	EXPO_PUBLIC_APP_ENV: z
		.enum(['development', 'production'])
		.default(__DEV__ ? 'development' : 'production'),
});

export const env = envSchema.parse({
	EXPO_PUBLIC_API_URL: process.env.EXPO_PUBLIC_API_URL,
	EXPO_PUBLIC_APP_ENV: process.env.EXPO_PUBLIC_APP_ENV,
});
