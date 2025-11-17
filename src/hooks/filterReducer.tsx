export type FilterState = {
    guessYear: string,
    guessYearHistory: string[],
    guessMonth: string,
    guessMonthHistory: string[],
    guessDay: string,
    guessDayHistory: string[];
    correctYear: string,
    correctMonth: string,
    correctDay: string;
}

export const initialFilters: FilterState = {
    guessYear: "",
    guessYearHistory: [] as string[],
    guessMonth: "",
    guessMonthHistory: [] as string[],
    guessDay: "",
    guessDayHistory: [] as string[],
    correctYear: "",
    correctMonth: "",
    correctDay: ""
}

export const enum ReducerActionType {
    guessYearEvent,
    setupYear
}

export type ReducerAction = 
    | {type:ReducerActionType.guessYearEvent; payload: {inputGuess: string, correctYear: string, category: string}}
    | {type:ReducerActionType.setupYear; payload: {correctYear: string}};

export const filterReducer = (state:FilterState, action: ReducerAction):FilterState => {
    switch(action.type) {
        case ReducerActionType.guessYearEvent: {
        const {inputGuess, correctYear, category} = action.payload;
        let updatedGuesses: string[] = [];

        if (inputGuess === correctYear) {
            
        } else {

        }


        }
        case ReducerActionType.setupYear: {
            
        }
        default:
            return state;
    }
}

/* 
export const filterReducer = (state: FilterState, action: ReducerAction):FilterState => {
    switch(action.type) {
        case ReducerActionType.promoFilterEvent: {
                const {category, value, preValue} = action.payload;
                let updatedFilters: string[] = [];
                //if value is found to exist in filterList --> remove from list
                //otherwise --> add to the list 
                if (preValue) {
                    updatedFilters = state[category].filter((element) => element !== value);
                } else {
                    updatedFilters = [...state[category], value];
                }

                return {...state, [category]: updatedFilters, filtersActive: false};
            }
 */