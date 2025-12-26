import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiClient } from '../../services/api';
import './process.css'

function Process() {
  const [processes, setProcesses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const [isDemo, setIsDemo] = useState(false);

  const loadProcesses = async () => {
    setLoading(true);
    setError('');
    
    try {
      const processesData = await apiClient.getAllProcesses();
      if (!processesData || processesData.length === 0) {
        setMessage("Нет данных");
      }
      setProcesses(processesData);
    } catch (error) {
      console.error('Error loading real processes:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadDemoProcesses = async () => {
    setLoading(true);
    setError('');
    setIsDemo(true);
    try {
      const demoData = await apiClient.getDemoProcesses();
      setMessage("Загруженны демо данные");
      setProcesses(demoData);
    } catch (error) {
      console.error("Error while loading demo data")
    } finally {
      setLoading(false);
    }
  };

  const handleStartProcess = async (processId) => {
    try {
      if (isDemo) {
        return;
      }
      await apiClient.startProcess(processId);
      loadProcesses();
    } catch (error) {
      console.error('Error starting process:', error);
      setMessage("Ошибка запуска процесса");
    }
  };

  const handleStopProcess = async (processId) => {
    try {
      if (isDemo) {
        return;
      }
      await apiClient.stopProcess(processId);
      loadProcesses();
    } catch (error) {
      console.error('Error stopping process:', error);
      setMessage("Ошибка остановки процесса");
    }
  };

  const handleRestartProcess = async (processId) => {
    try {
      if (isDemo) {
        return;
      }
      await apiClient.stopProcess(processId);
      setTimeout(async () => {
        await apiClient.startProcess(processId);
        loadProcesses();
      }, 1000);
    } catch (error) {
      console.error('Error restarting process:', error);
      setMessage("Ошибка перезапуска процесса");
    }
  };

  useEffect(() => {
    loadProcesses();
  }, []);

  const handleRowClick = (processId) => {
    if (isDemo) {
      return;
    }
    navigate(`/processes/${processId}`);
  };

  if (loading) {
    return (
      <div className="process-page">
        <div className="loading">Загрузка процессов...</div>
      </div>
    );
  }

  return (
    <div className="process-page">
      <header className="page-header">
        <h1>Конфигурации Flink-процессы</h1>
      </header>

      {processes.length > 0 ? (
        <div className="processes-container">
          <div className="processes-main-information">
            <div className='header-summary'>
              Доступные процессы: {processes.length}
            </div>
            <div className="processes-summary">
              <div className="summary-item running">
                {processes.filter(p => p.status === 'RUNNING').length} Running
              </div>

              <div className="summary-item stopped">
                {processes.filter(p => p.status === 'STOPPED').length} Stopped
              </div>

              <div className="summary-item pending">
                {processes.filter(p => p.status === 'PENDING').length} Pending
              </div>

              <div className="summary-item failed">
                {processes.filter(p => p.status === 'FAILED').length} Failed
              </div>
            </div>
          </div>
          
          <div className="processes-list">
            <div className='table-header'>
              <div className="cell-id">ID</div>
              <div className="cell-name">Название</div>
              <div className="cell-status">Статус</div>
            </div>
            <div className='table-body'>
              {processes.map((process) => (
              <div key={process.id} className="table-row" onClick={() => handleRowClick()}>
                <div className='cell-id'>{process.id}</div>
                <div className='cell-name'>{process.processName}</div>
                <div className='cell-status'>{process.status}</div>
                
                <div className="card-actions">
                  {process.status === 'STOPPED' && (
                    <button 
                      onClick={() => handleStartProcess(process.id)}
                      className="card-btn start"
                    >Запустить</button>
                  )}
                  {process.status === 'RUNNING' && (
                    <button 
                      onClick={() => handleStopProcess(process.id)}
                      className="card-btn stop"
                    >Остановить</button>
                  )}
                  {process.status === 'FAILED' && (
                    <button 
                      onClick={() => handleRestartProcess(process.id)}
                      className="card-btn restart"
                    >Перезапустить</button>
                  )}
                </div>
              </div>
            ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="empty-state">
          <h3>Нет доступных процессов</h3>
          <p>Не удалось загрузить процессы</p>
          <button onClick={loadDemoProcesses} className="load-demo-btn">
            Загрузить демо процессы
          </button>
        </div>
      )}
    </div>
  );
}

export default Process;