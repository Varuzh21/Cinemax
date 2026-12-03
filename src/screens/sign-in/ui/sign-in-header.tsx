import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ChevronLeft } from '@/shared/icon';
import { colors, FONT_FAMILY, fontWeights, radius } from '@/shared/theme';

const BACK_BUTTON_SIZE = 32;
const BACK_ICON_SIZE = 24;
const PRESSED_OPACITY = 0.7;

type SignInHeaderProps = {
	title: string;
};

export function SignInHeader({ title }: SignInHeaderProps) {
	return (
		<View style={styles.container}>
			<Pressable
				accessibilityRole='button'
				accessibilityLabel='Go back'
				onPress={() => router.back()}
				style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
			>
				<ChevronLeft size={BACK_ICON_SIZE} />
			</Pressable>

			<Text style={styles.title}>{title}</Text>

			<View style={styles.spacer} />
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
	},
	backButton: {
		width: BACK_BUTTON_SIZE,
		height: BACK_BUTTON_SIZE,
		borderRadius: radius.xxl,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: colors.soft,
	},
	pressed: {
		opacity: PRESSED_OPACITY,
	},
	title: {
		fontFamily: FONT_FAMILY,
		fontWeight: fontWeights.semiBold,
		fontSize: 16,
		color: colors.white,
	},
	spacer: {
		width: BACK_BUTTON_SIZE,
	},
});
