import React from 'react'
import logo from  '../assets/logo.svg'
function Navbar() {
  return (
    <div className='absolute top-0 right-0 w-full z-10 bg-blue-600'>
      <div className='container mx-auto flex justify-between items-center py-5 md:px-20 lg:px-30 bg-transparent'>
        <img src={logo} alt="logo" className=' relative right-20'/>
        <ul className='flex space-x-15 font-sans'>
           <a href="#Header" className='cursor-pointer text-2xl hover:text-white hover:underline hover:duration-500'>Home</a>
           <a href ="#About" className='cursor-pointer text-2xl hover:text-white hover:underline hover:duration-500'>About</a>
           <a href="#Properties" className='cursor-pointer text-2xl hover:text-white hover:underline hover:duration-500'>Properties</a>
           <a href="#Testimonials" className='cursor-pointer text-2xl hover:text-white hover:underline hover:duration-500'>Testimonials</a>
        </ul>
        <button className='hiddem md-block bg-white px-8 py-2 rounded-full hover:w-31'>Connect</button>
      </div>
    </div>
  )
}

export default Navbar