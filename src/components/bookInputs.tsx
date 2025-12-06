import { Field, Input, Label } from '@headlessui/react'
import { useState } from 'react';
import { Button } from "@headlessui/react";
import { useFilterContext } from '../hooks/filterContext';
import { ReducerActionType } from '../hooks/filterReducer';

const bookInput = () => {
    const [authorGuess, setAuthorGuess] = useState("");
    const {filterContextState, filterContextDispatch} = useFilterContext();

    const validateAuthorGuess = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;

        if (value.length > 35) value = value.slice(0,4);
        setAuthorGuess(value);
    }

    return (
        <>
            <div>
                <p>Book Inputs Happening.</p>
            </div>
            
        </>
    )
}

export default bookInput;