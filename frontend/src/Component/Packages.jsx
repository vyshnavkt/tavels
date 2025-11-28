import React from 'react'
import './Packages.css'

const Packages = () => {

  return (
    
    <div className='pack' data-aos='zoom-in'>
        <h1>NEW PACKAGES</h1>
        <div className='packages' data-aos='zoom-in'>
            <div className='package'>
                <img src="https://a.cdn-hotels.com/gdcs/production112/d1899/d77bcff2-a859-4785-bdb1-3b15a0887607.jpg"  alt="" />
                <h3>📍Amsterdam</h3>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis, dolores!</p>
                <p>⭐⭐⭐⭐⭐</p>
                <p>$120.00 <del>$150.00</del></p>
            </div>
            <div className='package' data-aos='zoom-in'>
                 <img src="https://cdn.audleytravel.com/4070/2909/79/1342527-vineyards-douro-valley.jpg" alt="" />
                <h3>📍Duoro Valley</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Unde, tenetur!</p>
                <p>⭐⭐⭐⭐☆</p>
                <p>$90.00 <del>$120.00</del></p>
            </div>
            <div className='package' data-aos='zoom-in'>
                <img src="https://www.hawaiitours.com/wp-content/uploads/2019/05/Kauai-North-Shore-Aerial-Helicopter-Kauai.jpg"  alt="" />
                <h3>📍Hawali</h3>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae, explicabo?</p>
                <p>⭐⭐⭐⭐☆</p>
                <p>$200.00 <del>$200.00</del></p>
            </div>
            <div className='package' data-aos='zoom-in'>
                <img src="https://th.bing.com/th/id/OIP.F5xUIqFXvDOaPVm2ddJ7kwHaFj?r=0&w=1024&h=768&rs=1&pid=ImgDetMain&cb=idpwebp2&o=7&rm=3" style={{width:'300px',height:'250px',borderRadius:'5px'}} alt="" />
                <h3>📍Khajuraho Temble</h3>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore, perferendis.</p>
                <p>⭐⭐⭐⭐⭐</p>
                <p>$170 <del>$200.00</del></p>
            </div>

        </div>
    </div>
  )
}

export default Packages