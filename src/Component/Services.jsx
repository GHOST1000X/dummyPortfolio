import React from 'react'
import Button from './Button'
import {Brush, Laptop, Server, Zap,  } from 'lucide-react'

const Data=[
  
  {
    id : 1,
    title : "Front-End Dev",
    description : "Bringing designs to life with clean, efficient, and optimized code. I build responsive, interactive, and user-friendly web applications using the latest front-end technolooles lke React",
    Icons : <Laptop/>
  },
  {
    id : 2,
    title : "Back-End Dev",
    description : "I develop robust server-side applications that power dynamic and data-driven websites. From API creation to database management, l ensure your web apps run smooniv and emcienty.",
    Icons : <Brush/>
  },

  {
    id : 3,
    title : "UI/UX Dev",
    description : "I design intuitive and visually compelling user interfaces that enhance engagement. My approach focuses on user behavior, accessibility, and aestnetics to deliver a polisned digital experience.",
    Icons : <Server/>
  },
  {
    id : 4,
    title : "Performance Optimization",
    description : "Slow websites lose visitors! I enhance website pertormance with code optimization, caching strategies, and SEO improvements, ensuring fast load umes ano a smoot user experiences",
    Icons : <Zap/>
  },
]




function Services() {
  return (
    <>
    <section className='flex'>
    <div className='text-white py-30 px-16 m-10 '>
        <h1 className=' font-bold text-4xl font-sans'>My Services</h1>
        <p className='text-gray-400'>I build fast and responsive websites , create clean interfaces with modern technologies and help businesses grow through high-quality web solutions.
        </p>
        <Button name='Learn More' style= 'flex bg-white text-black rounded-sm p-2 m-1 cursor-pointer' />

   
    </div>
    <div className='text-white p-30  '>
        {Data.map((item) => {
          return(
          <div key={item.id} className='border-b flex font-sans border-gray-400 '>
            
            <span className='m-5'>{item.Icons}</span>
            <span>
              <h2 className='text-2xl m-2 '>{item.title}</h2>
              <p className='font-light text-gray-400'>{item.description}</p>
            </span>
          </div>
          )
          
          
          } )}
    </div>
    </section>
    </>
    
  )
}

export default Services