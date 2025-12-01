import React, { useState } from 'react'
import { AccordionData } from '../Constants/AccordionData'
import { Section } from 'lucide-react'

function Accordion() {
    const [openId , setOpenId] = useState(null)



    function handleToggle(id){
         setOpenId(openId == id? null :id)
    }


  return (
    <section className='mt-12'>

    <div className='w-4/5 grid grid-cols-2 gap-10'>
        {AccordionData.map((item) => {
           return (
           <div key={item.id} className = 'border-b border-b-gray-500 text-white'>
                <div className='flex justify-between' onClick={() => handleToggle(item.id)}>
                    <h2 className='text-2xl'>{item.title}</h2>
                    <span className='text-2xl'>{openId == item.id ? '-' : '+'} </span>
                </div>
                   { openId == item.id ? (<div>
                    {item.description}
                </div>) : null
        } 
            </div>
       ) })}
    </div>

    </section>
  )
}

export default Accordion