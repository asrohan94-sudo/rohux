import React,{useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { assets, facilityIcons, roomsDummyData } from '../assets/assets'
import StarRating from '../components/StarRating'


const CheckBox = ({label,selected = false,Onchange =()=> { }} ) =>{
  return(
      <label className='flex gap-3 items-center cursor-pointer mt-2 text-sm' >
          <input  type="checkBox" CheckBox={selected} Onchange={(e)=>onchange(e.target.CheckBox,label)} />
          <span className='font-light selected-none'>{label}</span>
      </label>
  )
}


const RadioButton = ({label,selected = false,Onchange =()=> { }} ) =>{
  return(
      <label className='flex gap-3 items-center cursor-pointer mt-2 text-sm' >
          <input  type="radio" name='shortOptions' CheckBox={selected} Onchange={()=>onchange(label)} />
          <span className='font-light selected-none'>{label}</span>
      </label>
  )
}

const AllRooms = () => {
  const navigate = useNavigate()

  const roomType = [
    'Single Bed',
    'Double Bed',
    'Luxury Room',
    'Family Suite',
  ]

  const priceRanges = [
    '0 to 500',
    '500 to 1000',
    '1000 to 2000',
    '2000 to 10000',
  ]

  const sortOptions = [
    'Price Low to Hight',
    'Price High to Low',
    'Newst First',
  ]

  const goToRoom = (id) => {
    navigate(`/room/${id}`)
    window.scrollTo(0, 0)
  }
  const [openFilters,setFilters] = useState(false)

  return (
    <div className="flex flex-col-reverse lg:flex-row items-start justify-between 
    pt-28 md:pt-36 px-4 md:px-16 lg:px-24">

      {/* LEFT CONTENT */}
      <div className="flex flex-col items-start text-left w-full lg:w-3/4">
        <h1 className="font-playfair text-4xl md:text-[40px]">
          Hotel Rooms
        </h1>

        <p className="text-sm md:text-base text-gray-500 mt-2 max-w-xl">
          Our hotel rooms are thoughtfully designed to offer comfort, elegance,
          and a relaxing atmosphere for every guest.
        </p>

        <div className="mt-8 flex flex-col gap-8 w-full">
          {roomsDummyData.map((room) => (
            <div
              key={room._id}
              className="flex flex-col md:flex-row gap-6 items-start"
            >
              {/* ROOM IMAGE */}
              <img
                src={room.images[0]}
                alt="hotel-img"
                title="View Room Details"
                onClick={() => goToRoom(room._id)}
                className="w-full md:w-1/2 max-h-64 rounded-xl 
                shadow-lg object-cover cursor-pointer"
              />

              {/* ROOM INFO */}
              <div className="md:w-1/2 flex flex-col gap-2">
                <p className="text-gray-500">{room.hotel.city}</p>

                <p
                  onClick={() => goToRoom(room._id)}
                  className="text-gray-800 text-3xl font-playfair cursor-pointer"
                >
                  {room.hotel.name}
                </p>

                <div className="flex items-center">
                  <StarRating />
                  <p className="ml-2 text-sm text-gray-500">200+ reviews</p>
                </div>

                <div className="flex items-center gap-2 text-gray-500">
                  <img src={assets.locationIcon} alt="location-icon" />
                  <span>{room.hotel.address}</span>
                </div>

                <div className='flex flex-wrep items-center mt-3 mb-6 gap-4'>
                   {room.amenities.map((item,index)=>(
                    <div key={index} className='flex items-center gap-2 px-3 py-2 rounded-lg bg[
                    #F5F5FF]/70'>
                      <img src={facilityIcons[item]} alt= {item}
                      className='w-5 h-5' />
                      <p className='text-xs'>{item}</p>
                    </div>
                   ))}
                </div>
                <p className='text-xl  font-medium text-gray-700'>${room.pricePerNight}/night</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT FILTER SECTION */}
      <div className="bg-white w-80 border border-gray-300 text-gray-600 max-lg:mb-8 min-lg:mt-16">

         <div className= {`flex items-center justify-between px-5 py-2.5 min-lg:border-b border-gray-300
          ${openFilters && 'border-b'} `}>
          <p className='text-base font-medium text-gray-800'>FILTERS</p>
           <div className='text-xs cursor-pointer'>
            <samp onClick={()=> setFilters(!openFilters)} className='lg:hidden'>
              {openFilters ? ' HIDE' : 'SHOW'}</samp>
            <samp className='hidden lg:block'>CLEAR</samp>
           </div>
         </div>
         <div className= {`${openFilters ? 'h-auto' :'h-0 lg:h-auto overflow-hidden transition-all duration-700'}`}>
              <div className='px-5 pt-5'>
                   <p className='font-medium text-grat-800b pb-2'>Popular filters</p>
                   {roomType.map((room,index)=>(
                    <CheckBox key={index} label={`${room}`}/>
                   ))}
              </div>
              
              <div className='px-5 pt-5'>
                   <p className='font-medium text-grat-800b pb-2'>Price Range</p>
                   {priceRanges.map((Range,index)=>(
                    <CheckBox key={index} label={`${Range}`}/>
                   ))}
              </div>
               <div className='px-5 pt-5 pb-7'>
                   <p className='font-medium text-grat-800b pb-2'>Sort By</p>
                   {sortOptions.map((option,index)=>(
                    <RadioButton key={index} label={`${option}`}/>
                   ))}
              </div>
         </div>
      </div>
    </div>
  )
}

export default AllRooms
