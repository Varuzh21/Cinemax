import Svg, { Path } from 'react-native-svg';
import { colors } from '@/shared/theme';
import type { IconProps } from './types.ts';

const DEFAULT_SIZE = 24;

export function Heart({ size = DEFAULT_SIZE, color = colors.gray }: IconProps) {
	return (
		<Svg width={size} height={size} viewBox='0 0 24 24'>
			<Path
				d='M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z'
				fill={color}
			/>
		</Svg>
	);
}
