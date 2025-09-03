import React, { use, useEffect, useState } from "react";
import { FaMapMarkerAlt, FaClock, FaDollarSign } from "react-icons/fa";
import image1 from "../assets/image_2025-07-30_10-25-34.png";
import image2 from "../assets/image_2025-07-30_10-25-17.png";
import image3 from "../assets/image_2025-07-30_10-25-02.png";
import {FaCalendarAlt,FaBookmark ,FaFire ,FaStar ,FaNewspaper ,FaEye  } from "react-icons/fa";
import {FaEnvelope } from "react-icons/fa"
import { Link } from "react-router-dom";
const blogs = [
  { id: 1, title: "Exploring the Beauty of Bali", category: "Travel", image: image1 },
  { id: 2, title: "Mastering React Hooks", category: "Technology", image: image2 },
  { id: 3, title: "Healthy Eating: Tips for a Balanced Diet", category: "Health", image: image3 },
];

const packages = [
  { id: 1, title: "Bali Adventure", description: "Experience serene beaches, lush jungles, and cultural landmarks of Bali.", location: "Bali, Indonesia", duration: "7 Days / 6 Nights", price: 1200, image: image1 },
  { id: 2, title: "Paris City Tour", description: "Explore the romantic city of Paris with visits to the Eiffel Tower and Louvre.", location: "Paris, France", duration: "5 Days / 4 Nights", price: 1500, image: image2 },
  { id: 3, title: "Safari Adventure", description: "Witness the Big Five in their natural habitat with our thrilling Safari.", location: "Maasai Mara, Kenya", duration: "6 Days / 5 Nights", price: 1800, image: image3 },
  { id: 4, title: "Tokyo Experience", description: "Immerse yourself in Japanese culture with city tours and sushi workshops.", location: "Tokyo, Japan", duration: "8 Days / 7 Nights", price: 2000, image: image2 },
  { id: 5, title: "Dubai Luxury Escape", description: "Discover Dubai’s luxurious lifestyle with desert safaris and skyscraper views.", location: "Dubai, UAE", duration: "5 Days / 4 Nights", price: 2200, image: image3 },
];

function Packages() {
  const [currentPage, setCurrentPage] = useState(1);
  const packagesPerPage = 6;
  const packageName = "Travel Packages";
  const [letters, setLetters] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < packageName.length) {
        setLetters((prev) => prev + packageName.charAt(index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 150); // typing speed (ms)

    return () => clearInterval(interval);
  }, []);


  const totalPages = Math.ceil(packages.length / packagesPerPage);
  const indexOfLast = currentPage * packagesPerPage;
  const indexOfFirst = indexOfLast - packagesPerPage;
  const currentPackages = packages.slice(indexOfFirst, indexOfLast);

  return (
    <div className="w-full min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div
        className="relative h-[350px] bg-cover bg-center flex items-center justify-center text-center text-white"
        style={{ backgroundImage: `url(${image1})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/40"></div>
        <div className="relative z-10 px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 drop-shadow-lg">
          {letters}
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-gray-200">
            Choose from our exclusive travel packages designed to give you the best experience.
          </p>
        </div>
      </div>

    {/* Main Layout */}
<div className="container mx-auto md:px-2 py-16 flex flex-col lg:flex-row gap-2">
  {/* Left Section - Packages */}
  <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
    {currentPackages.map((pkg) => (
       <Link to={`/packages/detail/${pkg.id}`}>
    <div
        key={pkg.id}
        className="bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden group relative"
      >
        {/* Ribbon for special offers */}
        {pkg.isSpecial && (
          <div className="absolute -right-2 -top-2 bg-gradient-to-r from-amber-400 to-amber-600 text-white text-xs font-bold px-3 py-1 rounded shadow-md z-10 rotate-12">
            SPECIAL
          </div>
        )}
        
        <div className="overflow-hidden relative">
          <img
            src={pkg.image}
            alt={pkg.title}
            className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </div>
        
        <div className="p-6">
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-xl font-bold text-gray-800 hover:text-blue-600 transition-colors">
              {pkg.title}
            </h3>
            {pkg.isHot && (
              <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full flex items-center">
                <FiZap className="mr-1" /> HOT
              </span>
            )}
          </div>
          
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{pkg.description}</p>
          
          <div className="space-y-2 mb-5">
            <div className="flex items-center gap-2 text-gray-600">
              <FaMapMarkerAlt className="text-blue-500" />
              <span className="text-sm">{pkg.location}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <FaClock className="text-blue-500" />
              <span className="text-sm">{pkg.duration}</span>
            </div>
           
          </div>
          
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-1 text-blue-600 font-bold text-xl">
              
              <span>${pkg.price}</span>
              {pkg.oldPrice && (
                <span className="text-sm text-gray-400 line-through ml-1">${pkg.oldPrice}</span>
              )}
            </div>
            <button className="px-2 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl shadow-md  hover:transition-all hover:shadow-lg transform hover:scale-105 flex items-center gap-2">
            ReadMore
            </button>
          </div>
        </div>
      </div>
      </Link>
    ))}
  </div>

  {/* Sidebar */}
  <div className="w-full lg:w-96 bg-white p-6 rounded-2xl shadow-lg h-fit sticky top-5 space-y-10">
    {/* Popular Packages */}
    <div>
      <h3 className="text-2xl font-bold mb-6 text-gray-800 border-b-2 border-blue-100 pb-3 flex items-center gap-2">
        <FaFire className="text-orange-500" /> Popular Packages
      </h3>
      <div className="flex flex-col gap-5">
        {packages.slice(0, 3).map((popular) => (
          <Link to={`/packages/detail/${popular.id}`}>
          <div
            key={popular.id}
            className="flex items-center gap-2  bg-gradient-to-r from-gray-50 to-white rounded-xl shadow-sm hover:shadow-md hover:bg-blue-50 transition-all border border-gray-100"
          >
            <div className="relative">
              <img
                src={popular.image}
                alt={popular.title}
                className="w-24 h-24 object-cover rounded-lg"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-black/40 text-white text-xs px-2 py-1 rounded-b-lg">
                ${popular.price}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 hover:text-blue-600 transition-colors">
                {popular.title}
              </h4>
              <div className="flex items-center gap-1 text-gray-500 text-sm mt-1">
                <FaMapMarkerAlt className="text-blue-400 text-xs" />
                <span>{popular.location}</span>
              </div>
              <div className="flex items-center gap-1 text-gray-500 text-sm mt-1">
                <FaStar className="text-yellow-400 text-xs" />
                <span>{popular.rating} ({popular.reviews} reviews)</span>
              </div>
            </div>
          </div>
          </Link>

        ))}
      </div>
    </div>

    {/* Latest Blogs */}
    <div>
      <h3 className="text-2xl font-bold mb-6 text-gray-800 border-b-2 border-blue-100 pb-3 flex items-center gap-2">
        <FaNewspaper className="text-blue-500" /> Travel Stories
      </h3>
      <div className="flex flex-col gap-5">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="group flex items-center gap-4 p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl shadow-sm hover:shadow-md hover:bg-blue-50 transition-all border border-gray-100"
          >
            <div className="relative overflow-hidden rounded-lg w-24 h-24">
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div>
              <div className="text-xs text-blue-600 font-medium mb-1">{blog.category}</div>
              <h4 className="font-semibold text-gray-800 hover:text-blue-600 transition-colors line-clamp-2">
                {blog.title}
              </h4>
              <div className="flex items-center gap-2 text-gray-500 text-xs mt-2">
                <FaCalendarAlt className="text-blue-400" />
                <span>{blog.date}</span>
                <FaEye className="text-blue-400 ml-2" />
                <span>{blog.views}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Newsletter */}
   
  </div>
</div>

      {/* Pagination */}
      {totalPages > 1 && (
          <div className="flex justify-center gap-4 mt-10">
        <button
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition disabled:bg-gray-300"
          onClick={() => setCurrentPage((prev) => prev - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </button>
        <span className="px-4 py-2 bg-gray-100 rounded-md">
          Page {currentPage} of {totalPages}
        </span>
        <button
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition disabled:bg-gray-300"
          onClick={() => setCurrentPage((prev) => prev + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
      )}
      
    </div>
  );
}

export default Packages;
