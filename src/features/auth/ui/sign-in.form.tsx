import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { StyleSheet, Text, View } from 'react-native';

import { FONT_FAMILY } from '@/shared/config/fonts';
import { Colors, FontWeights } from '@/shared/config/theme';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { useSignIn } from '../model/use-sign-in';
import { type SignInValues, signInSchema } from '../schema/sign-in.schema';

const DEFAULT_VALUES: SignInValues = {
	username: '',
	password: '',
};

export function SignInForm() {
	const { control, handleSubmit } = useForm<SignInValues>({
		resolver: zodResolver(signInSchema),
		defaultValues: DEFAULT_VALUES,
	});

	const { signIn, isPending, serverError } = useSignIn();

	const onSubmit = (values: SignInValues) => {
		signIn(values);
	};

	return (
		<View style={styles.container}>
			<View style={styles.fields}>
				<Controller
					control={control}
					name='username'
					render={({
						field: { onChange, onBlur, value },
						fieldState: { error },
					}) => (
						<Input
							label='Username'
							placeholder='Enter your username'
							autoCapitalize='none'
							autoComplete='username'
							textContentType='username'
							returnKeyType='next'
							value={value}
							onChangeText={onChange}
							onBlur={onBlur}
							error={error?.message}
						/>
					)}
				/>

				<View style={styles.passwordGroup}>
					<Controller
						control={control}
						name='password'
						render={({
							field: { onChange, onBlur, value },
							fieldState: { error },
						}) => (
							<Input
								label='Password'
								placeholder='Enter your password'
								secureTextEntry
								autoCapitalize='none'
								autoComplete='current-password'
								textContentType='password'
								returnKeyType='done'
								value={value}
								onChangeText={onChange}
								onBlur={onBlur}
								error={error?.message}
							/>
						)}
					/>
					<Text style={styles.forgotPassword}>Forgot Password?</Text>
				</View>
			</View>

			<View style={styles.actions}>
				{serverError && (
					<Text accessibilityRole='alert' style={styles.serverError}>
						{serverError}
					</Text>
				)}

				<Button
					title='Login'
					isLoading={isPending}
					onPress={handleSubmit(onSubmit)}
				/>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		gap: 40,
	},
	fields: {
		gap: 24,
	},
	passwordGroup: {
		gap: 8,
	},
	forgotPassword: {
		alignSelf: 'flex-end',
		fontFamily: FONT_FAMILY,
		fontWeight: FontWeights.medium,
		fontSize: 12,
		color: Colors.primary.blue,
	},
	actions: {
		gap: 12,
	},
	serverError: {
		fontFamily: FONT_FAMILY,
		fontWeight: FontWeights.medium,
		fontSize: 12,
		color: Colors.secondary.red,
		textAlign: 'center',
	},
});
