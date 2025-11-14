import type { EventItem } from "../hooks/fetchEvent";


export const validateGeneratedDate = (inputDate: string):boolean => {

    const date = new Date(inputDate);
    const dateDay = date.getDay();
    const dateMonth = date.getMonth();

    if ((dateMonth >= 1 && dateMonth <= 12) && (dateDay >= 1 && dateDay <= 31)) {
        return true;
    }

    return false;
}

export const validEvent = (inputEvent: EventItem):boolean => {
    const event = inputEvent;
    
    if (inputEvent.year.length == 4) {
        if (Number(inputEvent.year) >= 1700 && Number(inputEvent.year) <= 2025) {
            return true;
        }
    }
    return false;
}