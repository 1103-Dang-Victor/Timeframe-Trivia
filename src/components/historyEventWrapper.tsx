import { Description, Field, Input, Label } from '@headlessui/react'
import FetchEvent from '../hooks/fetchEvent.tsx';


const bookComponent = () => {
    

    return (
        <div>
            <p className={`font-FunnelSans text-2xl`}><b>Round 1</b> of <b>3</b></p>
            <p className={`font-FunnelSans text-2xl`}> What year did this event occur? Your response should be between year x and year y</p>
            <Field>
                <Label className={`font-bold`}>Enter your guess: </Label>
                <Description className={``}>Description will vary depending on progress</Description>
                <Input type="text" className={`rounded-md border-2 border-black text-black outline-none p-2`}></Input>
            </Field>

            <FetchEvent />
        </div>
    )
}

export default bookComponent;