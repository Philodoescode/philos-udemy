import { useState } from 'react'
import './App.css'
import Navbar from './landing/components/Navbar.jsx';
import Hero from './landing/components/hero.jsx';
import CourseSlider from './landing/components/CourseSlider.jsx';
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar />
    <main>
      <Hero />
      <CourseSlider />
    </main>
    </>
  )
}

export default App
