import { describe, it, expect, beforeEach } from "vitest";
import {filterReducer,initialFilters,ReducerActionType} from "../hooks/filterReducer";

describe("filterReducer", () => {
    beforeEach(() => {
        localStorage.clear();
    });

    it("return initial state on resetGame call", () => {
        localStorage.setItem("GlobalGameState", "some data");
        const result = filterReducer(initialFilters, {
            type: ReducerActionType.resetGame,
        });

        expect(result).toEqual(initialFilters);
        expect(localStorage.getItem("GlobalGameState")).toBeNull();
    });

    it("set correct year on setupYearEvent call", () => {
        const result = filterReducer(initialFilters, {
            type: ReducerActionType.setupYearEvent,
            payload: { inputYear: "1969" },
        });

        expect(result.correctYear).toBe("1969");
        expect(JSON.parse(localStorage.getItem("GlobalGameState") || "{}").correctYear).toBe("1969");
    });

    it("add to history on guessYearEvent call", () => {
        const result = filterReducer(initialFilters, {
            type: ReducerActionType.guessYearEvent,
            payload: { inputGuess: "1969" },
        });
        expect(result.guessYearHistory).toEqual(["1969"]);
        expect(JSON.parse(localStorage.getItem("GlobalGameState") || "{}").guessYearHistory).toEqual(["1969"]);
    });

    it("sets guessedCorrectYear to true when the guess is correct", () => {

        const state = {
            ...initialFilters,
            correctYear: "1969",
        };

        const result = filterReducer(state, {
            type: ReducerActionType.guessYearEvent,
            payload: { inputGuess: "1969" },
        });

        expect(result.guessedCorrectYear).toBe(true);
    });

    it("sets guessedCorrectYear to false when the guess is incorrect", () => {

        const state = {
            ...initialFilters,
            correctYear: "1969",
        };

        const result = filterReducer(state, {
            type: ReducerActionType.guessYearEvent,
            payload: { inputGuess: "1970" },
        });

        expect(result.guessedCorrectYear).toBe(false);
    });

    it("sets the correct author name in uppercase", () => {

        const result = filterReducer(initialFilters, {
            type: ReducerActionType.setupAuthorEvent,
            payload: { inputAuthor: "Mario Puzo" },
        });

        expect(result.correctAuthorNames).toEqual(["MARIO PUZO"]);

        expect(JSON.parse(localStorage.getItem("GlobalGameState") || "{}").correctAuthorNames).toEqual(["MARIO PUZO"]);
    });

    it("adds an author guess to authorGuessHistory upon event", () => {
        const state = {
            ...initialFilters,
            correctAuthorNames: ["MARIO PUZO"],
        };
        const result = filterReducer(state, {
            type: ReducerActionType.guessAuthorEvent,
            payload: { inputGuess: "Mario Puzo" },
        });
        expect(result.authorGuessHistory).toEqual(["Mario Puzo"]);
    });

    it("handle guessed correct author when guess is close enough", () => {
        const state = {
            ...initialFilters,
            correctAuthorNames: ["MARIO PUZO"],
        };
        const result = filterReducer(state, {
            type: ReducerActionType.guessAuthorEvent,
            payload: { inputGuess: "MARIO PUZO" },
        });

        expect(result.guessedCorrectAuthor).toBe(true);
    });

    it("ensure incorrect author guesses are handled", () => {
        const state = {
            ...initialFilters,
            correctAuthorNames: ["MARIO PUZO"],
        };
        const result = filterReducer(state, {
            type: ReducerActionType.guessAuthorEvent,
            payload: { inputGuess: "WILLIAM SHAKESPEARE" },
        });

        expect(result.guessedCorrectAuthor).toBe(false);
    });

    it("store state in localStorage when passUpFilters called", () => {
        const state = {
            ...initialFilters,
            correctYear: "1969",
            correctAuthorNames: ["MARIO PUZO"],
        };
        const result = filterReducer(state, {
            type: ReducerActionType.passUpFilters,
        });

        expect(result).toEqual(state);
        expect(JSON.parse(localStorage.getItem("GlobalGameState") || "{}")).toEqual(state);
    });

});
