import React from 'react';
const MarketIntelligenceReports = () => {
  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Market Intelligence Reports</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Mining Risks in Sub-Saharan Africa</h2>
              <h3 className="text-xl font-semibold text-gray-700 mb-4">Security and Political Risks in the Region</h3>
              <p className="text-gray-600 mb-6">
                Sub-Saharan Africa's unique and diverse political and security landscape poses a variety of challenges for commercial organizations. Operators must mitigate these risks to ensure the safety of personnel and assets...
              </p>
              <button className="px-6 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors">
                VIEW REPORT
              </button>
            </div>
          </div>
          <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Investment Opportunities in West African Mining</h2>
              <p className="text-gray-600 mb-6">
                West Africa is emerging as a hotspot for mining investment. With improved regulatory environments and growing global demand for key minerals, the region presents numerous opportunities for strategic expansion...
              </p>
              <button className="px-6 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors">
                VIEW REPORT
              </button>
            </div>
          </div>
          <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">South Africa: Latest Economic Insights</h2>
              <p className="text-gray-600 mb-6">
                In its latest Economic Outlook, Minerals Council South Africa reports that after two consecutive contractions, July 2024 saw a further 0.9% decline in seasonally adjusted total mining production...
              </p>
              <button className="px-6 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors">
                DOWNLOAD
              </button>
            </div>
          </div>
          <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Carnegie Endowment: Strategic Minerals</h2>
              <h3 className="text-xl font-semibold text-gray-700 mb-4">
                Leveraging Africa’s Resources for Global Energy Transition
              </h3>
              <p className="text-gray-600 mb-6">
                As global interest in Africa's strategic minerals grows—fueled by the low-carbon transition—African nations are uniquely positioned to benefit. This report outlines key strategies for maximizing gains...
              </p>
              <button className="px-6 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors">
                VIEW REPORT
              </button>
            </div>
          </div>
        </div>
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">More Reports</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">African Mining Legislation Atlas</h3>
              <p className="text-gray-600 mb-4">
                Comprehensive analysis of mining codes across 21 African jurisdictions with comparative insights.
              </p>
              <button className="text-blue-600 font-medium hover:underline">Download Full Report</button>
            </div>

            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Renewable Energy in Mining Operations</h3>
              <p className="text-gray-600 mb-4">
                Case studies of successful renewable energy integration in African mining operations.
              </p>
              <button className="text-blue-600 font-medium hover:underline">Access Research</button>
            </div>
          </div>
        </div>

    
        <div className="bg-gray-50 rounded-xl p-8 mt-16 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Get the Latest Market Intelligence</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Subscribe to receive our quarterly market intelligence reports directly in your inbox, along with exclusive industry analysis.
          </p>
          <button className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
            SUBSCRIBE TO REPORTS
          </button>
        </div>
      </div>
    </div>
  );
};
export default MarketIntelligenceReports;
