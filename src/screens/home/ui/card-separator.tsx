import { StyleSheet, View } from 'react-native';

const CARD_GAP = 12;

export function CardSeparator() {
	return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
	separator: {
		width: CARD_GAP,
	},
});
