import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import './header.css'

const Header = () => {
    return (
        <div>
            <h1>this is the header</h1>

            <nav>
                {/* <a href="/">Home</a>
                <a href="mobile">Mobile</a>
                <a href="laptop">Laptop</a>
                <a href=""></a> */}


                <NavLink to="/">Home</NavLink>
                <NavLink to="/mobile">Mobile</NavLink>
                <NavLink to="/laptop">Laptop</NavLink>
                <NavLink to="/user">User</NavLink>
                <NavLink to="/user2">User2</NavLink>
                <NavLink to="/posts">Post</NavLink>
            </nav>
        </div>
    );
};

export default Header;