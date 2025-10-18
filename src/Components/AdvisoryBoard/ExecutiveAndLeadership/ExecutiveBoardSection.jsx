import React from 'react';
const members = [
  {
    name: 'Dr. Marit Kitaw',
    title: 'Economic Affairs Officer',
    organization: 'United Nations Economic Commission for Africa',
    image: '/images/marit-kitaw.png', 
  },
  {
    name: 'Frans Baleni',
    title: 'Chairman of the Executive Advisory Board',
    organization: 'Investing in African Mining Indaba',
    image: '/images/frans-baleni.jpg', 
  },
  {
    name: 'Kwasi Ampofo',
    title: 'Head of Metals and Mining',
    organization: 'BloombergNEF',
    image: '/images/kwasi-ampofo.png',
  },
  {
    name: 'Tony Carroll',
    title: 'Executive Advisory Board Member',
    organization: 'Mining Indaba',
    image: '/images/tony-carroll.png', 
  },
];
const ExecutiveBoardSection = () => {
  return (
    <section className="bg-white py-16 px-6 md:px-20 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">Executive Board</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 justify-items-center">
        {members.map((member, index) => (
          <div key={index} className="max-w-xs text-center">
            <img
              src={member.image}
              alt={member.name}
              className="w-48 h-48 object-cover rounded-md mx-auto shadow-md"
            />
            <h3 className="mt-4 text-lg font-semibold text-gray-900">{member.name}</h3>
            <p className="text-sm text-gray-700 mt-1">{member.title}</p>
            <p className="text-sm text-green-600 mt-1">{member.organization}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
export default ExecutiveBoardSection;
