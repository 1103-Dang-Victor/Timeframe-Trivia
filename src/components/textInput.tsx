import { Description, Field, Input, Label } from '@headlessui/react'

const TextInputComponent = () => {

    return (
        <>
            <Field>
                <Label>Enter your guess: </Label>
                <Description>Description will vary depending on progress</Description>
                <Input></Input>
            </Field>
        </>
    )
}

export default TextInputComponent;