import { FlashList } from '@shopify/flash-list';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import {
	MoviePosterCard,
	useMovieGenres,
	usePopularMovies,
} from '@/entities/movie';
import { FONT_FAMILY } from '@/shared/config/fonts';
import { Colors, FontWeights } from '@/shared/config/theme';

import { CardSeparator } from './card-separator';

const LIST_MIN_HEIGHT = 231;

type PopularMoviesProps = {
	genreId: number | null;
};

export function PopularMovies({ genreId }: PopularMoviesProps) {
	const { data, isPending, isError } = usePopularMovies(genreId);
	const { data: genres = [] } = useMovieGenres();

	const genreNames = new Map(genres.map(genre => [genre.id, genre.name]));
	const movies = data?.movies ?? [];

	if (isPending) {
		return (
			<View style={styles.state}>
				<ActivityIndicator color={Colors.primary.blue} />
			</View>
		);
	}

	if (isError && movies.length === 0) {
		return (
			<View style={styles.state}>
				<Text style={styles.message}>Couldn’t load movies.</Text>
			</View>
		);
	}

	if (movies.length === 0) {
		return (
			<View style={styles.state}>
				<Text style={styles.message}>No movies in this category yet.</Text>
			</View>
		);
	}

	return (
		<FlashList
			horizontal
			data={movies}
			keyExtractor={movie => String(movie.id)}
			renderItem={({ item }) => {
				const firstGenreId = item.genreIds[0];
				const genreName =
					firstGenreId === undefined
						? null
						: (genreNames.get(firstGenreId) ?? null);

				return <MoviePosterCard movie={item} genreName={genreName} />;
			}}
			ItemSeparatorComponent={CardSeparator}
			showsHorizontalScrollIndicator={false}
			contentContainerStyle={styles.list}
		/>
	);
}

const styles = StyleSheet.create({
	list: {
		paddingHorizontal: 24,
	},
	state: {
		alignItems: 'center',
		justifyContent: 'center',
		minHeight: LIST_MIN_HEIGHT,
	},
	message: {
		fontFamily: FONT_FAMILY,
		fontWeight: FontWeights.medium,
		fontSize: 14,
		color: Colors.text.grey,
	},
});
