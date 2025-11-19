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
        <div className={`font-FunnelSans flex flex-row border-t-2 border-black pt-4 md: place-content-center overflow-hidden`}>
            <Field className={``}>
                <Label className={`text-2xl font-bold`}>Enter your guess: </Label>
                <Input type="number" value={year} onChange={validateYear} className={`rounded-md 
                    border-2 border-black text-black outline-none p-2 text-2xl w-3xs`}></Input>
            </Field>

            <Button onClick={() => {
                filterContextDispatch({
                    type: ReducerActionType.guessYearEvent,
                    payload: {inputGuess: year}
                })
            }} className={`rounded border-2 border-black p-3 text-2xl data-hover:bg-black
                data-hover:text-offWhite mt-4 md:mt-0 md:m-4 md:p-2 md:px-4`}>Submit</Button>
        </div>

        <div className={`grid-flow-col text-2xl col-auto text-center`}>
            {filterContextState.guessYearHistory.length > 0
                ? filterContextState.guessYearHistory.map((guess, i) => (
                    <div key={i} className={`flex flex-row items-center`}>
                        <p className={`text-2xl m-2 p-3 w-60
                            border-2 border-black rounded-md`}>{guess}</p>
                        <p className={`border-black border-2 rounded-md w-30
                            p-3 justify-self-end`}>{Number(guess) < Number(filterContextState.correctYear)
                            ? "Higher!"
                            : Number(guess) > Number(filterContextState.correctYear)
                            ? "Lower!"
                            : "Correct!"}</p>
                    </div>))
                : <p></p>}
        </div>

        </>
    )
}

export default historyInput;