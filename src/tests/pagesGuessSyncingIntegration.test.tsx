import { describe, it, expect, beforeEach, vi, afterEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FilterProvider } from "../hooks/filterContext";
import axios from "axios";
import { fetchEventWithAxios } from "../hooks/fetchEvent";

import { generateDate, getValidDayParam, getValidMonthParam } from "../utils/generateDate";
import { validateGeneratedDate, validEvent } from "../utils/validateGeneration";

import FetchEvent from "../hooks/fetchEvent";
import FetchBook from "../hooks/fetchBook";

import ScoreCard from "../components/scoreCard";
import HistoryInput from "../components/historyInputs";
import BookInput from "../components/bookInputs";

//mock like everything i guess
vi.mock("../hooks/fetchEvent", async (importOriginal) => {
    const actual = await importOriginal<typeof import("../hooks/fetchEvent")>();

    return {
        ...actual,
        fetchEventWithAxios: vi.fn(),
    };
});

vi.mock("axios", () => ({
    default: {
    get: vi.fn(),
    },
}));

vi.mock("../utils/generateDate", () => ({
    generateDate: vi.fn(),
    getValidDayParam: vi.fn(),
    getValidMonthParam: vi.fn(),
}));

vi.mock("../utils/validateGeneration", () => ({
    validateGeneratedDate: vi.fn(),
    validEvent: vi.fn(),
}));

describe("Guess Sync between pages", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        localStorage.clear();

        vi.spyOn(Math, "random").mockReturnValue(0);

        vi.mocked(generateDate).mockReturnValue("1969-07-20");
        vi.mocked(validateGeneratedDate).mockReturnValue(true);
        vi.mocked(getValidMonthParam).mockReturnValue(7);
        vi.mocked(getValidDayParam).mockReturnValue(20);
        vi.mocked(validEvent).mockReturnValue(true);

        vi.mocked(fetchEventWithAxios).mockResolvedValue({
            docs: [
                {
                    title: "The Godfather",
                    author_name: ["Mario Puzo"],
                    cover_edition_key: "OL12345M",
                },
            ],
        });
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });


    it("completes both rounds and displays the correct final score", async () => {
        const user = userEvent.setup();

        vi.mocked(axios.get).mockResolvedValue({
            data: {
                wikipedia: "https://wikipedia.org/wiki/July_20",
                date: "July 20",
                events: [
                    {
                        year: "1969",
                        description: "Apollo 11 lands on the Moon.",
                        wikipedia: [],
                    },
                ],
            },
        });

        const roundOne = render(
            <FilterProvider>
                <FetchEvent />
                <HistoryInput />
            </FilterProvider>
        );

        expect(await screen.findByText("Apollo 11 lands on the Moon.")).toBeDefined();
        expect(axios.get).toHaveBeenCalledWith("https://byabbe.se/on-this-day/7/20/events.json");

        //start guess for history year input
        const yearInput = screen.getByPlaceholderText(/year/i);
        await user.type(yearInput, "1969");
        await user.click(screen.getByRole("button", { name: /submit/i }));

        await waitFor(() => {
            const state = JSON.parse(
                localStorage.getItem("GlobalGameState") || "{}"
            );

            expect(state.correctYear).toBe("1969");
            expect(state.guessedCorrectYear).toBe(true);
            expect(state.guessYearHistory).toEqual(["1969"]);
        });

        //continue to next
        await user.click(
            screen.getByRole("button", { name: /continue/i })
        );

        // persistence check
        expect(
            JSON.parse(localStorage.getItem("GlobalGameState") || "{}").correctYear
        ).toBe("1969");
        roundOne.unmount();

        //start guess for book author now

        render(
            <FilterProvider>
                <FetchBook />
                <BookInput />
            </FilterProvider>
        );

        expect(await screen.findByText("The Godfather")).toBeDefined();
        expect(fetchEventWithAxios).toHaveBeenCalledTimes(1);
        expect(fetchEventWithAxios).toHaveBeenCalledWith("https://openlibrary.org/search.json?subject=fiction&first_publish_year=1969&limit=1");

        await waitFor(() => {
            const state = JSON.parse(
                localStorage.getItem("GlobalGameState") || "{}"
            );

            expect(state.correctAuthorNames).toEqual([
                "MARIO PUZO"
            ]);
        });

        const authorInput = screen.getByPlaceholderText(/author's name/i);

        await user.type(authorInput, "Mario Puzo");
        await user.click(screen.getByRole("button", { name: /submit/i }));

        await waitFor(() => {
            const state = JSON.parse(
                localStorage.getItem("GlobalGameState") || "{}"
            );

            expect(state.guessedCorrectAuthor).toBe(true);
            expect(state.authorGuessHistory).toEqual([
                "Mario Puzo"
            ]);
        });

        expect(screen.getByRole("button", { name: /see results/i })).toBeDefined();
        await user.click(screen.getByRole("button", { name: /see results/i }));
        const finalState = JSON.parse(localStorage.getItem("GlobalGameState") || "{}");

        expect(finalState.correctYear).toBe("1969");
        expect(finalState.correctAuthorNames).toEqual(["MARIO PUZO"]);
        expect(finalState.guessYearHistory).toEqual(["1969"]);
        expect(finalState.authorGuessHistory).toEqual(["Mario Puzo"]);
        expect(finalState.guessedCorrectYear).toBe(true);
        expect(finalState.guessedCorrectAuthor).toBe(true);

        //score card page time

        render(<ScoreCard />);

        expect(await screen.findByText("Total Guesses Made: 2")).toBeDefined();
        expect(screen.getByText("Total Year Guesses Made: 1")).toBeDefined();
        expect(screen.getByText("Total Author Guesses Made: 1")).toBeDefined();
        expect(screen.getByText("Year Guess Score: 5000")).toBeDefined();
        expect(screen.getByText("Author Guess Score: 5000")).toBeDefined();
        expect(screen.getByText("Total Score: 10000")).toBeDefined();
    });
});