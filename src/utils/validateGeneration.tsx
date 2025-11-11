

export const validateGeneratedDate = (inputDate: string):boolean => {

    const date = new Date(inputDate);
    const dateDay = date.getDay();
    const dateMonth = date.getMonth();
    const dateYear = date.getFullYear();

    if ((dateYear >= -500 && dateYear <= 2022) && (dateMonth >= 1 && dateMonth <= 12) && (dateDay >= 1 && dateDay <= 31)) {
        return true;
    }

    return false;
}