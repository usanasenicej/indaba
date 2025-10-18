import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
const testimonials = [
  {
    name: 'Frans Baleni',
    title: 'Chairman, Executive Advisory Board, Investing in African Mining Indaba',
    image: '/images/frans-baleni.jpg', 
    quote:
      '“The Mining Indaba 2026 theme resonates with the South African philosophy of Ubuntu. Ubuntu is a belief that values humanness, and therefore holds that unity is strength. The MI26 Theme reinforces this philosophy, that when we work together as stakeholders, we craft a better future, we can shape our industries for the betterment of all stakeholders including the environment. Together we can build the future now!”',
  },
];
const TestimonialCarousel = () => {
  const [current, setCurrent] = useState(0);
  const prev = () => setCurrent((current - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((current + 1) % testimonials.length);
  return (
    <div className="bg-[#FAF9F4] py-12 px-6 md:px-20 relative">
      <div className="flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto">
        <button onClick={prev} className="text-green-600 hover:text-green-800">
          <ChevronLeft size={32} />
        </button>
        <div className="flex flex-col md:flex-row items-center gap-10">
          <div className="text-center">
            <img
              src={testimonials[current].image}
              alt={testimonials[current].name}
              className="w-40 h-40 object-cover rounded-full mx-auto mb-4"
            />
            <p className="text-green-600 font-semibold text-md">
              {testimonials[current].name}
              <br />
              <span className="block font-medium text-sm">
                {testimonials[current].title}
              </span>
            </p>
          </div>
          <p className="max-w-2xl text-center md:text-left text-black text-lg">
            {testimonials[current].quote}
          </p>
        </div>
        <button onClick={next} className="text-green-600 hover:text-green-800">
          <ChevronRight size={32} />
        </button>
      </div>
      <div className="flex justify-center mt-6 space-x-3">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full ${
              index === current ? 'bg-green-600' : 'bg-green-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
export default TestimonialCarousel;
