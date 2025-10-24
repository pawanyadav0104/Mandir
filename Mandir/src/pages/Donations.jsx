import React, { useState } from "react";
// import "./Donations.css";

function Donations() {
  const [donation, setDonation] = useState({ name: "", amount: "", purpose: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setDonation({ ...donation, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // later: connect to backend / google sheet
  };

  return (
    <div className="donations-page">
      <h1 className="donations-title">🙏 Donate to Shri Hanuman Mandir 🙏</h1>
      <p className="donations-subtitle">
        Your generous contribution helps us in temple maintenance, organizing festivals,
        and serving devotees with prasad and seva.
      </p>

      {/* QR Section */}
      <div className="donation-qr">
        <img src="/donation-qr.png" alt="QR Code for Donations" />
        <p>📷 Scan this QR to donate directly via UPI</p>
      </div>

      {/* Donation Form */}
      <form className="donation-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Full Name"
          value={donation.name}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="amount"
          placeholder="Donation Amount (₹)"
          value={donation.amount}
          onChange={handleChange}
          required
        />
        <select name="purpose" value={donation.purpose} onChange={handleChange} required>
          <option value="">Select Purpose</option>
          <option value="Temple Maintenance">Temple Maintenance</option>
          <option value="Festival Seva">Festival Seva</option>
          <option value="Prasad Seva">Prasad Seva</option>
          <option value="Gau Seva">Gau Seva</option>
        </select>
        <button type="submit">Donate Now 🙏</button>
      </form>

      {/* Thank You Message */}
      {submitted && (
        <div className="thankyou-message">
          <h2>✨ Thank You, {donation.name}! ✨</h2>
          <p>Your donation of ₹{donation.amount} for {donation.purpose} has been received.</p>
          <p>May Hanuman Ji bless you and your family 🙏</p>
        </div>
      )}
    </div>
  );
}

export default Donations;
