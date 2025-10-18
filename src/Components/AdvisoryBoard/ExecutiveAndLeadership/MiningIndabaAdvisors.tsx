import React, { useState, useEffect } from 'react';

const MiningIndabaAmbassadors = () => {
  const [activeTab, setActiveTab] = useState<'ambassadors' | 'influencers'>('ambassadors');
  const [quoteIndex, setQuoteIndex] = useState(0);

  const quotes = [
    {
      text: "The Mining Indaba 2026 theme, 'Stronger Together: Progress Through Partnerships,' speaks to the importance of collaboration across sectors, not just within mining, to drive meaningful transformation for the benefit of the current and next generation of citizens. It reflects to building partnerships that foster innovation, address common challenges, and create responsible solutions for the mining sector.",
      author: "Prof. Francis Petersen",
      position: "Vice Chancellor and Principal",
      organization: "University of Pretoria"
    },
    {
      text: "To me, 'Stronger Together: Progress Through Partnerships' means mining isn't just about minerals—it's about people, purpose, and partnerships. The future of African mining looks brighter when young voices, industry leaders, and communities come together at platforms like the Mining Indaba to build a more inclusive and innovative industry.",
      author: "Normvula Mahlangu",
      position: "Mining Engineering Intern",
      organization: "AritMine Projects and Relations"
    }
  ];

  const ambassadors = [
    {
      name: "Alison George",
      title: "Senior Strategic Advisor",
      organization: "d8+"
    },
    {
      name: "Isolang Isleipa",
      title: "Chief Growth Officer",
      organization: "Battleman Holdings"
    },
    {
      name: "Cline Govender",
      title: "CEO & Founding Partner",
      organization: "CoCo Management Consulting"
    },
    {
      name: "Dr. Blozy Hope",
      title: "Partner",
      organization: "ERM"
    },
    {
      name: "Eliselle Levin-Nolly",
      title: "CEO and Founder",
      organization: "Levin Saxena"
    },
    {
      name: "Federico Di Lorenzo",
      title: "Senior Director, Impact and Innovation",
      organization: "Responsible Minerals Initiative Emergency Group"
    }
  ];

  const influencers = [
    {
      name: "Normula Maharaju",
      title: "Mining Engineer",
      organization: "Attivite Project & Relations"
    },
    {
      name: "Katiego Leibodo",
      title: "Naso and Commodity Outlook Manage, MBA, MSc Eng... Founder",
      organization: "Management"
    },
    {
      name: "Kudakwatte Chiaro",
      title: "Founder",
      organization: "Eartherae Mindhose Matetera..."
    },
    {
      name: "Mumabari Mahado",
      title: "Corporate Water Specialist",
      organization: "Impairs"
    },
    {
      name: "Unobstrukte Diverse",
      title: "GMF Project Coordinator",
      organization: "Minerals Council South Africa"
    }
  ];

  // Auto-rotate quotes
  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex((prevIndex) => (prevIndex + 1) % quotes.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [quotes.length]);

  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Meet the Minds Shaping Mining Indaba 2026</h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Our Ambassadors and Influencers play a vital role in championing Mining Indaba 2026 across the global mining community and beyond. Through their thought leadership, they help amplify the key messages, spark meaningful conversations, and inspire broader engagement with the content themes shaping the future of mining.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex justify-center gap-4 mb-12">
          <button
            onClick={() => setActiveTab('ambassadors')}
            className={`px-6 py-3 rounded-full font-medium ${activeTab === 'ambassadors' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
          >
            Influencers and Ambassadors
          </button>
          <button
            onClick={() => setActiveTab('influencers')}
            className={`px-6 py-3 rounded-full font-medium ${activeTab === 'influencers' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
          >
            Influencers
          </button>
        </div>

        {/* Quote Carousel */}
        <div className="bg-blue-50 p-8 rounded-xl mb-16 relative overflow-hidden">
          {quotes.map((quote, index) => (
            <div 
              key={index}
              className={`transition-opacity duration-1000 ${index === quoteIndex ? 'opacity-100' : 'opacity-0 absolute top-0 left-0'}`}
            >
              <blockquote className="text-gray-800 italic text-lg md:text-xl leading-relaxed mb-6">
                "{quote.text}"
              </blockquote>
              <div className="text-right">
                <p className="font-bold text-gray-900">{quote.author}</p>
                <p className="text-gray-600">{quote.position}</p>
                <p className="text-gray-500">{quote.organization}</p>
              </div>
            </div>
          ))}
          
          {/* Carousel Indicators */}
          <div className="flex justify-center mt-6 space-x-2">
            {quotes.map((_, index) => (
              <button
                key={index}
                onClick={() => setQuoteIndex(index)}
                className={`w-3 h-3 rounded-full ${index === quoteIndex ? 'bg-blue-600' : 'bg-gray-300'}`}
                aria-label={`Go to quote ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Content Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            {activeTab === 'ambassadors' ? 'Influencers and Ambassadors' : 'Influencers'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(activeTab === 'ambassadors' ? ambassadors : influencers).map((person, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                <h3 className="text-xl font-semibold text-gray-800">{person.name}</h3>
                <p className="text-gray-600 mt-2">{person.title}</p>
                <p className="text-gray-500 mt-1">{person.organization}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Executive Board Links */}
        <div className="flex flex-wrap justify-center gap-4 mt-12">
          {['EXECUTIVE BOARD AND LEADERSHIP ADVISORS', 'STRATEGIC ADVISORS', 'INFLUENCERS AND AMBASSADORS'].map((item) => (
            <button
              key={item}
              className="px-6 py-3 bg-gray-100 text-gray-700 rounded-full font-medium hover:bg-gray-200"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MiningIndabaAmbassadors;