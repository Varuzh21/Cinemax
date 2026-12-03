import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { Search, Sliders } from '@/shared/icon';
import { colors, FONT_FAMILY, fontWeights } from '@/shared/theme';

const ICON_SIZE = 16;
const BAR_HEIGHT = 41;

export function SearchBar() {
	return (
		<View style={styles.container}>
			<Search size={ICON_SIZE} />
			<TextInput
				accessibilityLabel='Search a title'
				placeholder='Search a title..'
				placeholderTextColor={colors.gray}
				returnKeyType='search'
				style={styles.input}
			/>
			<View style={styles.divider} />
			<Pressable accessibilityRole='button' accessibilityLabel='Filters'>
				<Sliders size={ICON_SIZE} color={colors.white} />
			</Pressable>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 8,
		height: BAR_HEIGHT,
		marginHorizontal: 24,
		paddingHorizontal: 16,
		borderRadius: BAR_HEIGHT / 2,
		backgroundColor: colors.soft,
	},
	input: {
		flex: 1,
		height: '100%',
		fontFamily: FONT_FAMILY,
		fontWeight: fontWeights.medium,
		fontSize: 14,
		color: colors.white,
	},
	divider: {
		width: 1,
		height: 16,
		backgroundColor: colors.darkGrey,
	},
});
