import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { Pressable, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FONT_FAMILY } from '@/shared/config/fonts';
import { Colors, FontWeights } from '@/shared/config/theme';

const ICON_SIZE = 24;
const BAR_VERTICAL_PADDING = 12;

export function TabBar({
	state,
	descriptors,
	emitter,
	navigateToTab,
}: BottomTabBarProps) {
	return (
		<SafeAreaView
			edges={['bottom']}
			accessibilityRole='tablist'
			style={styles.container}
		>
			{state.routes.map((route, index) => {
				const { options } = descriptors[route.key];
				const isFocused = index === state.index;
				const label = options.title ?? route.name;
				const color = isFocused ? Colors.primary.blue : Colors.text.grey;

				function handlePress() {
					const event = emitter.emit({
						type: 'tabPress',
						target: route.key,
						canPreventDefault: true,
					});

					if (!isFocused && !event.defaultPrevented) {
						navigateToTab(route.key);
					}
				}

				return (
					<Pressable
						key={route.key}
						accessibilityRole='tab'
						accessibilityLabel={label}
						accessibilityState={{ selected: isFocused }}
						onPress={handlePress}
						style={[styles.tab, isFocused && styles.focusedTab]}
					>
						{options.tabBarIcon?.({
							focused: isFocused,
							color,
							size: ICON_SIZE,
						})}
						{isFocused && <Text style={styles.label}>{label}</Text>}
					</Pressable>
				);
			})}
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-around',
		paddingTop: BAR_VERTICAL_PADDING,
		paddingHorizontal: 24,
		backgroundColor: Colors.text.black,
	},
	tab: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 8,
		height: 40,
		paddingHorizontal: 12,
		borderRadius: 16,
	},
	focusedTab: {
		paddingHorizontal: 16,
		backgroundColor: Colors.primary.soft,
	},
	label: {
		fontFamily: FONT_FAMILY,
		fontWeight: FontWeights.medium,
		fontSize: 12,
		color: Colors.primary.blue,
	},
});
