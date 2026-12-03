import {
	KeyboardAvoidingView,
	Platform,
	ScrollView,
	type ScrollViewProps,
	StyleSheet,
} from 'react-native';

const KEYBOARD_BEHAVIOR = Platform.select({
	ios: 'padding',
	android: 'height',
} as const);

export function KeyboardScrollView({
	contentContainerStyle,
	...props
}: ScrollViewProps) {
	return (
		<KeyboardAvoidingView behavior={KEYBOARD_BEHAVIOR} style={styles.container}>
			<ScrollView
				alwaysBounceVertical={false}
				keyboardShouldPersistTaps='handled'
				keyboardDismissMode='on-drag'
				showsVerticalScrollIndicator={false}
				contentContainerStyle={[styles.content, contentContainerStyle]}
				{...props}
			/>
		</KeyboardAvoidingView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
	},
	content: {
		flexGrow: 1,
	},
});
