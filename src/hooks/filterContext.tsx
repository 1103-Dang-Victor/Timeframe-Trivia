import { createContext, useContext, type ReactNode, useReducer } from "react";
import { filterReducer, initialFilters, type FilterState, type ReducerAction } from "./filterReducer"

export type FilterContextType = {
    filterContextState: FilterState;
    filterContextDispatch: React.Dispatch<ReducerAction>;
}

export const FilterContext = createContext<FilterContextType | undefined>(undefined);

export function useFilterContext() {
    const filterConfiguration = useContext(FilterContext);

    if (filterConfiguration === undefined) {
        throw new Error("filterConfig was undefined!");
    }
    return filterConfiguration;
}

export const FilterProvider = ({children}: {children:ReactNode}) => {
    const init = () => {
        if (typeof window === "undefined") { //local storage workaround
            return initialFilters;
        }
        try {
            const stored = window.localStorage.getItem("GlobalGameState");
            if (stored) return JSON.parse(stored) as FilterState;
        } catch {}
        return initialFilters;
    };

    const [filterContextState, filterContextDispatch] =
        useReducer(filterReducer, initialFilters, init);

    return (
        <FilterContext.Provider value={{ filterContextState, filterContextDispatch }}>
            {children}
        </FilterContext.Provider>
    );
};