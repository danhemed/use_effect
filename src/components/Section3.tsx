import React, { useEffect, useState } from 'react'

export default function Section3() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos/1')
      .then(response => response.json())
      .then(json => setData(json))
  }, [data])

  return (
    <>
      <h2>Section 3</h2>
      <p>{data.title}</p>
    </>
  )
}
