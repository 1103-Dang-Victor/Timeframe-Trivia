

export const validateGeneratedDate = (inputDate: string):boolean => {

    const date = new Date(inputDate);
    const dateDay = date.getDay();
    const dateMonth = date.getMonth();

    if ((dateMonth >= 1 && dateMonth <= 12) && (dateDay >= 1 && dateDay <= 31)) {
        return true;
    }

    return false;
}