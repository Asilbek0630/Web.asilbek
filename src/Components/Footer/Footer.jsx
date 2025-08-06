import React from 'react';
import './Footer.css';
import logo from './images/polar-logo.png';
import facebook from './images/facebook.png';
import twitter from './images/twitter.png';
import instagram from './images/instagram.png';
import linkedin from './images/linkedin.png';
import paypal from './images/paypal.png';
import visa from './images/visa.png';
import mastercard from './images/mastercard.png';

const Footer = () => {
  return (
    <footer className='footer'>
      <div className='container'>
        <div className='footer-wrapper'>
          <div className='footer-column'>
            <div className='footer-logo-box'>
              <img src={logo} alt="Polar logo" className='footer-logo' />
            </div>
            <p className='footer-description'>
              Some food has looked so awful that it's looked like something that the dog's brought home.
            </p>
            <p className='footer-follow'>Follow Us</p>
            <div className='social-icons'>
              <a href="#"><img src={facebook} alt="Facebook" /></a>
              <a href="#"><img src={twitter} alt="Twitter" /></a>
              <a href="#"><img src={instagram} alt="Instagram" /></a>
              <a href="#"><img src={linkedin} alt="Linkedin" /></a>
            </div>
          </div>
          <div className='footer-column'>
            <ul className='footer-links'>
              <li><a href="#">Home</a></li>
              <li><a href="#">Product</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Pricing</a></li>
              <li><a href="#">Testimonials</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>
          <div className='footer-column'>
            <ul className='footer-links'>
              <li><a href="#">Delivery Information</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms & Condition</a></li>
              <li><a href="#">Search Terms</a></li>
              <li><a href="#">Order & Return</a></li>
            </ul>
          </div>
          <div className='footer-column newsletter-column'>
            <h4 className='newsletter-title'>Newsletter</h4>
            <div className='newsletter-form'>
              <input type='email' placeholder='Your Email' className='newsletter-input' />
              <button className='newsletter-button'>Subscribe</button>
            </div>
            <div className='payment-icons'>
              <img src={paypal} alt="PayPal" />
              <img src={visa} alt="Visa" />
              <img src={mastercard} alt="Mastercard" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;