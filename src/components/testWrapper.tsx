import FetchEvent from "../hooks/fetchEvent";
import { FilterProvider } from "../hooks/filterContext";
import HistoryInput from "./historyEventWrapper";

const RoundOneWrapper = () => {
    return (
        <FilterProvider>
            <FetchEvent></FetchEvent>
            <HistoryInput></HistoryInput>
        </FilterProvider>
    )
    
}

export default RoundOneWrapper;