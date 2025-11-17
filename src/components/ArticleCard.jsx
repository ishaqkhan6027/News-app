import { useState } from 'react';

const ArticleCard = ({ 
  article, 
  isSaved = false, 
  onEdit, 
  onDelete, 
  onSave 
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    title: article.title || '',
    content: article.content || article.description || '',
  });

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = async () => {
    try {
      await onEdit(article.id, editForm);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating article:', error);
    }
  };

  const handleCancel = () => {
    setEditForm({
      title: article.title || '',
      content: article.content || article.description || '',
    });
    setIsEditing(false);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="card hover:shadow-md transition-shadow duration-200">
      {article.urlToImage && !article.isCustom && (
        <img
          src={article.urlToImage}
          alt={article.title}
          className="w-full h-48 object-cover"
        />
      )}
      
      <div className="p-6">
        {isEditing ? (
          <div className="space-y-4">
            <input
              type="text"
              value={editForm.title}
              onChange={(e) => setEditForm(prev => ({ ...prev, title: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Article title"
            />
            <textarea
              value={editForm.content}
              onChange={(e) => setEditForm(prev => ({ ...prev, content: e.target.value }))}
              rows="4"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Article content"
            />
            <div className="flex gap-2">
              <button onClick={handleSave} className="btn-primary">
                Save
              </button>
              <button onClick={handleCancel} className="btn-secondary">
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
              {article.title}
            </h3>
            
            <p className="text-gray-600 mb-4 line-clamp-3">
              {article.content || article.description}
            </p>
            
            <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
              <span>{article.source?.name || 'Custom Article'}</span>
              <span>{formatDate(article.publishedAt || article.createdAt)}</span>
            </div>

            <div className="flex justify-between items-center">
              {!article.isCustom && (
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-500 hover:text-primary-600 font-medium"
                >
                  Read Full Article →
                </a>
              )}
              
              <div className="flex gap-2 ml-auto">
                {isSaved && (
                  <>
                    <button
                      onClick={handleEdit}
                      className="text-blue-500 hover:text-blue-600 font-medium"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(article.id)}
                      className="text-red-500 hover:text-red-600 font-medium"
                    >
                      Delete
                    </button>
                  </>
                )}
                {!isSaved && !article.isCustom && (
                  <button
                    onClick={() => onSave(article)}
                    className="text-green-500 hover:text-green-600 font-medium"
                  >
                    Save
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ArticleCard;