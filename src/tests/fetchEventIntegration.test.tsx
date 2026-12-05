import { FilterProvider } from "../hooks/filterContext";
import FetchEvent from "../hooks/fetchEvent";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";

import { generateDate,getValidDayParam,getValidMonthParam} from "../utils/generateDate";
import { validEvent,validateGeneratedDate} from "../utils/validateGeneration";
import axios from "axios";

//mock everything as needed 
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

describe("fetchEvent INTEGRATION TEST", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        localStorage.clear();

        vi.spyOn(Math, "random").mockReturnValue(0); //remove randomness from generateDate
        vi.mocked(generateDate).mockReturnValue("1969-07-20");
        vi.mocked(validateGeneratedDate).mockReturnValue(true);
        vi.mocked(getValidMonthParam).mockReturnValue(7);
        vi.mocked(getValidDayParam).mockReturnValue(20);
        vi.mocked(validEvent).mockReturnValue(true);
    });

afterEach(() => {
    vi.restoreAllMocks();
});

  it("fetches event and store correct year", async () => {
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

    render(
        <FilterProvider>
            <FetchEvent />
        </FilterProvider>
    );

    await waitFor(() => {
    expect(screen.getByText("Apollo 11 lands on the Moon.")).toBeDefined();
    });

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith("https://byabbe.se/on-this-day/7/20/events.json");

    //debug
    // expect(generateDate).toHaveBeenCalled();
    // expect(validateGeneratedDate).toHaveBeenCalled();
    // expect(getValidMonthParam).toHaveBeenCalled();
    // expect(getValidDayParam).toHaveBeenCalled();
    // expect(validEvent).toHaveBeenCalled();

    await waitFor(() => {
        const storedState = JSON.parse(
            localStorage.getItem("GlobalGameState") || "{}"
        );
        expect(storedState.correctYear).toBe("1969");
        });
    });
});
