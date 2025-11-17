import { useState } from 'react';

const Header = ({ onSearch, onTabChange, activeTab, categories, onCategoryChange, currentCategory }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  const handleCategoryClick = (category) => {
    onCategoryChange(category);
    setSearchQuery('');
  };

  return (
    <header className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Header */}
        <div className="flex flex-col lg:flex-row justify-between items-center py-6 gap-6">
          {/* Logo and Title */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
              NewsHub
            </h1>
            <p className="text-gray-600 mt-2 font-medium">Your Gateway to Global News</p>
          </div>
          
          {/* Search Bar */}
          <form onSubmit={handleSubmit} className="w-full lg:max-w-2xl">
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Search for news, topics, or stories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-field pl-12 pr-4"
                />
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
              <button
                type="submit"
                className="btn-primary whitespace-nowrap"
                disabled={!searchQuery.trim()}
              >
                Search
              </button>
            </div>
          </form>
        </div>

        {/* Categories */}
        {activeTab === 'News' && (
          <div className="pb-4 overflow-x-auto custom-scrollbar">
            <div className="flex space-x-1 min-w-max">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => handleCategoryClick(cat.value)}
                  className={`px-4 py-2 rounded-full font-medium text-sm transition-all duration-200 transform hover:scale-105 ${
                    currentCategory === cat.value
                      ? 'bg-primary-500 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Navigation Tabs */}
        <nav className="flex space-x-8 border-t border-gray-200 pt-4">
          {['News', 'Saved Articles'].map((tab) => (
            <button
              key={tab}
              onClick={() => onTabChange(tab)}
              className={`pb-3 px-1 border-b-2 font-semibold text-lg transition-all duration-200 ${
                activeTab === tab
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab}
              {tab === 'Saved Articles' && (
                <span className="ml-2 bg-primary-500 text-white text-xs px-2 py-1 rounded-full">
                  {0} {/* Will be updated dynamically */}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;