import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useCurrentUser } from '@/features/auth';
import { Heart } from '@/shared/icon';
import { colors, FONT_FAMILY, fontWeights, radius } from '@/shared/theme';

const AVATAR_SIZE = 40;
const FAVORITES_BUTTON_SIZE = 32;
const HEART_SIZE = 16;
const HEART_COLOR = '#FC423F';

export function HomeHeader() {
	const { data: user } = useCurrentUser();

	const greeting = user ? `Hello, ${user.firstName}` : 'Hello';

	return (
		<View style={styles.container}>
			<View style={styles.user}>
				<Image
					source={user?.avatarUrl}
					style={styles.avatar}
					accessibilityIgnoresInvertColors
					accessible={false}
				/>
				<View style={styles.texts}>
					<Text style={styles.greeting}>{greeting}</Text>
					<Text style={styles.subtitle}>Let’s stream your favorite movie</Text>
				</View>
			</View>

			<Pressable
				accessibilityRole='button'
				accessibilityLabel='Favorites'
				style={styles.favoritesButton}
			>
				<Heart size={HEART_SIZE} color={HEART_COLOR} />
			</Pressable>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		paddingHorizontal: 24,
	},
	user: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 16,
	},
	avatar: {
		width: AVATAR_SIZE,
		height: AVATAR_SIZE,
		borderRadius: AVATAR_SIZE / 2,
		backgroundColor: colors.soft,
	},
	texts: {
		gap: 4,
	},
	greeting: {
		fontFamily: FONT_FAMILY,
		fontWeight: fontWeights.semiBold,
		fontSize: 16,
		color: colors.white,
	},
	subtitle: {
		fontFamily: FONT_FAMILY,
		fontWeight: fontWeights.medium,
		fontSize: 12,
		color: colors.gray,
	},
	favoritesButton: {
		width: FAVORITES_BUTTON_SIZE,
		height: FAVORITES_BUTTON_SIZE,
		borderRadius: radius.md,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: colors.soft,
	},
});
