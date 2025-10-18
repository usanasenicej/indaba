import React from 'react';

const MiningIndabaAdvisoryBoard = () => {
  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Meet the Minds Shaping Mining Indaba 2026
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            The Strategic Advisory Board for Mining Indaba 2026 brings together influential thought leaders from across the mining ecosystem to help shape the event's content themes and direction. Their insights ensure Mining Indaba addresses the industry's most critical issues while highlighting opportunities to drive meaningful, long-term progress.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {['EXECUTIVE BOARD AND LEADERSHIP ADVISORS', 'STRATEGIC ADVISORS', 'INFLUENCERS AND AMBASSADORS', 'Communities and Indigenous People Committee'].map((tab) => (
            <button
              key={tab}
              className={`px-6 py-3 rounded-full font-medium ${tab === 'Communities and Indigenous People Committee' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Communities and Indigenous People Committee Section */}
        <div className="bg-gray-50 p-8 rounded-xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Communities and Indigenous People Committee</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Emmanuel Maurice",
                title: "Executive Director",
                organization: "Alfison Natural Resources Watch"
              },
              {
                name: "Samedo Modimovang",
                title: "Executive Lead",
                organization: "Foster Black Innovation"
              },
              {
                name: "Iqbal Serimbo",
                title: "Chairperson",
                organization: "National House of Traditional a..."
              },
              {
                name: "Maciabia Mahomud",
                title: "Executive Director",
                organization: "Tanzania Women in Mining & ..."
              },
              {
                name: "David Burmer",
                title: "Co-founder, Director Partnerships and Innovation",
                organization: "The Impact facility"
              },
              {
                name: "Fritz Assman Lynch",
                title: "",
                organization: ""
              }
            ].map((member, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-xl font-semibold text-gray-800">{member.name}</h3>
                {member.title && <p className="text-gray-600 mt-1">{member.title}</p>}
                {member.organization && <p className="text-gray-500 mt-2">{member.organization}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MiningIndabaAdvisoryBoard;