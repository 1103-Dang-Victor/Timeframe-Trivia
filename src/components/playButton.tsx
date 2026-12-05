import { useFilterContext } from "../hooks/filterContext";
import { ReducerActionType } from "../hooks/filterReducer"

const PlayButtonComponent = () => {
    const {filterContextDispatch} = useFilterContext();
    return (
        <>
            <a href={`${import.meta.env.BASE_URL}stageOne/`} className={`self-center mt-4`}>
                <button onClick={() => filterContextDispatch({ type: ReducerActionType.resetGame })}  
                className={`btn btn-outline btn-lg btn-neutral
                    border-2 text-xl font-bold mx-8 py-8 md:text-4xl md:w-2xl lg:text-xl`}>PLAY</button>
            </a>
        </>
    )
}

export default PlayButtonComponent;