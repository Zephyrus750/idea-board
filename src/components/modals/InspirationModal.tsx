import React, { useState } from 'react';
import { Modal } from './Modal';
import { type InspirationItem } from '../../types';

interface InspirationModalProps {
  onClose: () => void;
  onSave: (item: Omit<InspirationItem, 'id'>) => void;
}

export const InspirationModal: React.FC<InspirationModalProps> = ({ onClose, onSave }) => {
  const [text, setText] = useState('');

  const handleSave = () => {
    if (text.trim()) {
      onSave({ text });
      onClose();
    }
  };

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title="Add Inspiration"
      footer={
        <>
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleSave}>
            Add
          </button>
        </>
      }
    >
      <div className="form-group">
        <label className="form-label">Quote / Idea / Link</label>
        <textarea
          className="form-textarea"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter inspirational quote, idea, or link..."
        />
      </div>
    </Modal>
  );
};
