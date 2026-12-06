import { expect, it, describe, vi, afterEach } from "vitest";
import { generateDate, getValidDayParam, getValidMonthParam } from "../utils/generateDate";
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

describe("validateDateCases", () => {
    it("ensures expected dates fall within the bounds", () => {
        expect(validateGeneratedDate("1925-01-01")).toBe(false);
        expect(validateGeneratedDate("1925-12-31")).toBe(false);
    });
});

describe("validateParams", () => {
    it("ensures month and day params fall within range", () => {
        vi.stubEnv("TZ", "UTC");
        expect(getValidMonthParam("2020-10-01")).toBe(9); //month num is 0-11 ie 0 indexed
        expect(getValidDayParam("2020-10-07")).toBe(7); //day of month
        vi.unstubAllEnvs();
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


