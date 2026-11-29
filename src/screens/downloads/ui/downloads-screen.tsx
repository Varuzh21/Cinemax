import { StyleSheet, Text } from 'react-native';

import { FONT_FAMILY } from '@/shared/config/fonts';
import { Colors, FontWeights } from '@/shared/config/theme';
import { ThemedView } from '@/shared/ui/themed-view';

// Placeholder until this tab is designed.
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
		fontWeight: FontWeights.semiBold,
		fontSize: 16,
		color: Colors.text.white,
	},
});
