import React from "react";
import { Link } from "react-router-dom";
// import "./Home.css";

function Home() {
  return (
    <div className="home">

      {/* Scrolling Divine Text */}
      <div className="divine-text">
        <p>✨ Jai Shree Ram Jai Hanuman ✨ Jai Shree Ram Jai Hanuman ✨ Jai Shree Ram Jai Hanuman ✨</p>
      </div>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Shri Hanuman Mandir</h1>
          <p>
            Shri Hanuman Mandir is a sacred place of devotion, located in the heart of Jebeda Basti. 
            Experience the divine aura and celebrate the festivals with devotion and joy.
          </p>

          {/* Buttons Section */}
          <div className="hero-buttons">
            <Link to="/gallery" className="hero-btn">Photos</Link>
            <Link to="/events" className="hero-btn">Events</Link>
            <Link to="/donations" className="hero-btn">Donations</Link>
            <Link to="/contact" className="hero-btn">Contact</Link>
          </div>

          <div className="timings">
            <h3>Darshan Timings</h3>
            <p>Morning: 8:00 AM - 10:00 AM</p>
            <p>Evening: 4:00 PM - 7:00 PM</p>
          </div>
        </div>
        <div className="hero-image">
          <img src="/Ram Bajrangbali.jpeg" alt="Shri Hanuman Mandir" />
        </div>
      </section>
    </div>
  );
}

export default Home;
