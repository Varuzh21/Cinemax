import type { ColorValue } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { Colors } from '@/shared/config/theme';

const DEFAULT_SIZE = 24;

type HomeProps = {
	size?: number;
	color?: ColorValue;
};

export function Home({
	size = DEFAULT_SIZE,
	color = Colors.text.grey,
}: HomeProps) {
	return (
		<Svg width={size} height={size} viewBox='0 0 24 24'>
			<Path
				d='M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z'
				fill={color}
			/>
		</Svg>
	);
}
