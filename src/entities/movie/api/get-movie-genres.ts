import { api } from '@/shared/api';

import { type Genre, genreListSchema } from '../schema/genre';

export async function getMovieGenres(signal: AbortSignal): Promise<Genre[]> {
	const response = await api.get<unknown>('genre/movie/list', { signal });

	return genreListSchema.parse(response.data);
}
