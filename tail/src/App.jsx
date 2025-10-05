import './App.css'
import Navbar from './Compound/Navbar'
import Header from './Compound/Header'
import About from './Compound/About'
import Properties from './Compound/Properties'
import Testimonials from './Compound/Testimonials'
import Footer from './Compound/Footer'
import Contact from './Compound/contact'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
function App() {
  return (
    <>
    <ToastContainer />  
    <Navbar />
    <Header />
    <About />
    <Properties />
    <Testimonials />
    <Contact />
    <Footer />
     </>
  )
}

export default App