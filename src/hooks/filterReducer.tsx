export type FilterState = {
    guessYearHistory: string[],
    correctYear: string,
    guessedCorrectYear: boolean,
    guessMonthHistory: string[],
    correctMonth: string,
    guessedCorrectMonth: boolean,
    guessDayHistory: string[],
    correctDay: string,
    guessedCorrectDay: boolean;
}

export const initialFilters: FilterState = {
    guessYearHistory: [] as string[],
    correctYear: "",
    guessedCorrectYear: false,
    guessMonthHistory: [] as string[],
    correctMonth: "",
    guessedCorrectMonth: false,
    guessDayHistory: [] as string[],
    correctDay: "",
    guessedCorrectDay: false
}

export const enum ReducerActionType {
    guessYearEvent,
    setupYearEvent,
    guessMonthEvent,
    setupMonthEvent,
    guessDayEvent,
    setupDayEvent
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

            //console.log("guessYearHistory (new):", newHistory);
            if (inputGuess === state.correctYear) {
                updatedBool = true;
            }
            //console.log(updatedBool);

            const newState = {
                ...state, guessYearHistory: newHistory, guessedCorrectYear: updatedBool
            };
            localStorage.setItem("GlobalGameState", JSON.stringify(newState));

            return { ...state, guessYearHistory: newHistory, guessedCorrectYear: updatedBool };
        }

        case ReducerActionType.setupYearEvent: {
            const { inputYear } = action.payload;
            console.log("Reducer received correctYear:", inputYear);

            const newState = {
                ...state, correctYear: inputYear
            };
            localStorage.setItem("GlobalGameState", JSON.stringify(newState));
            
            return { ...state, correctYear: inputYear };
        }

        default:
            return state;
    }
};
