import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FilterProvider } from "../hooks/filterContext";
import HistoryInput from "../components/historyInputs";

describe("history inputs sequence INTEGRATION TEST", () => {

    beforeEach(() => {
        localStorage.clear();
    });

    it("allow player to make guesses", async () => {
        const user = userEvent.setup();
        localStorage.setItem(
            "GlobalGameState",
            JSON.stringify({
                guessYearHistory: [],
                correctYear: "1969",
                guessedCorrectYear: false,
                authorGuessHistory: [],
                correctAuthorNames: [],
                guessedCorrectAuthor: false,
            })
        );

        render(
            <FilterProvider>
                <HistoryInput/>
            </FilterProvider>
        );

        const input = screen.getByPlaceholderText(/year/i);
        const submitButton = screen.getByRole("button", { name: /submit/i });

        await user.type(input, "1970");
        await user.click(submitButton);

        expect(screen.getByText("1970")).toBeDefined();

        expect(JSON.parse(localStorage.getItem("GlobalGameState") || "{}").guessYearHistory).toEqual(["1970"]);

        await user.clear(input);
        await user.type(input, "1969");
        await user.click(submitButton);

        expect(screen.getByText("1969")).toBeDefined();
        const storedState = JSON.parse(localStorage.getItem("GlobalGameState") || "{}");
        expect(storedState.guessedCorrectYear).toBe(true);
        expect(storedState.guessYearHistory).toEqual(["1970","1969",]);
    });
});
