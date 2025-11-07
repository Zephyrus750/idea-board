import React, { useState, useEffect } from 'react';
import { Widget } from './components/common/Widget';
import { CalendarWidget } from './components/widgets/CalendarWidget';
import { ActiveProjectsWidget } from './components/widgets/ActiveProjectsWidget';
import { IdeaPlaygroundWidget } from './components/widgets/IdeaPlaygroundWidget';
import { ProjectPipelineWidget } from './components/widgets/ProjectPipelineWidget';
import { InspirationBoardWidget } from './components/widgets/InspirationBoardWidget';
import { ResourcesWidget } from './components/widgets/ResourcesWidget';
import { KeyMetricsWidget } from './components/widgets/KeyMetricsWidget';
import './styles/App.css';

const App: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date): string => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const handleExport = () => {
    const data: Record<string, string> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key) {
        const value = localStorage.getItem(key);
        if (value) {
          data[key] = value;
        }
      }
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dashboard-backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="header">
        <div>
          <h1>Vision Board</h1>
        </div>
        <div className="header-controls">
          <div className="header-time">
            {formatDate(currentTime)} • {formatTime(currentTime)}
          </div>
          <button className="btn btn-secondary" onClick={handleExport}>
            Export Data
          </button>
        </div>
      </div>

      <div className="dashboard-grid">
        <Widget title="Calendar" gridArea="1 / 1 / 4 / 5">
          <CalendarWidget />
        </Widget>
        <Widget title="Active Projects" gridArea="1 / 5 / 3 / 9">
          <ActiveProjectsWidget />
        </Widget>
        <Widget title="Key Metrics" gridArea="1 / 9 / 3 / 13">
          <KeyMetricsWidget />
        </Widget>
        <Widget title="Idea Playground" gridArea="4 / 1 / 7 / 7">
          <IdeaPlaygroundWidget />
        </Widget>
        <Widget title="Project Pipeline" gridArea="3 / 5 / 5 / 9">
          <ProjectPipelineWidget />
        </Widget>
        <Widget title="Inspiration Board" gridArea="3 / 9 / 5 / 13">
          <InspirationBoardWidget />
        </Widget>
        <Widget title="Resources & Links" gridArea="5 / 9 / 7 / 13">
          <ResourcesWidget />
        </Widget>
        <Widget title="Quick Notes" gridArea="5 / 7 / 7 / 9">
          <ProjectPipelineWidget />
        </Widget>
      </div>
    </>
  );
};

export default App;
