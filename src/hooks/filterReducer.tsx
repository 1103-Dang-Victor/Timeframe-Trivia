export type FilterState = {
    guessYearHistory: string[],
    correctYear: string,
    guessedCorrectYear: boolean,
    authorGuessHistory: string[],
    correctAuthorNames: string[],
    guessedCorrectAuthor: boolean;
}

export const initialFilters: FilterState = {
    guessYearHistory: [] as string[],
    correctYear: "",
    guessedCorrectYear: false,
    authorGuessHistory: [] as string[],
    correctAuthorNames: [] as string[],
    guessedCorrectAuthor: false
}

export const enum ReducerActionType {
    guessYearEvent,
    setupYearEvent,
    guessAuthorEvent,
    setupAuthorEvent,
    guessTriviaEvent,
    setupTriviaEvent
}

export type ReducerAction = 
    | {type:ReducerActionType.guessYearEvent; payload: {inputGuess: string}}
    | {type:ReducerActionType.setupYearEvent; payload: {inputYear: string}}
    | {type:ReducerActionType.setupAuthorEvent; payload: {inputAuthor: string}}
    | {type:ReducerActionType.guessAuthorEvent; payload: {inputGuess: string}};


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

        case ReducerActionType.setupAuthorEvent: {
            const { inputAuthor } = action.payload;
            let newAuthors;
            let authorString = String(inputAuthor).toUpperCase();
            newAuthors = [authorString];

            return {...state, correctAuthorNames: newAuthors};
        }

        case ReducerActionType.guessAuthorEvent: {
            //determine how many letters off from the actual author name as approximation
            // use that to show if the guess was correct or not 

            return {...state};
        }

        default:
            return state;
    }
};
