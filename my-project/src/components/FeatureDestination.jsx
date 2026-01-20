import React from 'react'
import { roomsDummyData } from '../assets/assets'
import HotelCart from './HotelCart'
import Title from './Title'
import { useNavigate } from 'react-router-dom'

const FeatureDestination = () => {
    const navigate = useNavigate();
  return (
    <div className='flex flex-col items-center px-6 md:px-16 lg:px-24 bg-slate-50 py-20'>
        
        <Title 
          title= 'Featured Destinations'
          subtitle="Discover a place where comfort meets 
          style. Our hotel features thoughtfully designed rooms,
           exceptional service, and a relaxing atmosphere—perfect for both
            short stays and long getaways. Explore some of the world’s most popular 
            destinations with us."

        />
       <div className='flex flex-wrap items-center justify-center gap-6 mt-20'>
        {roomsDummyData.slice(0,4).map((room,index)=>(
          <HotelCart room={room} index={index} key={room.id} />
        ))}
       </div>
       <button
       onClick={() => {navigate('/rooms'); window.scrollTo(0,0);}}
        className='my-16 px-4 py-2 text-sm font-medium border border-gray-300 rounded bg-white
       hover:bg-gray-50 transitions-all cursor-pointer'>
        View All Destinations
       </button>
    </div>
  )
}

export default FeatureDestination
