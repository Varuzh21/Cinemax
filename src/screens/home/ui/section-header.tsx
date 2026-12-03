import { StyleSheet, Text, View } from 'react-native';
import { colors, FONT_FAMILY, fontWeights } from '@/shared/theme';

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
		fontWeight: fontWeights.semiBold,
		fontSize: 16,
		color: colors.white,
	},
	action: {
		fontFamily: FONT_FAMILY,
		fontWeight: fontWeights.medium,
		fontSize: 14,
		color: colors.blueAccent,
	},
});
