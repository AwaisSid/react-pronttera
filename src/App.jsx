import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import About from './components/About'
import StyleSection from './components/StyleSection'
import GallerySection from './components/Gallerysection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <About/>
      <StyleSection/>
      <GallerySection/>
      <ContactSection/>
      <Footer/>
    </>
  )
}

export default App
