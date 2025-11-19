export type FilterState = {
    guessYear: string,
    guessYearHistory: string[],
    correctYear: string,
    guessedCorrectYear: boolean;
}

export const initialFilters: FilterState = {
    guessYear: "",
    guessYearHistory: [] as string[],
    correctYear: "",
    guessedCorrectYear: false
}

export const enum ReducerActionType {
    guessYearEvent,
    setupYearEvent
}

export type ReducerAction = 
    | {type:ReducerActionType.guessYearEvent; payload: {inputGuess: string}}
    | {type:ReducerActionType.setupYearEvent; payload: {inputYear: string}};

export const filterReducer = (state: FilterState, action: ReducerAction): FilterState => {
    switch (action.type) {
        case ReducerActionType.guessYearEvent: {
            const { inputGuess } = action.payload;
            const newHistory = [...state.guessYearHistory, inputGuess];
            let updatedBool = false;

            console.log("guessYearHistory (new):", newHistory);
            if (inputGuess === state.correctYear) {
                updatedBool = true;
            }
            console.log(updatedBool);
            return { ...state, guessYear: inputGuess, guessYearHistory: newHistory, guessedCorrectYear: updatedBool };
        }

        case ReducerActionType.setupYearEvent: {
            const { inputYear } = action.payload;
            console.log("Reducer received correctYear:", inputYear);
            return { ...state, correctYear: inputYear };
        }

        default:
            return state;
    }
};
