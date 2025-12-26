import React from 'react';

const SourceSelection = ({
  currentStep,
  selectedSource,
  onSourceChange,
  onNext,
  sourceOptions
}) => {
  const selectedSourceDescription = sourceOptions.find(
    opt => opt.value === selectedSource
  )?.description;

  if (currentStep !== 1) return null;

  return (
    <div className={`form-step ${currentStep === 1 ? 'active' : ''}`}>
      <div className="step-header">
        <h3>1. Выбор источника</h3>
        <div className="step-description">
          <p>Выберите систему-источник данных для обработки. От выбора источника зависят доступные действия и шаблоны.</p>
        </div>
      </div>
      <div className="form-group">
        <select
          value={selectedSource}
          onChange={(e) => onSourceChange(e.target.value)}
          className="select"
        >
          {sourceOptions.map((option) => (
            <option 
              key={option.value} 
              value={option.value}
              disabled={option.value === ''}
            >
              {option.label}
            </option>
          ))}
        </select>
      </div>
      
      {selectedSourceDescription && (
        <div className="option-description">
          <h4>Описание выбранного источника:</h4>
          <p>{selectedSourceDescription}</p>
        </div>
      )}

      {selectedSource && (
        <div className="step-navigation">
          <button 
            type="button" 
            className="next-btn"
            onClick={onNext}
          >
            Перейти к выбору действия →
          </button>
        </div>
      )}
    </div>
  );
};

export default SourceSelection;