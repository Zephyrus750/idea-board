import React from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { type Metric } from '../../types';
import '../../styles/Metrics.css';

export const KeyMetricsWidget: React.FC = () => {
  const [metrics, setMetrics] = useLocalStorage<Metric[]>('key-metrics', [
    { id: 1, label: 'Tasks Done', value: 0 },
    { id: 2, label: 'Projects Active', value: 0 },
    { id: 3, label: 'Ideas Captured', value: 0 },
    { id: 4, label: 'Days Streak', value: 0 },
  ]);

  const updateMetric = (id: number, value: string) => {
    const numValue = parseInt(value) || 0;
    setMetrics(metrics.map((m) => (m.id === id ? { ...m, value: numValue } : m)));
  };

  return (
    <div className="metrics-grid">
      {metrics.map((metric) => (
        <div key={metric.id} className="metric-card">
          <div
            className="metric-value"
            contentEditable
            suppressContentEditableWarning
            onBlur={(e) => updateMetric(metric.id, e.currentTarget.textContent || '0')}
          >
            {metric.value}
          </div>
          <div className="metric-label">{metric.label}</div>
        </div>
      ))}
    </div>
  );
};
