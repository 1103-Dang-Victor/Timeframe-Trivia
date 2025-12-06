import { useEffect, useMemo, useState } from "react";
import { generateDate, getValidDayParam, getValidMonthParam } from "../utils/generateDate";
import { validateGeneratedDate, validEvent } from "../utils/validateGeneration";
import { useFilterContext } from "./filterContext";
import { ReducerActionType } from "./filterReducer";
import { fetchEventWithAxios } from "./fetchEvent";

// https://openlibrary.org/search.json?subject=fantasy&first_publish_year=2012&limit=1

// https://openlibrary.org/search/howto
// https://openlibrary.org/dev/docs/api/covers

// cover_edition_key is OLID type 
// value is the OLID value
// size is M
// https://covers.openlibrary.org/b/olid/${the OLID Value}-M.jpg


const fetchBook = () => {
    const {filterContextState, filterContextDispatch} = useFilterContext();
    const [bookQuery, setBookQuery] = useState(null);
    const [bookImageURL, setBookImageURL] = useState<string | null>(null);
    const [bookTitle, setBookTitle] = useState<string | null>(null);
    const [bookAuthor, setBookAuthor] = useState<string | null>(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAPIForBooks = async () => {
            try {
                console.log(" In API Fetch for Books: ");

                let storedGameState = localStorage.getItem("GlobalGameState");
                if (storedGameState) {
                    let stringGameState = JSON.parse(storedGameState);
                    
                    if (stringGameState.correctYear.length === 4) {
                        let bookYearQuery = stringGameState.correctYear;
                        console.log(bookYearQuery);
                        const output = await fetchEventWithAxios(`https://openlibrary.org/search.json?subject=fantasy&first_publish_year=${bookYearQuery}&limit=1`);
                        setBookQuery(output);
                        setError(null);

                        if (!output?.docs || output.docs.length === 0) {
                            throw new Error("No books found");
                        }

                        const book = output.docs[0];
                        setBookTitle(book.title);
                        setBookAuthor(book.author_name);
                        if (book.cover_edition_key) {
                            setBookImageURL(`https://covers.openlibrary.org/b/olid/${book.cover_edition_key}-M.jpg`);
                        }

                    }
                }

                
            } catch (err:any) {
                setError(err.message);
                setBookQuery(null);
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
            <pre>
                {/*JSON.stringify(bookQuery, null, 4)*/}
            </pre>

            

            <p>Book Cover Image should appear here.</p>
            <p>This book released on !Hidden Month! day, year.</p>
        </>
    )
}

export default fetchBook;