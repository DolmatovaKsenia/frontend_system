import React from 'react';
import { SOURCE_OPTIONS, TEMPLATE_OPTIONS } from '../FormOptions';
import SearchForm from './SearchForm';
import SearchResults from './SearchResults';
import SearchInstructions from './SearchInstructions';

const SearchPage = ({ selectedSource, selectedTemplate, onBack }) => {
  const sourceLabel = SOURCE_OPTIONS.find(opt => opt.value === selectedSource)?.label;
  const templateLabel = TEMPLATE_OPTIONS.find(opt => opt.value === selectedTemplate)?.label;

  return (
    <div className="main-search-page">
      <div className="search-header">
        <button 
          className="back-to-form-btn"
          onClick={onBack}
        >
          ← Вернуться к форме
        </button>
        <h1>Поиск событий</h1>
        <div className="selected-config">
          <p><strong>Конфигурация:</strong> {sourceLabel} → {templateLabel}</p>
        </div>
      </div>
      <SearchForm />
      
      <SearchInstructions />
    </div>
  );
};

export default SearchPage;