import React from 'react'
import bgImg from '../assets/bgbg.png'

function Homepage() {
  return (
    <>
      <div className="main w-full h-screen bg-red-500">
        <div className="imagebox relative">
            <img src={bgImg} className=' absolute top-0 left-0 w-full h-full bg-cover' />
        </div>
      </div>
    </>
  )
}

export default Homepage
