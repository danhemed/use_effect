import React, { useEffect, useState } from 'react'

export default function Section5() {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");

    useEffect(() => {

    }, [firstName, lastName])
    return (
        <>
            <h2>Section 5</h2>
            <input type="text" onChange={(e) => setFirstName(e.target.value)} />
            <input type="text" onChange={(e) => setLastName(e.target.value)} />

            <h3>{firstName} {lastName}</h3>
        </>
    )
}
