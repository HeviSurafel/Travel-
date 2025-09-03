import React, { useState, useEffect } from 'react';
import { FaArrowLeft, FaArrowRight, FaSearch, FaMapMarkerAlt, FaCalendarAlt, FaUsers } from 'react-icons/fa';
import image1 from "../assets/image_2025-07-30_10-25-34.png";
import image2 from "../assets/image_2025-07-30_10-25-17.png";
import image3 from "../assets/image_2025-07-30_10-25-02.png";

const CourselData = [
  {
    id: 1,
    title: "Mountains",
    path: "/mountains",
    image: image1,
    description: "Explore breathtaking mountain ranges and scenic trails",
    location: "Arbaminch, Secha"
  },
  {
    id: 2,
    title: "Dorze",
    path: "/dorze",
    image: image2,
    description: "Experience unique cultural heritage and traditional villages",
    location: "Southern Ethiopia"
  },
  {
    id: 3,
    title: "Asa",
    path: "/asa",
    image: image3,
    description: "Discover pristine lakes and untouched natural beauty",
    location: "Northern Ethiopia"
  },
];

function Hero() {
  const [current, setCurrent] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [travelers, setTravelers] = useState(1);
  const length = CourselData.length;

  // Auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [length]);

  const nextSlide = () => setCurrent(current === length - 1 ? 0 : current + 1);
  const prevSlide = () => setCurrent(current === 0 ? length - 1 : current - 1);

  const handleSearch = (e) => {
    e.preventDefault();
    // Search logic would go here
    console.log({ destination, date, travelers });
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {CourselData.map((item, index) => (
        <div
          key={item.id}
          className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover brightness-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col items-center justify-center text-center px-4">
            <div className="max-w-4xl transform translate-y-[-20%]">
              <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-lg mb-4 animate-fadeIn">
                {item.title}
              </h1>
              <p className="text-xl md:text-2xl text-white mb-8 max-w-2xl mx-auto">
                {item.description}
              </p>
              <div className="flex items-center justify-center space-x-4 mb-8">
                <FaMapMarkerAlt className="text-yellow-300" />
                <span className="text-white text-lg">{item.location}</span>
              </div>
            </div>
            
            {/* Search Box */}
            <div className="w-full max-w-4xl bg-white/90 backdrop-blur-sm rounded-xl shadow-2xl p-6 transform translate-y-[20%]">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Find Your Perfect Adventure</h3>
              <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaSearch className="text-gray-400" />
                  </div>
                  <input
                    type="text"
                    placeholder="Where to?"
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                  />
                </div>
                
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaCalendarAlt className="text-gray-400" />
                  </div>
                  <input
                    type="date"
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
                
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaUsers className="text-gray-400" />
                  </div>
                  <select
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={travelers}
                    onChange={(e) => setTravelers(e.target.value)}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Traveler' : 'Travelers'}</option>
                    ))}
                    <option value="9+">9+ Travelers</option>
                  </select>
                </div>
                
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300 transform hover:scale-105"
                >
                  Search
                </button>
              </form>
            </div>
          </div>
        </div>
      ))}

      {/* Arrows */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-5 transform -translate-y-1/2 text-white text-3xl p-3 bg-black/30 hover:bg-black/50 rounded-full backdrop-blur-sm transition-all z-20"
      >
        <FaArrowLeft />
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-5 transform -translate-y-1/2 text-white text-3xl p-3 bg-black/30 hover:bg-black/50 rounded-full backdrop-blur-sm transition-all z-20"
      >
        <FaArrowRight />
      </button>
      
      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
        {CourselData.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-all ${index === current ? 'bg-white w-6' : 'bg-white/50'}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default Hero;