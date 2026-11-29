import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { getImageUrl, type Movie } from '@/entities/movie';
import { FONT_FAMILY } from '@/shared/config/fonts';
import { Colors, FontWeights } from '@/shared/config/theme';

const CARD_OVERLAY = 'rgba(0, 0, 0, 0.3)';

const releaseDateFormat = new Intl.DateTimeFormat('en-US', {
	month: 'long',
	day: 'numeric',
	year: 'numeric',
	timeZone: 'UTC',
});

function formatReleaseDate(releaseDate: string | null) {
	if (!releaseDate) return null;

	return `On ${releaseDateFormat.format(new Date(releaseDate))}`;
}

type FeaturedCardProps = {
	movie: Movie;
	width: number;
	height: number;
};

export function FeaturedCard({ movie, width, height }: FeaturedCardProps) {
	const releaseDate = formatReleaseDate(movie.releaseDate);

	return (
		<View style={[styles.card, { width, height }]}>
			<Image
				source={getImageUrl(movie.backdropPath, 'w780')}
				style={StyleSheet.absoluteFill}
				contentFit='cover'
				recyclingKey={String(movie.id)}
				accessible={false}
			/>
			<View style={styles.overlay}>
				<Text style={styles.title} numberOfLines={2}>
					{movie.title}
				</Text>
				{releaseDate && <Text style={styles.date}>{releaseDate}</Text>}
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	card: {
		overflow: 'hidden',
		borderRadius: 16,
		backgroundColor: Colors.primary.soft,
	},
	overlay: {
		flex: 1,
		justifyContent: 'flex-end',
		gap: 4,
		padding: 16,
		backgroundColor: CARD_OVERLAY,
	},
	title: {
		fontFamily: FONT_FAMILY,
		fontWeight: FontWeights.semiBold,
		fontSize: 16,
		color: Colors.text.white,
	},
	date: {
		fontFamily: FONT_FAMILY,
		fontWeight: FontWeights.medium,
		fontSize: 12,
		color: Colors.text.white,
	},
});
