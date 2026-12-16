import { render, screen } from "@testing-library/react-native";

import Index from "@/app/index";

describe("écran d'accueil", () => {
	it("affiche le titre Wakey Wakey", async () => {
		await render(<Index />);

		expect(screen.getByText("Wakey Wakey")).toBeTruthy();
	});
});
