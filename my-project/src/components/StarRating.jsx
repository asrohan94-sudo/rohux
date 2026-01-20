import React from 'react'
import { assets } from '../assets/assets'

const StarRating = ({ rating = 4 }) => {
  return (
    <>
      {[...Array(5)].map((_, i) => (
        <img
          key={i}
          src={i < rating ? assets.starIconFilled : assets.starIconOutlined}
          alt="star"
          className="w-5 h-5"
        />
      ))}
    </>
  )
}

export default StarRating
