import React, { useState } from 'react';
import { SOURCE_OPTIONS, TEMPLATE_OPTIONS } from './FormOptions';
import './ConfigurationCreation.css';
import SourceSelection from './steps/SourceSelection';
import TemplateSelection from './steps/TemplateSelection';
import SearchPage from './search/SearchPage';
import FormNavigation from './navigation/FormNavigation';

function ConfigCreation() {
  const [selectedSource, setSelectedSource] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [currentStep, setCurrentStep] = useState(1);
  const [showSearch, setShowSearch] = useState(false);

  const handleSourceChange = (value) => {
    setSelectedSource(value);
  };

  const handleTemplateChange = (value) => {
    setSelectedTemplate(value);
  };

  const handleNextStep = () => {
    if (currentStep === 1 && selectedSource) {
      setCurrentStep(2);
    }
  };

  const handlePrevStep = () => {
    if (currentStep === 2) {
      setCurrentStep(1);
    }
  };

  const handleStepClick = (step) => {
    if (step === 1) {
      setCurrentStep(1);
    } else if (step === 2 && selectedSource) {
      setCurrentStep(2);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (selectedSource && selectedTemplate) {
      setShowSearch(true);
      console.log({
        source: selectedSource,
        template: selectedTemplate
      });
    } else {
      alert('Пожалуйста, заполните все поля');
    }
  };

  const handleBackToForm = () => {
    setShowSearch(false);
  };

  const handleReset = () => {
    setSelectedSource('');
    setSelectedTemplate('');
    setCurrentStep(1);
  };

  if (showSearch) {
    return (
      <SearchPage
        selectedSource={selectedSource}
        selectedTemplate={selectedTemplate}
        onBack={handleBackToForm}
      />
    );
  }

  return (
    <div className="main-configuration-page">
      <div className='page-title'>
        <h1>Конфигурация заявки</h1>
      </div>

      <form onSubmit={handleSubmit} className="compact-form">
        <div className="form-steps-container">          
          <SourceSelection
            currentStep={currentStep}
            selectedSource={selectedSource}
            onSourceChange={handleSourceChange}
            onNext={handleNextStep}
            sourceOptions={SOURCE_OPTIONS}
          />

          <TemplateSelection
            currentStep={currentStep}
            selectedTemplate={selectedTemplate}
            onTemplateChange={handleTemplateChange}
            onPrev={handlePrevStep}
            templateOptions={TEMPLATE_OPTIONS}
          />
        </div>

        <FormNavigation
          currentStep={currentStep}
          selectedSource={selectedSource}
          onStepClick={handleStepClick}
        />
      </form>
    </div>
  );
}

export default ConfigCreation;