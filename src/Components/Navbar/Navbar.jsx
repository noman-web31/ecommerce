import React from 'react'
import './Navbar.css'
import logo from '../Assets/logo.png'
import cart_icon from '../Assets/cart_icon.png'

export default function Navbar() {
    return (
        <div className='navbar'>

            <div className="nav-logo">
           
            <img src={logo} alt="logo" />
            <p>Shopper</p>
            </div>

            <ul className="nav-menu">
                <li>Shop</li>
                <li>Men</li>
                <li>Women</li>
                <li>Kid</li>
            </ul>

            <div className="nav-login-cart">
                <button type="button">Login</button>
                <img src={cart_icon} alt="cart" />
            </div>


        </div>
    )
}
