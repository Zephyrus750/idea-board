import React, { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { type CalendarEvent, type CalendarView } from '../../types';
import { EventModal } from '../modals/EventModal';
import '../../styles/Calendar.css';

export const CalendarWidget: React.FC = () => {
  const [view, setView] = useState<CalendarView>('weekly');
  const [events, setEvents] = useLocalStorage<CalendarEvent[]>('calendar-events', []);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showModal, setShowModal] = useState(false);

  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();

  const getDaysInMonth = (year: number, month: number): number => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getWeekDays = (): Date[] => {
    const days: Date[] = [];
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());

    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek);
      day.setDate(startOfWeek.getDate() + i);
      days.push(day);
    }
    return days;
  };

  const isToday = (date: Date): boolean => {
    return date.toDateString() === today.toDateString();
  };

  const addEvent = (event: Omit<CalendarEvent, 'id'>) => {
    setEvents([...events, { ...event, id: Date.now() }]);
    setShowModal(false);
  };

  const handleDayClick = (day: Date) => {
    setSelectedDate(day);
    setShowModal(true);
  };

  return (
    <>
      <div className="calendar-tabs">
        <button
          className={`calendar-tab ${view === 'weekly' ? 'active' : ''}`}
          onClick={() => setView('weekly')}
        >
          Weekly
        </button>
        <button
          className={`calendar-tab ${view === 'monthly' ? 'active' : ''}`}
          onClick={() => setView('monthly')}
        >
          Monthly
        </button>
      </div>

      <div className="calendar-grid">
        {view === 'weekly'
          ? getWeekDays().map((day, idx) => (
              <div
                key={idx}
                className={`calendar-day ${isToday(day) ? 'today' : ''}`}
                onClick={() => handleDayClick(day)}
              >
                <div className="calendar-day-number">{day.getDate()}</div>
                <div>{['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][day.getDay()]}</div>
              </div>
            ))
          : Array.from({ length: getDaysInMonth(currentYear, currentMonth) }, (_, i) => {
              const date = new Date(currentYear, currentMonth, i + 1);
              return (
                <div
                  key={i}
                  className={`calendar-day ${isToday(date) ? 'today' : ''}`}
                  onClick={() => handleDayClick(date)}
                >
                  <div className="calendar-day-number">{i + 1}</div>
                </div>
              );
            })}
      </div>

      {showModal && selectedDate && (
        <EventModal date={selectedDate} onClose={() => setShowModal(false)} onSave={addEvent} />
      )}
    </>
  );
};
