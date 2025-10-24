import React from "react";
// import "./Events.css";

function Events() {
  const events = [
    { title: "Morning Aarti", time: "🕗 8:00 AM - 10:00 AM", days: "Daily" },
    { title: "Evening Aarti", time: "🕓 4:00 PM - 7:00 PM", days: "Daily" },
    { title: "Bhajan Kirtan", time: "🌙 7:30 PM onwards", days: "Every Tuesday & Saturday" },
    { title: "Krishna Janmashtami", time: "🌙 Midnight Celebration", days: "Annual Festival" },
    { title: "Ram Navami", time: "🕗 Morning & Evening", days: "Annual Festival" },
    { title: "Hanuman Jayanti", time: "🕗 Special Aarti & Prasad", days: "Annual Festival" },
    { title: "Diwali Mahotsav", time: "✨ Deepmala & Aarti", days: "Annual Festival" },
    { title: "Navratri", time: "9 Days of Pooja & Bhajan", days: "Annual Festival" },
  ];

  return (
    <div className="events-page">
      <h1 className="events-title">📅 Mandir Events</h1>
      <p className="events-subtitle">Join us in prayers, bhajans, and celebrations 🙏</p>

      <div className="events-grid">
        {events.map((event, index) => (
          <div className="event-card" key={index}>
            <h2>{event.title}</h2>
            <p><strong>Time:</strong> {event.time}</p>
            <p><strong>When:</strong> {event.days}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Events;

