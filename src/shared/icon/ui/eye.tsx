import type { ColorValue } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { Colors } from '@/shared/config/theme';

const DEFAULT_SIZE = 24;
const STROKE_WIDTH = 2;

type EyeProps = {
	size?: number;
	color?: ColorValue;
};

export function Eye({
	size = DEFAULT_SIZE,
	color = Colors.text.grey,
}: EyeProps) {
	return (
		<Svg
			width={size}
			height={size}
			viewBox='0 0 24 24'
			fill='none'
			stroke={color}
			strokeWidth={STROKE_WIDTH}
			strokeLinecap='round'
			strokeLinejoin='round'
		>
			<Path d='M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z' />
			<Circle cx='12' cy='12' r='3' />
		</Svg>
	);
}
