import React, { useEffect, useState } from 'react'

export default function Section4() {
    const [second, setSecond] = useState(0);
    const [render, setRender] = useState(0);

    useEffect(() => {
        const id = setInterval(() => {
            setSecond(prev => prev + 1)
        }, 1000)
        return () => {
            clearInterval(id);
        };
    }, [])
    return (
        <>
        <h2>Section 4</h2>
        <div>Timer: {second}</div>
        </>
    )
}
