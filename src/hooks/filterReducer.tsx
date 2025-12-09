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


export const levenshteinDistance = (str1 = '', str2 = '') => {
   const track = Array(str2.length + 1).fill(null).map(() =>
   Array(str1.length + 1).fill(null));
   for (let i = 0; i <= str1.length; i += 1) {
      track[0][i] = i;
   }
   for (let j = 0; j <= str2.length; j += 1) {
      track[j][0] = j;
   }
   for (let j = 1; j <= str2.length; j += 1) {
      for (let i = 1; i <= str1.length; i += 1) {
         const indicator = str1[i - 1] === str2[j - 1] ? 0 : 1;
         track[j][i] = Math.min(
            track[j][i - 1] + 1, // deletion
            track[j - 1][i] + 1, // insertion
            track[j - 1][i - 1] + indicator, // substitution
         );
      }
   }
   return track[str2.length][str1.length];
};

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

            const newState = {...state, guessYearHistory: newHistory, guessedCorrectYear: updatedBool};
            localStorage.setItem("GlobalGameState", JSON.stringify(newState));

            return { ...state, guessYearHistory: newHistory, guessedCorrectYear: updatedBool };
        }

        case ReducerActionType.setupYearEvent: {
            const { inputYear } = action.payload;
            console.log("Reducer received correctYear:", inputYear);

            const newState = {...state, correctYear: inputYear};
            localStorage.setItem("GlobalGameState", JSON.stringify(newState));
            
            return { ...state, correctYear: inputYear };
        }

        case ReducerActionType.setupAuthorEvent: {
            const { inputAuthor } = action.payload;
            let newAuthors;
            let authorString = String(inputAuthor).toUpperCase();
            console.log("Correct author is: ");
            console.log(authorString);
            newAuthors = [authorString];

            const newState = {...state, correctAuthorNames: newAuthors};
            localStorage.setItem("GlobalGameState", JSON.stringify(newState));

            return {...state, correctAuthorNames: newAuthors};
        }

        case ReducerActionType.guessAuthorEvent: {
            const { inputGuess } = action.payload;
            const storedAuthor = state.correctAuthorNames[0];  
            const guessString = inputGuess.toUpperCase();
            let updatedBool = false;
            console.log(levenshteinDistance(guessString, storedAuthor));

            if (levenshteinDistance(guessString, storedAuthor) < 5) {
                console.log("Close Guess Made!");
                updatedBool = true;
            } else if (levenshteinDistance(guessString, storedAuthor) >= 5) {
                console.log("Short Guess Made Invalid!");
                updatedBool = false;
            }

            const newHistory = [...state.authorGuessHistory, inputGuess];
            const newState = {...state, authorGuessHistory: newHistory, guessedCorrectAuthor: updatedBool};
            localStorage.setItem("GlobalGameState", JSON.stringify(newState));
            
            return {...state, authorGuessHistory: newHistory, guessedCorrectAuthor: updatedBool};
        }

        default:
            return state;
    }
};
