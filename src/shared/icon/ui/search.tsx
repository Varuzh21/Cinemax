import Svg, { Circle, Line } from 'react-native-svg';
import { colors } from '@/shared/theme';
import type { IconProps } from './types.ts';

const DEFAULT_SIZE = 24;

export function Search({
	size = DEFAULT_SIZE,
	color = colors.gray,
}: IconProps) {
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
