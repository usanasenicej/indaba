import React from 'react';

const MiningCommittees = () => {
  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Quote Section */}
        <div className="bg-blue-50 p-8 rounded-xl mb-16">
          <blockquote className="text-gray-800 italic text-xl md:text-2xl leading-relaxed mb-6">
            "In a time of compounding crises, no single actor—government, company, or community—can meet the global demand for minerals responsibly and equitably alone. True progress demands bold partnership: across governments to prevent a race to the bottom, across the private sector to drive innovation, and between public, private, and community actors to ensure mining creates lasting local benefit. A pan-African approach, in concert with partners across the globe, can lead the way. When we partner with purpose, we move faster, go further, and build something that lasts."
          </blockquote>
          <div className="text-right">
            <p className="font-bold text-gray-900">David Sturmes</p>
            <p className="text-gray-600">Co-founder, Director Partnerships and Innovation</p>
            <p className="text-gray-500">The Impact Facility</p>
          </div>
        </div>

        {/* Critical Minerals Committee Section */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Critical Minerals Committee</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Nabozo Valmarolo",
                title: "DOS: Policy, Global Relations and Investment Promotion",
                organization: "DMRI"
              },
              {
                name: "Inga Rivisson",
                title: "Executive Director",
                organization: "Global Battery Alliance"
              },
              {
                name: "Borwyn Barret",
                title: "CEO",
                organization: "Nombre Atomic"
              },
              {
                name: "Jalen Wagner",
                title: "Head of Special Editorial Products and Media...",
                organization: "Jaune Alfuque Media Group"
              },
              {
                name: "Neio Emilio",
                title: "Managing Director",
                organization: "Kara Smith Refinery"
              }
            ].map((member, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                <h3 className="text-xl font-semibold text-gray-800">{member.name}</h3>
                {member.title && <p className="text-gray-600 mt-2">{member.title}</p>}
                {member.organization && <p className="text-gray-500 mt-1">{member.organization}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MiningCommittees;