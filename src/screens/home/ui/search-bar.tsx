import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { FONT_FAMILY } from '@/shared/config/fonts';
import { Colors, FontWeights } from '@/shared/config/theme';
import { Search, Sliders } from '@/shared/icon';

const ICON_SIZE = 16;
const BAR_HEIGHT = 41;

export function SearchBar() {
	return (
		<View style={styles.container}>
			<Search size={ICON_SIZE} />
			<TextInput
				accessibilityLabel='Search a title'
				placeholder='Search a title..'
				placeholderTextColor={Colors.text.grey}
				returnKeyType='search'
				style={styles.input}
			/>
			<View style={styles.divider} />
			<Pressable accessibilityRole='button' accessibilityLabel='Filters'>
				<Sliders size={ICON_SIZE} color={Colors.text.white} />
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
		backgroundColor: Colors.primary.soft,
	},
	input: {
		flex: 1,
		height: '100%',
		fontFamily: FONT_FAMILY,
		fontWeight: FontWeights.medium,
		fontSize: 14,
		color: Colors.text.white,
	},
	divider: {
		width: 1,
		height: 16,
		backgroundColor: Colors.text.dark_grey,
	},
});
