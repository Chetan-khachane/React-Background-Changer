import React from 'react'
import { useState } from 'react'
function App() {
  const [color,setColor] = useState("bg-red-500")
//  function changeColor(color){
//   setColor(color)
//  }
  return (
    <div className={`w-full ${color} h-screen duration-200`}>
      <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2'>
        <div className='flex flex-wrap justify-center bg-white gap-3 shadow-lg px-3 py-2 rounded-3xl'>
          <button onClick={()=> setColor("bg-blue-600")} className='outline-none px-4 py-1 rounded-full text-black  shadow-lg'>Blue</button>
          <button onClick={()=> setColor("bg-red-600")} className='outline-none px-4 py-1 rounded-full text-black  shadow-lg'>Red</button>
          <button onClick={()=> setColor("bg-yellow-600")} className='outline-none px-4 py-1 rounded-full text-black  shadow-lg'>Yellow</button>
        </div>
      </div>
    </div>
  )
}

export default App
