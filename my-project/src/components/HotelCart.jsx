import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const HotelCart = ({ room, index }) => {
  return (
    <Link
      to={`/rooms/${room.id}`}
      onClick={() => window.scrollTo(0, 0)}
      className="relative max-w-[280px] w-full rounded-xl overflow-hidden bg-white
        text-gray-500/90 shadow-[0px_4px_10px_rgba(0,0,0,0.05)] hover:shadow-lg transition"
    >
      
      
        {/* Image */}
        <img
          src={room.images[0]}
          alt={room.hotel.name}
          className="w-full h-48 object-cover"
        />

        {/* Badge */}
        {index % 2 === 0 && (
          <p className="absolute top-3 left-3 bg-blue-600 text-white px-2 py-1 rounded-md text-sm">
            Best Seller
          </p>
        )}

        {/* Content */}
        <div className="p-4 pt-5">
          <div className="flex items-center justify-between">
            <p className="font-playfair text-xl font-medium text-gray-800">
              {room.hotel.name}
            </p>
            <div className="flex items-center gap-1 text-sm">
              <img src={assets.starIconFilled} alt="star-icon" /> 4.5
            </div>
          </div>

          <div className="flex items-center gap-1 text-sm mt-1">
            <img src={assets.locationIcon} alt="location-icon" />
            <span>{room.hotel.address}</span>
          </div>

          <div className="flex items-center justify-between mt-4">
            <p>
              <span className="text-xl text-gray-800">
                ${room.pricePerNight}
              </span>{" "}
              /night
            </p>
            <button
              className="px-4 py-2 text-sm font-medium border border-gray-300
              rounded hover:bg-gray-50 transition-all cursor-pointer"
            >
              Book Now
            </button>
          </div>
        </div>
      
    </Link>
  );
};

export default HotelCart;
