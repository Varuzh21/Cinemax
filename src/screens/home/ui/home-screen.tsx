import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { Screen } from '@/shared/ui/screen';
import { Section } from '@/shared/ui/section';

import { Categories } from './categories';
import { FeaturedCarousel } from './featured-carousel';
import { HomeHeader } from './home-header';
import { PopularMovies } from './popular-movies';
import { SearchBar } from './search-bar';

export function HomeScreen() {
	const [selectedGenreId, setSelectedGenreId] = useState<number | null>(null);

	return (
		<Screen edges={['top']}>
			<ScrollView
				contentContainerStyle={styles.content}
				showsVerticalScrollIndicator={false}
			>
				<View style={styles.top}>
					<HomeHeader />
					<SearchBar />
				</View>

				<FeaturedCarousel />

				<Section title='Categories'>
					<Categories
						selectedGenreId={selectedGenreId}
						onSelect={setSelectedGenreId}
					/>
				</Section>

				<Section title='Most popular' actionLabel='See All'>
					<PopularMovies genreId={selectedGenreId} />
				</Section>
			</ScrollView>
		</Screen>
	);
}

const styles = StyleSheet.create({
	content: {
		gap: 32,
		paddingTop: 16,
		paddingBottom: 24,
	},
	top: {
		gap: 32,
	},
	section: {
		gap: 16,
	},
});
