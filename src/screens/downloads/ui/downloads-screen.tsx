import { StyleSheet, Text } from 'react-native';

import { colors, FONT_FAMILY, fontWeights } from '@/shared/theme';
import { Screen } from '@/shared/ui/screen';

export function DownloadsScreen() {
	return (
		<Screen style={styles.container}>
			<Text style={styles.title}>Downloads</Text>
		</Screen>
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
