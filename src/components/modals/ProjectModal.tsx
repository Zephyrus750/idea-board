import React, { useState } from 'react';
import { Modal } from './Modal';
import { type Project } from '../../types';

interface ProjectModalProps {
  onClose: () => void;
  onSave: (project: Omit<Project, 'id' | 'status'>) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ onClose, onSave }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleSave = () => {
    if (name.trim()) {
      onSave({ name, description });
      onClose();
    }
  };

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title="New Project"
      footer={
        <>
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleSave}>
            Create
          </button>
        </>
      }
    >
      <div className="form-group">
        <label className="form-label">Project Name</label>
        <input
          type="text"
          className="form-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter project name"
        />
      </div>
      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea
          className="form-textarea"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Project description"
        />
      </div>
    </Modal>
  );
};
