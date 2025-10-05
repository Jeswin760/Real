import React, { useEffect, useState } from 'react'
import { assets, projectsData } from '../assets/assets'
function Properties() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardToshow, setCardToshow] = useState(1);

  useEffect(()=>{
    const updateCardstoShow = () => {
      if(window.innerWidth >= 1024){
        setCardToshow(projectsData.length);
      }else{
        setCardToshow(1)
      }
    };
      updateCardstoShow();

      window.addEventListener('resize', updateCardstoShow);
      return () =>window.removeEventListener('resize', updateCardstoShow)
    
  },[])
  const nextProject =  () => {
     setCurrentIndex ((prevIndex) => (prevIndex + 1 ) %  projectsData.length);
  }
  const prevProject = () => {
    setCurrentIndex((prevIndex) => prevIndex  === 0 ? projectsData.length - 1 :
    prevIndex -1)
  }
  return (
    <div className='flex flex-col  items-center justify-center container overflow-hidden mx-auto p-14 md:px-20 lg:px-32 relative py-25' id='Properties'>
      <h1 className='text-2xl sm:text-4xl font-bold mb-2'> Properties   <span className='underline underline-offset-3 italic decoration-1 under font-thin'> Recent  Completed</span></h1>
      <h3 className='text-xl sm:text-1xl font-thin text-black italic font-moma'>"The best investment on Earth is earth"</h3>
      <div  className='relative top-5 left-125 flex flex-row gap-2'>
        <button onClick= { prevProject }
        className='bg-gray-200 py-2 '>
          <img src={assets.left_arrow} alt="previous" className='w-5 h-5'/>
        </button>
        <button onClick={ nextProject } 
        className='bg-gray-200 '>
          <img src={assets.right_arrow} alt="next"  className='w-5 h-5'/>
         </button>
      </div>
      <div className="overflow-hidden relative top-10">
        <div className='flex gap-8 transition-transform duration-500 ease-in-out'
        style={{transform: `translateX(-${(currentIndex * 100) / cardToshow}%)`}}>
          {projectsData.map((project, index)=>(
              <div key={index} className="relative flex-shrink-0 w-full sm:w-1/4">
                   <img src={project.image} alt={project.title} />
                 <div className="absolute left-0 right-0 bottom-5 flex justify-center" >
                  <div className="inline-block bg-white w-3/4 px-4 py-2 shadow-md">
                <h2 className='text-xl font-semibold  text-gray-800'>
                      {project.title}
                </h2>
                <p className='text-gray-500 text-sm'>
                            {project.price}   <span>|</span> {project.location}
                </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Properties
