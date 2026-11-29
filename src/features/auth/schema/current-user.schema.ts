import { z } from 'zod';

// DummyJSON's /auth/me returns many more fields; only the ones shown are kept.
export const currentUserSchema = z
	.object({
		id: z.number(),
		firstName: z.string(),
		image: z.string().nullish(),
	})
	.transform(user => ({
		id: user.id,
		firstName: user.firstName,
		avatarUrl: user.image ?? null,
	}));

export type CurrentUser = z.infer<typeof currentUserSchema>;
