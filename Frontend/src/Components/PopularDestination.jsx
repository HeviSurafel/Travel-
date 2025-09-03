import React from 'react'
import { FaStar } from 'react-icons/fa';
import image1 from "../assets/image_2025-07-30_10-25-34.png";
import image2 from "../assets/image_2025-07-30_10-25-17.png";
import image3 from "../assets/image_2025-07-30_10-25-02.png";

function PopularDestination() {
     const popularDestinations = [
    {
      id: 1,
      title: "Arba Minch",
      image: image1,
      rating: 4.8,
      price: 450,
      duration: "3 days"
    },
    {
      id: 2,
      title: "Dorze Village",
      image: image2,
      rating: 4.9,
      price: 380,
      duration: "2 days"
    },
    {
      id: 3,
      title: "Nechisar Park",
      image: image3,
      rating: 4.7,
      price: 520,
      duration: "4 days"
    },
    {
      id: 4,
      title: "Lake Chamo",
      image: image2,
      rating: 4.6,
      price: 410,
      duration: "3 days"
    }
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 w-full mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Popular Destinations</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our most sought-after travel experiences in Southern Ethiopia
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {popularDestinations.map((destination) => (
            <div key={destination.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="h-48  overflow-hidden">
                <img 
                  src={destination.image} 
                  alt={destination.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{destination.title}</h3>
                <div className="flex items-center mb-3">
                  <div className="flex text-yellow-400 mr-2">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className={i < Math.floor(destination.rating) ? 'text-yellow-400' : 'text-gray-300'} />
                    ))}
                  </div>
                  <span className="text-gray-600">{destination.rating}</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="text-gray-600">{destination.duration}</div>
                  <div className="text-blue-600 font-bold">${destination.price}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
  )
}

export default PopularDestination
