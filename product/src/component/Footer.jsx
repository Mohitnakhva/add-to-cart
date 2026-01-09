import React from 'react';
import './Footer.css';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2><i className="fa-solid fa-shirt"></i> TrendyStore</h2>
          <p>Your one-stop shop for trendy styles & accessories.</p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/ContactUs">Contact</Link></li>
            <li><Link to="/Aboutus">About Us</Link></li>
            <li><Link to="/Database">Database</Link></li>
            <li><Link to="/Login">Login</Link></li>
          </ul>
        </div>

        <div className="footer-socials">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-x-twitter"></i></a>
            <a href="#"><i className="fab fa-linkedin-in"></i></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} TrendyStore. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
