import React, { useState } from 'react';

type Story = {
  id: number;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  link?: string;
  featured?: boolean;
  powerPlayer?: boolean;
};
type Category = {
  id: string;
  name: string;
};
const NewsMediaSection = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const categories: Category[] = [
    { id: 'all', name: 'All' },
    { id: 'articles', name: 'Articles' },
    { id: 'digital-diaries', name: 'Digital Diaries' },
    { id: 'digital-dialogues', name: 'Digital Dialogues' },
    { id: 'miiv', name: 'MIIV' },
    { id: 'miiv-otg', name: 'MIIV (On-The-Ground)' },
    { id: 'podcasts', name: 'Podcasts' },
    { id: 'pr-releases', name: 'PR Releases' },
  ];
  const stories: Story[] = [
    {
      id: 1,
      date: '28 May 2025',
      category: 'Market News',
      title: 'In conversation with Minister of Petroleum, Mines and Geology, Chad',
      excerpt: "Chad's mining minister on investment, critical minerals, and sustainable development shaping the sector's role in national growth...",
      featured: true,
    },
    {
      id: 2,
      date: '21 May 2025',
      category: 'Market News',
      title: 'DMPR releases Critical Minerals Strategy, and amended MRRA',
      excerpt: 'The Department of Mineral and Petroleum Resources (DMPR) has welcomed Cabinet\'s approval of South Africa\'s Critical Minerals on...',
      featured: true,
    },
    {
      id: 3,
      date: '20 May 2025',
      category: 'Market News',
      title: 'Takalani Randima: UMS Shaft Sinkers',
      excerpt: 'Takalani Randima stands as a pioneering figure in the mining industry. She is the current Managing Director of UMS Shaft...',
      featured: true,
      powerPlayer: true,
    },
    {
      id: 4,
      date: '29 May 2025',
      category: 'Market News',
      title: 'Volterra Platinum makes its debut on the JSE',
      excerpt: 'Volterra Platinum, formerly known as Solterra Platinum, has made its debut on the Johannesburg Stock Exchange...',
      link: 'https://ministerofthe.com/articles/solterra-platinum-makesits-debut-on-the-jse',
      powerPlayer: true,
    },
    {
      id: 5,
      date: '27 May 2025',
      category: 'Market News',
      title: 'Paulo Castellati: Eramet',
      excerpt: 'Eramet has announced the formal introduction of Paolo Castellati in Madagascar...',
      powerPlayer: true,
    },
    {
      id: 6,
      date: '19 May 2025',
      category: 'Market News',
      title: "South Africa's Eskom indicates positive outlook for winter period",
      excerpt: 'Earlier this year Eskom CEO, Dan Marokane, discussed the evolving relationship between Eskom and South African mining...',
    },
    {
      id: 7,
      date: '13 May 2025',
      category: 'Market News',
      title: 'South32 secures CEO designate',
      excerpt: 'South 32 has announced that Matthew Daley will join the company as Deputy CEO on 2 February 2026 and will...',
      powerPlayer: true,
    },
    {
      id: 8,
      date: '13 May 2025',
      category: 'Market News',
      title: 'Dave Anthony: Asante Gold',
      excerpt: 'Dave Anthony, Asante Gold Corporation President and CEO, is a seasoned mining engineer and...',
      powerPlayer: true,
    },
    {
      id: 9,
      date: '13 May 2025',
      category: 'Market News',
      title: 'Exxaro acquires portfolio of manganese assets',
      excerpt: 'Exxaro Resources has acquired a portfolio of manganese assets strategically in the Kalahari Manganese Field (KMF) in South...',
    },
    {
      id: 10,
      date: '09 May 2025',
      category: 'Market News',
      title: 'Ivanplats reaches 30-year finish line at Platteef',
      excerpt: 'Ivanhoe Mines has announced that mining crews have driven underground development into the high-grade platinum, palladium,...',
    },
    {
      id: 11,
      date: '08 May 2025',
      category: 'Market News',
      title: 'Women in Mining UK announces new managing director',
      excerpt: 'Women in Mining UK (WIM UK) has announced the appointment of Lucy Crane as Managing Director of the organisation...',
    },
  ];

  const filteredStories = stories.filter(story => {
    const matchesCategory = activeCategory === 'all' || 
      (activeCategory === 'power-players' ? story.powerPlayer : true);
    const matchesSearch = story.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      story.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredStories = stories.filter(story => story.featured);
  const powerPlayerStories = stories.filter(story => story.powerPlayer);

  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">News & Media</h1>
          <p className="text-xl text-gray-600">
            Explore industry insights from our experts to uncover the trends and forces that are driving the industry forward.
          </p>
        </div>

        {/* Featured Stories Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredStories.map((story) => (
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

        {/* Power Players Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Power Players in Mining</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {powerPlayerStories.map((story) => (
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

        {/* All Stories Section */}
        <div className="mb-16">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
            <h2 className="text-2xl font-bold text-gray-900">All Stories</h2>
            
            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-4 py-2 text-sm rounded-full ${
                    activeCategory === category.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.name}
                </button>
              ))}
              <button
                onClick={() => setActiveCategory('power-players')}
                className={`px-4 py-2 text-sm rounded-full ${
                  activeCategory === 'power-players'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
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
              placeholder="Search"
              className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Stories List */}
          <div className="space-y-8">
            {filteredStories.map((story) => (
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
        </div>

        {/* Subscribe Section */}
        <div className="bg-blue-50 rounded-xl p-8 md:p-12">
          <div className="max-w-3xl mx-auto text-center">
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
    </div>
  );
};

export default NewsMediaSection;