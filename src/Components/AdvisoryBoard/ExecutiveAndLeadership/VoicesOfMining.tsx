import Link from 'next/link';
const VoicesOfMining = () => {
  return (
    <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Meet the Voices Driving the Future of Mining</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Industry leaders and experts shaping the conversation at Mining Indaba 2026
          </p>
        </div>

        {/* Strategic Advisors Section */}
        <div className="mb-20">
          <div className="flex flex-col md:flex-row gap-8 items-center mb-12">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Strategic Advisors</h2>
              <p className="text-lg text-gray-600 mb-6">
                Recognised subject matter experts who provide ongoing guidance on content themes and content direction, 
                ensuring depth, relevance, and impact at Mining Indaba 2026.
              </p>
              <Link href="/strategic-advisors" className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors">
                VIEW STRATEGIC ADVISORS
              </Link>
            </div>
            <div className="md:w-1/2">
              <div className="bg-gray-100 h-64 rounded-lg flex items-center justify-center">
                <span className="text-gray-400">Advisors Photo/Illustration</span>
              </div>
            </div>
          </div>

          {/* Sample Advisors Grid (would be replaced with actual data) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div key={item} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="bg-gray-200 h-40 w-full rounded mb-4"></div>
                <h3 className="text-xl font-semibold text-gray-800">Strategic Advisor {item}</h3>
                <p className="text-gray-600 mt-2">Position Title</p>
                <p className="text-gray-500 text-sm mt-2">Company Name</p>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 my-12"></div>

        {/* Brand Ambassadors Section */}
        <div>
          <div className="flex flex-col md:flex-row-reverse gap-8 items-center mb-12">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Brand Ambassadors</h2>
              <p className="text-lg text-gray-600 mb-6">
                Respected voices with a longstanding association with the event, championing the global mission 
                to strengthen industry partnerships through advocacy, outreach, and engagement.
              </p>
              <Link href="/brand-ambassadors" className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors">
                VIEW BRAND AMBASSADORS
              </Link>
            </div>
            <div className="md:w-1/2">
              <div className="bg-gray-100 h-64 rounded-lg flex items-center justify-center">
                <span className="text-gray-400">Ambassadors Photo/Illustration</span>
              </div>
            </div>
          </div>

          {/* Sample Ambassadors Grid (would be replaced with actual data) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div key={item} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="bg-gray-200 h-40 w-full rounded mb-4"></div>
                <h3 className="text-xl font-semibold text-gray-800">Brand Ambassador {item}</h3>
                <p className="text-gray-600 mt-2">Position Title</p>
                <p className="text-gray-500 text-sm mt-2">Company Name</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoicesOfMining;