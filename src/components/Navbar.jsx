import React from "react";

const Navbar = () => {
  return (
    <nav className=" flex flex-row text-white justify-center items-center text-2xl font-bold px-4 h-14 mb-4">
        <div className="flex items-center gap-10 justify-center ">
        <div className="logo cursor-pointer">
        <img className=" " width={60} src="https://clipart-library.com/images/pT7KAqpac.png" alt="key"  />
        </div>
      <ul>
        <li className="flex gap-10 justify-between">
          <a className="hover:font-bold " href="/">
            Home
          </a>
          <a className="hover:font-bold " href="#">
            About
          </a>
          <a className="hover:font-bold " href="#">
            Contact
          </a>
          <a href="https://github.com/sakshamXcode">
          <lord-icon
            src="https://cdn.lordicon.com/jjxzcivr.json"
            className="cursor-pointer"
            
            trigger="hover"
            colors="primary:#ffffff,secondary:#08a88a"
            // style="width:250px;height:250px"
            ></lord-icon>
            </a>
        </li>
      </ul>
            </div>
    </nav>
  );
};

export default Navbar;
