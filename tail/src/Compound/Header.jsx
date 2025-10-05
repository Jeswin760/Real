import React from 'react'
import Head from '../assets/header_img.png' 
function Header() {
  return (
    <div className='w-full h-1/4' id="Header">
      <img src={Head} alt="Header" /> 
      <div className='relative bottom-140 '>
            <h1 className="text-white  text-6xl pl-10 font-serif font-bold  text-center ">Find Your Dream Home..</h1>
                     <h2 className='text-white  text-2xl pl-10 font-sans font-thin italic text-center'>Discover the perfect property that fits your lifestyle. <br />
                        Browese thousands of listings with detailed filters to find exactly what you're looking for....</h2>
                        <a href='#' className='bg-blue-500 absolute top-40 left-145 px-8 py-3  hover:underline hover:text-white'>Explore All</a>
                        <div className="absolute left-105 top-60 bg-gray-50 w-120 h-10 rounded-xl ">     
                          <input className='pl-4 py-2  font-bold text-1xl' type="text" placeholder='Enter Your Location' />
                          <div className="flex flex-row my-20">  
                            <div className="w-30 h-20 rounded-xl ">
                            <h1 className='text-white font-bold text-3xl  py-2 px-3'>Project</h1>
                            <span className='text-white font-bold text-2xl py-2 px-8'>20+</span>
                            </div>
                            <div className="w-30 h-20 rounded-xl px-10 ">
                            <h1 className='text-white font-bold text-3xl  py-2 px-3'>Service</h1>
                            <span className='text-white font-bold text-2xl py-2 px-8'>200+</span>
                            </div>
                            <div className="w-30 h-20 rounded-xl px-20 ">
                            <h1 className='text-white font-bold text-3xl  py-2 px-3'>Clients</h1>
                            <span className='text-white font-bold text-2xl py-2 px-8'>300+</span>
                            </div>
                          </div>
                           </div>
                        </div>
    </div>
  )
}

export default Header
