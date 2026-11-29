import { useQuery } from '@tanstack/react-query';

import { nowPlayingMoviesQuery } from '../api/movie-queries';

export function useNowPlayingMovies(page?: number) {
	return useQuery(nowPlayingMoviesQuery(page));
}
