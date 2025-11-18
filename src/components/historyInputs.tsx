import { Field, Input, Label } from '@headlessui/react'
import { useState } from 'react';
import { Button } from "@headlessui/react";
import { useFilterContext } from '../hooks/filterContext';
import { ReducerActionType } from '../hooks/filterReducer';

const handleYearSubmit = () => {
    console.log("Button Clicked");
}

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
        <div className='font-FunnelSans flex flex-row border-t-2 border-black pt-4'>
            <Field>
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
                data-hover:text-offWhite mt-4`}>Submit</Button>
        </div>

        <div className={`grid-flow-row`}>
            <p> Guess A </p>
            <p> Guess B </p>
        </div>

        </>
    )
}

export default historyInput;