import React from 'react'
import { Routes ,Route, BrowserRouter } from 'react-router-dom';
import Header from './Components/Header/Header'
import Home from './Components/Home/Home'
import Footer from './Components/Footer/Footer'
import About from './Components/About/About'
import Projects from './Components/Project/Project'
import Services from './Components/Services/Services'
import Blog from './Components/Blog/Blog'
import Page from './Components/Pages/Page'
import Contact from './Components/Contact/Contact'

function App() {
  return (
    <>
     <BrowserRouter>
       <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/services" element={<Services />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/pages" element={<Page />} />
          <Route path="/contact" element={< Contact />} />
        </Routes>
        <Footer />
     </BrowserRouter>
    </>
  )
}

export default App