import React from 'react'
import "./Header.css"
import Logo from "../Header/images/logo.png"
const Header = () => {
  return (
    <div className='header'>
        <div className="container">
             <div className='header-container'>
                 <a href="#"><img src={Logo} alt="" /></a>
                 <ul className='header-list'>
                     <li className='header-item'><a className='header-link' href="#">Home</a></li>
                     <li className='header-item'><a className='header-link' href="#">Product</a></li>
                     <li className='header-item'><a className='header-link' href="#">Pricing</a></li>
                     <li className='header-item'><a className='header-link' href="#">Testimonials</a></li>
                     <li className='header-item'><a className='header-link' href="#">Contact Us</a></li>
                     <li className='header-item-name'><button className='header-button'>Buy Now</button></li>
                 </ul>
            </div>
        </div>
    </div>
    
    
  )
}

export default Header