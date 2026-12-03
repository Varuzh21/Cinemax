import {
	ActivityIndicator,
	Pressable,
	type PressableProps,
	type StyleProp,
	StyleSheet,
	Text,
	type ViewStyle,
} from 'react-native';
import { colors, FONT_FAMILY, fontWeights, radius } from '@/shared/theme';

const PRESSED_OPACITY = 0.7;
const DISABLED_OPACITY = 0.5;

interface ButtonProps
	extends Omit<PressableProps, 'children' | 'style' | 'onPress'> {
	title: string;
	style?: StyleProp<ViewStyle>;
	onPress?: () => void;
	isLoading?: boolean;
}

export function Button({
	title,
	style,
	disabled,
	isLoading = false,
	...props
}: ButtonProps) {
	const isDisabled = !!disabled;
	const isInteractionBlocked = isDisabled || isLoading;

	return (
		<Pressable
			accessibilityRole='button'
			accessibilityLabel={title}
			accessibilityState={{ disabled: isInteractionBlocked, busy: isLoading }}
			disabled={isInteractionBlocked}
			style={({ pressed }) => [
				styles.container,
				pressed && styles.pressed,
				isDisabled && styles.disabled,
				style,
			]}
			{...props}
		>
			{isLoading ? (
				<ActivityIndicator color={colors.white} />
			) : (
				<Text style={styles.title}>{title}</Text>
			)}
		</Pressable>
	);
}

const styles = StyleSheet.create({
	container: {
		alignItems: 'center',
		justifyContent: 'center',
		minHeight: 56,
		paddingHorizontal: 24,
		borderRadius: radius.xxl,
		backgroundColor: colors.blueAccent,
	},
	pressed: {
		opacity: PRESSED_OPACITY,
	},
	disabled: {
		opacity: DISABLED_OPACITY,
	},
	title: {
		fontFamily: FONT_FAMILY,
		fontWeight: fontWeights.medium,
		fontSize: 16,
		color: colors.white,
	},
});
