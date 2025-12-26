import React from 'react';

const TemplateSelection = ({
  currentStep,
  selectedTemplate,
  onTemplateChange,
  onPrev,
  templateOptions
}) => {
  const selectedTemplateDescription = templateOptions.find(
    opt => opt.value === selectedTemplate
  )?.description;

  if (currentStep !== 2) return null;

  return (
    <div className={`form-step ${currentStep === 2 ? 'active' : ''}`}>
      <div className="step-header">
        <h3>2. Выбор шаблона</h3>
        <div className="step-description">
          <p>Выберите шаблон обработки данных. Шаблон определяет правила и последовательность операций.</p>
        </div>
      </div>
      <div className="form-group">
        <select
          value={selectedTemplate}
          onChange={(e) => onTemplateChange(e.target.value)}
          className="select"
        >
          {templateOptions.map((option) => (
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
      
      {selectedTemplateDescription && (
        <div className="option-description">
          <h4>Описание выбранного шаблона:</h4>
          <p>{selectedTemplateDescription}</p>
        </div>
      )}

      <div className="step-navigation">
        <button 
          type="button" 
          className="prev-btn"
          onClick={onPrev}
        >
          ← Вернуться к выбору действия
        </button>
        <button type="submit" className="submit-btn">
          Завершить настройку и начать поиск
        </button>
      </div>
    </div>
  );
};

export default TemplateSelection;