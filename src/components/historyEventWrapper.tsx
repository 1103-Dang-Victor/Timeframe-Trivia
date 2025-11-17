import { Field, Input, Label } from '@headlessui/react'
import { useState } from 'react';
import { Button } from "@headlessui/react";

const handleYearSubmit = () => {
    console.log("Button Clicked");
}

const historyInput = () => {
    const [year, setYear] = useState("");

    const validateYear = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;

        if (value.length > 4) value = value.slice(0,4);
        setYear(value);
    }

    return (
        <div className='font-FunnelSans'>
            <Field>
                <Label className={`text-2xl font-bold`}>Enter your guess: </Label>
                <Input type="number" value={year} onChange={validateYear} className={`rounded-md 
                    border-2 border-black text-black outline-none p-2 text-2xl`}></Input>
            </Field>

            <Button onClick={handleYearSubmit} className={`rounded border-2 border-black p-2 m-2 text-2xl data-hover:bg-black
                data-hover:text-offWhite`}>Submit</Button>
        </div>
    )
}

export default historyInput;