import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Sparkles, CheckCircle, AlertCircle } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  
  const [formStatus, setFormStatus] = useState({
    submitted: false,
    success: false,
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setFormStatus({
        submitted: true,
        success: true,
        message: 'Thank you for your message! We will get back to you within 24 hours.'
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      setIsSubmitting(false);
      
      // Reset form status after 5 seconds
      setTimeout(() => {
        setFormStatus({
          submitted: false,
          success: false,
          message: ''
        });
      }, 5000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: <MapPin size={24} />,
      title: 'Visit Us',
      details: ['123 Fifth Avenue', 'New York, NY 10001', 'United States'],
      color: '#C6A43F'
    },
    {
      icon: <Phone size={24} />,
      title: 'Call Us',
      details: ['+1 (888) 123-4567', '+1 (888) 765-4321'],
      color: '#C6A43F'
    },
    {
      icon: <Mail size={24} />,
      title: 'Email Us',
      details: ['hello@scentoraluxe.com', 'support@scentoraluxe.com'],
      color: '#C6A43F'
    },
    {
      icon: <Clock size={24} />,
      title: 'Business Hours',
      details: ['Monday - Friday: 9am - 6pm EST', 'Saturday: 10am - 4pm EST', 'Sunday: Closed'],
      color: '#C6A43F'
    }
  ];

  const faqs = [
    {
      question: 'How long does shipping take?',
      answer: 'Domestic orders typically arrive within 3-5 business days. International orders may take 7-14 business days depending on location.'
    },
    {
      question: 'Do you offer international shipping?',
      answer: 'Yes, we ship to over 50 countries worldwide. Shipping costs and delivery times vary by destination.'
    },
    {
      question: 'What is your return policy?',
      answer: 'We offer a 30-day return policy for unused and unopened products in their original packaging.'
    },
    {
      question: 'Are your products cruelty-free?',
      answer: 'Yes, all Scentora Luxe products are 100% cruelty-free and never tested on animals.'
    }
  ];

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <div className="contact-hero">
        <div className="contact-hero-overlay"></div>
        <div className="contact-hero-content">
          <span className="contact-hero-badge">
            <Sparkles size={16} style={{ display: 'inline', marginRight: '8px' }} />
            Get In Touch
          </span>
          <h1 className="contact-hero-title">
            We'd Love to<br />
            <span className="hero-highlight">Hear From You</span>
          </h1>
          <p className="contact-hero-subtitle">
            Have questions about our fragrances, need assistance with an order,<br />
            or just want to say hello? Our team is here to help.
          </p>
        </div>
      </div>

      {/* Contact Info Cards */}
      <div className="contact-info-section">
        <div className="container">
          <div className="contact-info-grid">
            {contactInfo.map((info, index) => (
              <div key={index} className="contact-info-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="contact-info-icon" style={{ backgroundColor: `${info.color}15`, color: info.color }}>
                  {info.icon}
                </div>
                <h3>{info.title}</h3>
                {info.details.map((detail, idx) => (
                  <p key={idx}>{detail}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Form & Map Section */}
      <div className="contact-form-section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Form */}
            <div className="contact-form-wrapper">
              <div className="form-header">
                <span className="form-badge">Send us a message</span>
                <h2>Let's Start a Conversation</h2>
                <p>Fill out the form below and we'll get back to you as soon as possible.</p>
              </div>

              {formStatus.submitted && formStatus.success && (
                <div className="form-success">
                  <CheckCircle size={20} />
                  <span>{formStatus.message}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="+1 (888) 123-4567"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="subject">Subject *</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      placeholder="Order Inquiry, Product Question, etc."
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="6"
                    placeholder="Tell us how we can help you..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="submit-btn" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>Sending...</>
                  ) : (
                    <>
                      Send Message <Send size={16} style={{ marginLeft: '8px' }} />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Map & Store Info */}
            <div className="contact-map-wrapper">
              <div className="map-container">
                <iframe
                  title="Store Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.00369368400567!3d40.71312937933058!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a316bb1c4a5%3A0xb89d1fe6bc499443!2sDowntown%20Conference%20Center!5e0!3m2!1sen!2sus!4v1644262071786!5m2!1sen!2sus"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
              </div>
              
              <div className="store-info">
                <h3>Visit Our Flagship Store</h3>
                <p>Experience our full collection in person at our New York boutique.</p>
                <div className="store-details">
                  <div className="store-detail">
                    <MapPin size={16} />
                    <span>123 Fifth Avenue, New York, NY 10001</span>
                  </div>
                  <div className="store-detail">
                    <Phone size={16} />
                    <span>+1 (888) 123-4567</span>
                  </div>
                  <div className="store-detail">
                    <Clock size={16} />
                    <span>Mon-Sat: 10am - 7pm | Sun: 12pm - 5pm</span>
                  </div>
                </div>
                <button className="directions-btn" onClick={() => window.open('https://maps.google.com', '_blank')}>
                  Get Directions →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="faq-section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">FAQ</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-description">
              Find quick answers to common questions about our products and services
            </p>
          </div>

          <div className="faq-grid">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-card">
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter CTA */}
      <div className="newsletter-cta">
        <div className="container">
          <div className="newsletter-cta-content">
            <h3>Stay Updated with Exclusive Offers</h3>
            <p>Subscribe to our newsletter and get 10% off your first order</p>
            <form className="newsletter-cta-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Enter your email address" />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;