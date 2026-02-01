import React, { useState } from 'react'
import '../css/Header.css'
import '../assets/logo.jpg'
import { CiShoppingBasket } from "react-icons/ci";
import { FaRegMoon } from "react-icons/fa";
import { IoSunnyOutline } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import { useSelector } from 'react-redux';

import Badge from '@mui/material/Badge';
function Header() {

    const [theme, setTheme] = useState(true)
    const { books } = useSelector((store) => store.basket)
    const changeTheme = () => {
        const root = document.getElementById("root");
        setTheme(!theme)
        if (theme) {
            root.style.backgroundColor = "grey"

        }
        else {
            root.style.backgroundColor = "#fff"

        }
    }


    return (
        <div className='header'>
            <div className='logo-input'>
                <div className='flex-row'>
                    <img className="logo" src="./src/assets/logo.jpg" />
                    <h3 className='logo-text'>BOOKLY</h3>
                </div>
                <div className='flex-row'><input className="search" type="text" placeholder='Search'

                ></input>
                    <div className='icons'>
                        {theme ? <FaRegMoon onClick={changeTheme} /> : <IoSunnyOutline onClick={changeTheme} />}
                        <Badge badgeContent={books.length} color="primary">
                            <CiShoppingBasket />
                        </Badge>
                    </div>

                </div>

            </div>

        </div>
    )
}

export default Header