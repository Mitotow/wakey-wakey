import { Platform, type TextStyle } from "react-native";

export const fonts = {
	display: {
		fontFamily: Platform.select({
			ios: "BricolageGrotesque-96ptExtraBold",
			default: "BricolageGrotesque",
		}),
		fontWeight: "800",
	},
} satisfies Record<string, TextStyle>;
