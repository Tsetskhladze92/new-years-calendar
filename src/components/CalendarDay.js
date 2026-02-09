import React, { useRef } from 'react';
import party from 'party-js';

function CalendarDay({ day, image, message, movie, isOpened, disableOpen, onOpen }) {
  const dayRef = useRef(null);

  const handleClick = () => {
    if (!isOpened && !disableOpen) {
      onOpen();

      if (dayRef.current) {
        party.confetti(dayRef.current, {
          count: 150,
          spread: 90,
          speed: 500,
          gravity: 800,
        });

        party.sparkles(dayRef.current, {
          count: 50,
          speed: 600,
          color: party.Color.fromHex('#ffd700'),
        });
      }
    }
  };

  return (
    <div
      ref={dayRef}
      className={`calendar-day ${isOpened ? 'opened' : ''}`}
      onClick={handleClick}
      style={{
        opacity: disableOpen ? 0.6 : 1,
        cursor: disableOpen ? 'not-allowed' : 'pointer',
      }}
    >
      {isOpened ? (
        <div className="surprise">
          <img src={image} alt={`Day ${day}`} />
          <p>{message}</p>
          {movie && (
            <a
              className="movie-link"
              href={movie}
              target="_blank"
              rel="noopener noreferrer"
            >
              🎬 Watch Movie
            </a>
          )}
        </div>
      ) : (
        <div className="day-number">
          {day}
          <p className="dec">December</p>
        </div>
      )}
    </div>
  );
}

export default CalendarDay;
