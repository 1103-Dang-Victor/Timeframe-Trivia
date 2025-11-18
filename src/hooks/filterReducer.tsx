export type FilterState = {
    guessYear: string,
    guessYearHistory: string[],
    correctYear: string,
    guessedCorrectly: boolean;
}

export const initialFilters: FilterState = {
    guessYear: "",
    guessYearHistory: [] as string[],
    correctYear: "",
    guessedCorrectly: false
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
            return {...state, guessYear: inputGuess, guessYearHistory: [...state.guessYearHistory, inputGuess]};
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
