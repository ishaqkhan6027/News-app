const API_KEY = import.meta.env.VITE_NEWS_API_KEY;
const BASE_URL = 'https://newsapi.org/v2';

// Mock database for CRUD operations
let mockArticles = JSON.parse(localStorage.getItem('mockArticles')) || [];
let nextId = Math.max(0, ...mockArticles.map(article => article.id)) + 1;

export const newsApi = {
  getTopHeadlines: async (country = 'us', category = '') => {
    try {
      let url = `${BASE_URL}/top-headlines?country=${country}&pageSize=30&apiKey=${API_KEY}`;
      
      if (category) {
        url += `&category=${category}`;
      }

      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.status === 'error') {
        throw new Error(data.message);
      }
      
      return data.articles || [];
    } catch (error) {
      console.error('Error fetching news:', error);
      throw error;
    }
  },

  searchNews: async (query, page = 1) => {
    try {
      const response = await fetch(
        `${BASE_URL}/everything?q=${encodeURIComponent(query)}&page=${page}&pageSize=20&sortBy=publishedAt&apiKey=${API_KEY}`
      );
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.status === 'error') {
        throw new Error(data.message);
      }
      
      return data.articles || [];
    } catch (error) {
      console.error('Error searching news:', error);
      throw error;
    }
  },

  getNewsByCategory: async (category) => {
    try {
      const response = await fetch(
        `${BASE_URL}/top-headlines?category=${category}&pageSize=20&apiKey=${API_KEY}`
      );
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.status === 'error') {
        throw new Error(data.message);
      }
      
      return data.articles || [];
    } catch (error) {
      console.error('Error fetching category news:', error);
      throw error;
    }
  }
};

export const mockApi = {
  getSavedArticles: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([...mockArticles]);
      }, 300);
    });
  },

  createArticle: async (article) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!article.title || !article.content) {
          reject(new Error('Title and content are required'));
          return;
        }

        const newArticle = {
          id: nextId++,
          ...article,
          createdAt: new Date().toISOString(),
          isCustom: true,
          author: article.author || 'You',
          source: { name: article.source || 'Custom' }
        };

        mockArticles.unshift(newArticle);
        localStorage.setItem('mockArticles', JSON.stringify(mockArticles));
        resolve(newArticle);
      }, 500);
    });
  },

  updateArticle: async (id, updates) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const index = mockArticles.findIndex(article => article.id === id);
        
        if (index === -1) {
          reject(new Error('Article not found'));
          return;
        }

        mockArticles[index] = { 
          ...mockArticles[index], 
          ...updates,
          updatedAt: new Date().toISOString()
        };
        localStorage.setItem('mockArticles', JSON.stringify(mockArticles));
        resolve(mockArticles[index]);
      }, 500);
    });
  },

  deleteArticle: async (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const index = mockArticles.findIndex(article => article.id === id);
        
        if (index === -1) {
          reject(new Error('Article not found'));
          return;
        }

        const deletedArticle = mockArticles.splice(index, 1)[0];
        localStorage.setItem('mockArticles', JSON.stringify(mockArticles));
        resolve(deletedArticle);
      }, 500);
    });
  },
};