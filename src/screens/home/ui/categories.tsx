import { FlashList, type ListRenderItem } from '@shopify/flash-list';
import { useCallback, useMemo } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { useMovieGenres } from '@/entities/movie';
import { colors, FONT_FAMILY, fontWeights, radius } from '@/shared/theme';
import { ChipSeparator } from './chip-separator';

type Category = {
	id: number | null;
	name: string;
};

const ALL_CATEGORY: Category = { id: null, name: 'All' };

type CategoriesProps = {
	selectedGenreId: number | null;
	onSelect: (genreId: number | null) => void;
};

export function Categories({ selectedGenreId, onSelect }: CategoriesProps) {
	const { data: genres = [] } = useMovieGenres();

	const categories = useMemo<Category[]>(
		() => [ALL_CATEGORY, ...(genres ?? [])],
		[genres],
	);

	const renderItem = useCallback<ListRenderItem<Category>>(
		({ item }) => {
			const isSelected = item.id === selectedGenreId;

			return (
				<Pressable
					accessibilityRole='button'
					accessibilityState={{ selected: isSelected }}
					onPress={() => onSelect(item.id)}
					style={[styles.chip, isSelected && styles.selectedChip]}
				>
					<Text style={[styles.label, isSelected && styles.selectedLabel]}>
						{item.name}
					</Text>
				</Pressable>
			);
		},
		[selectedGenreId, onSelect],
	);

	return (
		<FlashList
			horizontal
			data={categories}
			extraData={selectedGenreId}
			keyExtractor={category => String(category.id ?? 'all')}
			renderItem={renderItem}
			ItemSeparatorComponent={ChipSeparator}
			showsHorizontalScrollIndicator={false}
			contentContainerStyle={styles.list}
		/>
	);
}

const styles = StyleSheet.create({
	list: {
		paddingHorizontal: 24,
	},
	chip: {
		justifyContent: 'center',
		height: 32,
		paddingHorizontal: 24,
		borderRadius: radius.sm,
	},
	selectedChip: {
		backgroundColor: colors.soft,
	},
	label: {
		fontFamily: FONT_FAMILY,
		fontWeight: fontWeights.medium,
		fontSize: 12,
		color: colors.white,
	},
	selectedLabel: {
		color: colors.blueAccent,
	},
});
