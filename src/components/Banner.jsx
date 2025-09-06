import React from 'react'
import BannerImg from'../assets/3.jpg'

const Banner = () => {
  return(

   <>
  <div
  className="flex justify-center items-center bg-cover bg-center h-[90vh] text-white"
  style={{
    backgroundImage: `url(${BannerImg})`,
  }}
>
  <div className="bg-black/60 p-10 rounded-xl text-center max-w-2xl">
    <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to Our Website</h1>
    <p className="text-lg md:text-xl mb-6">We Make Your Dreams Come True</p>

    <div className="flex flex-col sm:flex-row justify-center gap-4">
      <button className="bg-green-600 font-semibold py-2 px-6 rounded-lg hover:bg-yellow-600 text-white transition">
        Get Started
      </button>
      <button className="bg-indigo-800 text-white font-semibold py-2 px-6 rounded-lg hover:bg-red-400 transition">
        Learn More
      </button>
    </div>
  </div>
</div>

   </>
  ) 
    
  
}

export default Banner