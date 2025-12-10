import { useFilterContext } from "../hooks/filterContext";
import { ReducerActionType } from "../hooks/filterReducer"

const PlayButtonComponent = () => {
    const {filterContextState, filterContextDispatch} = useFilterContext();
    return (
        <>
            <a href="/stageOne/" className={`self-center mt-4`}>
                <button onClick={() => filterContextDispatch({ type: ReducerActionType.resetGame })}  
                className={`btn btn-ghost btn-outline btn-lg
                    border-2 text-xl font-bold mx-8 py-8 md:text-4xl md:w-2xl lg:text-xl`}>PLAY</button>
            </a>
        </>
    )
}

export default PlayButtonComponent;