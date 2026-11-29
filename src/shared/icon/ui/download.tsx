import type { ColorValue } from 'react-native';
import Svg, { Line, Path, Polyline } from 'react-native-svg';

import { Colors } from '@/shared/config/theme';

const DEFAULT_SIZE = 24;

type DownloadProps = {
	size?: number;
	color?: ColorValue;
};

export function Download({
	size = DEFAULT_SIZE,
	color = Colors.text.grey,
}: DownloadProps) {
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
			<Path d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' />
			<Polyline points='7 10 12 15 17 10' />
			<Line x1='12' y1='15' x2='12' y2='3' />
		</Svg>
	);
}
