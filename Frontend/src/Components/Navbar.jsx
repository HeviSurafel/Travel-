import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaHome,
  FaInfoCircle,
  FaMapMarkerAlt,
  FaSuitcase,
  FaEnvelope,
  FaBlog,
  FaUser,
  FaUserPlus,
  FaBars,
  FaTimes,
  FaSearch,
  FaGlobeAmericas,
  FaChevronDown,
} from "react-icons/fa";

 const NavbarData = [
  {
    id: 1,
    title: "Home",
    path: "/",
    icon: <FaHome className="mr-2" />,
  },
  {
    id: 2,
    title: "About",
    path: "/about",
    icon: <FaInfoCircle className="mr-2" />,
  },
  {
    id: 3,
    title: "Destinations",
    path: "/destinations",
    icon: <FaMapMarkerAlt className="mr-2" />,
    subLinks: [
      { id: "3-1", title: "Arba Minch", path: "/destinations/arba-minch" },
      { id: "3-2", title: "Dorze", path: "/destinations/dorze" },
      { id: "3-3", title: "Chencha", path: "/destinations/chencha" },
      {
        id: "3-4",
        title: "Nechisar Park",
        path: "/destinations/nechisar-park",
      },
      { id: "3-5", title: "Lake Chamo", path: "/destinations/lake-chamo" },
    ],
  },
  {
    id: 4,
    title: "Packages",
    path: "/packages",
    icon: <FaSuitcase className="mr-2" />,
  },
  {
    id: 6,
    title: "Blog",
    path: "/blog",
    icon: <FaBlog className="mr-2" />,
  },
  {
    id: 5,
    title: "Contact",
    path: "/contactus",
    icon: <FaEnvelope className="mr-2" />,
  },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSubmenu, setActiveSubmenu] = useState(null);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const toggleSearch = () => {
    setSearchOpen(!searchOpen);
  };

  const toggleSubmenu = (id) => {
    setActiveSubmenu(activeSubmenu === id ? null : id);
  };

  return (
    <div className="bg-green-600/50 backdrop-blur-md text-white p-4 w-full shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo with globe icon */}
        <div className="flex items-center">
          <FaGlobeAmericas className="text-2xl mr-2 text-yellow-300" />
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-yellow-100">
            TourVista
          </h2>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-8">
          {/* Search Bar - Desktop */}
       

         
          
          <ul className="flex space-x-6">
            {NavbarData.map((item) => (
              <li key={item.id} className="relative group">
                <Link
                  to={item.path}
                  className="flex items-center hover:text-yellow-300 transition-colors font-medium py-2"
                  onMouseEnter={() => item.subLinks && setActiveSubmenu(item.id)}
                  onMouseLeave={() => item.subLinks && setActiveSubmenu(null)}
                >
                 <span className="opacity-0 group-hover:opacity-100 mr-1"> {item.icon}</span>
                  {item.title}
                  {item.subLinks && (
                    <FaChevronDown className="ml-1 text-xs transition-transform duration-200" />
                  )}
                </Link>
                
                {/* Sublinks Dropdown */}
                {item.subLinks && activeSubmenu === item.id && (
                  <ul 
                    className="absolute left-0 mt-0 bg-white text-blue-900 rounded-md shadow-xl min-w-[200px] py-2 z-50"
                    onMouseEnter={() => setActiveSubmenu(item.id)}
                    onMouseLeave={() => setActiveSubmenu(null)}
                  >
                    {item.subLinks.map((sub) => (
                      <li key={sub.id}>
                        <Link
                          to={sub.path}
                          className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                        >
                          {sub.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          {/* Auth Buttons */}
          <div className="flex space-x-4 ml-4">
            <Link
              to="/login"
              className="flex items-center px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <FaUser className="mr-2" />
              Login
            </Link>
            <Link
              to="/register"
              className="flex items-center px-4 py-2 rounded-full bg-yellow-400 text-blue-900 hover:bg-yellow-300 transition-colors font-medium"
            >
              <FaUserPlus className="mr-2" />
              Register
            </Link>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center space-x-4">
        
          <button onClick={toggleMenu} className="text-2xl p-1">
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Search - appears below navbar when active */}
     

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden bg-green-500 py-4 px-4 shadow-xl">
          <ul className="flex flex-col space-y-2">
            {NavbarData.map((item) => (
              <li key={item.id}>
                <div className="flex flex-col">
                  <Link
                    to={item.path}
                    className="flex items-center justify-between hover:text-yellow-300 transition-colors p-3 rounded-lg hover:bg-white/10"
                    onClick={() => !item.subLinks && setIsOpen(false)}
                  >
                    <div className="flex items-center">
                      {item.icon}
                      <span className="ml-3 text-lg">{item.title}</span>
                    </div>
                    {item.subLinks && (
                      <button 
                        onClick={(e) => {
                          e.preventDefault();
                          toggleSubmenu(item.id);
                        }}
                        className="p-1"
                      >
                        <FaChevronDown className={`transition-transform ${activeSubmenu === item.id ? 'transform rotate-180' : ''}`} />
                      </button>
                    )}
                  </Link>
                  
                  {/* Mobile Sublinks */}
                  {item.subLinks && activeSubmenu === item.id && (
                    <ul className="ml-8 mt-2 space-y-2">
                      {item.subLinks.map((sub) => (
                        <li key={sub.id}>
                          <Link
                            to={sub.path}
                            className="block px-4 py-2 text-white hover:text-yellow-300 rounded-lg hover:bg-white/10"
                            onClick={() => setIsOpen(false)}
                          >
                            {sub.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ul>

          {/* Mobile Auth Buttons */}
          <div className="flex flex-col space-y-3 mt-6">
            <Link
              to="/login"
              className="flex items-center justify-center px-4 py-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <FaUser className="mr-3" />
              Login
            </Link>
            <Link
              to="/register"
              className="flex items-center justify-center px-4 py-3 rounded-lg bg-yellow-400 text-blue-900 hover:bg-yellow-300 transition-colors font-medium"
              onClick={() => setIsOpen(false)}
            >
              <FaUserPlus className="mr-3" />
              Register
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default Navbar;