import React, { useState, useEffect } from "react";

export const TodoDate = () => {
    const [dateTime, setDateTime] = useState("");

    useEffect(() => {
        const interval = setInterval(() => {
            const current = new Date();
            const formattedDate = current.toLocaleDateString();
            const formattedTime = current.toLocaleTimeString();
            setDateTime(`${formattedDate} - Time ${formattedTime}`);
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return <h2 className="date-time">{dateTime}</h2>;
};
