import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './index.css'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import Section1 from './components/Section1'
import Section2 from './components/Section2'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
      <hr />
      <Section1/>
      <Section2/>
      <br /><br />
      <hr />
      <Footer year={2026}/>
    </>
  )
}

export default App
