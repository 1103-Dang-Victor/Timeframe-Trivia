import axios from "axios";
import { useEffect, useState } from "react";
import { generateDate, getValidDayParam, getValidMonthParam } from "../utils/generateDate";
import { validateGeneratedDate, validEvent } from "../utils/validateGeneration";

// https://api.wikimedia.org/wiki/Feed_API/Reference/On_this_day
// https://byabbe.se/on-this-day
// ex https://byabbe.se/on-this-day/4/6/events.json
type WikipediaEntry = {
  title: string;
  wikipedia: string;
}

export type EventItem = {
  year: string;
  description: string;
  wikipedia: WikipediaEntry[];
}

type EventData = {
  wikipedia: string;
  date: string;
  events: EventItem[];
}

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

const fetchEvent = () => {
    const [data, setData] = useState<EventData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        const fetchAPIForEvents = async () => {
            try {
                let params = setupValidDate();
                let month = getValidMonthParam(params);
                let day = getValidDayParam(params);

                //const output = await fetchEventWithAxios(`https://byabbe.se/on-this-day/${month}/${day}/events.json`);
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

    let eventsArray = data?.events;
    let generatedIndex;
    let singleEvent;
    if (eventsArray) {
        generatedIndex = Math.floor(Math.random() * eventsArray.length);
        while (!validEvent(eventsArray[generatedIndex])) {
            generatedIndex = Math.floor(Math.random() * eventsArray.length);
        }

        singleEvent = eventsArray[generatedIndex];
    }
    
    console.log(singleEvent);

    return (
        <>
            <p>output goes here</p>
            {/*  <pre>{JSON.stringify(data, null, 2)}</pre>  */}
        </>
    );
}

export default fetchEvent;