import React, { type ReactNode } from 'react';
import '../../styles/Widget.css';

interface WidgetProps {
  title: string;
  gridArea: string;
  onAddClick?: () => void;
  children: ReactNode;
}

export const Widget: React.FC<WidgetProps> = ({ title, gridArea, onAddClick, children }) => {
  return (
    <div className="widget" style={{ gridArea }}>
      <div className="widget-header">
        <div className="widget-title">{title}</div>
        <div className="widget-actions">
          {onAddClick && (
            <button className="widget-btn" onClick={onAddClick}>
              + Add
            </button>
          )}
        </div>
      </div>
      <div className="widget-content">{children}</div>
    </div>
  );
};
