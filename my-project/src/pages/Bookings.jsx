import React, { useState } from 'react'
import Title from '../components/Title'
import { assets, userBookingsDummyData } from '../assets/assets'

const Bookings = () => {
  const [bookings] = useState(userBookingsDummyData)

  return (
    <div className="py-28 md:pt-25 px-4 md:px-16 lg:px-24 xl:px-32">
      <Title
        title="My Bookings"
        subtitle="Book your stay with ease and confidence. Choose your preferred room, select your dates, and confirm your reservation in just a few clicks."
        align="left"
      />

      <div className="max-w-6xl mt-12 w-full text-gray-800">
        {/* TABLE HEADER - Hidden on mobile */}
        <div className="hidden md:grid md:grid-cols-[3fr_2fr_1fr] border-b border-gray-300 font-semibold py-4 uppercase text-xs tracking-wider text-gray-500">
          <p>Hotel & Room</p>
          <p>Dates</p>
          <p className="text-center">Status</p>
        </div>

        {/* BOOKINGS LIST */}
        {bookings.length > 0 ? (
          bookings.map((booking) => (
            <div
              key={booking._id}
              className="grid grid-cols-1 md:grid-cols-[3fr_2fr_1fr] border-b border-gray-200 py-8 gap-6 items-center"
            >
              {/* HOTEL INFO */}
              <div className="flex flex-col sm:flex-row gap-6">
                <img
                  src={booking.room.images[0]}
                  alt={booking.hotel.name}
                  className="w-full sm:w-40 h-32 rounded-lg shadow-sm object-cover"
                />

                <div className="flex flex-col justify-center gap-2">
                  <p className="font-playfair text-2xl leading-tight">
                    {booking.hotel.name}
                    <span className="font-inter text-sm font-normal text-gray-500 ml-2">
                      • {booking.room.roomType}
                    </span>
                  </p>

                  <div className="flex items-center gap-1.5 text-sm text-gray-600">
                    <img src={assets.locationIcon} className="w-3.5 h-3.5" alt="Location" />
                    <span>{booking.hotel.address}</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-sm text-gray-600">
                    <img src={assets.guestsIcon} className="w-3.5 h-3.5" alt="Guests" />
                    <span>{booking.guests} Guests</span>
                  </div>

                  <p className="text-lg font-semibold mt-1">
                    Total: <span className="text-primary">${booking.totalPrice}</span>
                  </p>
                </div>
              </div>

              {/* DATE & TIME */}
              <div className="flex justify-between md:flex-col gap-4 bg-gray-50 md:bg-transparent p-4 md:p-0 rounded-lg">
                <div>
                  <p className="text-xs uppercase text-gray-400 font-bold mb-1">Check-In</p>
                  <p className="text-sm font-medium">
                    {new Date(booking.checkInDate).toLocaleDateString('en-US', {
                      month: 'short', day: 'numeric', year: 'numeric'
                    })}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase text-gray-400 font-bold mb-1">Check-Out</p>
                  <p className="text-sm font-medium">
                    {new Date(booking.checkOutDate).toLocaleDateString('en-US', {
                      month: 'short', day: 'numeric', year: 'numeric'
                    })}
                  </p>
                </div>
              </div>

              {/* PAYMENT STATUS & ACTION */}
              <div className="flex flex-col items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-opacity-10 w-fit">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      booking.isPaid ? 'bg-green-500' : 'bg-orange-500'
                    }`}
                  ></span>
                  <p className={`text-sm font-semibold ${
                      booking.isPaid ? 'text-green-700' : 'text-orange-700'
                    }`}
                  >
                    {booking.isPaid ? 'Confirmed' : 'Payment Pending'}
                  </p>
                </div>
                
                {!booking.isPaid && (
                  <button className="w-full md:w-auto px-6 py-2 text-sm font-medium text-white bg-black rounded-md hover:bg-gray-800 transition-colors shadow-sm">
                    Pay Now
                  </button>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="py-20 text-center">
            <p className="text-gray-500">You have no active bookings.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Bookings