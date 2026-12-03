import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';

import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { useSession } from '@/entities/session';

import { useIsOnboarded } from '@/features/onboarding';

import { AppProviders } from '@/providers';

import { STACK_SCREEN_OPTIONS } from '@/shared/constants/navigation';

SplashScreen.preventAutoHideAsync();

function RootNavigator() {
	const { isSignedIn } = useSession();
	const isOnboarded = useIsOnboarded();

	SplashScreen.hide();

	const shouldShowOnboarding = !isSignedIn && !isOnboarded;
	const shouldShowAuth = !isSignedIn && isOnboarded;

	return (
		<Stack screenOptions={STACK_SCREEN_OPTIONS}>
			<Stack.Protected guard={shouldShowOnboarding}>
				<Stack.Screen name='(onboarding)' />
			</Stack.Protected>

			<Stack.Protected guard={shouldShowAuth}>
				<Stack.Screen name='(auth)' />
			</Stack.Protected>

			<Stack.Protected guard={isSignedIn}>
				<Stack.Screen name='(app)' />
			</Stack.Protected>
		</Stack>
	);
}

export default function RootLayout() {
	return (
		<GestureHandlerRootView style={{ flex: 1 }}>
			<AppProviders>
				<RootNavigator />
			</AppProviders>
		</GestureHandlerRootView>
	);
}
