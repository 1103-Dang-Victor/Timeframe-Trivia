import { useEffect, useState } from "react";

const fetchEvent = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAPIForEvents = async () => {
            try {
                const response = await fetch("https://dummyjson.com/recipes/1");
                if (!response.ok) {
                    throw new Error(`HTTP Error: Status ${response.status}`);
                }
                let output = await response.json();
                setData(output);
                setError(null);
            } catch (err:any) {
                setError(err.message);
                setData(null);
            } finally {
                setLoading(false);
                console.log("success");
                console.log(data);
            };
        }

        fetchAPIForEvents();

    }, []);

    return <div></div>;
}

export default fetchEvent;