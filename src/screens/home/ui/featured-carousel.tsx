import { useCallback, useState } from 'react';
import {
	ActivityIndicator,
	StyleSheet,
	Text,
	useWindowDimensions,
	View,
} from 'react-native';
import {
	Carousel,
	type CarouselRenderItem,
} from 'react-native-reanimated-carousel';

import { type Movie, useNowPlayingMovies } from '@/entities/movie';
import { colors, FONT_FAMILY, fontWeights, radius } from '@/shared/theme';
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

	const renderItem = useCallback<CarouselRenderItem<Movie>>(
		({ item }) => (
			<View style={styles.page}>
				<FeaturedCard movie={item} width={cardWidth} height={cardHeight} />
			</View>
		),
		[cardWidth, cardHeight],
	);

	if (isPending) {
		return (
			<View style={[styles.placeholder, { height: cardHeight }]}>
				<ActivityIndicator color={colors.blueAccent} />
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
				renderItem={renderItem}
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
		borderRadius: radius.lg,
		backgroundColor: colors.soft,
	},
	message: {
		fontFamily: FONT_FAMILY,
		fontWeight: fontWeights.medium,
		fontSize: 14,
		color: colors.gray,
	},
});
