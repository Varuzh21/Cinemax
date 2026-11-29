import { StyleSheet, View } from 'react-native';

// FlashList lays items out absolutely, so `gap` on the content container
// doesn't space them; a separator does.
const CARD_GAP = 12;

export function CardSeparator() {
	return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
	separator: {
		width: CARD_GAP,
	},
});
