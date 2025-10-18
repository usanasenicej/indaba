import React, { useState, useEffect } from 'react';

type Story = {
  id: number;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  featured?: boolean;
  powerPlayer?: boolean;
};

const NewsMedia = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'featured' | 'powerPlayers'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const storiesPerPage = 5;

  const allStories: Story[] = [
    {
      id: 1,
      date: '21 May 2025',
      category: 'Market News',
      title: 'DMPR releases Critical Minerals Strategy, and amended MPROA',
      excerpt: 'The Department of Mineral and Petroleum Resources (DMPR) has welcomed Cabinet\'s approval of South Africa\'s Critical Minerals and...',
      featured: true
    },
    {
      id: 2,
      date: '20 May 2025',
      category: 'Market News',
      title: 'Takalani Randima: UMS Shaft Sinkers',
      excerpt: 'Takalani Randima stands as a pioneering figure in the mining industry. She is the current Managing Director of UMS Shaft...',
      featured: true,
      powerPlayer: true
    },
    {
      id: 3,
      date: '20 May 2025',
      category: 'Market News',
      title: 'In Conversation with Minister of Petroleum & Mineral Resources, Egypt',
      excerpt: 'Egypt\'s mining minister on reforms, sustainability, and investment driving the sector\'s role in national development and global energy...',
      featured: true
    },
    {
      id: 4,
      date: '25 Feb 2025',
      category: 'Market News',
      title: '31 years of attending Investing in African Mining Indaba',
      excerpt: 'Neal Rigby, a corporate mining consultant, has been attending Investing in African Mining Indaba for...'
    },
    {
      id: 5,
      date: '25 Feb 2025',
      category: 'Market News',
      title: 'Future-proofing PGMs: Hydrogen, EV markets, and the energy transition',
      excerpt: 'In this insightful interview with Kithanya Pillay, Strategy, M&A, and Investments at Impala Platinum...',
      powerPlayer: true
    },
    {
      id: 6,
      date: '24 Feb 2025',
      category: 'Market News',
      title: 'Empowering women in mining: Overcoming challenges and shaping the future',
      excerpt: 'In this powerful interview with Zenzi Awases, President of the Association of Women in Mining Africa...'
    },
    {
      id: 7,
      date: '24 Feb 2025',
      category: 'Market News',
      title: 'Unlocking the future of manganese in Africa',
      excerpt: 'Jain Madelein Todd, Marketing Executive at Manganese Metal Company, shares valuable insights during an exclusive interview...'
    },
    {
      id: 8,
      date: '24 Feb 2025',
      category: 'Market News',
      title: 'Shaping careers in mining: Collaboration between academia and industry',
      excerpt: 'Francis Petersen, Vice Chancellor of the University of Pretoria, discusses the partnership between education and mining...'
    },
    {
      id: 9,
      date: '24 Feb 2025',
      category: 'Market News',
      title: 'Social license & sustainability: Challenges & opportunities in African mining',
      excerpt: 'Bentina Tambwe, Expert-Head of Partnerships Monitoring at the DRC Ministry of Mines shares insights...'
    },
    {
      id: 10,
      date: '20 Feb 2025',
      category: 'Market News',
      title: 'Governance & transparency in Africa\'s mining sector',
      excerpt: 'Mark Robinson, Executive Director of the Extractive Industries Transparency Initiative (EITI) discusses...',
      powerPlayer: true
    },
    {
      id: 11,
      date: '19 Feb 2025',
      category: 'Market News',
      title: 'The Role of AI and automation in future-proofing African mining',
      excerpt: 'Julie Courtnage, Executive Director of the Mandela Mining Precinct, explores how technology is transforming mining...'
    },
    {
      id: 12,
      date: '19 Feb 2025',
      category: 'Market News',
      title: 'Driving Efficiency and Sustainability in Mining with AI: Perspectives from Microsoft',
      excerpt: 'As technology and AI revolutionize industries worldwide, why is Africa\'s mining sector slower to adopt these innovations?',
      powerPlayer: true
    }
  ];

  const categories = [
    'All', 'Articles', 'Digital Diaries', 'Digital Dialogues', 
    'MTV', 'MTV (On-The-Ground)', 'Podcasts', 'PR Releases'
  ];

  const filteredStories = allStories.filter(story => {
    const matchesTab = 
      (activeTab === 'all') ||
      (activeTab === 'featured' && story.featured) ||
      (activeTab === 'powerPlayers' && story.powerPlayer);
    
    const matchesSearch = 
      story.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesTab && matchesSearch;
  });

  // Pagination logic
  const indexOfLastStory = currentPage * storiesPerPage;
  const indexOfFirstStory = indexOfLastStory - storiesPerPage;
  const currentStories = filteredStories.slice(indexOfFirstStory, indexOfLastStory);
  const totalPages = Math.ceil(filteredStories.length / storiesPerPage);

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab, searchQuery]);

  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">News & Media</h1>
          <p className="text-xl text-gray-600">
            Explore industry insights from our experts to uncover the trends and forces that are driving the industry forward.
          </p>
        </div>

        {/* Featured Stories */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {allStories.filter(story => story.featured).map(story => (
              <div key={story.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <span>{story.date}</span>
                    <span className="mx-2">|</span>
                    <span>{story.category}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">{story.title}</h3>
                  <p className="text-gray-600 mb-4">{story.excerpt}</p>
                  <a href="#" className="text-blue-600 font-medium hover:underline">Read more</a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Power Players */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Power Players in Mining</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {allStories.filter(story => story.powerPlayer).map(story => (
              <div key={story.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <span>{story.date}</span>
                    <span className="mx-2">|</span>
                    <span>{story.category}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">{story.title}</h3>
                  <p className="text-gray-600 mb-4">{story.excerpt}</p>
                  <a href="#" className="text-blue-600 font-medium hover:underline">Read more</a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* All Stories */}
        <div className="mb-16">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
            <h2 className="text-2xl font-bold text-gray-900">All Stories</h2>
            
            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-4 py-2 rounded-full text-sm ${
                  activeTab === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setActiveTab('featured')}
                className={`px-4 py-2 rounded-full text-sm ${
                  activeTab === 'featured' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Featured
              </button>
              <button
                onClick={() => setActiveTab('powerPlayers')}
                className={`px-4 py-2 rounded-full text-sm ${
                  activeTab === 'powerPlayers' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Power Players
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="mb-8">
            <input
              type="text"
              placeholder="Search stories..."
              className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Stories List */}
          <div className="space-y-8 mb-8">
            {currentStories.map(story => (
              <div key={story.id} className="border-b border-gray-200 pb-8">
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <span>{story.date}</span>
                  <span className="mx-2">|</span>
                  <span>{story.category}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{story.title}</h3>
                <p className="text-gray-600 mb-4">{story.excerpt}</p>
                <a href="#" className="text-blue-600 font-medium hover:underline">Read more</a>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-8">
              <nav className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(number => (
                  <button
                    key={number}
                    onClick={() => paginate(number)}
                    className={`px-3 py-1 rounded-md ${
                      currentPage === number 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {number}
                  </button>
                ))}
              </nav>
            </div>
          )}
        </div>

        {/* Subscribe Section */}
        <div className="bg-blue-50 rounded-xl p-8 md:p-12 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Fill the form to download the Mining Pulse and to receive the latest content and event updates
          </h2>
          <p className="text-gray-600 mb-8">
            Explore industry-led content including exclusive interviews, white papers, reports, and articles curated by the Mining Indaba team.
          </p>
          <button className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
            SUBSCRIBE NOW
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewsMedia;