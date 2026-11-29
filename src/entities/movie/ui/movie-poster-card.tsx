import { BlurTargetView, BlurView } from 'expo-blur';
import { Image } from 'expo-image';
import { type ComponentRef, useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { FONT_FAMILY } from '@/shared/config/fonts';
import { Colors, FontWeights } from '@/shared/config/theme';
import { Star } from '@/shared/icon';
import { getImageUrl } from '../lib/get-image-url';
import type { Movie } from '../schema/movie';

const CARD_WIDTH = 135;
const POSTER_HEIGHT = 178;
const STAR_SIZE = 16;

const BADGE_TINT = 'rgba(37, 40, 54, 0.32)';
const BADGE_BLUR_INTENSITY = 80;

type MoviePosterCardProps = {
	movie: Movie;
	genreName: string | null;
};

export function MoviePosterCard({ movie, genreName }: MoviePosterCardProps) {
	const posterRef = useRef<ComponentRef<typeof View>>(null);

	return (
		<View style={styles.card}>
			<BlurTargetView ref={posterRef}>
				<Image
					source={getImageUrl(movie.posterPath, 'w342')}
					style={styles.poster}
					contentFit='cover'
					recyclingKey={String(movie.id)}
					accessible={false}
				/>
			</BlurTargetView>

			<BlurView
				blurTarget={posterRef}
				blurMethod='dimezisBlurViewSdk31Plus'
				intensity={BADGE_BLUR_INTENSITY}
				tint='systemUltraThinMaterialDark'
				style={styles.badge}
			>
				<Star size={STAR_SIZE} color={Colors.secondary.orange} />
				<Text style={styles.rating}>{movie.voteAverage.toFixed(1)}</Text>
			</BlurView>

			<View style={styles.info}>
				<Text style={styles.title} numberOfLines={1}>
					{movie.title}
				</Text>
				{genreName && <Text style={styles.genre}>{genreName}</Text>}
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	card: {
		width: CARD_WIDTH,
		overflow: 'hidden',
		borderRadius: 12,
		backgroundColor: Colors.primary.soft,
	},
	poster: {
		width: CARD_WIDTH,
		height: POSTER_HEIGHT,
	},
	badge: {
		position: 'absolute',
		top: 8,
		right: 8,
		flexDirection: 'row',
		alignItems: 'center',
		gap: 4,
		paddingHorizontal: 8,
		paddingVertical: 4,
		borderRadius: 8,
		overflow: 'hidden',
		backgroundColor: BADGE_TINT,
	},
	rating: {
		fontFamily: FONT_FAMILY,
		fontWeight: FontWeights.semiBold,
		fontSize: 12,
		color: Colors.secondary.orange,
	},
	info: {
		gap: 4,
		padding: 12,
	},
	title: {
		fontFamily: FONT_FAMILY,
		fontWeight: FontWeights.semiBold,
		fontSize: 14,
		color: Colors.text.white,
	},
	genre: {
		fontFamily: FONT_FAMILY,
		fontWeight: FontWeights.medium,
		fontSize: 10,
		color: Colors.text.grey,
	},
});
