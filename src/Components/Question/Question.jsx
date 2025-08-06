import React from 'react';
import './Question.css';

const Question = () => {
  return (
    <div className='question-section'>
      <div className='container'>
        <div className='question-content'>
          <h2 className='question-title'>Have Question in Mind?</h2>
          <h3 className='question-subtitle'>Let us help you</h3>
          <div className='question-form'>
            <input 
              type='text' 
              className='question-input' 
              placeholder='Enter your question' 
            />
            <button className='question-button'>Send</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Question;