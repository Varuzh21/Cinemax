import Svg, { Circle, Path } from 'react-native-svg';
import { colors } from '@/shared/theme';
import type { IconProps } from './types';

const DEFAULT_SIZE = 24;
const STROKE_WIDTH = 2;

export function Eye({ size = DEFAULT_SIZE, color = colors.gray }: IconProps) {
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
