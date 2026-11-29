import { StyleSheet, Text, View } from 'react-native';

import { SignInForm } from '@/features/auth';
import { FONT_FAMILY } from '@/shared/config/fonts';
import { Colors, FontWeights } from '@/shared/config/theme';
import { ThemedView } from '@/shared/ui/themed-view';
import { Wrapper } from '@/shared/ui/wrapper';

import { SignInHeader } from './sign-in-header';

export function SignInScreen() {
	return (
		<ThemedView>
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
		</ThemedView>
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
		fontWeight: FontWeights.semiBold,
		fontSize: 24,
		color: Colors.text.white,
	},
	subtitle: {
		fontFamily: FONT_FAMILY,
		fontWeight: FontWeights.medium,
		fontSize: 12,
		lineHeight: 16,
		color: Colors.text.white,
		textAlign: 'center',
	},
});
