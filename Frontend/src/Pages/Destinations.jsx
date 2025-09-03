import React, { useState } from 'react';
import { 
  FaMapMarkerAlt, 
  FaStar, 
  FaSearch, 
  FaFilter,
  FaMountain,
  FaUmbrellaBeach,
  FaCity,
  FaTree,
  FaSnowflake,
  FaGlobeAmericas
} from 'react-icons/fa';
import destination1 from '../assets/image_2025-07-30_10-25-02.png';
import destination2 from '../assets/image_2025-07-30_10-25-17.png';
import destination3 from '../assets/image_2025-07-30_10-25-34.png';
import destination4 from '../assets/image_2025-07-30_10-25-49.png';
import destination5 from '../assets/image_2025-07-30_10-25-17.png';
import destination6 from '../assets/image_2025-07-30_10-25-02.png';

const destinations = [
  {
    id: 1,
    name: "Bali, Indonesia",
    image: destination1,
    description: "Tropical paradise with lush jungles and pristine beaches",
    rating: 4.9,
    reviews: 1245,
    type: "beach",
    packages: 28,
    bestTime: "Apr-Oct"
  },
  {
    id: 2,
    name: "Paris, France",
    image: destination2,
    description: "Romantic city of lights with iconic landmarks",
    rating: 4.8,
    reviews: 1987,
    type: "city",
    packages: 42,
    bestTime: "May-Sep"
  },
  {
    id: 3,
    name: "Swiss Alps",
    image: destination3,
    description: "Majestic mountains and charming alpine villages",
    rating: 4.7,
    reviews: 876,
    type: "mountain",
    packages: 19,
    bestTime: "Dec-Mar"
  },
  {
    id: 4,
    name: "Santorini, Greece",
    image: destination4,
    description: "Whitewashed buildings with stunning caldera views",
    rating: 4.9,
    reviews: 1562,
    type: "beach",
    packages: 23,
    bestTime: "Jun-Sep"
  },
  {
    id: 5,
    name: "Amazon Rainforest",
    image: destination5,
    description: "Lush biodiversity and unique wildlife experiences",
    rating: 4.6,
    reviews: 543,
    type: "nature",
    packages: 12,
    bestTime: "Jul-Nov"
  },
  {
    id: 6,
    name: "Tokyo, Japan",
    image: destination6,
    description: "Futuristic city blending tradition and innovation",
    rating: 4.7,
    reviews: 1321,
    type: "city",
    packages: 31,
    bestTime: "Mar-May, Sep-Nov"
  }
];

const categories = [
  { id: "all", name: "All", icon: <FaGlobeAmericas /> },
  { id: "beach", name: "Beach", icon: <FaUmbrellaBeach /> },
  { id: "mountain", name: "Mountain", icon: <FaMountain /> },
  { id: "city", name: "City", icon: <FaCity /> },
  { id: "nature", name: "Nature", icon: <FaTree /> },
  { id: "winter", name: "Winter", icon: <FaSnowflake /> }
];

function Destinations() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState("popular");

  const filteredDestinations = destinations
    .filter(dest => 
      dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dest.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(dest => activeCategory === "all" || dest.type === activeCategory)
    .sort((a, b) => {
      if (sortBy === "popular") return b.reviews - a.reviews;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "packages") return b.packages - a.packages;
      return 0;
    });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div 
        className="relative h-96 bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${destination1})` }}
      >
        <div className="text-center text-white z-10 px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Explore Beautiful Destinations</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Discover your next adventure in our hand-picked selection of world's most amazing places
          </p>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search destinations..."
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex items-center gap-2 bg-gray-100 px-4 py-3 rounded-lg">
              <FaFilter className="text-gray-600" />
              <select 
                className="bg-transparent border-none focus:outline-none focus:ring-0"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="packages">Most Packages</option>
              </select>
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-3 mt-6">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition ${activeCategory === category.id ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              >
                <span className="text-sm">{category.icon}</span>
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDestinations.map(destination => (
            <div key={destination.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 group">
              <div className="relative overflow-hidden h-60">
                <img 
                  src={destination.image} 
                  alt={destination.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex items-end p-4">
                  <div className="text-white">
                    <p className="text-sm">Best time to visit: {destination.bestTime}</p>
                    <p className="text-sm">{destination.packages} packages available</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-gray-800">{destination.name}</h3>
                  <div className="flex items-center gap-1 bg-blue-50 px-2 py-1 rounded">
                    <FaStar className="text-yellow-400" />
                    <span className="font-medium">{destination.rating}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4">{destination.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <FaMapMarkerAlt className="text-blue-400" />
                    <span>{destination.reviews} reviews</span>
                  </div>
                  
                  <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition">
                    Explore
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredDestinations.length === 0 && (
          <div className="text-center py-16">
            <h3 className="text-xl font-medium text-gray-700 mb-2">No destinations found</h3>
            <p className="text-gray-500">Try adjusting your search or filters</p>
          </div>
        )}

        {/* Featured Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Travel Inspiration</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="relative h-64">
                <img 
                  src={destination2} 
                  alt="Travel Guide" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                  <div className="text-white">
                    <h3 className="text-2xl font-bold mb-2">Ultimate Travel Guides</h3>
                    <p className="mb-4">Expert tips for planning your perfect trip</p>
                    <button className="px-6 py-2 bg-white text-blue-600 rounded-lg font-medium hover:bg-gray-100 transition">
                      Read Articles
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="relative h-64">
                <img 
                  src={destination4} 
                  alt="Special Offers" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                  <div className="text-white">
                    <h3 className="text-2xl font-bold mb-2">Special Offers</h3>
                    <p className="mb-4">Limited-time deals on popular destinations</p>
                    <button className="px-6 py-2 bg-white text-blue-600 rounded-lg font-medium hover:bg-gray-100 transition">
                      View Deals
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Destinations;