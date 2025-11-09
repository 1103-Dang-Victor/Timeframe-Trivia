const PlayButtonComponent = () => {

    return (
        <>
            <a href="/timeframe/" className={`self-center mt-4`}>
                <button className={`btn btn-ghost btn-outline btn-lg
                    border-2 text-xl font-bold mx-8 py-8 md:text-4xl md:w-2xl lg:text-xl`}>PLAY</button>
            </a>
        </>
    )
}

export default PlayButtonComponent;