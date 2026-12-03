import Svg, { Polyline } from 'react-native-svg';
import { colors } from '@/shared/theme';
import type { IconProps } from './types';

const DEFAULT_SIZE = 24;
const STROKE_WIDTH = 2;

export function ChevronRight({
	size = DEFAULT_SIZE,
	color = colors.white,
}: IconProps) {
	return (
		<Svg width={size} height={size} viewBox='0 0 24 24'>
			<Polyline
				points='9 6 15 12 9 18'
				stroke={color}
				strokeWidth={STROKE_WIDTH}
				strokeLinecap='round'
				strokeLinejoin='round'
				fill='none'
			/>
		</Svg>
	);
}
