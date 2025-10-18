import React, { useState } from 'react';

type CommitteeMember = {
  name: string;
  title: string;
  organization: string;
};

type Quote = {
  text: string;
  author: string;
  position: string;
  organization?: string;
  source?: string;
};

type Committee = {
  title: string;
  members: CommitteeMember[];
  quote?: Quote;
};

type Committees = {
  governance: Committee;
  criticalMinerals: Committee;
  infrastructure: Committee;
  investment: Committee;
  sustainability: Committee;
};

const MiningCommitteesPage = () => {
  const [activeTab, setActiveTab] = useState<keyof Committees>('governance');

  const committees: Committees = {
    governance: {
      title: "Governance, Regulation and Policy Committee",
      members: [
        {
          name: "Miguel Vernbo",
          title: "Director of Mining Operations and Joint Venture Management",
          organization: "Endama"
        },
        // ... other members
      ],
      quote: {
        text: `"To me, the theme 'Stronger Together...'`,
        author: "Miguel Vernba",
        position: "Director of Mining Operations and Joint Venture Management",
        organization: "Endiama",
        source: "[Tier Annual Inc]"
      }
    },
    criticalMinerals: {
      title: "Critical Minerals Committee",
      members: [
        // ... members
      ]
    },
    infrastructure: {
      title: "Infrastructure and Industrialisation Committee",
      members: [
        // ... members
      ]
    },
    investment: {
      title: "Investment Committee",
      members: [
        // ... members
      ]
    },
    sustainability: {
      title: "Sustainability Committee",
      members: [
        // ... members
      ],
      quote: {
        text: `"The global geopolitical environment..."`,
        author: "Mike Teke",
        position: "CEO",
        organization: "Seifli"
      }
    }
  };

  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <h1 className="text-4xl font-bold text-gray-900 mb-12 text-center">Mining Indaba Committees</h1>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
         {(Object.entries(committees) as [keyof Committees, Committee][]).map(([key, committee]) => (
  <button
    key={key}
    onClick={() => setActiveTab(key)}
    className={`px-4 py-2 rounded-full font-medium text-sm sm:text-base ${
      activeTab === key 
        ? 'bg-blue-600 text-white' 
        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
    }`}
  >
    {committee.title}
  </button>
))}
        </div>

        {/* Current Committee Content */}
        <div className="mb-16">
          {/* Quote Section (if exists for this committee) */}
          {committees[activeTab].quote && (
            <div className="bg-blue-50 p-6 md:p-8 rounded-xl mb-12">
              <blockquote className="text-gray-800 italic text-lg md:text-xl leading-relaxed mb-6">
                {committees[activeTab].quote?.text}
              </blockquote>
              <div className="text-right">
                <p className="font-bold text-gray-900">{committees[activeTab].quote?.author}</p>
                <p className="text-gray-600">{committees[activeTab].quote?.position}</p>
                {committees[activeTab].quote?.organization && (
                  <p className="text-gray-500">{committees[activeTab].quote?.organization}</p>
                )}
                {committees[activeTab].quote?.source && (
                  <p className="text-gray-400 text-sm mt-1">{committees[activeTab].quote?.source}</p>
                )}
              </div>
            </div>
          )}

          {/* Committee Members */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">{committees[activeTab].title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {committees[activeTab].members.map((member, index) => (
                <div key={index} className="bg-gray-50 p-5 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                  <h3 className="text-xl font-semibold text-gray-800">{member.name}</h3>
                  {member.title && <p className="text-gray-600 mt-2">{member.title}</p>}
                  {member.organization && <p className="text-gray-500 mt-1">{member.organization}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* General Quote (from first image) */}
        <div className="bg-green-50 p-8 rounded-xl border border-green-100 mt-12">
          <blockquote className="text-gray-800 italic text-lg md:text-xl leading-relaxed mb-6">
            "In a time of compounding crises, no single actor—government, company, or community—can meet the global demand for minerals responsibly and equitably alone..."
          </blockquote>
          <div className="text-right">
            <p className="font-bold text-gray-900">David Sturmes</p>
            <p className="text-gray-600">Co-founder, Director Partnerships and Innovation</p>
            <p className="text-gray-500">The Impact Facility</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MiningCommitteesPage;