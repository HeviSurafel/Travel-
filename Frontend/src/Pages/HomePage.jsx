import React from 'react'
import Navbar from "../Components/Navbar"
import Hero from '../Components/Hero'
import DestinationPage from '../Components/Destination'
import Faq from '../Components/Faq'
import PopularDestination from '../Components/PopularDestination'
import Testimoni from '../Components/Testimoni'
function HomePage() {
  return (
    <div className='flex flex-col h-min'>
      
      <Hero />
      <DestinationPage />
      <PopularDestination />
      <Testimoni />
      <Faq />
    </div>
  )
}

export default HomePage
