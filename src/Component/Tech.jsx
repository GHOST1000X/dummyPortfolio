import React from 'react'





import { useEffect, useRef } from "react";

export default function Tech() {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    let position = 0;

    function move() {
      position -= 1; // speed
      track.style.transform = `translateX(${position}px)`;

      if (Math.abs(position) >= track.scrollWidth / 2) {
        position = 0;
      }

      requestAnimationFrame(move);
    }

    move();
  }, []);

  const skills = [
    "JavaScript",
    "ReactJs",
    "Node",
    "Express",
    "Bootstrap",
    "jQuery",
    "PHP",
    "MySQL",
    "MongoDB",
    "Git",
    "GitHub",
    "Figma",
  ];

  return (
    <div className="relative w-full overflow-hidden py-20">
      {/* LEFT shadow */}
      <div className="pointer-events-none absolute left-0 top-0 h-full w-50 bg-linear-to-r from-black to-transparent z-10"></div>

      {/* RIGHT shadow */}
      <div className="pointer-events-none absolute right-0 top-0 h-full w-50 bg-linear-to-l from-black to-transparent z-10"></div>

      <div ref={trackRef} className="flex gap-4 w-max">
        {skills.map((skill, i) => (
          <div
            key={i}
            className="bg-gray-800 text-gray-200 px-4 py-2 rounded-lg text-sm"
          >
            {skill}
          </div>
        ))}

        {skills.map((skill, i) => (
          <div
            key={"dup-" + i}
            className="bg-gray-800 text-gray-200 px-4 py-2 rounded-lg text-sm"
          >
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
}

// function Tech() {
//   return (<>
//     <div className='text-gray-400 flex text-center justify-center p-16'>
//         <p className='justify-between text-center px-20 '>Technologies I Use </p>
//         </div>
//         <div>
//         <ul className='flex text-center justify-center decoration-0 text-gray-100  gap-4 -m-12 font-light cursor-pointer border-gray-500 whitespace-nowrap animate-scroll'>
//             <li className='border p-1 '>Javascript</li>
//             <li className='border p-1'>Python</li>
//             <li className='border p-1 '>CSS</li>
//             <li className='border p-1'>Figma</li>
//             <li className='border p-1'>Node</li>
//             <li className='border p-1'>Reactjs</li>
//             <li className='border p-1'>Git</li>
//             <li className='border p-1'>MySQL</li>
//             <li className='border p-1'>MongoDB</li>
//             <li className='border p-1'>PHP</li>
//             <li className='border p-1'>GitHub</li>
//             <li className='border p-1'>Jquery</li>
//             <li className='border p-1'>wordpress</li>
//         </ul>
//         </div>
//         </>
//   )
// }

// export default Tech