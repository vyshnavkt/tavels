import React from 'react'
import './Rcenttrips.css'

const Recenttrips = () => {
  return (
    <div className='recent' data-aos='zoom-in'>

        <h1>Recent Trips</h1>
        <div className='recent-column'  data-aos='zoom-in'>
            <div className='trips' data-aos='zoom-in'>
                <img src="https://d1bv4heaa2n05k.cloudfront.net/user-images/1471592172446/shutterstock-1220857_main_1471592177732.jpeg" className='pic' alt="" />
                <h3>Trips In Malaysia</h3>
                <p style={{fontSize:'15px'}}>Lorem ipsum dolor sit amet, consectetur adipisicing elit Lorem ipsum dolor sit amet consectetur, adipisicing elit. Qui hic repellat, laborum accusamus eum atque ipsa corporis, expedita harum eaque possimus magni natus vel ab maxime nemo quam, unde minus?</p>
                <p>⭐⭐⭐⭐☆</p>
           
            </div>
             <div className='trips' data-aos='zoom-in'>
                <img src='https://th.bing.com/th/id/R.4e312752589af6f4da3d6cf28e2f9775?rik=6XvqwkBl8ue5ew&riu=http%3a%2f%2fphotos.wikimapia.org%2fp%2f00%2f03%2f67%2f44%2f20_full.jpg&ehk=tZ93i9NWQQUrD9mGvJIMN0tkrsdq1m1xzNI%2bJhdcGys%3d&risl=&pid=ImgRaw&r=0'  className='pic' alt="" />
                <h3>Trips In France </h3>
                <p style={{fontSize:'15px'}}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aperiam, consequuntur?Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi eum provident similique a exercitationem ratione quaerat est veritatis maiores vel nisi voluptatem eos, ex quis inventore at doloribus iure laborum!</p>
                <p>⭐⭐⭐⭐⭐</p>
           
            </div>
             <div className='trips' data-aos='zoom-in'>
                <img src="https://www.tusktravel.com/blog/wp-content/uploads/2020/08/indonesia-tour.jpg" className='pic' alt="" />
                <h3>Trips In Indonesia</h3>
                <p style={{fontSize:'15px'}}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aperiam, consequuntur?Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sed sunt dolorum culpa beatae eligendi illum maiores laboriosam non, minus quo assumenda corporis labore dignissimos deserunt praesentium voluptatum ab aliquam facilis!</p>
                <p>⭐⭐⭐⭐⭐</p>
           
            </div>
        </div>
        <div className='customer' data-aos='zoom-in'>
            <div className='content' data-aos='zoom-in'>
            <h1>Real Travel History From Our <br></br>  Beloved Clients</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste accusamus magni expedita qui, maxime consequatur rerum sequi natus magnam beatae, laborum neque repellat quo vel, odio animi. Iure magni numquam et nobis minima atque optio consectetur tenetur. Quae natus blanditiis consequuntur, exercitationem nulla quis nesciunt delectus rerum quos nemo voluptatum!</p>
            <p style={{marginTop:"10px"}}>⭐⭐⭐⭐⭐</p>
            <div className='person' data-aos='zoom-in'>
                <img src="https://th.bing.com/th/id/OIP.yRRgyQlDHIGcuW_bzvs_WAHaE8?r=0&w=900&h=600&rs=1&pid=ImgDetMain&cb=idpwebp2&o=7&rm=3"className='persons' alt="" data-aos='zoom-in'/>
                <img src="https://th.bing.com/th/id/OIP.sy1cVotgd0qJkexgn0xx4gHaJN?r=0&rs=1&pid=ImgDetMain&cb=idpwebp2&o=7&rm=3"className='persons' alt="" data-aos='zoom-in' />
                <img src="https://th.bing.com/th/id/R.c4b67e26a202ec87cf7acfa249b6209e?rik=64wy1gnE%2b74xCw&riu=http%3a%2f%2fcdn.images.express.co.uk%2fimg%2fdynamic%2f106%2f590x%2fsecondary%2fPrincess-Diana-death-anniversary-car-crash-premonition-princess-of-wales-1023055.jpg&ehk=1uOEmxlwXu%2fEgTaiesNUbtf%2fccSHurycf5mq0tFgTrQ%3d&risl=&pid=ImgRaw&r=0"className='persons' alt=""data-aos='zoom-in' />


            </div>
            </div>
            <img src="https://images.pexels.com/photos/3534040/pexels-photo-3534040.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500" style={{borderRadius:'5px'}} alt="" />
            
        </div>
       
    </div>
  )
}

export default Recenttrips