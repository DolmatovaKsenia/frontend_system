const API_BASE_URL = 'http://localhost:8080';

const api = {
  get: async (endpoint) => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  },

  post: async (endpoint, data) => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  }
};

export const apiClient = {
  getAllProcesses: () => api.get('/processes'),
  getProcess: (processId) => api.get(`/processes/${processId}`),
  startProcess: (processId) => api.post(`/processes/${processId}/start`, {}),
  stopProcess: (processId) => api.post(`/processes/${processId}/stop`, {}),
  getProcessMetrics: (processId) => api.get(`/processes/${processId}/metrics`),
  searchProcesses: (query) => api.post('/processes/search', { query }),
  getDemoProcesses: () => api.get('/processes/demo'),
  allEvents: () => api.get('/events/getAllEvents'),
  eventSearch: async (eventaction) => {
    try {
      const result = await api.post('/events/search', { eventaction });
      return { success: true, event: result };
    } catch (error) {
      if (error.message.includes('404')) {
        return { success: false, message: 'Событие не найдено' };
      }
      return { 
        success: false, 
        message: 'Ошибка при поиске события' 
      };
    }
  },
  // eventTrigger: async (request) => {
  //   try {
  //     const result = await api.post('/events/trigger', { request });
  //     return {success: true}
  //   }
  // },
  setSource: async (request) => {
    try {
      const result = await api.post('/config/source', { request });
      return { success: true, source: result} 
    } catch (error) {
      return { 
        success: false, 
        message: 'Ошибка при установке источника' 
      };
    }
    
  },
  setTemplate: async (request) => {
    try {
      const result = await api.post('/config/template', { request });
      return {success: true, template: result}
    } catch (error) {
      return { 
        success: false, 
        message: 'Ошибка при установке шаблона' 
      };
    }
  },
  getAllSources: () => api.get('/config/getAllSources'),
  getAllTemplates: () => api.get('/config/getAllTemplates')
};