import React from 'react';
import './Subtitle.css';
import muzqaymoq from './images/muzqaymoq.png'; // Rasmni import qilish

const Subtitle = () => {
  return (
    <div className='subtitle'>
      <div className='container'>
        <div className='subtitle-container'>
          <div className='subtitle-box'>
            <h1 className='subtitle-name-h1'>Brown Sugar<br />Oatmea</h1>
            <p className='subtitle-text'>
              Together with McDonald's, Burger King has grown to become synonymous with burgers in the US.
              Together with McDonald's, Burger King has grown to become synonymous.
            </p>
            <a className='subtitle-link' href="#">See Details</a>
          </div>
          <img className='subtitle-img' src={muzqaymoq} alt="Three scoops of ice cream in a waffle cone" />
        </div>
      </div>
    </div>
  );
};

export default Subtitle;