import React from 'react';
import './Gallery.css'
import vid1 from '../assets/trips2.mp4'
import vid2 from '../assets/trips3.mp4'
import vid4 from '../assets/trips5.mp4'
import vid5 from '../assets/trips6.mp4'




const Gallery = () => {
  return (
    <div className="gallery">
      <h1>EXPLORE</h1>
      <div className='popular'>
        <img src="https://media.cntraveler.com/photos/598339c9b7a86962e8e27c5d/master/pass/Paris_GettyImages-601763009.jpg" alt="" />
        <img src="https://th.bing.com/th/id/R.56ab5704680b6574c1b3c0a52643d8b5?rik=P8OAzrJEZS%2biuw&riu=http%3a%2f%2fjourneyz.co%2fwp-content%2fuploads%2f2019%2f09%2fGolden-Gate-Bridge.jpg&ehk=WX9eb2rUUjWBLLrsG2MQZLOMk2wtreV%2bT1Qq1tARk4s%3d&risl=&pid=ImgRaw&r=0" alt="" />
        <img src="https://content.skyscnr.com/m/7166d25f62557a49/original/GettyImages-517853287.jpg?resize=1800px:1800px&quality=100" alt="" />
      </div>
<div className="forest">
  <video src={vid1} autoPlay loop muted className="gallery-video" />
  <video src={vid2} autoPlay loop muted className="gallery-video" />
        <img src="https://tse4.mm.bing.net/th/id/OIP.tqug_0n1v308Fnbk-PFc-QHaFc?r=0&w=2925&h=2153&rs=1&pid=ImgDetMain&o=7&rm=3" style={{width:'490px',height:'300px'}} alt="" />

</div>
      <div className="citys">
        <img src="https://th.bing.com/th/id/R.768174491e354e3b9ab6c03804166151?rik=eKmmKyGhwkI04g&riu=http%3a%2f%2f1.bp.blogspot.com%2f-JCEGY9LF0AM%2fThVORn9fcGI%2fAAAAAAAAABE%2f419KEKsGHAk%2fs1600%2frio_wideweb__430x336.jpg&ehk=mDzwSLtuy%2fZGvur2G5bbTBgcNmVoLxT6JZZDwiEsip4%3d&risl=&pid=ImgRaw&r=0&sres=1&sresct=1" alt="" />
        <img src="https://s3.amazonaws.com/iexplore_web/images/assets/000/007/258/original/7299903072_6957d514f9_k.jpg?1444685102" alt="" />
        <img src="https://img.jagranjosh.com/images/2021/October/19102021/pisa.png" alt="" />
      </div>
      <div className='videos'>
     {/* <video src={vid3} autoPlay loop muted className="gallery-video" /> */}
  <video src={vid4} autoPlay loop muted className="gallery-video" />
  <img src="https://tse4.mm.bing.net/th/id/OIP.XvR44eLOt50SiUTAwkb0FQHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"  alt="" />
  <video src={vid5} autoPlay loop muted className="gallery-video" />

      </div>
      </div>
     
  
  );
};

export default Gallery;