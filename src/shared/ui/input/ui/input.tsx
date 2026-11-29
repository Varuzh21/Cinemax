import { useState } from 'react';
import {
	type ColorValue,
	Pressable,
	StyleSheet,
	Text,
	TextInput,
	type TextInputProps,
	View,
} from 'react-native';

import { FONT_FAMILY } from '@/shared/config/fonts';
import { Colors, FontWeights } from '@/shared/config/theme';
import { Eye, EyeOff } from '@/shared/icon';

const FIELD_HEIGHT = 52;
const LABEL_LINE_HEIGHT = 16;
const VISIBILITY_ICON_SIZE = 20;
const VISIBILITY_HIT_SLOP = 12;

interface InputProps extends TextInputProps {
	label: string;
	labelBackgroundColor?: ColorValue;
	error?: string;
}

export function Input({
	label,
	labelBackgroundColor = Colors.text.black,
	error,
	secureTextEntry,
	style,
	...props
}: InputProps) {
	const [isTextVisible, setIsTextVisible] = useState(false);

	const isPassword = !!secureTextEntry;
	const isTextHidden = isPassword && !isTextVisible;
	const hasError = Boolean(error);

	return (
		<View style={styles.container}>
			<View style={styles.fieldContainer}>
				<View style={[styles.field, hasError && styles.fieldError]}>
					<TextInput
						accessibilityLabel={label}
						placeholderTextColor={Colors.text.grey}
						secureTextEntry={isTextHidden}
						style={[styles.input, style]}
						{...props}
					/>

					{isPassword && (
						<Pressable
							accessibilityRole='button'
							accessibilityLabel={
								isTextHidden ? 'Show password' : 'Hide password'
							}
							hitSlop={VISIBILITY_HIT_SLOP}
							onPress={() => setIsTextVisible(isVisible => !isVisible)}
						>
							{isTextHidden ? (
								<EyeOff size={VISIBILITY_ICON_SIZE} />
							) : (
								<Eye size={VISIBILITY_ICON_SIZE} />
							)}
						</Pressable>
					)}
				</View>

				<View
					pointerEvents='none'
					style={[styles.label, { backgroundColor: labelBackgroundColor }]}
				>
					<Text style={styles.labelText}>{label}</Text>
				</View>
			</View>

			{hasError && (
				<Text accessibilityRole='alert' style={styles.error}>
					{error}
				</Text>
			)}
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		gap: 6,
	},
	fieldContainer: {
		paddingTop: LABEL_LINE_HEIGHT / 2,
	},
	field: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 12,
		height: FIELD_HEIGHT,
		paddingHorizontal: 16,
		borderWidth: 1,
		borderColor: Colors.primary.soft,
		borderRadius: FIELD_HEIGHT / 2,
	},
	fieldError: {
		borderColor: Colors.secondary.red,
	},
	input: {
		flex: 1,
		height: '100%',
		fontFamily: FONT_FAMILY,
		fontWeight: FontWeights.medium,
		fontSize: 14,
		color: Colors.text.white,
	},
	label: {
		position: 'absolute',
		top: 0,
		left: 12,
		paddingHorizontal: 4,
	},
	labelText: {
		fontFamily: FONT_FAMILY,
		fontWeight: FontWeights.medium,
		fontSize: 12,
		lineHeight: LABEL_LINE_HEIGHT,
		color: Colors.text.white,
	},
	error: {
		paddingHorizontal: 16,
		fontFamily: FONT_FAMILY,
		fontWeight: FontWeights.medium,
		fontSize: 12,
		color: Colors.secondary.red,
	},
});
