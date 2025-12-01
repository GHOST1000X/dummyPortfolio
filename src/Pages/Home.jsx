import React from 'react'
import Navbar from '../Component/Navbar'
import Intro from '../Component/intro'
import Tech from '../Component/Tech'
import Services from '../Component/Services'
import Btn from '../Component/Btn'
import Accordion from '../Section/Accordion'

function Home() {
  return (
    <>
    <div className='bg-black min-h-screen flex flex-col md: gap-10 p-10'>


    <Navbar/>
    <Intro/>
    <Tech/>
    <Services/>
    <Btn />
    <Accordion />
    </div>
    
    
    </>
  )
}

export default Home