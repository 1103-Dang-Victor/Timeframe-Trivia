import { useEffect, useMemo, useState } from "react";
import { generateDate, getValidDayParam, getValidMonthParam } from "../utils/generateDate";
import { validateGeneratedDate, validEvent } from "../utils/validateGeneration";
import { useFilterContext } from "./filterContext";
import { ReducerActionType } from "./filterReducer";
import { fetchEventWithAxios } from "./fetchEvent";

// https://openlibrary.org/search.json?q=*&first_publish_year=YYYY
// https://openlibrary.org/search/howto
// https://github.com/w3slley/bookcover-api



const fetchBook = () => {
    const {filterContextState, filterContextDispatch} = useFilterContext();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAPIForBooks = async () => {
            try {
                console.log(" In API Fetch for Books: ");
                console.log(localStorage.getItem("GlobalGameState"));

                //store local storage into a temp string
                
                //json parse that string to use 
                //check that string for the correct year and store that
                
                //use that in fetch event to start getting a series of book data from OpenLibrary's Search API

                //const output = await fetchEventWithAxios(``);
                //setData(output);
                //setError(null);
            } catch (err:any) {
                setError(err.message);
                setData(null);
            } finally {
                setLoading(false);
            };
        }
        fetchAPIForBooks();
    }, []);



    if (loading) return <div className="text-center text-2xl p-2 m-2"> Fetching book data...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <>
            <p>Fetching Book!</p>
            <p>Book Cover Image should appear here.</p>
            <p>This book released on !Hidden Month! day, year.</p>
        </>
    )
}

export default fetchBook;