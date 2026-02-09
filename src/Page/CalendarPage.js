import React, { useState } from 'react';
import calendarData from '../data/CalendarData';
import CalendarDay from '../components/CalendarDay';
import '../styles/Calendar.css';

function CalendarPage() {
  const [openedDay, setOpenedDay] = useState(null);

  return (
    <div className="calendar-page">
      <h1 className="title">🎄 New Year's Calendar 🎄</h1>
      <div className="calendar-grid">
        {calendarData.map(({ day, image, message, movie }) => (
          <CalendarDay
            key={day}
            day={day}
            image={image}
            message={message}
            movie={movie}
            isOpened={openedDay === day}
            disableOpen={openedDay !== null && openedDay !== day}
            onOpen={() => setOpenedDay(day)}
          />
        ))}
      </div>
    </div>
  );
}

export default CalendarPage;
