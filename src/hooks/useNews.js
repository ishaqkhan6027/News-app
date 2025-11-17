import { useState, useEffect } from 'react';
import { newsApi, mockApi } from '../services/newsApi';

export const useNews = () => {
  const [articles, setArticles] = useState([]);
  const [savedArticles, setSavedArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState('general');

  // Fetch top headlines
  const fetchTopHeadlines = async (country = 'us', category = '') => {
    setLoading(true);
    setError(null);
    
    try {
      const headlines = await newsApi.getTopHeadlines(country, category);
      setArticles(headlines);
    } catch (err) {
      setError(err.message || 'Failed to fetch news. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Search news
  const searchNews = async (query) => {
    if (!query.trim()) {
      fetchTopHeadlines();
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      const results = await newsApi.searchNews(query);
      setArticles(results);
    } catch (err) {
      setError(err.message || 'Failed to search news. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch by category
  const fetchByCategory = async (newCategory) => {
    setCategory(newCategory);
    setLoading(true);
    setError(null);
    
    try {
      const categoryNews = await newsApi.getNewsByCategory(newCategory);
      setArticles(categoryNews);
    } catch (err) {
      setError(err.message || `Failed to fetch ${newCategory} news.`);
    } finally {
      setLoading(false);
    }
  };

  // CRUD Operations for saved articles
  const fetchSavedArticles = async () => {
    try {
      const saved = await mockApi.getSavedArticles();
      setSavedArticles(saved);
    } catch (err) {
      setError(err.message);
    }
  };

  const createArticle = async (articleData) => {
    try {
      const newArticle = await mockApi.createArticle(articleData);
      setSavedArticles(prev => [newArticle, ...prev]);
      return newArticle;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateArticle = async (id, updates) => {
    try {
      const updatedArticle = await mockApi.updateArticle(id, updates);
      setSavedArticles(prev => 
        prev.map(article => article.id === id ? updatedArticle : article)
      );
      return updatedArticle;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deleteArticle = async (id) => {
    try {
      await mockApi.deleteArticle(id);
      setSavedArticles(prev => prev.filter(article => article.id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Clear error
  const clearError = () => setError(null);

  useEffect(() => {
    fetchTopHeadlines();
    fetchSavedArticles();
  }, []);

  return {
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
    fetchSavedArticles,
    clearError,
    setCategory
  };
};