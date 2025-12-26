import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apiClient } from '../../services/api';
import './ProcessDetails.css'

function ProcessDetails() {
  const { processId } = useParams();
  const [process, setProcess] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setProcess(apiClient.getProcess(parseInt(processId)));
    setLoading(false);
  }, [processId]);

  if (loading) {
    return <div className="process-detail-page">Загрузка...</div>;
  }

  if (!process) {
    return (
      <div className="process-detail-page">
        <div className="error-message">
          <p>Процесс не найден</p>
          <Link to="/processes" className="back-link">Назад к списку</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="process-detail-page">
      <div className="page-header">
        <Link to="/processes" className="back-link">Назад к списку</Link>
        <h1>{process.name}</h1>
      </div>

      <div className="process-details">
        <div className="detail-section">
          <h3>Основная информация</h3>
          <div className="info-grid">
            <div className="info-item">
              <label>ID процесса:</label>
              <span>{process.id}</span>
            </div>
            <div className="info-item">
              <label>Статус:</label>
              <span className={`status status-${process.status.toLowerCase()}`}>
                {process.status}
              </span>
            </div>
            <div className="info-item">
              <label>Описание:</label>
              <span>{process.description}</span>
            </div>
            <div className="info-item">
              <label>Версия:</label>
              <span>{process.version}</span>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h3>Конфигурация</h3>
          <pre className="config-code">
            {JSON.stringify(process.config, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}

export default ProcessDetails;