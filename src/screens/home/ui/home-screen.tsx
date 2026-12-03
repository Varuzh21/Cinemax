import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { Screen } from '@/shared/ui/screen';

import { Categories } from './categories';
import { FeaturedCarousel } from './featured-carousel';
import { HomeHeader } from './home-header';
import { PopularMovies } from './popular-movies';
import { SearchBar } from './search-bar';
import { SectionHeader } from './section-header';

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

				<View style={styles.section}>
					<SectionHeader title='Categories' />
					<Categories
						selectedGenreId={selectedGenreId}
						onSelect={setSelectedGenreId}
					/>
				</View>

				<View style={styles.section}>
					<SectionHeader title='Most popular' actionLabel='See All' />
					<PopularMovies genreId={selectedGenreId} />
				</View>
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
