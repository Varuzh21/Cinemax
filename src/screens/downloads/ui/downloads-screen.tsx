import { StyleSheet, Text } from 'react-native';

import { colors, FONT_FAMILY, fontWeights } from '@/shared/theme';
import { ThemedView } from '@/shared/ui/themed-view';

export function DownloadsScreen() {
	return (
		<ThemedView style={styles.container}>
			<Text style={styles.title}>Downloads</Text>
		</ThemedView>
	);
}

const styles = StyleSheet.create({
	container: {
		alignItems: 'center',
		justifyContent: 'center',
	},
	title: {
		fontFamily: FONT_FAMILY,
		fontWeight: fontWeights.semiBold,
		fontSize: 16,
		color: colors.white,
	},
});
