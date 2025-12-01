import React,{ useState } from 'react'

import Button from './Button'
import { Menu, X } from 'lucide-react'

function Navbar() {
   const [open, setOpen] = useState(true);
  return (
  <>
    <nav className='bg-black flex text-center justify-between px-8 py-4 text-white border-b border-gray-50'>
        <a href="" className='font-bold'>SAGE</a>


        <button onClick={() => setOpen(!open)} className='md:hidden'>
        {open ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        
        </button>

{/* for the desktop */}
    {/* <ul className='md:flex  gap-4 font-medium hidden cursor-pointer '>
        <li>HOME</li>
        <li>Projects</li>
        <li>Experiences</li>
        <li>About</li>
        <li>FAQs</li>
    </ul> */}

{/* for mobile */}

{open &&(
    <ul className='md:flex  gap-4 font-medium block cursor-pointer '>
        <li>Home</li>
        <li>Projects</li>
        <li>Experiences</li>
        <li>About</li>
        <li>FAQs</li>
    </ul>
    )}
    
    <Button name='Contact' style='md:flex bg-white text-black rounded-sm p-1 hidden' />
    
 
    </nav>
    </> 
  )
 
}

export default Navbar