import React from 'react'
import './About.css'
const About = () => {
  return (
    <div className='main' >
      <h1>About us</h1>
    <div className='About1' data-aos='zoom-in'>
      <div className='about2' data-aos='zoom-in'>
        <h1>Welcome To Our Website</h1>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Adipisci consequatur est perferendis unde repellendus beatae incidunt facilis dolores et ducimus ad iusto non, neque voluptate deserunt laudantium ea sint corrupti architecto dolore dolorem, ab suscipit tempora! Omnis, quas perferendis dolorum atque, minus minima ratione veniam odio molestiae pariatur consequatur eos!</p>
      <button>Learn more</button>
      </div>
      <div className='about2'>
        <img src="https://wallpapercave.com/wp/wp8656107.jpg" alt="" />
      </div>
    </div>
    <div className='since'data-aos='fade-left'>
            <div className='sinces'><h1 style={{color:'black'}}>10</h1>
                <p style={{color:'black'}}>World Experience</p>
            </div>
            <hr />
              <div className='sinces'><h1 style={{color:'black'}}>2K+</h1>
                <p style={{color:'black'}}>Fine Destination</p>
            </div>
            <hr />
              <div className='sinces'><h1 style={{color:'black'}}>10K+</h1>
                <p style={{color:'black'}}>Customer Reviews</p>
            </div>
        </div>
            </div>
            
    // </div>
  )
}

export default About