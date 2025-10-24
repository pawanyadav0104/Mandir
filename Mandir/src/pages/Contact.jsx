import React from "react";
// import "./Contact.css";

function Contact() {
  return (
    <div className="contact-page">

      {/* Heading */}
      <h1 className="contact-title">📿 Contact Shri Hanuman Mandir</h1>
      <p className="contact-subtitle">
        Connect with our respected Pujari Ji and committee members. Share your suggestions with us 🙏
      </p>

      {/* Pujari Section */}
      <section className="contact-section">
        <h2>👳‍♂️ Pujari Ji</h2>
        <div className="contact-cards">
          <div className="contact-card">
            <img src="/pujari.jpg" alt="Pujari Ji" />
            <h3>Pandit Ji</h3>
            <p>📞 +91-9876543210</p>
          </div>
        </div>
      </section>

      {/* Committee Section */}
      <section className="contact-section">
        <h2>🙏 Committee Members</h2>
        <div className="contact-cards">
          <div className="contact-card">
            <img src="/rajesh.jpg" alt="Rajesh Yadav" />
            <h3>Rajesh Yadav</h3>
            <p>📞 +91-9123456789</p>
          </div>
          <div className="contact-card">
            <img src="/Vinod.jpg" alt="Vinod Yadav" />
            <h3>Vinod Yadav</h3>
            <p>📞 +91-9135227446</p>
          </div>
        </div>
      </section>

      {/* Suggestion Form */}
      <section className="contact-section">
        <h2>💡 Suggestions</h2>
        <form className="suggestion-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Write your suggestion..." rows="4" required></textarea>
          <button type="submit">Submit Suggestion 🙏</button>
        </form>
      </section>

      {/* Map Section */}
      <section className="contact-section">
        <h2>📍 Find Us</h2>
        <iframe
          title="Temple Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14634.893179788413!2d85.824!3d23.757!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sHanuman%20Mandir!5e0!3m2!1sen!2sin!4v1639470000000"
          width="100%"
          height="250"
          style={{ border: 0, borderRadius: "10px" }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </section>
    </div>
  );
}

export default Contact;

