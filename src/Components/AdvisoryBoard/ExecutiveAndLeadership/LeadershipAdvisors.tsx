import { useState, useEffect } from 'react';

const LeadershipAdvisors = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const advisors = [
    {
      name: "Воп Мордов",
      title: "CEO",
      company: "Биапо"
    },
    {
      name: "Кетту Ives",
      title: "CEO",
      company: "СМОС"
    },
    {
      name: "Moire-Charlot Korinda",
      title: "CEO",
      company: "бакосов - DRC"
    },
    {
      name: "Matt Cullhart",
      title: "Chairman",
      company: "Vote - base Metals"
    },
    {
      name: "Marne Goeke",
      title: "CEO",
      company: "Ivorihoe Minas"
    },
    {
      name: "Phoenen Kusoulis",
      title: "CEO",
      company: "Thoriso Elfira Kumwari, Inc."
    }
  ];

  const quotes = [
    {
      text: "It's a great theme encouraging people to set aside differences, connect, communicate and work together. This aligns strongly with key values we live at CMOC IXM including integrity, responsibility, respect and TEAMWORK. Relationships remain our lifeblood and working with the right people and the right partners is critical to being impactful and successful. As Michael Jordan once said, it's TEAMs that win championships.",
      author: "Kenny Ives",
      position: "CEO, CMOC",
      company: "FCC Advanced Inc."
    },
    // Add more quotes here if needed
  ];

  // Auto-rotate carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % quotes.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [quotes.length]);

  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      {/* Leadership Advisors Section */}
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Leadership Advisors</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advisors.map((advisor, index) => (
            <div key={index} className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold text-gray-800">{advisor.name}</h3>
              <p className="text-gray-600 mt-1">{advisor.title}</p>
              <p className="text-gray-500 mt-2">{advisor.company}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Quote Carousel Section */}
      <div className="max-w-4xl mx-auto mt-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Words of Wisdom</h2>
        <div className="relative bg-blue-50 p-8 rounded-lg shadow-sm">
          {quotes.map((quote, index) => (
            <div 
              key={index}
              className={`transition-opacity duration-500 ${index === activeIndex ? 'opacity-100' : 'opacity-0 absolute top-0 left-0'}`}
            >
              <blockquote className="text-gray-700 italic text-lg">
                "{quote.text}"
              </blockquote>
              <div className="mt-6">
                <p className="font-semibold text-gray-900">{quote.author}</p>
                <p className="text-gray-600">{quote.position}</p>
                <p className="text-gray-500 text-sm">{quote.company}</p>
              </div>
            </div>
          ))}
          
          {/* Carousel Indicators */}
          <div className="flex justify-center mt-6 space-x-2">
            {quotes.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full ${index === activeIndex ? 'bg-blue-600' : 'bg-gray-300'}`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadershipAdvisors;