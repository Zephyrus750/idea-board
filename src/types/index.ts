export interface CalendarEvent {
  id: number;
  date: string;
  title: string;
  description: string;
}

export interface Project {
  id: number;
  name: string;
  description: string;
  status: 'active' | 'completed' | 'on-hold';
}

export interface StickyNote {
  id: number;
  content: string;
  color: 'yellow' | 'pink' | 'blue' | 'green';
  x: number; // percentage position
  y: number; // percentage position
}

export interface PipelineItem {
  id: number;
  text: string;
}

export interface InspirationItem {
  id: number;
  text: string;
}

export interface Resource {
  id: number;
  name: string;
  url: string;
}

export interface Metric {
  id: number;
  label: string;
  value: number;
}

export type CalendarView = 'weekly' | 'monthly';

export type NoteColor = 'yellow' | 'pink' | 'blue' | 'green';

export type WidgetType =
  | 'calendar'
  | 'projects'
  | 'playground'
  | 'pipeline'
  | 'inspiration'
  | 'resources'
  | 'metrics';
