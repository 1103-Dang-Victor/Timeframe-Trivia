import React, { useState, useEffect } from 'react';

const calculateScore = () => {
    
}

const scoreCard = () => {
    const [data, setData] = useState(null);
    
    useEffect(() => {
        const storedData = localStorage.getItem('userData');
        if (storedData) {
        try {
            const parsedData = JSON.parse(storedData);
            console.log(parsedData);
            setData(parsedData);
        } catch (error) {
            console.error("Error parsing user data from local storage:", error);
            // Set a default or handle the error appropriately
            setData(null); 
        }
    } else {
      // No data found in local storage, initialize with a default
      setData(null); 
    }
    }, []);

    return (
        <div>
            <p>stuff</p>

        </div>
    )
}

export default scoreCard;