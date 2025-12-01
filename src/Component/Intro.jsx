import React from 'react'
import Button from './Button'
import { LocateIcon } from 'lucide-react'

function Intro() {
  return (<>
    <div className='text-center justify-center font-light text-gray-100 p-20'>
        <p>📍 Gwarimpa,Abuja</p> 
      
    </div>

    <div className='font-bold text-5xl text-white -m-12 text-center font-sans'>
        {/* <div className='absolute inserrt-0 w-80 h-80 rounded-full bg-white opacity-20 blur-3xl flex justify-center top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2'> */}

        {/* </div> */}
        <h1>I'm ifeanyi solomon</h1>
        <h2> Web Developer</h2>

    </div>
    <div className='text-gray-100 text-center font-light p-14'>
        <p>I specialize in analyzing software problems  and help build sustainable <br /> functional website  for mega organizations. </p>
    </div>
    <div className='flex justify-center text-center -m-10'>
    <Button name='Get Yours Now' style='flex bg-white text-black  rounded-sm p-2 m-3' />
    <Button name='See My Works' style='flex bg-gray-700 text-white rounded-sm  m-3 p-2 ' />
    </div>
    </>
  )
}

export default Intro