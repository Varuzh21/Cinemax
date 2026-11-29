import { StyleSheet, Text, View } from 'react-native';

import { FONT_FAMILY } from '@/shared/config/fonts';
import { Colors, FontWeights } from '@/shared/config/theme';

type SectionHeaderProps = {
	title: string;
	actionLabel?: string;
};

export function SectionHeader({ title, actionLabel }: SectionHeaderProps) {
	return (
		<View style={styles.container}>
			<Text style={styles.title}>{title}</Text>
			{actionLabel && <Text style={styles.action}>{actionLabel}</Text>}
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		paddingHorizontal: 24,
	},
	title: {
		fontFamily: FONT_FAMILY,
		fontWeight: FontWeights.semiBold,
		fontSize: 16,
		color: Colors.text.white,
	},
	action: {
		fontFamily: FONT_FAMILY,
		fontWeight: FontWeights.medium,
		fontSize: 14,
		color: Colors.primary.blue,
	},
});
