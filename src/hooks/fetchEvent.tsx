import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { generateDate, getValidDayParam, getValidMonthParam } from "../utils/generateDate";
import { validateGeneratedDate, validEvent } from "../utils/validateGeneration";
import { useFilterContext } from "./filterContext";
import { ReducerActionType } from "./filterReducer";

//TODO: ensure fetching happens only once, and just once in a day
//check with local storage to ensure fetching should occur, otherewise, just fetch from local storage
//parse local storage into a temp string to use
//run through string to get the correct year to preserve history? 
// history also needs to be preserved on the inputs section through local storage as well..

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
    const {filterContextDispatch} = useFilterContext();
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

    const singleEvent: EventItem | null = useMemo(() => {
        if (!data?.events) return null;

        const eventsArray = data.events;
        let generatedIndex  = Math.floor(Math.random() * eventsArray.length);

        while (!validEvent(eventsArray[generatedIndex])) {
            generatedIndex = Math.floor(Math.random() * eventsArray.length);
        }
        return eventsArray[generatedIndex];
    }, [data]);

    useEffect(() => {
        if (!singleEvent) return;

        filterContextDispatch({
            type: ReducerActionType.setupYearEvent,
            payload: { inputYear: singleEvent.year }
        });

    }, [singleEvent, filterContextDispatch]);

    if (loading) return <div className="text-center text-2xl p-2 m-2"> Loading the historical event...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <>
            <p className={`m-4 p-2 text-2xl text-center`}>{singleEvent?.description}</p>
        </>
    );
}

export default fetchEvent;