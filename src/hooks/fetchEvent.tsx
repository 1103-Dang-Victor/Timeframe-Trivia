import axios from "axios";
import { useEffect, useState } from "react";
import { generateDate } from "../utils/generateDate";
import { validateGeneratedDate } from "../utils/validateGeneration";

// https://api.wikimedia.org/wiki/Feed_API/Reference/On_this_day
// https://byabbe.se/on-this-day
// ex https://byabbe.se/on-this-day/4/6/events.json


export const fetchEventWithAxios = async (url:any) => {
    const response = await axios.get(url);
    return response.data;
}

const setupValidDate = ():string => {
    let date = generateDate();
    while (!validateGeneratedDate(date)) {
        date = generateDate();
    }

    return new Date(date).toISOString();
}

const getValidMonthParam = (inputDate: string):number => {
    let date = new Date(inputDate);
    return date.getMonth();
}

const getValidDayParam = (inputDate: string):number => {
    let date = new Date(inputDate);
    return date.getDate();
}

const fetchEvent = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        const fetchAPIForEvents = async () => {
            try {
                let params = setupValidDate();
                let month = getValidMonthParam(params);
                let day = getValidDayParam(params);

                console.log(day);
                console.log(month);

                
                const output = await fetchEventWithAxios(`https://byabbe.se/on-this-day/4/6/events.json`);
                
                

                setData(output);
                setError(null);
            } catch (err:any) {
                setError(err.message);
                setData(null);
            } finally {
                setLoading(false);
            };
        }

        fetchAPIForEvents();

    }, []);

    if (loading) return <div>Loading the historical event...</div>;
    if (error) return <div>Error: {error}</div>;

    console.log(data);
    const eventsArray = data?.['events'];
    console.log(eventsArray);

    return (
        <>
            <pre>{JSON.stringify(data, null, 2)}</pre>
        </>
    );
}

export default fetchEvent;