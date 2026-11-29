import { useState } from 'react';
import {
	ActivityIndicator,
	StyleSheet,
	Text,
	useWindowDimensions,
	View,
} from 'react-native';
import { Carousel } from 'react-native-reanimated-carousel';

import { useNowPlayingMovies } from '@/entities/movie';
import { FONT_FAMILY } from '@/shared/config/fonts';
import { Colors, FontWeights } from '@/shared/config/theme';
import { Pagination } from '@/shared/ui/pagination';

import { FeaturedCard } from './featured-card';

const FEATURED_COUNT = 3;
const SIDE_INSET = 40;
const CARD_GAP = 12;
const CARD_ASPECT_RATIO = 295 / 154;
const ADJACENT_SCALE = 0.85;

export function FeaturedCarousel() {
	const { width } = useWindowDimensions();
	const [activeIndex, setActiveIndex] = useState(0);
	const { data, isPending, isError } = useNowPlayingMovies();

	const cardWidth = width - SIDE_INSET * 2;
	const cardHeight = cardWidth / CARD_ASPECT_RATIO;

	const neighbourOffset =
		width - (cardWidth * (1 + ADJACENT_SCALE)) / 2 - CARD_GAP;
	const movies = data?.movies.slice(0, FEATURED_COUNT) ?? [];

	if (isPending) {
		return (
			<View style={[styles.placeholder, { height: cardHeight }]}>
				<ActivityIndicator color={Colors.primary.blue} />
			</View>
		);
	}

	if (isError && movies.length === 0) {
		return (
			<View style={[styles.placeholder, { height: cardHeight }]}>
				<Text style={styles.message}>Couldn’t load movies.</Text>
			</View>
		);
	}

	return (
		<View style={styles.container}>
			<Carousel
				loop
				autoplay
				data={movies}
				keyExtractor={movie => String(movie.id)}
				renderItem={({ item }) => (
					<View style={styles.page}>
						<FeaturedCard movie={item} width={cardWidth} height={cardHeight} />
					</View>
				)}
				style={{ width, height: cardHeight }}
				layout={{
					type: 'parallax',
					scale: 1,
					adjacentScale: ADJACENT_SCALE,
					offset: neighbourOffset,
				}}
				onSnapToItem={setActiveIndex}
				onConfigurePanGesture={gesture => gesture.activeOffsetX([-10, 10])}
			/>
			<View style={styles.pagination}>
				<Pagination count={movies.length} activeIndex={activeIndex} />
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		gap: 16,
	},
	page: {
		flex: 1,
		alignItems: 'center',
	},
	pagination: {
		alignItems: 'center',
	},
	placeholder: {
		alignItems: 'center',
		justifyContent: 'center',
		marginHorizontal: SIDE_INSET,
		borderRadius: 16,
		backgroundColor: Colors.primary.soft,
	},
	message: {
		fontFamily: FONT_FAMILY,
		fontWeight: FontWeights.medium,
		fontSize: 14,
		color: Colors.text.grey,
	},
});
