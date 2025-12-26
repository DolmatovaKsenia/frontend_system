export const SOURCE_OPTIONS = [
  { 
    value: '', 
    label: '-- Выберите вариант --' 
  },
  { 
    value: 'SBOL', 
    label: 'SBOL', 
    description: 'SBOL - мобильное приложение для клиентов банка' 
  },
  { 
    value: 'SBOL_PRO', 
    label: 'SBOL PRO', 
    description: 'SBOL PRO - платформа для сотрудников банка' 
  }
];

export const TEMPLATE_OPTIONS = [
  { 
    value: '', 
    label: '-- Выберите вариант --' 
  },
  { 
    value: 'FILTERED', 
    label: 'FILTERED', 
    description: 'Шаблон для добавления нового события в поток' 
  },
  { 
    value: 'SBOL_ON_HOLD', 
    label: 'SBOL ON HOLD', 
    description: 'Шаблон для создания триггера (отложенное событие: После совершения события А через время T должно произойти событие Б)' 
  }
];