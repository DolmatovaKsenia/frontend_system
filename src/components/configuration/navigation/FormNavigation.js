import React from 'react';

const FormNavigation = ({ currentStep, selectedSource, onStepClick }) => {
  return (
    <div className="bottom-navigation">
      <div className="nav-buttons">
        <button 
          type="button" 
          className={`nav-btn ${currentStep === 1 ? 'active' : ''}`}
          onClick={() => onStepClick(1)}
        >
          Шаг 1: Источник
        </button>
        <button 
          type="button" 
          className={`nav-btn ${currentStep === 2 ? 'active' : ''} ${!selectedSource ? 'disabled' : ''}`}
          onClick={() => selectedSource && onStepClick(2)}
          disabled={!selectedSource}
        >
          Шаг 2: Шаблон
        </button>
      </div>
    </div>
  );
};

export default FormNavigation;