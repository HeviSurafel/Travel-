import React from "react";
import aboutImg1 from "../assets/image_2025-07-30_10-25-17.png";
import aboutImg2 from "../assets/image_2025-07-30_10-25-17.png";
import aboutImg3 from "../assets/image_2025-07-30_10-25-17.png";
import { motion } from "framer-motion";
import CEO from "../assets/mjh.jpg"
function AboutUs() {
  return (
   <>
    <div className="relative flex flex-col md:flex-row items-stretch justify-between px-6 md:px-20 py-16 bg-white shadow-xs">
      {/* Left Section - Text */}
      <div className="md:w-1/2 flex flex-col justify-center space-y-6">
 
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-gray-900"
        >
          Who We Are
        </motion.h2>
        <motion.p initial={{ opacity: 0, x: -150 }} whileInView={{ opacity: 1, x: 0 }}  transition={{ duration: 0.8, ease: "easeOut" }} className="text-lg text-gray-600 leading-relaxed">
          At <span className="font-semibold text-blue-600">Our Company</span>,
          we believe in delivering solutions that not only meet but exceed
          expectations. With a team of passionate innovators and problem
          solvers, we specialize in crafting tailored digital experiences
          designed to drive real impact.
        </motion.p>
        <p className="text-lg text-gray-600 leading-relaxed">
          Our mission is to empower businesses and individuals with cutting-edge
          technology, ensuring growth, efficiency, and long-lasting success.
        </p>
        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
          Discover More
        </button>
      </div>

      {/* Right Section - Multiple Overlapping Images */}
      <div className="md:w-1/2 relative flex justify-center items-center mt-10 md:mt-0">
        <div className="relative w-80 md:w-[28rem] h-80 md:h-[28rem]">
       <motion.img
  initial={{ rotate: 0 }}
  animate={{ rotate: -5 }}
  transition={{ duration: 0.5 }}
  whileHover={{ scale: 1.15 }}
  src={aboutImg1}
  alt="About 1"
  className="absolute top-0 left-0 w-48 md:w-56 rounded-lg shadow-xl"
/>

<motion.img
  initial={{ rotate: 0 }}
  animate={{ rotate: 4 }}
  transition={{ duration: 0.5, delay: 0.2 }}
  whileHover={{ scale: 1.15 }}
  src={aboutImg2}
  alt="About 2"
  className="absolute top-10 right-0 w-48 md:w-56 rounded-lg shadow-xl"
/>

<motion.img
  initial={{ rotate: 0 }}
  animate={{ rotate: 2 }}
  transition={{ duration: 0.5, delay: 0.4 }}
  whileHover={{ scale: 1.15 }}
  src={aboutImg3}
  alt="About 3"
  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 md:w-56 rounded-lg shadow-xl"
/>

        </div>
      </div>
    </div>
 

  

<div className="py-5">
  <div className="mt-2 text-center max-w-3xl mx-auto flex flex-col items-center">
    
    {/* Founder Image */}
    <motion.img
      src={CEO}
      alt="Founder"
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      className="w-32 h-32 md:w-40 md:h-40 rounded-full shadow-lg mb-6 object-cover"
    />

    {/* Heading */}
    <motion.h3
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      className="text-3xl font-bold text-gray-900 mb-6"
    >
      A Message from Our Founder
    </motion.h3>
    
    {/* Founder Quote */}
    <motion.p
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      viewport={{ once: true }}
      className="text-lg italic text-gray-700 leading-relaxed max-w-2xl mx-auto"
    >
      "At <span className="font-semibold text-blue-600">Our Company</span>, we are committed to 
      innovation and excellence. Our team works tirelessly to ensure that we deliver the best 
      solutions for our clients. Thank you for being a part of our journey."
    </motion.p>
    
    {/* Founder Name */}
    <motion.p
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      viewport={{ once: true }}
      className="text-lg text-gray-600 mt-6 font-medium"
    >
      – Surafel Wondu <span className="text-blue-600">Founder & CEO</span>
    </motion.p>

    {/* Phone Number */}
    <motion.p
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.6 }}
      viewport={{ once: true }}
      className="text-lg text-gray-700 mt-3"
    >
      📞 +251 912 345 678
    </motion.p>
  </div>
</div>
 

   </>
  );
}

export default AboutUs;
