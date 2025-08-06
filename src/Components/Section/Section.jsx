import React from 'react';
import './Section.css';
import freeShippingIcon from './images/free-shipping-icon.png'; 
import quickPackagingIcon from './images/quick-packaging-icon.png';
import moneyBackIcon from './images/money-back-icon.png';
import fastDeliveryIcon from './images/fast-delivery-icon.png';

const Section = () => {
  return (
    <div className='section'>
      <div className='container'>
            <div className="section-container">
          <div className="cards-container"> 
            <div className="card">
              <img src={freeShippingIcon} alt="Free Shipping" />
              <h4>Free Shipping</h4>
              <p>Last Chance! Free shipping on all orders ends today.</p>
              </div>
                <div className="card">
              <img src={quickPackagingIcon} alt="Quick Packaging" />
              <h4>Quick Packaging</h4>
              <p>Last Chance! Free shipping on all orders ends today.</p>
               </div>
                <div className="card">
              <img src={moneyBackIcon} alt="100% Money Back" />
              <h4>100% Money Back</h4>
              <p>Last Chance! Free shipping on all orders ends today.</p>
               </div>
                <div className="card">
              <img src={fastDeliveryIcon} alt="Fast Delivery" />
              <h4>Fast Delivery</h4>
              <p>Last Chance! Free shipping on all orders ends today.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section;