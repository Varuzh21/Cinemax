import { useMMKVBoolean } from 'react-native-mmkv';

import { appStorage } from '@/shared/lib/app-storage';
import { ONBOARDING_COMPLETED_KEY } from './onboarding-storage';

export function useIsOnboarded() {
	const [isOnboarded] = useMMKVBoolean(ONBOARDING_COMPLETED_KEY, appStorage);

	return isOnboarded ?? false;
}
