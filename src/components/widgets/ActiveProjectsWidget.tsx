import React, { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { type Project } from '../../types';
import { ProjectModal } from '../modals/ProjectModal';
import '../../styles/Projects.css';

export const ActiveProjectsWidget: React.FC = () => {
  const [projects, setProjects] = useLocalStorage<Project[]>('active-projects', []);
  const [showModal, setShowModal] = useState(false);

  const addProject = (project: Omit<Project, 'id' | 'status'>) => {
    setProjects([...projects, { ...project, id: Date.now(), status: 'active' }]);
    setShowModal(false);
  };

  return (
    <>
      <div className="project-list">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-name">{project.name}</div>
            <div className="project-status">{project.description}</div>
            <div className="project-status">Status: {project.status}</div>
          </div>
        ))}
      </div>
      {showModal && <ProjectModal onClose={() => setShowModal(false)} onSave={addProject} />}
    </>
  );
};
