import React, { useState } from "react";
import "./Contact.css";
import axios from "axios"; // ✅ fixed: import axios
import video from "../assets/trips.mp4";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});

  // Validation
  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validate()) {
      try {
        const response = await axios.post(
          "http://127.0.0.1:8000/submit_contact/",
          formData,
          {
            headers: { "Content-Type": "application/json" },
          }
        );

        if (response.status === 201) {
          alert("Message sent successfully!");
          setFormData({ name: "", email: "", message: "" });
        } else {
          alert("Failed to send message.");
        }
      } catch (error) {
        console.error("Error:", error);
        alert("An error occurred while sending your message.");
      }
    }
  };

  return (
    <div>
      <div className="contact" data-aos="zoom-in">
        <h1>Contact Us</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe nisi eum
          perspiciatis consequatur iusto rem totam nulla corrupti distinctio...
        </p>
      </div>

      <div className="box" data-aos="fade-up">
        <div className="adress" data-aos="fade-up">
          <div className="same" data-aos="fade-up">
            <img
              src="https://png.pngtree.com/png-clipart/20230414/original/pngtree-location-icon-png-image_9056501.png"
              style={{ width: "50px" }}
              alt=""
            />
            <h1>Address<br />M.G Road, KOCHI</h1>
          </div>

          <div className="same" data-aos="fade-up">
            <img
              src="https://cdn-icons-png.freepik.com/512/11553/11553633.png"
              style={{ width: "50px" }}
              alt=""
            />
            <h1>Phone<br />9072366016</h1>
          </div>

          <div className="same" data-aos="fade-up">
            <img
              src="https://e7.pngegg.com/pngimages/171/698/png-clipart-html-email-mobile-phones-sms-email-miscellaneous-angle.png"
              style={{ width: "50px" }}
              alt=""
            />
            <h1>Email<br />vyshnavkt802@gmail.com</h1>
          </div>
        </div>

        <form className="form" onSubmit={handleSubmit} data-aos="fade-up">
          <h2>Contact Us</h2>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <p className="error">{errors.name}</p>}

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <p className="error">{errors.email}</p>}

          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
          />
          {errors.message && <p className="error">{errors.message}</p>}

          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
