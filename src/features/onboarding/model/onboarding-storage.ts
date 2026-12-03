import { appStorage } from '@/shared/lib/app-storage';

export const ONBOARDING_COMPLETED_KEY = 'onboarding.v1.completed';

export function completeOnboarding() {
	appStorage.set(ONBOARDING_COMPLETED_KEY, true);
}
