import About from './Component/About'
import Contact from './Component/Contact'
import Home from './Component/Home'
import Navbar from './Component/Navbar'
// import "./assets/style.css"
import { Routes , Route } from "react-router-dom"

export default function App() {
  return (
    <div>
      <h1>Hello Routing</h1>
      <h1 className='heading'>RESUME</h1>
      <Navbar />
       <Routes>
         <Route path="/home" element = {<Home />}></Route>
         <Route path="/about" element = {<About />}></Route>
         <Route path="/contact" element = {<Contact />}></Route>
      </Routes>
    </div>
  )
}