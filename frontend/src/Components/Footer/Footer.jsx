import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'
const Footer = () => {
  return (
    <div className='footer' id='footer'>
        <div className="footer-content">
            <div className="footer-content-left">
                <img src={assets.logo}/>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, sapiente. Voluptatibus porro molestiae ratione in saepe itaque quibusdam vero totam deserunt. Accusantium tempore autem nam, sequi possimus eaque eveniet repellendus.</p>
                <div className="footer-social-icon">
                    <img src={assets.facebook_icon}/>
                    <img src={assets.twitter_icon}/>
                    <img src={assets.linkedin_icon}/>
                </div>
            </div>
            <div className="footer-content-center">
                <h2>COMPANY</h2>
                <ul>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Delivery</li>
                    <li>Privacy Policy</li>
                </ul>
            </div>
            <div className="footer-content-right">
                <h1>GET IN TOUCH</h1>
                <ul>
                    <li>+91 9072589510</li>
                    <li>tomato@gmail.com</li>
                </ul>
            </div>
        </div>
            <hr/>
         <p className="footer-copyright">Copyright 2024 @ Tomato.com - All Right Reserved</p>   
    </div>
  )
}

export default Footer