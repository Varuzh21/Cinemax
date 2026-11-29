import type { ColorValue } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { Colors } from '@/shared/config/theme';

const DEFAULT_SIZE = 24;

type UserProps = {
	size?: number;
	color?: ColorValue;
};

export function User({
	size = DEFAULT_SIZE,
	color = Colors.text.grey,
}: UserProps) {
	return (
		<Svg width={size} height={size} viewBox='0 0 24 24'>
			<Circle cx='12' cy='8' r='4' fill={color} />
			<Path d='M4 20c0-3.6 3.6-6 8-6s8 2.4 8 6v1H4z' fill={color} />
		</Svg>
	);
}
