
import React, { useState } from 'react';
import "./styles/Contact.css";

const Contact = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      access_key: "431fbadc-addb-4f00-bafb-b316929d42f3",
      name: formData.name,
      email: formData.email,
      message: formData.message
    };

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    if (result.success) {
      alert("Message Sent Successfully!");
      setFormData({
        name: "",
        email: "",
        message: ""
      });
    }
  };

  return (
   <section className='contact' id='contact'>
    <div className='contact-overlay'>
      <h2>
        Contact <span>IronPulse Fitness</span>
      </h2>

      <p>Have questions or want to join? Let's get in touch!</p>

      <form className="contact-form" onSubmit={handleSubmit}>

        <div className='input-group'>

          <input
            type="text"
            name="name"
            placeholder='Your Name'
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder='Your Email'
            value={formData.email}
            onChange={handleChange}
            required
          />

        </div>

        <textarea
          name="message"
          placeholder='Your Message'
          value={formData.message}
          onChange={handleChange}
          required
        ></textarea>

        <button className='contact-btn' type="submit">
          Send Message
        </button>

      </form>
    </div>
   </section>
  )
}

export default Contact;
 