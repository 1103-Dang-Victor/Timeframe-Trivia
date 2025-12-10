import { useState, useEffect } from 'react';
import type { FilterState } from '../hooks/filterReducer';

const ScoreCard = () => {
    const [data, setData] = useState<FilterState | null>(null);
    const [totalScore, setTotalScore] = useState<number>(0);

    useEffect(() => {
        const storedData = localStorage.getItem("GlobalGameState");

        if (storedData) {
            try {
                const parsedData: FilterState = JSON.parse(storedData);
                setData(parsedData);
                console.log(parsedData);
                const score = calculateScore(parsedData);
                setTotalScore(score);

            } catch (err) {
                console.error("Error parsing localStorage:", err);
                setData(null);
            }
        }
    }, []);

    const calculateYearScore = (count: number) => {
        if (count === 1) return 5000;
        if (count < 5) return 5000 - (count - 1) * 50;
        return 5000 - 4 * 50 - (count - 4) * 100;
    };

    const calculateAuthorScore = (count: number) => {
        if (count === 1) return 5000;
        if (count < 5) return 5000 - (count - 1) * 100;
        return 5000 - 4 * 100 - (count - 4) * 250;
    };

    const calculateScore = (d: FilterState) => {
        const yearGuesses = d.guessYearHistory.length;
        const authorGuesses = d.authorGuessHistory.length;

        return (
            calculateYearScore(yearGuesses) +
            calculateAuthorScore(authorGuesses)
        );
    };

    return (
        <div className="text-xl p-2 m-4">
            {data ? (
                <div>
                    <b><p>Guess History:</p></b>
                    <p>Total Guesses Made: {data.guessYearHistory.length + data.authorGuessHistory.length}</p>
                    <p>Total Year Guesses Made: {data.guessYearHistory.length}</p>
                    <p>Total Author Guesses Made: {data.authorGuessHistory.length}</p>

                    <br />
                    <b><p>Deductions</p></b>
                    <p>Year Guess Score: {calculateYearScore(data.guessYearHistory.length)}</p>
                    <p>Author Guess Score: {calculateAuthorScore(data.authorGuessHistory.length)}</p>
                    <br />

                    <b><p>Total Score: {totalScore}</p></b>
                </div>
            ) : (
                <p>Score could not be calculated.</p>
            )}
        </div>
    );
};

export default ScoreCard;