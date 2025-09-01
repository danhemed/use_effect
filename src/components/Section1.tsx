import React, { useEffect } from 'react'

export default function Section1() {
  useEffect(() => {
    console.log('Mounted');
  }, [])
  return (
    <>
    <h2>section 1</h2>
    <div>Hello Opreator</div>
    </>
  )
}
