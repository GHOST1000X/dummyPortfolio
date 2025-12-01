import React from 'react'

function Button({name, style}) {
  return (
    <button className={`${style} text-black rounded-2xl cursor-pointer`}>
        {name}

    </button>
  )
}

export default Button