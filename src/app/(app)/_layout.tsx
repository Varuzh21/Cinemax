import { Tabs } from 'expo-router/js-tabs';
import { Colors } from '@/shared/config/theme';
import { Download, Home, Search, User } from '@/shared/icon';
import { TabBar } from '@/widgets/tab-bar';

export const unstable_settings = {
	anchor: 'index',
};

export default function AppLayout() {
	return (
		<Tabs
			backBehavior='initialRoute'
			tabBar={props => <TabBar {...props} />}
			screenOptions={{
				headerShown: false,
				sceneStyle: { backgroundColor: Colors.primary.dark },
			}}
		>
			<Tabs.Screen
				name='index'
				options={{
					title: 'Home',
					tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
				}}
			/>
			<Tabs.Screen
				name='search'
				options={{
					title: 'Search',
					tabBarIcon: ({ color, size }) => <Search color={color} size={size} />,
				}}
			/>
			<Tabs.Screen
				name='downloads'
				options={{
					title: 'Downloads',
					tabBarIcon: ({ color, size }) => (
						<Download color={color} size={size} />
					),
				}}
			/>
			<Tabs.Screen
				name='profile'
				options={{
					title: 'Profile',
					tabBarIcon: ({ color, size }) => <User color={color} size={size} />,
				}}
			/>
		</Tabs>
	);
}
