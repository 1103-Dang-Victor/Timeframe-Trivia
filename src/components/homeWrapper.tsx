import { FilterProvider } from "../hooks/filterContext";
import PlayButtonComponent from "./playButton";

const homeWrapper = () => {
    return (
        <FilterProvider>
            <PlayButtonComponent></PlayButtonComponent>
        </FilterProvider>
    )
}

export default homeWrapper;