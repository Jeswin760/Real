import React from 'react'
import { testimonialsData } from '../assets/assets'
import { assets } from '../assets/assets'
function Testimonials() {
  return (
    <>
    <div className='flex flex-col  items-center justify-center container overflow-hidden mx-auto p-5 md:px-20 lg:px-32 relative py-25' id='Testimonials'>
          <h1 className='font-bold mb-2  font-sans sm:text-4xl text-2xl'>Testimonials <span className='underline underline-offset-3 italic decoration-1 under font-thin'>for the clients</span></h1>
    </div>

    <div className='flex flex-wrap justify-center gap-8 -mt-15'>
      {testimonialsData.map((testimonials, index)=>(
        <div key={index} className='max-w-[340px] border shadow-lg rounded px-8 py-12 text-center'>
          <img className='w-20 h-20 rounded-full mx-auto mb-4' src={testimonials.image} 
          alt={testimonials.alt} />
          <h2>{testimonials.name}</h2>
          <p className='text-gray-500 mb-3 text-sm'>{testimonials.title}</p>
          <div className='flex justify-center gap-1 text-red-500 mb-4'>
            {Array.from({length: testimonials.rating}, (item, index)=>(
              <img key={index} src={assets.star_icon} alt="" />
            ))}
          </div>
          <p>{testimonials.text}</p>
          </div>
      ))}
    </div>
    </>
  )
}

export default Testimonials
