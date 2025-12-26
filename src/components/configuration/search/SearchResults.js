import React from 'react';

const SearchResults = ({ results }) => {
  if (!results || !Array.isArray(results) || results.length === 0) {
    return null;
  }

  return (
    <div className="search-results">
      <div className="results-header">
        <h3>
          Найдено {results.length} {results.length === 1 ? 'событие' : 
                    results.length >= 2 && results.length <= 4 ? 'события' : 'событий'}
        </h3>
      </div>
      
      <div className="results-list">
        {results.map((event, index) => {
          const eventName = event.eventaction || event.eventName || `Событие ${index + 1}`;
          const triggers = event.triggernames || event.triggerNames || 'Не указаны';
        
          
          return (
            <div key={event.id || index} className="result-item">
              <div className="result-header">
                <div className="result-title">
                  <h4>{eventName}</h4>
                  {event.category && (
                    <span className="event-category">Категория: {event.category}</span>
                  )}
                </div>
              </div>
              
              <div className="result-details">
                <div className="detail-row">
                  <span className="triggers-list">Триггеры: {triggers}</span>
                </div>
              </div>
              
              <div className="result-footer">
                <span className="result-index">#{index + 1} из {results.length}</span>
                <button 
                  className="select-event-btn"
                  onClick={() => console.log('Выбрано событие:', event)}
                >
                  Выбрать
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SearchResults;