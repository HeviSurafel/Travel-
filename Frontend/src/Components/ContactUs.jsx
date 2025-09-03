import React from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import image3 from "../assets/image_2025-07-30_10-25-02.png";

function ContactUs() {
  return (
    <div className="w-full min-h-screen ">
      {/* Hero Section */}
      <div className="relative h-[300px] bg-cover bg-center flex items-center justify-center text-center text-white"
        style={{ backgroundImage: `url(${image3})` }}
      >
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
        <div className="relative z-10 px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 drop-shadow-lg">
            Contact Us
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-gray-200">
            Get in touch with us for inquiries, bookings, or support. We’d love to hear from you!
          </p>
        </div>
      </div>

      {/* Contact Section */}
      <div className="container mx-auto px-6 md:px-20 py-16 grid lg:grid-cols-2 gap-12">
        
        {/* Contact Form */}
        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Send us a Message</h2>
          <form className="space-y-5">
            <div>
              <label className="block text-gray-700 font-medium mb-1">Full Name</label>
              <input 
                type="text" 
                placeholder="Enter your name" 
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">Email</label>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">Message</label>
              <textarea 
                rows="5" 
                placeholder="Write your message..." 
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              ></textarea>
            </div>
            <button 
              type="submit" 
              className="w-full py-3 bg-blue-600 text-white text-lg font-semibold rounded-lg shadow hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col justify-center space-y-8">
          <div className="flex items-center gap-4">
            <FaPhoneAlt className="text-blue-600 text-3xl" />
            <div>
              <h3 className="text-xl font-semibold">Phone</h3>
              <p className="text-gray-600">+251 912 345 678</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <FaEnvelope className="text-blue-600 text-3xl" />
            <div>
              <h3 className="text-xl font-semibold">Email</h3>
              <p className="text-gray-600">contact@yourcompany.com</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <FaMapMarkerAlt className="text-blue-600 text-3xl" />
            <div>
              <h3 className="text-xl font-semibold">Location</h3>
              <p className="text-gray-600">Addis Ababa, Ethiopia</p>
            </div>
          </div>
          <div className="mt-6">
            <iframe 
              title="map"
              className="w-full h-64 rounded-xl shadow"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1992.6179269539557!2d38.7578!3d9.0108!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwMDAnMzguOSJOIDM4wrA0NScyOC0!5e0!3m2!1sen!2set!4v1631803571234!5m2!1sen!2set"
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ContactUs;
