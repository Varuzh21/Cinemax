import Svg, { Circle, Line } from 'react-native-svg';
import { colors } from '@/shared/theme';
import type { IconProps } from './types.ts';

const DEFAULT_SIZE = 24;

export function Sliders({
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
			<Line x1='4' y1='6' x2='20' y2='6' />
			<Line x1='4' y1='12' x2='20' y2='12' />
			<Line x1='4' y1='18' x2='20' y2='18' />
			<Circle cx='15' cy='6' r='2' fill={colors.soft} />
			<Circle cx='9' cy='12' r='2' fill={colors.soft} />
			<Circle cx='15' cy='18' r='2' fill={colors.soft} />
		</Svg>
	);
}
