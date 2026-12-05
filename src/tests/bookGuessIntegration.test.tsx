import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FilterProvider } from "../hooks/filterContext";
import BookInputs from "../components/bookInputs";

describe("Book Inputs Integration Test", () => {

    beforeEach(() => {
        localStorage.clear();
    }); 

    it("allow player to make guesses toward author", async () => {

        const user = userEvent.setup();
        localStorage.setItem(
            "GlobalGameState",
            JSON.stringify({
                guessYearHistory: ["1969"],
                correctYear: "1969",
                guessedCorrectYear: true,
                authorGuessHistory: [],
                correctAuthorNames: ["MARIO PUZO"],
                guessedCorrectAuthor: false,
            })
        );

        render(
            <FilterProvider>
                <BookInputs/>
            </FilterProvider>
        );

        const input = screen.getByPlaceholderText(
            /author's name/i
        );

        const submitButton = screen.getByRole("button", {
            name: /submit/i
        });

        await user.type(input, "William Shakespeare");
        await user.click(submitButton);

        expect(screen.getByText("William Shakespeare")).toBeDefined();

        expect(
            JSON.parse(
                localStorage.getItem("GlobalGameState") || "{}"
            ).authorGuessHistory
        ).toEqual(["William Shakespeare"]);

        await user.clear(input);
        await user.type(input, "Mario Puzo");
        await user.click(submitButton);

        expect(screen.getByText("Mario Puzo")).toBeDefined();

        const storedState = JSON.parse(
            localStorage.getItem("GlobalGameState") || "{}"
        );

        expect(storedState.guessedCorrectAuthor).toBe(true);
        expect(storedState.authorGuessHistory).toEqual([
            "William Shakespeare",
            "Mario Puzo",
        ]);

        expect(
            screen.getByRole("button", {
                name: /see results/i
            })
        ).toBeDefined();

    });
});