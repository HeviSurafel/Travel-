import React, { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';

function Faq() {
  const faqs = [
    {
      id: 1,
      question: "What's included in the tour packages?",
      answer:
        "Our packages typically include accommodation, transportation, guide services, and some meals. Specific inclusions are listed with each tour.",
    },
    {
      id: 2,
      question: "What should I pack for the trips?",
      answer:
        "We recommend comfortable walking shoes, weather-appropriate clothing, sunscreen, and any personal medications. A detailed packing list is provided after booking.",
    },
    {
      id: 3,
      question: "Are your tours suitable for children?",
      answer:
        "Many of our tours are family-friendly. We can customize itineraries based on your family's needs and the children's ages.",
    },
    {
      id: 4,
      question: "What's your cancellation policy?",
      answer:
        "We offer full refunds for cancellations made at least 30 days before departure. Cancellations within 14-29 days receive a 50% refund.",
    },
  ];

  const [selected, setSelected] = useState(null);

  const toggleFaq = (id) => {
    setSelected(selected === id ? null : id);
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Find answers to common questions about our tours and services
        </p>
      </div>

      <div className="w-5xl  mx-auto">
        {faqs.map((faq) => (
          <div key={faq.id} className="mb-4 border-b border-gray-200 pb-4">
            <button
              onClick={() => toggleFaq(faq.id)}
              className="flex justify-between items-center w-full text-left font-medium text-gray-900 hover:text-blue-600 focus:outline-none"
            >
              <span className="text-lg">{faq.question}</span>
              <FaChevronDown
                onClick={() => toggleFaq(faq.id)}
                className={`text-blue-500 transition-transform duration-200 ${
                  selected === faq.id ? 'rotate-180' : ''
                }`}
              />
            </button>
            {selected === faq.id && (
              <div className="mt-2 text-gray-600 animate-fadeIn">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Faq;
