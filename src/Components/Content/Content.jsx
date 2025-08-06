import React from 'react';
import './Content.css';
import muzqaymoq1 from './images/muzqaymoq1.png';
import muzqaymoq2 from './images/muzqaymoq2.png';
import muzqaymoq3 from './images/muzqaymoq3.png';
import muzqaymoq4 from './images/muzqaymoq4.png';
import adele from './images/adele.png';
import user1 from './images/user1.png';
import user2 from './images/user2.png';
const Content = () => {
  return (
    <div className="content">
      <div className="container">
        <h2 className="content-title">Our Product</h2>
        <nav className="content-nav">
          <a href="#" className="content-nav-item active">ICE CREAM</a>
          <a href="#" className="content-nav-item">CAYENNE CHOCOLATE</a>
          <a href="#" className="content-nav-item">CAKE BATTER</a>
          <a href="#" className="content-nav-item">CANDY CANE</a>
          <a href="#" className="content-nav-item">PLATTERS</a>
          <a href="#" className="content-nav-item">DESSERT</a>
        </nav>

        <div className="content-list">
          <div className="content-row">
            <div className="content-image-box">
              <img src={muzqaymoq1} alt="Brown bread ice cream" className="content-image" />
            </div>
            <div className="content-details-box">
              <h3 className="content-name">Brown bread</h3>
              <p className="content-description">
                Bon Au Pain is a pioneer in the healthy fast food scene. Bon Au Pain is a pioneer in the healthy fast food scene.
              </p>
              <div className="content-price">
                <span className="content-current-price">$19.55</span>
                <span className="content-old-price">$22.55</span>
              </div>
              <button className="content-buy-button">Buy Now</button>
            </div>
          </div>

          <div className="content-row reverse">
            <div className="content-image-box">
              <img src={muzqaymoq2} alt="Cayenne chocolate ice cream" className="content-image" />
            </div>
            <div className="content-details-box">
              <h3 className="content-name">Cayenne chocolate</h3>
              <p className="content-description">
                Bon Au Pain is a pioneer in the healthy fast food scene. Bon Au Pain is a pioneer in the healthy fast food scene.
              </p>
              <div className="content-price">
                <span className="content-current-price">$19.55</span>
                <span className="content-old-price">$22.55</span>
              </div>
              <button className="content-buy-button">Buy Now</button>
            </div>
          </div>

          <div className="content-row">
            <div className="content-image-box">
              <img src={muzqaymoq3} alt="Sweet corn ice cream" className="content-image" />
            </div>
            <div className="content-details-box">
              <h3 className="content-name">Sweet corn</h3>
              <p className="content-description">
                Bon Au Pain is a pioneer in the healthy fast food scene. Bon Au Pain is a pioneer in the healthy fast food scene.
              </p>
              <div className="content-price">
                <span className="content-current-price">$19.55</span>
                <span className="content-old-price">$22.55</span>
              </div>
              <button className="content-buy-button">Buy Now</button>
            </div>
          </div>
        </div>

        <div className="content-testimonial-section">
          <div className="content-testimonial-box">
            <div className="content-testimonial-header">
              <img src={adele} alt="Adele A. Mcneill" className="content-user-avatar" />
              <div>
                <h4 className="content-user-name">Adele A. Mcneill</h4>
                <p className="content-user-title">AMERİCAN</p>
              </div>
            </div>
            <blockquote className="content-testimonial-quote">
              Thanks a lot for the prompt service. Really appreciate. Excellent taste is Every Bite Add a joy of best Taste. Foodie Moments.
            </blockquote>
            <div className="content-testimonial-nav">
              <span className="content-nav-arrow left-arrow">&lt;</span>
              <img src={adele} alt="" className="content-nav-avatar" />
              <img src={user1} alt="" className="content-nav-avatar active" />
              <img src={user2} alt="" className="content-nav-avatar" />
              <span className="content-nav-arrow right-arrow">&gt;</span>
            </div>
          </div>
          <div className="content-testimonial-image-box">
            <img src={muzqaymoq4} alt="Assorted ice cream scoops" className="content-testimonial-image" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Content;