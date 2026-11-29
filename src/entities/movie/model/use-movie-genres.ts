import { useQuery } from '@tanstack/react-query';

import { movieGenresQuery } from '../api/movie-queries';

export function useMovieGenres() {
	return useQuery(movieGenresQuery());
}
