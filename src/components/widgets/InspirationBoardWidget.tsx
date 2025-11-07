import React, { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { type InspirationItem } from '../../types';
import { InspirationModal } from '../modals/InspirationModal';
import '../../styles/Inspiration.css';

export const InspirationBoardWidget: React.FC = () => {
  const [items, setItems] = useLocalStorage<InspirationItem[]>('inspiration-items', []);
  const [showModal, setShowModal] = useState(false);

  const addItem = (item: Omit<InspirationItem, 'id'>) => {
    setItems([...items, { ...item, id: Date.now() }]);
    setShowModal(false);
  };

  const colors = [
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
  ];

  return (
    <>
      <div className="inspiration-grid">
        {items.map((item, idx) => (
          <div key={item.id} className="inspiration-card" style={{ background: colors[idx % colors.length] }}>
            {item.text}
          </div>
        ))}
      </div>
      {showModal && <InspirationModal onClose={() => setShowModal(false)} onSave={addItem} />}
    </>
  );
};
