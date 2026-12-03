import type { ReactNode } from 'react';
import {
	Pressable,
	type StyleProp,
	StyleSheet,
	Text,
	View,
	type ViewStyle,
} from 'react-native';
import { colors, FONT_FAMILY, fontWeights } from '@/shared/theme';

type SectionProps = {
	title: string;
	actionLabel?: string;
	onActionPress?: () => void;
	children: ReactNode;
	bodyStyle?: StyleProp<ViewStyle>;
};

export function Section({
	children,
	title,
	actionLabel,
	onActionPress,
	bodyStyle,
}: SectionProps) {
	return (
		<View style={styles.container}>
			<View style={styles.header}>
				<Text style={styles.title} accessibilityRole='header'>
					{title}
				</Text>
				{actionLabel && (
					<Pressable
						onPress={onActionPress}
						hitSlop={8}
						accessibilityRole='button'
					>
						<Text style={styles.action}>{actionLabel}</Text>
					</Pressable>
				)}
			</View>
			<View style={bodyStyle}>{children}</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flexDirection: 'column',
		gap: 16,
	},
	header: {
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
