import React from "react";
import "./Contact.css";
import emailIcon from "../../images/mail_icon.svg";
import phoneIcon from "../../images/call_icon.svg";
import locationIcon from "../../images/location_icon.svg";

const Contact = () => {
  //Kopiran kod sa Web3forms sajta
  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "5abf4d3a-832f-4274-8eb4-8c43ba7c0e66");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: json,
    }).then((res) => res.json());

    if (res.success) {
      alert(res.message);
    }
  };

  return (
    <div id="contact" className="contact">
      <div className="contact-title">
        <h1>Get in touch</h1>
      </div>

      <div className="contact-section">
        <div className="contact-left">
          <h1>Let's talk</h1>
          <p>
            I'm currently avaliable to take on new projects, so feel free to
            send me a message about anything that you want me to work on. You
            can contact anytime.
          </p>
          <div className="contact-details">
            <div className="contact-detail">
              <img src={emailIcon} alt="email icon" />
              <p>edidjelmo33@gmail.com</p>
            </div>
            <div className="contact-detail">
              <img src={phoneIcon} alt="phone icon" />
              <p>+387 62 526 767</p>
            </div>
            <div className="contact-detail">
              <img src={locationIcon} alt="location icon" />
              <p>Jablanica, Bosnia and Herzegovina</p>
            </div>
          </div>
        </div>

        <form onSubmit={onSubmit} className="contact-right">
          <label htmlFor="name">Your Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your name"
            required
          />
          <label htmlFor="email">Your Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            required
          />
          <label htmlFor="message">Write your message here:</label>
          <textarea
            id="message"
            name="message"
            rows="8"
            placeholder="Enter your message"
            required
          ></textarea>
          <button type="submit">Submit now</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
