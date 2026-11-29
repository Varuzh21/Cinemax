import type { ColorValue } from 'react-native';
import Svg, { Circle, Line } from 'react-native-svg';

import { Colors } from '@/shared/config/theme';

const DEFAULT_SIZE = 24;

type SearchProps = {
	size?: number;
	color?: ColorValue;
};

export function Search({
	size = DEFAULT_SIZE,
	color = Colors.text.grey,
}: SearchProps) {
	return (
		<Svg
			width={size}
			height={size}
			viewBox='0 0 24 24'
			fill='none'
			stroke={color}
			strokeWidth={2}
			strokeLinecap='round'
			strokeLinejoin='round'
		>
			<Circle cx='11' cy='11' r='7' />
			<Line x1='21' y1='21' x2='16.65' y2='16.65' />
		</Svg>
	);
}
