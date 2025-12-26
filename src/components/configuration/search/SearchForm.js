import React, { useState } from 'react';
import { apiClient } from '../../../services/api';
import SearchResults from './SearchResults'

const SearchForm = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const handleSearch = async (event) => {
    event.preventDefault();
    if (searchQuery.trim()) {
      setIsLoading(true);
      setApiError('');
      setSearchResults([]);

      try {
        const response = await apiClient.eventSearch(searchQuery);
        
        if (response.success && Array.isArray(response.event)) {
          const eventsArray = response.event
          setSearchResults(eventsArray);
          setApiError('');
        } else {
          setSearchResults([]);
          setApiError(response.message || 'Событие не найдено');
        }
      } catch (error) {
        console.error('Search error:', error);
        setApiError('Ошибка при поиске события');
        setSearchResults([]);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleResetSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
    setApiError('');
  };

  return (
    <>
      <div className="search-section">
        <form onSubmit={handleSearch} className="search-form">
          <div className="search-input-group">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Введите название события (например: Marketplace ProductCard Show)..."
              className="search-input"
            />
            {searchQuery && (
              <button 
                type="button" 
                className="clear-search"
                onClick={handleResetSearch}
              >
                ×
              </button>
            )}
          </div>
          <button 
            type="submit" 
            className="search-btn"
            disabled={!searchQuery.trim() || isLoading}
          >
            {isLoading ? 'Поиск...' : 'Найти в системе'}
          </button>
        </form>
      </div>

      {apiError && (
        <div className="error-message">
          <p>{apiError}</p>
        </div>
      )}

      <SearchResults results={searchResults} />
    </>
  );
};

export default SearchForm;