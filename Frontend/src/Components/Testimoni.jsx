import React from 'react'
import { FaStar, FaQuoteLeft } from 'react-icons/fa';
function Testimoni() {
    const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Adventure Traveler",
      content: "The tour to Dorze Village was exceptional! Our guide was knowledgeable and the cultural experience was authentic. Highly recommend!",
      rating: 5
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Photographer",
      content: "Captured amazing wildlife shots in Nechisar Park. The tour organization was flawless and the accommodations were comfortable.",
      rating: 4
    },
    {
      id: 3,
      name: "Amina Mohamed",
      role: "Local Explorer",
      content: "As someone who lives in Ethiopia, I was impressed by how much I learned on the Arba Minch tour. The boat trip on Lake Chamo was unforgettable!",
      rating: 5
    }
  ];
  return (
     <section className="py-16 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from travelers who've experienced our tours firsthand
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white p-8 rounded-xl shadow-md">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className={i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'} />
                  ))}
                </div>
                <FaQuoteLeft className="text-blue-200 text-3xl mb-4" />
                <p className="text-gray-700 mb-6 italic">{testimonial.content}</p>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-blue-600">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
  )
}

export default Testimoni
