import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const links = (
    <>
      <li>
        <Link to="/">Home</Link>
      </li>
      <li>
        <Link to="/coffee/users">Users</Link>
      </li>
    </>
  );
  return (
    <div className="navbar shadow-sm bg-black/70">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <a className="btn btn-ghost text-xl hover:bg-[#E3B577]">
          {/* daisyUI */}
          <div className="flex">
            <span className="text-xl">☕</span>

            <Link to="/" className="text-lg font-semibold">
              Espresso Emporium
            </Link>
          </div>
        </a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>
      <div className="navbar-end space-x-5">
        <Link to="/coffee/login"  className="btn bg-[#E3B577]">Sign In</Link>
        <Link to="/coffee/register" className="btn bg-[#E3B577]">Sign Up</Link>
      </div>
    </div>
  );
};

export default Navbar;
