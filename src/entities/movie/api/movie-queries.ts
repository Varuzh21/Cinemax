import { queryOptions } from '@tanstack/react-query';

import type { TrendingTimeWindow } from '../schema/movie';
import { getMovieGenres } from './get-movie-genres';
import { getNowPlayingMovies } from './get-now-playing-movies';
import { getPopularMovies } from './get-popular-movies';
import { getTrendingMovies } from './get-trending-movies';

const FIRST_PAGE = 1;
const MOVIE_LIST_STALE_TIME_MS = 10 * 60 * 1000;
const GENRES_STALE_TIME_MS = 24 * 60 * 60 * 1000;

export const movieKeys = {
	all: ['movies'],
	nowPlaying: (page: number) => ['movies', 'now-playing', page],
	trending: (timeWindow: TrendingTimeWindow) => [
		'movies',
		'trending',
		timeWindow,
	],
	popular: (genreId: number | null) => ['movies', 'popular', genreId ?? 'all'],
	genres: () => ['movies', 'genres'],
};

export function nowPlayingMoviesQuery(page = FIRST_PAGE) {
	return queryOptions({
		queryKey: movieKeys.nowPlaying(page),
		queryFn: ({ signal }) => getNowPlayingMovies(page, signal),
		staleTime: MOVIE_LIST_STALE_TIME_MS,
	});
}

export function trendingMoviesQuery(timeWindow: TrendingTimeWindow = 'day') {
	return queryOptions({
		queryKey: movieKeys.trending(timeWindow),
		queryFn: ({ signal }) => getTrendingMovies(timeWindow, signal),
		staleTime: MOVIE_LIST_STALE_TIME_MS,
	});
}

export function popularMoviesQuery(genreId: number | null) {
	return queryOptions({
		queryKey: movieKeys.popular(genreId),
		queryFn: ({ signal }) => getPopularMovies(genreId, signal),
		staleTime: MOVIE_LIST_STALE_TIME_MS,
	});
}

export function movieGenresQuery() {
	return queryOptions({
		queryKey: movieKeys.genres(),
		queryFn: ({ signal }) => getMovieGenres(signal),
		staleTime: GENRES_STALE_TIME_MS,
	});
}
