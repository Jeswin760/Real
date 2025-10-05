import React  from 'react'
import {useState} from 'react'
import brand from '../assets/brand_img.png' 
function About() {
    const [image,setImage] = useState(brand);
  return (
    <div className='flex flex-col  items-center justify-center container overflow-hidden mx-auto p-14 md:px-20 lg:px-32 relative py-0.5' id='About'>
      <p className='text-2xl sm:text-4xl font-bold mb-2'> About   <span className='underline underline-offset-4 decoration-1 under font-thin'>  Our Brand</span></p>
      <h4 className='font-thin font-mano text-xl italic'>Passiontion about properties,Dedicates to focus</h4>
      <div className='flex flex-row'>
            <img src={image} alt=""  className='w-100 h-80 relative px-10 py-2 right-30 top-10'/>
            <p className=' py-25 px-15 font-thin text-xl font-serif text-blue-500'>
              We connect buyers, sellers, and renters with their dream properties quickly 
              and effortlessly. Whether you're looking for a cozy apartment, a luxurious villa, 
              or the perfect office space, DreamNest brings you curated listings, transparent 
              information, and expert guidance. </p>
              <a href='#' className='bg-blue-500 absolute bottom-5 left-138 px-8 py-3  hover:underline hover:bg-blue-800  hover:text-white'>Learn More</a>
      </div>
    </div>
  )
}

export default About
