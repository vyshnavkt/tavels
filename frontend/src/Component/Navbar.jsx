import React from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom';


const Navbar = () => {
  return (
    <div className='navbar'>
      <div className='logo'>
        <img
          src="https://stickypng.com/wp-content/uploads/2023/07/61f7cd9467553f0004c53e76.png"
          className='vy'
          alt=""
        />
      </div>
      <div className='menu'>
         <Link to="/" className='click'>Home</Link>
        <Link to="/about"  className='click'>About</Link>
        <Link to="/gallery"  className='click'>Gallery</Link>
        <Link to="/contact"  className='click'>Contact</Link>
      </div>
      <button className='button'>Sign Up</button>
    </div>
  )
} 
export default Navbar;