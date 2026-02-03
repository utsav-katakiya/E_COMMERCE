import React, { useState } from 'react'
import './Navbar.css'
import logo from '../Assets/logo.png'
import cart_icon from '../Assets/cart_icon.png'
import { Link } from 'react-router-dom'

const Navbar = () => {

       const[menu,setMenu]= useState("Shop")

  return (
    <div className='Navbar'>
        <div className="Nav-logo">
            <img src={logo} alt=''/>
            <p>bazzari</p>
        </div>
        <ul className="Nav-menu">
            <li onClick={() =>{setMenu("Shop")}}><Link style={{textDecoration:'none'}} to='/' >Shop</Link>{menu==="Shop"?<hr/>:<></>}</li>
            <li onClick={() =>{setMenu("Mens")}}><Link style={{textDecoration:'none'}} to='/Mens' >Men</Link>{menu==="Mens"?<hr/>:<></>}</li>
            <li onClick={() =>{setMenu("Womens")}}><Link style={{textDecoration:'none'}} to='/Womens' >Women</Link>{menu==="Womens"?<hr/>:<></>}</li>
            <li onClick={() =>{setMenu("Kids")}}><Link style={{textDecoration:'none'}} to='/Kids' >Kids</Link>{menu==="Kids"?<hr/>:<></>}</li>
        </ul>
        <div className="Nav-login-cart">
            <Link to='/Login'><button>Login</button></Link>
            <Link to='/Cart'><img src={cart_icon} alt="" /></Link>
            <div className="Nav-cart-count">0</div>
        </div>

    </div>
  )
}

export default Navbar