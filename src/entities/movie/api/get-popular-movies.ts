import { api } from '@/shared/api';

import { type MoviePage, moviePageSchema } from '../schema/movie';

export async function getPopularMovies(
	genreId: number | null,
	signal: AbortSignal,
): Promise<MoviePage> {
	const response = await api.get<unknown>('discover/movie', {
		params: {
			sort_by: 'popularity.desc',
			with_genres: genreId ?? undefined,
		},
		signal,
	});

	return moviePageSchema.parse(response.data);
}
