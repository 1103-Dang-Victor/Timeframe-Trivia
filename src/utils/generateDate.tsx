export const generateDate = ():string => {
    const startDate = new Date("1925-01-01");
    const endDate = new Date("2021-01-01");
    const randomTime = startDate.getTime() + Math.random() * (endDate.getTime() - startDate.getTime());

    return new Date(randomTime).toISOString();
}

export const getValidMonthParam = (inputDate: string):number => {
    let date = new Date(inputDate);
    return date.getMonth();
}

export const getValidDayParam = (inputDate: string):number => {
    let date = new Date(inputDate);
    return date.getDate();
}