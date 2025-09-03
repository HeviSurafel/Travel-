import React, { useEffect, useState } from "react";
import { 
  FaMapMarkerAlt, 
  FaClock, 
  FaDollarSign,
  FaCalendarAlt,
  FaStar,
  FaUserFriends,
  FaUtensils,
  FaHotel,
  FaPlane,
  FaBus,
  FaUmbrellaBeach
} from "react-icons/fa";
import { FiZap } from "react-icons/fi";
import { useParams } from "react-router-dom";
import image1 from "../assets/image_2025-07-30_10-25-34.png";
import image2 from "../assets/image_2025-07-30_10-25-17.png";
import image3 from "../assets/image_2025-07-30_10-25-02.png";

const packages = [
  { 
    id: 1, 
    title: "Bali Adventure", 
    description: "Experience serene beaches, lush jungles, and cultural landmarks of Bali.", 
    longDescription: "This 7-day adventure takes you through Bali's most beautiful landscapes. Visit the iconic Tanah Lot temple, surf in Kuta, explore Ubud's rice terraces, and unwind in luxurious beachfront resorts. Includes cultural performances, traditional cooking classes, and private tours.",
    location: "Bali, Indonesia", 
    duration: "7 Days / 6 Nights", 
    price: 1200, 
    oldPrice: 1500,
    image: image1,
    images: [image1, image2, image3],
    rating: 4.8,
    reviews: 124,
    isSpecial: true,
    isHot: true,
    highlights: [
      "Private beachfront villa accommodation",
      "Guided temple tours",
      "Traditional Balinese massage",
      "Sunset cruise with dinner",
      "Local market shopping experience"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Bali", description: "Airport pickup and transfer to your luxury resort. Evening at leisure." },
      { day: 2, title: "Ubud Cultural Tour", description: "Visit Sacred Monkey Forest, Tegalalang Rice Terrace, and Ubud Palace." },
      { day: 3, title: "Beach Day", description: "Relax at Nusa Dua Beach with water sports options." },
      { day: 4, title: "Bali Swing & Waterfall", description: "Experience famous Bali swings and visit Tegenungan Waterfall." },
      { day: 5, title: "Island Cruise", description: "Full-day cruise to Nusa Penida with snorkeling and beach club access." },
      { day: 6, title: "Free Day", description: "Optional activities or relaxation at your resort." },
      { day: 7, title: "Departure", description: "Transfer to airport for your flight home." }
    ],
    inclusions: [
      { icon: <FaHotel />, text: "6 nights in 5-star accommodation" },
      { icon: <FaUtensils />, text: "Daily breakfast & 3 dinners" },
      { icon: <FaPlane />, text: "International flights (economy class)" },
      { icon: <FaBus />, text: "All transfers and tours in private AC vehicle" },
      { icon: <FaUserFriends />, text: "English speaking guide" }
    ],
    dates: ["2025-09-15", "2025-10-20", "2025-11-10"]
  },
  // Other packages would follow similar structure
];

function PackageDetail() {
  const { id } = useParams();
  const [packageData, setPackageData] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    const selectedPackage = packages.find(pkg => pkg.id === parseInt(id));
    setPackageData(selectedPackage);
  }, [id]);

  if (!packageData) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="relative h-96 bg-cover bg-center flex items-end" style={{ backgroundImage: `url(${packageData.image})` }}>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        <div className="container mx-auto relative z-10 px-4 pb-10">
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{packageData.title}</h1>
              <div className="flex items-center gap-4 text-white">
                <span className="flex items-center gap-1">
                  <FaMapMarkerAlt /> {packageData.location}
                </span>
                <span className="flex items-center gap-1">
                  <FaClock /> {packageData.duration}
                </span>
                <span className="flex items-center gap-1 bg-yellow-500 px-2 py-1 rounded-full text-sm">
                  <FaStar /> {packageData.rating} ({packageData.reviews} reviews)
                </span>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-lg">
              <div className="text-3xl font-bold text-blue-600 flex items-center">
                <FaDollarSign className="text-2xl" /> {packageData.price}
                {packageData.oldPrice && (
                  <span className="text-lg text-gray-400 line-through ml-2">${packageData.oldPrice}</span>
                )}
              </div>
              <p className="text-gray-600 text-sm">per person</p>
              <button className="mt-3 w-full py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-bold hover:from-green-600 hover:to-green-700 transition-all">
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Content */}
          <div className="lg:w-2/3">
            {/* Image Gallery */}
            <div className="mb-8">
              <div className="rounded-xl overflow-hidden mb-4">
                <img 
                  src={packageData.images[activeImage]} 
                  alt={packageData.title} 
                  className="w-full h-96 object-cover"
                />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {packageData.images.map((img, index) => (
                  <div 
                    key={index}
                    className={`cursor-pointer rounded-lg overflow-hidden border-2 ${activeImage === index ? 'border-blue-500' : 'border-transparent'}`}
                    onClick={() => setActiveImage(index)}
                  >
                    <img 
                      src={img} 
                      alt={`${packageData.title} ${index + 1}`} 
                      className="w-full h-20 object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Tabs */}
            <div className="mb-8 border-b border-gray-200">
              <nav className="flex space-x-8">
                <button
                  onClick={() => setActiveTab("overview")}
                  className={`py-4 px-1 font-medium text-sm border-b-2 ${activeTab === "overview" ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab("itinerary")}
                  className={`py-4 px-1 font-medium text-sm border-b-2 ${activeTab === "itinerary" ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                >
                  Itinerary
                </button>
                <button
                  onClick={() => setActiveTab("inclusions")}
                  className={`py-4 px-1 font-medium text-sm border-b-2 ${activeTab === "inclusions" ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                >
                  Inclusions
                </button>
                <button
                  onClick={() => setActiveTab("dates")}
                  className={`py-4 px-1 font-medium text-sm border-b-2 ${activeTab === "dates" ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                >
                  Dates & Prices
                </button>
              </nav>
            </div>

            {/* Tab Content */}
            <div className="mb-12">
              {activeTab === "overview" && (
                <div>
                  <h2 className="text-2xl font-bold mb-4">About This Tour</h2>
                  <p className="text-gray-700 mb-6">{packageData.longDescription}</p>
                  
                  <h3 className="text-xl font-bold mb-4">Tour Highlights</h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                    {packageData.highlights.map((highlight, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-green-500 mt-1"><FiZap /></span>
                        <span className="text-gray-700">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === "itinerary" && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Detailed Itinerary</h2>
                  <div className="space-y-6">
                    {packageData.itinerary.map((day) => (
                      <div key={day.day} className="border-l-2 border-blue-500 pl-6 py-2 relative">
                        <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                          {day.day}
                        </div>
                        <h3 className="text-lg font-bold mb-1">{day.title}</h3>
                        <p className="text-gray-700">{day.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "inclusions" && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">What's Included</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {packageData.inclusions.map((item, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <span className="text-blue-500 text-xl">{item.icon}</span>
                        <span className="text-gray-700">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "dates" && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Available Dates</h2>
                  <div className="overflow-x-auto">
                    <table className="min-w-full bg-white rounded-lg overflow-hidden">
                      <thead className="bg-gray-100">
                        <tr>
                          <th className="py-3 px-4 text-left">Date</th>
                          <th className="py-3 px-4 text-left">Price</th>
                          <th className="py-3 px-4 text-left">Availability</th>
                          <th className="py-3 px-4"></th>
                        </tr>
                      </thead>
                      <tbody>
                        {packageData.dates.map((date, index) => (
                          <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                            <td className="py-4 px-4">{new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</td>
                            <td className="py-4 px-4 font-bold">${packageData.price}</td>
                            <td className="py-4 px-4 text-green-600">Available</td>
                            <td className="py-4 px-4">
                              <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition">
                                Book Now
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* Reviews Section */}
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
              <div className="flex items-center mb-6">
                <div className="text-4xl font-bold mr-4">{packageData.rating}</div>
                <div>
                  <div className="flex items-center mb-1">
                    {[...Array(5)].map((_, i) => (
                      <FaStar 
                        key={i} 
                        className={`text-xl ${i < Math.floor(packageData.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                  <p className="text-gray-600">{packageData.reviews} reviews</p>
                </div>
              </div>
              {/* Sample Review */}
              <div className="border-t border-gray-200 pt-6">
                <div className="flex items-center mb-3">
                  <div className="w-12 h-12 rounded-full bg-gray-300 mr-4"></div>
                  <div>
                    <h4 className="font-bold">John Doe</h4>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <FaStar 
                          key={i} 
                          className={`text-sm ${i < 5 ? 'text-yellow-400' : 'text-gray-300'}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 mb-2">"This was the most amazing trip I've ever taken! The guides were knowledgeable, the accommodations were luxurious, and the itinerary was perfect."</p>
                <p className="text-gray-500 text-sm">Reviewed on {new Date().toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:w-1/3 space-y-6">
            {/* Quick Facts */}
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <FaUmbrellaBeach className="text-blue-500" /> Tour Facts
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <FaMapMarkerAlt className="text-blue-500 mt-1" />
                  <div>
                    <span className="text-gray-500 text-sm">Destination</span>
                    <p className="font-medium">{packageData.location}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <FaClock className="text-blue-500 mt-1" />
                  <div>
                    <span className="text-gray-500 text-sm">Duration</span>
                    <p className="font-medium">{packageData.duration}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <FaUserFriends className="text-blue-500 mt-1" />
                  <div>
                    <span className="text-gray-500 text-sm">Group Size</span>
                    <p className="font-medium">2-12 people</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <FaUtensils className="text-blue-500 mt-1" />
                  <div>
                    <span className="text-gray-500 text-sm">Meals</span>
                    <p className="font-medium">Breakfast included daily, 3 dinners</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <FaHotel className="text-blue-500 mt-1" />
                  <div>
                    <span className="text-gray-500 text-sm">Accommodation</span>
                    <p className="font-medium">5-star hotels & private villas</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Why Choose This Tour */}
            <div className="bg-blue-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-4 text-blue-800">Why Choose This Tour?</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="bg-blue-100 p-1 rounded-full">
                    <FiZap className="text-blue-500" />
                  </div>
                  <span className="text-blue-900">Best price guarantee</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-blue-100 p-1 rounded-full">
                    <FiZap className="text-blue-500" />
                  </div>
                  <span className="text-blue-900">No booking fees</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-blue-100 p-1 rounded-full">
                    <FiZap className="text-blue-500" />
                  </div>
                  <span className="text-blue-900">24/7 customer support</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-blue-100 p-1 rounded-full">
                    <FiZap className="text-blue-500" />
                  </div>
                  <span className="text-blue-900">Flexible cancellation</span>
                </li>
              </ul>
            </div>

            {/* Need Help */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-blue-100">
              <h3 className="text-xl font-bold mb-4">Need Help?</h3>
              <p className="text-gray-600 mb-4">Our travel experts are ready to help you plan your perfect trip.</p>
              <button className="w-full py-3 bg-blue-500 text-white rounded-lg font-bold hover:bg-blue-600 transition">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PackageDetail;