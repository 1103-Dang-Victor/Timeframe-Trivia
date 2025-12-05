import { FilterProvider } from "../hooks/filterContext";
import FetchBook from "../hooks/fetchBook";
import BookInput from "./bookInputs";

const RoundTwoWrapper = () => {
    return (
        <FilterProvider>
            <FetchBook></FetchBook>
            <BookInput></BookInput>
        </FilterProvider>
    )

}

export default RoundTwoWrapper;