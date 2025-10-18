// CarouselSlide.tsx
import React, { useState } from 'react';

interface Slide {
  image: string;
  quote: string;
  name: string;
  title: string;
}
const CarouselSlide: React.FC = () => {
  const slides: Slide[] = [
    {
      image: 'https://via.placeholder.com/100', // Replace with actual image URL
      quote:
        "The theme 'Stronger together: Progress through partnerships' is a call to reimagine partnerships in Africa's journey towards minerals for inclusive prosperity – not as tools of convenience, but as instruments of collective empowerment. It's a reminder that Africa's transformation through the minerals, can only be achieved when we all – especially women, youth, marginalised communities, artisanal and small-scale miners, governments, industry, civil society, academia, cooperating partners – sit at the table as equal partners. It means forging alliances that centre equity, amplify African voices, and ensure our continent's mineral wealth transforms lives – not in isolation, but through unity, equity, and shared purpose. Through the bold partnerships and a commitment to equity, we can rewrite the story of our mineral wealth – not as a curse, but as a catalyst for justice, prosperity, and dignity for all Africans. Stronger together, we rise!",
      name: 'Dr Marit Kitaw',
      title: 'Economic Affairs Officer, United Nations Economic Commission for Africa',
    },
  ];
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };
  return (
    <div className="relative flex items-center justify-center min-h-screen bg-gray-100 p-4">
      {/* Carousel Container */}
      <div className="relative flex items-center w-full max-w-4xl">
        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          className="absolute left-0 z-10 p-2 text-green-600 hover:text-green- perspective hover:text-green-800"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        <div className="flex items-center space-x-6">
          <img
            src={slides[currentSlide].image}
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover"
          />
          <div className="flex-1">
            <p className="text-lg italic text-gray-800 mb-4">
              &quot;{slides[currentSlide].quote}&quot;
            </p>
            <p className="text-green-600 font-semibold">{slides[currentSlide].name}</p>
            <p className="text-green-600">{slides[currentSlide].title}</p>
          </div>
        </div>

        <button
          onClick={nextSlide}
          className="absolute right-0 z-10 p-2 text-green-600 hover:text-green-800"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>

      <div className="absolute bottom-4 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full ${
              currentSlide === index ? 'bg-green-600' : 'bg-gray-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
export default CarouselSlide;