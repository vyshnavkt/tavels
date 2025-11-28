import React from 'react'
import './Footer.css'
import imge from '../assets/fb.png'
import img from '../assets/instagram.png'
import image from '../assets/twitter.png'


const Footer = () => {
  return (
    <div className='footer' data-aos='fade-up'>
        <div className='icon' data-aos='fade-up'>
            <img src="https://stickypng.com/wp-content/uploads/2023/07/61f7cd9467553f0004c53e76.png" className='vy' alt="" />
             <div className='icons'>
             <img src={imge} alt="" />
             <img src={image} alt="" />
             <img src={img} alt="" />
             </div>
        </div>
        <div className='info' data-aos='fade-up'>
          <h1>Information</h1>
          <p> Home</p>
          <p>Explore</p>
          <p>Travel</p>
          <p>Blog</p>
        </div>
        <div className='help' data-aos='fade-up'>
          <h1>Helpfull Links</h1>
          <p>Destination</p>
          <p>Support</p>
          <p>Travel&Condition</p>
          <p>Privacy</p>
        </div>
        <div className='cont' data-aos='fade-up'>
          <h1>Contact Details</h1>
          <p>9072366016</p>
          <p>vyshnavkt802@gmail.com</p>
        </div>
    </div>
  )
}

export default Footer