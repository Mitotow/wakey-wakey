import { StyleSheet, Text, View } from "react-native";
import { fonts } from "@/constants/fonts";

export default function Index() {
	return (
		<View style={styles.container}>
			<Text style={styles.title}>Wakey Wakey</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: "center",
		justifyContent: "center",
	},
	title: {
		fontSize: 44,
		...fonts.display,
	},
});
