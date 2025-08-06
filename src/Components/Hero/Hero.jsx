import React from 'react'
import "./Hero.css"
import muzqaymoq from "../Hero/images/muzqaymoq.png"

const Hero = () => {
  return (
    <div className='hero'>
        <div className='container'>
            <div className='hero-container'>
                 <div className='hero-box'>
                   <p className='hero-name'>Sweet fun, full of milk.</p>
                    <h1 className='hero-name-h1'>Feel inside cold with our delicious <span className='hero-span'>ice-cream.</span></h1>
                    <p className='hero-text'>Some food has looked so awful that it's looked like something that the dog's brought home, yet after one mouthful I've been left eating my thoughts, my words.</p>
                    <a className='hero-link' href="#">Buy Now</a>
                 </div>
                 <img className='hero-img' src={muzqaymoq} alt="" />
            </div>
        </div>
    </div>
  )
}

export default Hero