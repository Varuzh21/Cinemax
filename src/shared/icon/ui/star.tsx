import Svg, { Polygon } from 'react-native-svg';
import { colors } from '@/shared/theme';
import type { IconProps } from './types.ts';

const DEFAULT_SIZE = 24;

export function Star({ size = DEFAULT_SIZE, color = colors.gray }: IconProps) {
	return (
		<Svg width={size} height={size} viewBox='0 0 24 24'>
			<Polygon
				points='12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2'
				fill={color}
			/>
		</Svg>
	);
}
