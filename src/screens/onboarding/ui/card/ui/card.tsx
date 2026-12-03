import type { PropsWithChildren } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, FONT_FAMILY, fontWeights, radius } from '@/shared/theme';
import { Pagination } from '@/shared/ui/pagination';
import { CardNextButton } from './card-next-button';

type CardProps = PropsWithChildren<{
	step: number;
	count: number;
	onNext: () => void;
}>;

function CardRoot({ step, count, onNext, children }: CardProps) {
	const isLastStep = step === count - 1;
	const progress = (step + 1) / count;

	return (
		<View style={styles.container}>
			<View style={styles.header}>{children}</View>

			<View style={styles.footer}>
				<Pagination count={count} activeIndex={step} />
				<CardNextButton
					progress={progress}
					accessibilityLabel={isLastStep ? 'Get started' : 'Next'}
					onPress={onNext}
				/>
			</View>
		</View>
	);
}

function CardTitle({ children }: PropsWithChildren) {
	return <Text style={styles.title}>{children}</Text>;
}

function CardDescription({ children }: PropsWithChildren) {
	return <Text style={styles.description}>{children}</Text>;
}

export const Card = Object.assign(CardRoot, {
	Title: CardTitle,
	Description: CardDescription,
});

const styles = StyleSheet.create({
	container: {
		gap: 40,
		padding: 32,
		borderRadius: radius.xxl,
		backgroundColor: colors.black,
	},
	header: {
		gap: 14,
	},
	title: {
		fontFamily: FONT_FAMILY,
		fontWeight: fontWeights.semiBold,
		fontSize: 18,
		lineHeight: 29,
		color: colors.white,
		textAlign: 'center',
	},
	description: {
		fontFamily: FONT_FAMILY,
		fontWeight: fontWeights.medium,
		fontSize: 14,
		lineHeight: 17,
		color: colors.gray,
		textAlign: 'center',
	},
	footer: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
	},
});
