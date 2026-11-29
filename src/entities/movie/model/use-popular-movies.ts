import { useQuery } from '@tanstack/react-query';

import { popularMoviesQuery } from '../api/movie-queries';

export function usePopularMovies(genreId: number | null) {
	return useQuery(popularMoviesQuery(genreId));
}
