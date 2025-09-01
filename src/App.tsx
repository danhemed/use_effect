import { useEffect, useState } from 'react'
import './App.css'
import Section1 from './components/section1'
import Section2 from './components/section2'
import Section3 from './components/section3'
import Section4 from './components/section4'
import Section5 from './components/section5'

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos/1')
      .then(response => response.json())
      .then(json => setData(json))
  }, [data])

  return (
    <>
    <Section1/>
    <br />
    <Section2/>
    <br />
    <Section3/>
    <br />
    <Section4/>
    <br />
    <Section5/>
    </>
  )
}

export default App
