import type { TextStyle } from 'react-native';

export const FONT_FAMILY = 'Montserrat';

export const fontWeights = {
	regular: '400',
	medium: '500',
	semiBold: '600',
} as const satisfies Record<string, TextStyle['fontWeight']>;
