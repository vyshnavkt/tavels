import React, { useState } from 'react';
import './Booking.css';
import video from '../assets/trips2.mp4'

const BookingForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    destination: '',
    date: '',
    people: 1
  });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Booking confirmed for ${formData.name} to ${formData.destination} on ${formData.date}`);
    // Here you can also send the formData to your backend/server.
  };

  return (
    
    <form className="booking-form" onSubmit={handleSubmit} data-aos='fade-right'>
        <video autoPlay loop muted className="background-video2">
              <source src={video} type="video/mp4" />
              Your browser does not support the video tag.
      <h2>Book Your Trip</h2>
      </video>
      <input name="name" placeholder="Your Name" onChange={handleChange} required />
      <input name="email" placeholder="Email" type="email" onChange={handleChange} required />
      <input name="destination" placeholder="Destination" onChange={handleChange} required />
      <input name="date" type="date" onChange={handleChange} required />
      <input name="people" placeholder='Adults' type="number" min="1" onChange={handleChange} value={formData.people} />
      <button type="submit">Book Now</button>
    </form>
  );
};

export default BookingForm;