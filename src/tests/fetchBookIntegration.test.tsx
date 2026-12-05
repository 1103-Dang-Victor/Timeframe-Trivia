import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import FetchBook from "../hooks/fetchBook";
import { fetchEventWithAxios } from "../hooks/fetchEvent";
import { FilterProvider } from "../hooks/filterContext";

vi.mock("../hooks/fetchEvent", () => ({
    fetchEventWithAxios: vi.fn(),
}));

describe("FetchBook INTEGRATION TEST", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        localStorage.clear();
        localStorage.setItem(
            "GlobalGameState",
            JSON.stringify({
                correctYear: "1969",
            })
        );
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("fetch book and displays correctly", async () => {
        vi.mocked(fetchEventWithAxios).mockResolvedValue({
            docs: [
                {
                    title: "The Godfather",
                    author_name: ["Mario Puzo"],
                    cover_edition_key: "OL12345M",
                },
            ],
        });

        render(
            <FilterProvider>
                <FetchBook />
            </FilterProvider>
        );

        await waitFor(() => {
            expect(screen.getByText("The Godfather")).toBeDefined();
        });
        expect(screen.getByText("1969")).toBeDefined();
        expect(fetchEventWithAxios).toHaveBeenCalledTimes(1);
        expect(fetchEventWithAxios).toHaveBeenCalledWith("https://openlibrary.org/search.json?subject=fiction&first_publish_year=1969&limit=1");
        expect(fetchEventWithAxios).toHaveBeenCalled();

    });


    it("displays an error when 0 books found", async () => {
        vi.mocked(fetchEventWithAxios).mockResolvedValue({
            docs: [],
        });

        render(
            <FilterProvider>
                <FetchBook />
            </FilterProvider>
        );

    await waitFor(() => {
        expect(screen.getByText("Error: No books found")).toBeDefined();
        });
    });

    it("display book info even when no cover is available via just text", async () => {
        vi.mocked(fetchEventWithAxios).mockResolvedValue({
            docs: [
                {
                    title: "The Godfather",
                    author_name: ["Mario Puzo"],
                },
            ],
        });

        render(
            <FilterProvider>
                <FetchBook />
            </FilterProvider>
        );

        await waitFor(() => {
            expect(screen.getByText("The Godfather")).toBeDefined();
        });
        expect(screen.queryByRole("img")).toBeNull();
    });

});