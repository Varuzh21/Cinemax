import { StyleSheet, View } from 'react-native';

import { colors, radius } from '@/shared/theme';

const INACTIVE_DOT_OPACITY = 0.32;

type PaginationProps = {
	count: number;
	activeIndex: number;
};

export function Pagination({ count, activeIndex }: PaginationProps) {
	const dotIndexes = Array.from({ length: count }, (_, index) => index);

	return (
		<View style={styles.container} accessible={false}>
			{dotIndexes.map(index => (
				<View
					key={index}
					style={[styles.dot, index === activeIndex && styles.activeDot]}
				/>
			))}
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 12,
	},
	dot: {
		width: 10,
		height: 10,
		borderRadius: radius.sm,
		backgroundColor: colors.blueAccent,
		opacity: INACTIVE_DOT_OPACITY,
	},
	activeDot: {
		width: 32,
		opacity: 1,
	},
});
