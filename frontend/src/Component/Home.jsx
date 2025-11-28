import React from 'react'
import './Home.css'
import video from '../assets/trips.mp4'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className='home'>
          <video autoPlay loop muted className="background-video">
        <source src={video} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
        <h1>Unlock Your Travel Dreams <br></br>With Us!</h1>
        <p>A Journey of a thousand miles begins with a single step</p>
        <div className='home2'>
          <Link to='/places' className='li'>Places</Link>
          <Link to='/recent-trips' className='li'>Recent Trips</Link>
          <Link to='/booking' className='li'>Booking</Link>
          <Link to='/packages' className='li'>Packages</Link>



        </div>
          </div>
         
        
           
            
  )
}

export default Home