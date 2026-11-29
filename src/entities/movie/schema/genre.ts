import { z } from 'zod';

export const genreSchema = z.object({
	id: z.number(),
	name: z.string(),
});

export const genreListSchema = z
	.object({ genres: z.array(genreSchema) })
	.transform(response => response.genres);

export type Genre = z.infer<typeof genreSchema>;
