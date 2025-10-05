import React from 'react'
import { assets } from '../assets/assets'
function Footer() {
  return (
    <div className='pt-10 px-4 md:px-20 lg:px-32 bg-gray-900 w-full overflow-hidden' id='Footer'>
      <div className='container mx-auto flex flex-col md:flex-row justify-between items-start'>
        <div className='w-full md:w-1/3 mb-8 md:mb-0'>
            <img src={assets.logo_dark} alt="" />
            <p className='py-5 text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi sed et modi necessitatibus
            nemo? Ut eos, corrupti esse fugiat repellendus.
            </p>
        </div>
        <div>
            <h3 className='text-white text-lg font-bold mb-4'>Company</h3>
            <ul className='flex flex-col gap-2 text-gray-400'>
                <a href="#Home" className='hover:text-white'>Home</a>
                <a href="#About" className='hover:text-white'>About</a>
                <a href="#Properties" className='hover:text-white'>Properties</a>
                <a href="#Contact" className='hover:text-white'>Contact</a>
            </ul>
        </div>
        <div className='w-full md:w-1/3'>
            <p className='text-white mb-4 max-w-80  mt-15'>The latest news, articles, and resources, sent to your inbox weekly.</p>        
        </div>
      </div>
      <div className='border-t border-gray-700 py-4 mt-10 text-center text-gray-500'>
        Copyright 2025 @ Index info. All Right Reserved.
      </div>
    </div>
  )
}

export default Footer
