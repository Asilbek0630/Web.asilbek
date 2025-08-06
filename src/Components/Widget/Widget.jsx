import React from 'react';
import './Widget.css';
import iceCreamImage from './images/raspberry-ice-cream.png';
import googlePlay from './images/google-play.png';
import appStore from './images/app-store.png';

const Widget = () => {
  return (
    <div className='widget-section'>
      <div className='container'>
        <div className='widget-wrapper'>
          <div className='widget-phone-mockup'>
            <div className='phone-screen'>
              <div className='phone-header'>
                <div className='phone-menu'></div>
                <div className='phone-cart'></div>
              </div>
              <div className='phone-content'>
                <img src={iceCreamImage} alt="Raspberry ice cream" className='phone-ice-cream-img' />
                <div className='phone-details'>
                  <div className='phone-stars'>
                    <span>★</span><span>★</span><span>★</span><span>★</span><span>☆</span>
                  </div>
                  <h3 className='phone-product-name'>Raspberry ice cream</h3>
                  <p className='phone-subtitle'>with strawberry cream</p>
                  <div className='phone-price-row'>
                    <div className='phone-dots'>
                      <div className='dot active'></div>
                      <div className='dot'></div>
                      <div className='dot'></div>
                    </div>
                    <span className='phone-price'>1,56 $</span>
                  </div>
                  <button className='phone-add-to-bag'>Add to bag</button>
                </div>
              </div>
            </div>
          </div>
          <div className='widget-text-content'>
            <h2 className='widget-title'>Simple Way To Order Your Food</h2>
            <p className='widget-description'>
              Some food has looked so awful that it's looked like something that the dog's brought home, yet after one mouthful I've been left eating my thoughts.
            </p>
            <div className='widget-steps'>
              <div className='widget-step'>
                <p className='step-text'>Select Your Food</p>
              </div>
              <div className='widget-step'>
                <p className='step-text'>Add To Cart</p>
              </div>
              <div className='widget-step'>
                <p className='step-text'>Order Your Food</p>
              </div>
            </div>
            <div className='widget-app-buttons'>
              <a href="#"><img src={googlePlay} alt="Get it on Google Play" /></a>
              <a href="#"><img src={appStore} alt="Download on the App Store" /></a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Widget;