import React from 'react'
import Hero from '../components/Hero'
import FeatureDestination from '../components/FeatureDestination'
import ExclusiveOffer from '../components/ExclusiveOffer'
import Testimonior from '../components/Testimonior'
import NewsLetter from '../components/NewsLetter'

const Home = () => {
  return (
    <div>
      <Hero/>
      <FeatureDestination/>
      <ExclusiveOffer/>
      <Testimonior/>
      <NewsLetter/>
    </div>
  )
}

export default Home
