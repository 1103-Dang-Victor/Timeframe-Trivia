import { Description, Field, Input, Label } from '@headlessui/react'
import { generateDate } from '../utils/generateDate.tsx';
import FetchEvent from '../hooks/fetchEvent.tsx';


const bookComponent = () => {

    //const temp:string = generateDate();
    

    return (
        <div>
            <p>The Random Generated Date was: </p>
            {/* <p>{temp}</p> */}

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