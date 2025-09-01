import React, { useEffect, useState } from 'react'

export default function Section2() {
    const [counter, setCounter] = useState(0)

    useEffect(() => {
        console.log(counter);
    }, [counter])

    return (
        <>
        <h2>section 2</h2>
        <button onClick={() => setCounter(counter + 1)}> counter + 1</button>
        </>
    )
}
