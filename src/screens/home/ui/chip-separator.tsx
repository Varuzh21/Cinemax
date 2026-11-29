import { StyleSheet, View } from 'react-native';

export function ChipSeparator() {
	return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
	separator: {
		width: 8,
	},
});
