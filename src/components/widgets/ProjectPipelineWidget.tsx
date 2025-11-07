import React from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { type PipelineItem } from '../../types';
import '../../styles/List.css';

export const ProjectPipelineWidget: React.FC = () => {
  const [items, setItems] = useLocalStorage<PipelineItem[]>('project-pipeline', []);

  const updateItem = (id: number, text: string) => {
    setItems(items.map((item) => (item.id === id ? { ...item, text } : item)));
  };

  const deleteItem = (id: number) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="list-container">
      {items.map((item) => (
        <div key={item.id} className="list-item">
          <input
            type="text"
            value={item.text}
            onChange={(e) => updateItem(item.id, e.target.value)}
            placeholder="Future project idea..."
          />
          <button className="list-item-delete" onClick={() => deleteItem(item.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};
