import { Field, Input, Label } from '@headlessui/react'
import { useState } from 'react';
import { Button } from "@headlessui/react";
import { useFilterContext } from '../hooks/filterContext';
import { levenshteinDistance, ReducerActionType } from '../hooks/filterReducer';

const bookInput = () => {
    const [authorGuess, setAuthorGuess] = useState("");
    const {filterContextState, filterContextDispatch} = useFilterContext();

    const validateAuthorGuess = (e: React.ChangeEvent<HTMLInputElement>) => {
        let value = e.target.value;
        if (value.length > 35) value = value.slice(0,35);
        setAuthorGuess(value);
    }

    return (
        <>
            <div className={`m-4 font-FunnelSans flex flex-row border-t-2 border-black pt-4 md: place-content-center`}>
                <Field className={``}>
                    <Label className={`text-2xl font-bold`}>Enter your guess: </Label>
                    <Input type="text" 
                    placeholder="Enter the author's name"
                    disabled={filterContextState.guessedCorrectAuthor} 
                    value={authorGuess} 
                    onChange={validateAuthorGuess} 
                    className={`rounded-md 
                    border-2 border-black text-black outline-none p-2 text-2xl w-auto md:w-2xl
                    ${filterContextState.guessedCorrectAuthor && `bg-green-900 text-green-400 opacity-70
                    transition-colors duration-500`}`}>

                    </Input>
                </Field>
            </div>

            <div className={`m-4 p-2 font-FunnelSans flex place-content-center`}>
                <Button 
                disabled={filterContextState.guessedCorrectAuthor} 
                onClick={() => {
                    filterContextDispatch({
                        type: ReducerActionType.guessAuthorEvent,
                        payload: {inputGuess: authorGuess}
                    })
                }} 
                className={`rounded border-2 border-black text-2xl data-hover:bg-black
                data-hover:text-offWhite p-4
                ${filterContextState.guessedCorrectAuthor && `bg-gray-700 text-gray-400 opacity-50
                transition-colors duration-500`}`}>
                    Submit
                </Button>
            </div>
            
            <div className={`text-2xl col-auto gap-1 mt-2 text-center grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:place-items-center`}>
            {filterContextState.authorGuessHistory.length > 0
                ? filterContextState.authorGuessHistory.map((guess, i) => (
                    <div key={i} className={`flex flex-row items-center 
                        
                    `}>
                        <p className={`text-2xl m-2 p-3 flex-1/2 md:w-60
                            border-2 border-black rounded-md
                            ${filterContextState.guessedCorrectAuthor && 
                            (levenshteinDistance(filterContextState.authorGuessHistory.at(i), filterContextState.correctAuthorNames.at(0)) < 5) 
                            ? "bg-green-300"
                            : "bg-red-300"
                            } 
                            `}>{guess}</p>
                    </div>)): <p></p>}
            </div>

            <div className={`flex justify-center items-center`}>
            {filterContextState.guessedCorrectAuthor ? 
                <a href={`${import.meta.env.BASE_URL}statsPage/`} className={`text-center mt-4`}>
                <button onClick={() => filterContextDispatch({ type: ReducerActionType.passUpFilters })}
                className={`btn btn-neutral btn-outline btn-lg
                    border-2 text-xl font-bold mx-8 py-8 md:text-4xl md:w-2xl lg:text-xl`}>See Results</button>
            </a> : <p></p>}
            </div>
        </>
    )
}

export default bookInput;