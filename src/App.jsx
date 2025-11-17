import { useState, useEffect } from 'react';
import { useNews } from './hooks/useNews';
import Header from './components/Header';
import ArticleCard from './components/ArticleCard';
import CreateArticleModal from './components/CreateArticleModal';

// News categories
const NEWS_CATEGORIES = [
  { value: 'general', label: '🌍 General' },
  { value: 'business', label: '💼 Business' },
  { value: 'entertainment', label: '🎬 Entertainment' },
  { value: 'health', label: '🏥 Health' },
  { value: 'science', label: '🔬 Science' },
  { value: 'sports', label: '⚽ Sports' },
  { value: 'technology', label: '💻 Technology' }
];

function App() {
  const [activeTab, setActiveTab] = useState('News');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const {
    articles,
    savedArticles,
    loading,
    error,
    category,
    fetchTopHeadlines,
    searchNews,
    fetchByCategory,
    createArticle,
    updateArticle,
    deleteArticle,
    clearError
  } = useNews();

  const handleSaveArticle = async (article) => {
    try {
      await createArticle({
        title: article.title,
        content: article.content || article.description,
        author: article.author || 'Unknown Author',
        source: article.source?.name || 'News Source'
      });
    } catch (error) {
      console.error('Error saving article:', error);
    }
  };

  const displayArticles = activeTab === 'News' ? articles : savedArticles;

  // Auto-clear error after 5 seconds
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        clearError();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, clearError]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header
        onSearch={searchNews}
        onTabChange={setActiveTab}
        activeTab={activeTab}
        categories={NEWS_CATEGORIES}
        onCategoryChange={fetchByCategory}
        currentCategory={category}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Message */}
        {error && (
          <div className="bg-error/10 border border-error/20 text-error px-6 py-4 rounded-xl mb-6 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">{error}</span>
            </div>
            <button
              onClick={clearError}
              className="text-error hover:text-red-700 transition-colors p-1"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        {/* Page Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              {activeTab === 'News' 
                ? `${category.charAt(0).toUpperCase() + category.slice(1)} News` 
                : 'Your Saved Articles'
              }
            </h2>
            <p className="text-gray-600 mt-2">
              {activeTab === 'News' 
                ? `Latest ${category} news from around the world` 
                : `Manage your personal collection of news articles (${savedArticles.length} saved)`
              }
            </p>
          </div>
          
          {activeTab === 'Saved Articles' && (
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="btn-primary"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Create Article
            </button>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col justify-center items-center py-16">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-500 mb-4"></div>
            <p className="text-gray-600 text-lg">Fetching the latest news...</p>
            <p className="text-gray-500 text-sm mt-2">Powered by NewsAPI</p>
          </div>
        )}

        {/* Articles Grid */}
        {!loading && displayArticles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {displayArticles.map((article, index) => (
              <ArticleCard
                key={article.id || article.url || `article-${index}`}
                article={article}
                isSaved={activeTab === 'Saved Articles'}
                onEdit={updateArticle}
                onDelete={deleteArticle}
                onSave={handleSaveArticle}
              />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && displayArticles.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-300 text-8xl mb-6">📰</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {activeTab === 'News' ? 'No articles found' : 'No saved articles yet'}
            </h3>
            <p className="text-gray-600 text-lg max-w-md mx-auto mb-8">
              {activeTab === 'News' 
                ? 'Try selecting a different category or searching for other topics.'
                : 'Start by saving interesting articles from the News tab or create your own custom articles.'
              }
            </p>
            {activeTab === 'News' ? (
              <button
                onClick={() => fetchTopHeadlines()}
                className="btn-primary"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Refresh News
              </button>
            ) : (
              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="btn-primary"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Create Your First Article
              </button>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p>Powered by <strong>NewsAPI</strong> • Built with React & Tailwind CSS</p>
            <p className="text-sm mt-2">Your gateway to global news coverage</p>
          </div>
        </div>
      </footer>

      {/* Create Article Modal */}
      <CreateArticleModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreate={createArticle}
      />
    </div>
  );
}

export default App;