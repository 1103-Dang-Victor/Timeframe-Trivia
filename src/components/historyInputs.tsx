import { Field, Input, Label } from '@headlessui/react'
import { useState } from 'react';
import { Button } from "@headlessui/react";
import { useFilterContext } from '../hooks/filterContext';
import { ReducerActionType } from '../hooks/filterReducer';

const historyInput = () => {
    const [year, setYear] = useState("");
    const {filterContextState, filterContextDispatch} = useFilterContext();

    const validateYear = (e: React.ChangeEvent<HTMLInputElement>) => {
        let value = e.target.value;
        if (value.length > 4) value = value.slice(0,4);
        setYear(value);
    }

    return (
        <>
        <div className={`m-4 font-FunnelSans flex flex-row border-t-2 border-black pt-4 md: place-content-center`}>
            <Field className={``}>
                <Label className={`text-2xl font-bold`}>Enter your guess: </Label>
                <Input type="number" 
                placeholder="Enter a 4 digit year."
                disabled={filterContextState.guessedCorrectYear} 
                value={year} 
                onChange={validateYear} 
                className={`rounded-md 
                    border-2 border-black text-black outline-none p-2 text-2xl w-58
                    ${filterContextState.guessedCorrectYear && `bg-green-900 text-green-400 opacity-70
                    transition-colors duration-500`}`}>

                </Input>
            </Field>

            <Button 
            disabled={filterContextState.guessedCorrectYear} 
            onClick={() => {
                filterContextDispatch({
                    type: ReducerActionType.guessYearEvent,
                    payload: {inputGuess: year}
                })
            }} 
            className={`rounded border-2 border-black p-1 text-2xl data-hover:bg-black
                data-hover:text-offWhite mt-4 md:mt-0 md:m-4 md:p-2 md:px-4 h-13 self-end
                ${filterContextState.guessedCorrectYear && `bg-gray-700 text-gray-400 opacity-50
                transition-colors duration-500`}`}>
                Submit
            </Button>
        </div>

        <div className={`text-2xl col-auto gap-1 mt-2 text-center grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:place-items-center`}>
            {filterContextState.guessYearHistory.length > 0
                ? filterContextState.guessYearHistory.map((guess, i) => (
                    <div key={i} className={`flex flex-row items-center 
                        
                    `}>
                        <p className={`text-2xl m-2 p-3 flex-1/2 md:w-60
                            border-2 border-black rounded-md
                            ${Number(guess) < Number(filterContextState.correctYear) ? "bg-red-300"
                            : Number(guess) > Number(filterContextState.correctYear) ? "bg-yellow-200" : "bg-green-300"
                            } 
                            `}>{guess}</p>
                        <p className={`border-black border-2 rounded-md flex-1 md:w-30
                            p-3 justify-self-end 
                            ${Number(guess) < Number(filterContextState.correctYear) ? "bg-red-300"
                            : Number(guess) > Number(filterContextState.correctYear) ? "bg-yellow-200" : "bg-green-300"
                            } 
                            `}>{Number(guess) < Number(filterContextState.correctYear)
                            ? "Higher!"
                            : Number(guess) > Number(filterContextState.correctYear)
                            ? "Lower!"
                            : "Correct!"}</p>
                    </div>))
                : <p></p>}
        </div>
        
        <div className={`flex justify-center items-center`}>
            {filterContextState.guessedCorrectYear ? 
                <a href={`${import.meta.env.BASE_URL}stageTwo/`} className={`text-center mt-4`}>
                <button onClick={() => filterContextDispatch({ type: ReducerActionType.passUpFilters })} 
                className={`btn btn-outline btn-lg text-black border-black hover:text-white
                    border-2 text-xl font-bold mx-8 py-8 md:text-4xl md:w-2xl lg:text-xl`}>Continue</button>
            </a> : <p></p>}
        </div>

        </>
    )
}

export default historyInput;