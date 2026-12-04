import { expect, it, describe } from "vitest";
import { generateDate } from "../utils/generateDate";
import type { EventItem } from "../hooks/fetchEvent";
import { validateGeneratedDate, validEvent } from "../utils/validateGeneration";

describe("generateNewDate", () => {

    it("ensures date is valid staying in the bounds while also being a ISO string ", () => {
        const startDate = new Date("1925-01-01").getTime();
        const endDate = new Date("2024-01-01").getTime();
        const iso = generateDate();
        const parsed = Date.parse(iso);

        expect(parsed).toBeGreaterThanOrEqual(startDate);
        expect(parsed).toBeLessThanOrEqual(endDate);
    });

});

describe("validateDateEdgeCases", () => {
    it("ensures expected dates fall within the bounds", () => {
        expect(validateGeneratedDate("1925-01-01")).toBe(true);
        expect(validateGeneratedDate("1925-12-31")).toBe(true);
    });
});

describe("validEvent", () => {
    const basicEvent = (year:string): EventItem => ({year, description:"basic event", wikipedia: []}) as EventItem;

    //if (Number(inputEvent.year) >= 1700 && Number(inputEvent.year) <= 2025) {
    //check within bounds
    it("stays within the bounds of the date range", () => {
        expect(validEvent(basicEvent("1700"))).toBe(true);
        expect(validEvent(basicEvent("1900"))).toBe(true);
        expect(validEvent(basicEvent("2025"))).toBe(true);
    });
    
    //check outside the bounds
    it("returns false if outside bounds of the date range", () => {
        expect(validEvent(basicEvent("1666"))).toBe(false);
        expect(validEvent(basicEvent("2028"))).toBe(false);
        expect(validEvent(basicEvent("1700832"))).toBe(false);
        expect(validEvent(basicEvent(""))).toBe(false);
    });

});


