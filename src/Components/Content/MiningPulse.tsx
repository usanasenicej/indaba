import React from 'react';

const MiningPulse = () => {
  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Form Section */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">THE MINING PULSE</h2>
            <p className="text-gray-600">ISSUE 4 | THURSDAY 6 FEBRUARY 2025</p>
          </div>

          <p className="text-gray-700 mb-6 text-center">
            Fill out the form below to access the latest edition of Mining Pulse. You'll also gain access to past editions and be added to our database to receive future updates via our newsletter.
          </p>

          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                  First name*
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                  Last name*
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
                Company name
              </label>
              <input
                type="text"
                id="company"
                name="company"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email*
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full md:w-auto px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                SUBMIT
              </button>
            </div>
          </form>
        </div>

        {/* Privacy Notice Section */}
        <div className="border-t border-gray-200 pt-8">
          <p className="text-sm text-gray-500 mb-4">
            Hyve Group takes your privacy seriously - you can read more about this in our Privacy Notice. We use your personal information to provide the services you have requested from us and for other carefully considered legitimate business purposes. This includes sending you marketing communications and advertising about our events as well as information and publications which we think would be of interest to you. You have the right to object to this processing and, if you wish to do so, you can update your preferences <a href="#" className="text-blue-600 hover:underline">here</a>. View a list of the events organised by Hyve Group <a href="#" className="text-blue-600 hover:underline">here</a>.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-between items-center mt-6">
            <div className="mb-4 sm:mb-0">
              <span className="text-xs text-gray-400">protected by reCAPTCHA</span>
            </div>
            <div className="flex space-x-4">
              <a href="#" className="text-sm text-gray-500 hover:text-gray-700">Privacy</a>
              <a href="#" className="text-sm text-gray-500 hover:text-gray-700">Terms</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MiningPulse;