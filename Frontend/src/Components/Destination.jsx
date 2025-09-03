import React from 'react';
import { FaMapMarkerAlt, FaStar, FaHeart } from 'react-icons/fa';
import image1 from "../assets/image_2025-07-30_10-25-34.png";
import image2 from "../assets/image_2025-07-30_10-25-17.png";
import image3 from "../assets/image_2025-07-30_10-25-02.png";

const DestinationsGrid = () => {
  // Sample destinations data
 const destinations = [
  {
    id: 1,
    title: "Arba Minch Lakes & Nechisar Park",
    location: "Arba Minch, Ethiopia",
    price: 400,
    rating: 4.8,
    reviews: 132,
    image: image1,
    duration: "3 days",
    featured: true
  },
  {
    id: 2,
    title: "Dorze Village & Culture Tour",
    location: "Dorze, Ethiopia",
    price: 250,
    rating: 4.7,
    reviews: 98,
       image: image2,
    duration: "2 days"
  },
  {
    id: 3,
    title: "Chencha Highlands Experience",
    location: "Chencha, Ethiopia",
    price: 300,
    rating: 4.6,
    reviews: 75,
       image: image3,
    duration: "2 days"
  },
  {
    id: 4,
    title: "Lake Chamo Boat Safari",
    location: "Arba Minch, Ethiopia",
    price: 180,
    rating: 4.9,
    reviews: 120,
     image: image2,
    duration: "1 day"
  },
  {
    id: 5,
    title: "Nechisar National Park Adventure",
    location: "Arba Minch, Ethiopia",
    price: 350,
    rating: 4.8,
    reviews: 104,
      image: image1,
    duration: "3 days"
  },
  {
    id: 6,
    title: "Traditional Dorze Weaving & Cuisine",
    location: "Dorze, Ethiopia",
    price: 220,
    rating: 4.7,
    reviews: 89,
       image: image3,
    duration: "1 day"
  }
];


  return (
    <div className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Explore Our Destinations</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Discover breathtaking locations around the world for your next adventure
        </p>
      </div>

      {/* Filter/Search Bar */}
      <div className="max-w-7xl mx-auto mb-12 bg-white p-4 rounded-xl shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 md:space-x-4">
          <div className="w-full md:w-1/3">
            <input
              type="text"
              placeholder="Search destinations..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="w-full md:w-1/3">
            <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
             <option value="">All Locations</option>
              {destinations.map((dest) => (
                <option key={dest.id} value={dest.location}>
                  {dest.location}
                </option>
              ))}
                
            </select>
          </div>
          <div className="w-full md:w-1/3">
            <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="">All Durations</option>
            {destinations.map((dest) => (
                <option key={dest.id} value={dest.duration}>
                  {dest.duration}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Destinations Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination) => (
            <div 
              key={destination.id} 
              className={`relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300 ${destination.featured ? 'lg:col-span-2' : ''}`}
            >
              {/* Favorite Button */}
              <button className="absolute top-4 right-4 z-10 p-3 bg-white/80 backdrop-blur-sm rounded-full text-red-500 hover:text-red-600 hover:bg-white transition">
                <FaHeart />
              </button>
              
              {/* Destination Image */}
              <div className="h-64 sm:h-72 lg:h-80 overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              
              {/* Destination Info */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold mb-1">{destination.title}</h3>
                    <div className="flex items-center">
                      <FaMapMarkerAlt className="mr-2 text-yellow-300" />
                      <span>{destination.location}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">${destination.price}</div>
                    <div className="text-sm">per person</div>
                  </div>
                </div>
                
                {/* Rating and Duration */}
                <div className="flex justify-between items-center mt-4">
                  <div className="flex items-center">
                    <FaStar className="text-yellow-300 mr-1" />
                    <span className="font-medium">{destination.rating}</span>
                    <span className="text-gray-300 ml-1">({destination.reviews})</span>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                    {destination.duration}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default DestinationsGrid;