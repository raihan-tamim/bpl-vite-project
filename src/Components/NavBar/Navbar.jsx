import React from 'react';
import dollerImg from '../../assets/Currency.png'
import navImg from '../../assets/logo.png'
const Navbar = ({availableBalance}) => {
    return (
        <div className="navbar max-w-[1200px] mx-auto">
            <div className="flex-1">
                <a className="text-xl">
                    <img className='h-[60px] w-[60px]' src={navImg} alt="" />
                </a>
            </div>
            <div className="flex items-center">
                <span>{availableBalance}</span>
                <span className='mx-1'>coin</span>
                <img src={dollerImg} alt="" />
            </div>
        </div>
    );
};

export default Navbar;