import { Field, Input, Label } from '@headlessui/react'
import { useState } from 'react';
import { Button } from "@headlessui/react";
import { useFilterContext } from '../hooks/filterContext';
import { ReducerActionType } from '../hooks/filterReducer';

const bookInput = () => {

    return (
        <>
            <p>Book Inputs Happening.</p>
        </>
    )
}

export default bookInput;