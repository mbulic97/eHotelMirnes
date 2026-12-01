import React, { useState } from "react";
import {NavLink, useNavigate} from "react-router-dom";
import './NavBar.css'
import ApiService from '../../service/ApiService'
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar(){
    const isAuthenticated = ApiService.isAuthenticated();
    const navigate = useNavigate();
    const isUser = ApiService.isUser();
    const isAdmin = ApiService.isAdmin();

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const closeMenu = () => {
        setIsMenuOpen(false);
    }
    const handleLogout = () =>{
        const isLogout = window.confirm('Are you sure you want to logout this user?');
        if(isLogout){
            ApiService.logout()
            closeMenu();
            navigate('/home');
        }
    };
    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <NavLink to="/home" onClick={closeMenu}>eHotelMirnes</NavLink>
            </div>

        <button
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <FaTimes/> : <FaBars />}
        </button>
            <ul className={`navbar-ul ${isMenuOpen ? "show" : ""}`}>
                <li><NavLink to="/home" onClick={closeMenu} className={({isActive}) => isActive ? "active" : ""}>Home</NavLink></li>
                <li><NavLink to="/rooms" onClick={closeMenu} className={({isActive}) => isActive ? "active" : ""}>Rooms</NavLink></li>
                {(isUser && <li><NavLink to="/find-booking" onClick={closeMenu} className={({isActive}) => isActive ? "active" : ""}>My Bookings</NavLink></li>)}
                {(isAdmin && <li><NavLink to="/manage-bookings" onClick={closeMenu} className={({isActive}) => isActive ? "active" : ""}>Bookings</NavLink></li>)}

                {(isUser || isAdmin) && (<li><NavLink to="/profile" onClick={closeMenu} className={({isActive}) => isActive ? "active" : ""}>Profile</NavLink></li>)}
                {isAdmin && <li><NavLink to="/admin" onClick={closeMenu} className={({isActive}) => isActive ? "active" : ""}>Admin</NavLink></li>}
                {!isAuthenticated && <li><NavLink to="/login" onClick={closeMenu} className={({isActive}) => isActive ? "active" : ""}>Login</NavLink></li>}
                {!isAuthenticated && <li><NavLink to="/register" onClick={closeMenu} className={({isActive}) => isActive ? "active" : ""}>Register</NavLink></li>}
                
                {isAuthenticated && <li className="logout" onClick={handleLogout} >Logout</li>}
            </ul>
        </nav>
    )
}

export default Navbar;