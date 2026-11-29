import type { ColorValue } from 'react-native';
import Svg, { Polyline } from 'react-native-svg';

import { Colors } from '@/shared/config/theme';

const DEFAULT_SIZE = 24;
const STROKE_WIDTH = 2;

type ChevronLeftProps = {
	size?: number;
	color?: ColorValue;
};

export function ChevronLeft({
	size = DEFAULT_SIZE,
	color = Colors.text.white,
}: ChevronLeftProps) {
	return (
		<Svg width={size} height={size} viewBox='0 0 24 24'>
			<Polyline
				points='15 6 9 12 15 18'
				stroke={color}
				strokeWidth={STROKE_WIDTH}
				strokeLinecap='round'
				strokeLinejoin='round'
				fill='none'
			/>
		</Svg>
	);
}
