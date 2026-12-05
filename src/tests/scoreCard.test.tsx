import ScoreCard from "../components/scoreCard";
import { initialFilters } from "../hooks/filterReducer";

import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";

describe("ScoreCard", () => {

    beforeEach(() => {
        localStorage.clear();
    });

    it("displays error message when no game state exists", () => {
        render(<ScoreCard />);
        expect(screen.getByText("Score could not be calculated.")).toBeDefined();
    });

    it("calculates and displays the correct score with populated values", async () => {
        const gameState = {
            ...initialFilters,
            guessYearHistory: ["1900", "1901"],
            authorGuessHistory: ["Mario Puzo", "Mario", "Puzo"],
        };
        localStorage.setItem(
            "GlobalGameState",
            JSON.stringify(gameState)
        );
        render(<ScoreCard />);

        await waitFor(() => {
            expect(screen.getByText("Total Guesses Made: 5")).toBeDefined();
            expect(screen.getByText("Total Year Guesses Made: 2")).toBeDefined();
            expect(screen.getByText("Total Author Guesses Made: 3")).toBeDefined();
            expect(screen.getByText("Year Guess Score: 4950")).toBeDefined();
            expect(screen.getByText("Author Guess Score: 4800")).toBeDefined();
            expect(screen.getByText(/Total Score: 9750/)).toBeDefined();
        });

    });

});