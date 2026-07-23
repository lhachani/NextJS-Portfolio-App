import Layout from "../components/Layout";
import { useState } from "react";
import styles from "../styles/Contact.module.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    alert("Thank you for your message! I will get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <Layout>
      <div className="container">
        <div className={styles.contact}>
          <h1 className={styles.title}>Get In Touch</h1>
          <div className={styles.content}>
            <div className={styles.info}>
              <h2>Let's Connect</h2>
              <p>
                I'm always interested in hearing about new opportunities, collaborations, or just a friendly chat. Feel
                free to reach out!
              </p>
              <div className={styles.details}>
                <div className={styles.detail}>
                  <span className={styles.label}>Email</span>
                  <p>john.doe@email.com</p>
                </div>
                <div className={styles.detail}>
                  <span className={styles.label}>Location</span>
                  <p>San Francisco, CA</p>
                </div>
                <div className={styles.detail}>
                  <span className={styles.label}>Social</span>
                  <div className={styles.socialLinks}>
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      GitHub
                    </a>
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      LinkedIn
                    </a>
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      Twitter
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell me about your project..."
                  rows={6}
                />
              </div>
              <button type="submit" className={styles.submitBtn}>
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
}
