import { Description, Field, Input, Label } from '@headlessui/react'


const bookComponent = () => {

    return (
        <div>
            <Field>
                <Label className={`font-bold`}>Enter your guess: </Label>
                <Description className={``}>Description will vary depending on progress</Description>
                <Input type="text" className={`rounded-md border-2 border-black text-black outline-none p-2`}></Input>
            </Field>
        </div>
    )
}

export default bookComponent;