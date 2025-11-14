import { Description, Field, Input, Label } from '@headlessui/react'
import FetchEvent from '../hooks/fetchEvent.tsx';
import { validateYearInput } from '../utils/validateInputs.tsx';


const bookComponent = () => {
    

    return (
        <div className='font-FunnelSans'>
            <p className={`text-2xl text-center mb-2`}><b>Round 1</b> of <b>3</b></p>
            <p className={`text-2xl text-center`}> What year did this event occur?</p>

            <FetchEvent />
            <br />
            <Field>
                <Label className={`text-2xl font-bold`}>Enter your guess: </Label>
                <Input type="text" onChange={validateYearInput} className={`rounded-md 
                    border-2 border-black text-black outline-none p-2 text-2xl`}></Input>
            </Field>

            
        </div>
    )
}

export default bookComponent;