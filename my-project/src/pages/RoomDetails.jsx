import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { assets, facilityIcons, roomCommonData, roomsDummyData } from '../assets/assets'
import StarRating from '../components/StarRating'

const RoomDetails = () => {
  const { id } = useParams()
  const [room, setRoom] = useState(null)
  const [mainImage, setMainImage] = useState('')

  useEffect(() => {
    const foundRoom = roomsDummyData.find(item => item._id === id)
    if (foundRoom) {
      setRoom(foundRoom)
      setMainImage(foundRoom.images[0])
    }
  }, [id])

  if (!room) {
    return (
      <div className="py-40 text-center text-gray-500">
        Loading room details...
      </div>
    )
  }

  return (
    <div className="py-28 md:py-36 px-4 md:px-16 lg:px-24 xl:px-32">
      
      {/* TITLE */}
      <div className="flex flex-col md:flex-row md:items-center gap-3 mb-6">
        <h1 className="text-3xl md:text-4xl font-playfair">
          {room.hotel.name}
          <span className="ml-2 text-sm font-inter text-gray-600">
            ({room.roomType})
          </span>
        </h1>

        <span className="flex items-center justify-center text-sm py-1.5 px-3 text-white bg-orange-500 rounded-full">
          20% OFF
        </span>
      </div>

      {/* RATING */}
      <div className="flex items-center gap-2 mt-2">
        <StarRating />
        <p className="text-sm text-gray-600">200+ reviews</p>
      </div>

      {/* LOCATION */}
      <div className="flex items-center gap-2 text-gray-500 mt-2">
        <img src={assets.locationIcon} alt="location-icon" />
        <span>{room.hotel.address}</span>
      </div>

      {/* IMAGES */}
      <div className="flex flex-col lg:flex-row mt-6 gap-6">
        <div className="lg:w-1/2 w-full">
          <img
            src={mainImage}
            alt="Room"
            className="w-full h-full rounded-xl shadow-lg object-cover"
          />
        </div>

        <div className="grid grid-cols-2 gap-4 lg:w-1/2 w-full">
          {room.images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt="Room"
              onClick={() => setMainImage(image)}
              className={`w-full rounded-xl cursor-pointer 
                ${mainImage === image ? 'outline outline-2 outline-orange-500' : ''}`}
            />
          ))}
        </div>
      </div>

      {/* AMENITIES + PRICE */}
      <div className="flex flex-col md:flex-row md:justify-between mt-10 gap-6">
        <div>
          <h2 className="text-3xl md:text-4xl font-playfair">
            Experience Luxury Like Never Before
          </h2>

          <div className="flex flex-wrap gap-4 mt-4">
            {room.amenities.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg"
              >
                <img src={facilityIcons[item]} alt={item} className="w-5 h-5" />
                <p className="text-xs">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-2xl font-medium">
          ${room.pricePerNight}/night
        </p>
      </div>

      {/* BOOKING FORM */}
      <form className="flex flex-col border border-gray-300 md:flex-row gap-6 md:items-end justify-between 
        bg-white shadow-lg p-6 rounded-xl mt-16 max-w-6xl mx-auto">

        <div className="flex flex-col">
          <label className="font-medium">Check-In</label>
          <input type="date" id="CheckInDate" className='w-full rounded border border-gray-300 px-3 py-2
           mt-1.5 outline-none' />
        </div>

         <div className='w-px h-15 bg-gray-300/70 max-nd:hidden '></div>

        <div className="flex flex-col">
          <label className="font-medium">Check-Out</label>
          <input type="date" id="CheckOutDate" className='w-full rounded 
          border border-gray-300 px-3 py-2 mt-1.5 outline-none' />
        </div>

        <div className='w-px h-15 bg-gray-300/70 max-nd:hidden '>

        </div>

        <div className="flex flex-col">
          <label className="font-medium">Guests</label>
          <input type="number" min="1" id='guests' className='w-18  rounded border border-gray-300 px-1 py-2 mt-1.5 outline-none' />
        </div>

        <button
          type="submit"
          className="bg-blue-500 hover:bg-primary-dull text-white rounded-md p-5 px-15 py-3 active:scale-95 transition-all"
        >
          Book Now
        </button>
      </form>
      <div className='mt-25 space-y-4'>
          {
            roomCommonData.map((spec,index)=>(
                <div key={index} className='flex items-start gap-2'>
                     <img src={spec.icon} alt= {`${spec.title}-icon`} className='w-6.5' />
                     <div>
                        <p className='text-base'>{spec.title}</p>
                        <p className='text-gray-500'>{spec.description}</p>
                     </div>
                </div>
            ))
          }
      </div>
      <div>
        <p className='max-w-3xl border-y border-gray-300 my-15 py-10 text-gray-500'>our hotel guests enjoy a warm and welcoming atmosphere where every detail is 
            thoughtfully designed for comfort and convenience. From the moment they check in, 
            they experience personalized service, cozy and elegant
             rooms, and a range of modern amenities that make their stay memorable.</p>
      </div>
      
      </div>
    
  )
}

export default RoomDetails
