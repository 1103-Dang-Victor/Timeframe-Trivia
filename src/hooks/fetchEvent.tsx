import axios from "axios";
import { useEffect, useState } from "react";
import { generateDate } from "../utils/generateDate";
import { validateGeneratedDate } from "../utils/validateGeneration";

export const fetchWithAxios = async (url:any) => {
    const response = await axios.get(url);
    return response.data;
}

const setupValidDate = () => {
    let date = generateDate();
    while (!validateGeneratedDate(date)) {
        date = generateDate();
    }

    console.log("Generated valid date: ");
    console.log(date);
}

const fetchEvent = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        const fetchAPIForEvents = async () => {
            try {
                const output = await fetchWithAxios(`https://jsonplaceholder.typicode.com/posts?_limit=1`);
                setupValidDate();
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

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <>
            <pre>{JSON.stringify(data, null, 2)}</pre>
        </>
    );
}

export default fetchEvent;