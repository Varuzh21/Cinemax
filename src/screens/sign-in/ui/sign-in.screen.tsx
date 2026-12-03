import { StyleSheet, Text, View } from 'react-native';

import { SignInForm } from '@/features/auth';
import { colors, FONT_FAMILY, fontWeights } from '@/shared/theme';
import { KeyboardScrollView } from '@/shared/ui/keyboard-scroll-view';
import { Screen } from '@/shared/ui/screen';
import { Wrapper } from '@/shared/ui/wrapper';
import { SignInHeader } from './sign-in-header';

export function SignInScreen() {
	return (
		<Screen>
			<KeyboardScrollView automaticallyAdjustKeyboardInsets>
				<Wrapper style={styles.content}>
					<SignInHeader title='Login' />

					<View style={styles.body}>
						<View style={styles.greeting}>
							<Text style={styles.title}>Hi there</Text>
							<Text style={styles.subtitle}>
								Welcome back! Please enter{'\n'}your details.
							</Text>
						</View>

						<SignInForm />
					</View>
				</Wrapper>
			</KeyboardScrollView>
		</Screen>
	);
}

const styles = StyleSheet.create({
	content: {
		flex: 1,
		paddingTop: 8,
		gap: 40,
	},
	body: {
		gap: 64,
	},
	greeting: {
		alignItems: 'center',
		gap: 8,
	},
	title: {
		fontFamily: FONT_FAMILY,
		fontWeight: fontWeights.semiBold,
		fontSize: 24,
		color: colors.white,
	},
	subtitle: {
		fontFamily: FONT_FAMILY,
		fontWeight: fontWeights.medium,
		fontSize: 12,
		lineHeight: 16,
		color: colors.white,
		textAlign: 'center',
	},
});
