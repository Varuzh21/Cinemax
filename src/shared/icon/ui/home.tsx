import Svg, { Path } from 'react-native-svg';
import { colors } from '@/shared/theme';
import type { IconProps } from './types.ts';

const DEFAULT_SIZE = 24;

export function Home({ size = DEFAULT_SIZE, color = colors.gray }: IconProps) {
	return (
		<Svg width={size} height={size} viewBox='0 0 24 24'>
			<Path
				d='M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z'
				fill={color}
			/>
		</Svg>
	);
}
