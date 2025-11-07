import React from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { type Resource } from '../../types';
import '../../styles/List.css';

export const ResourcesWidget: React.FC = () => {
  const [resources, setResources] = useLocalStorage<Resource[]>('resources', []);

  const updateResource = (id: number, field: 'name' | 'url', value: string) => {
    setResources(resources.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  const deleteResource = (id: number) => {
    setResources(resources.filter((r) => r.id !== id));
  };

  return (
    <div className="list-container">
      {resources.map((resource) => (
        <div key={resource.id} className="list-item">
          <input
            type="text"
            value={resource.name}
            onChange={(e) => updateResource(resource.id, 'name', e.target.value)}
            placeholder="Resource name"
            style={{ flex: '0.4' }}
          />
          <input
            type="text"
            value={resource.url}
            onChange={(e) => updateResource(resource.id, 'url', e.target.value)}
            placeholder="URL"
            style={{ flex: '0.6' }}
          />
          <button className="list-item-delete" onClick={() => deleteResource(resource.id)}>
            ×
          </button>
        </div>
      ))}
    </div>
  );
};
