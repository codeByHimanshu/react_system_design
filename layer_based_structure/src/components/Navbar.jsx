import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className=" top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="w-auto px-8 h-16 flex items-center justify-between ">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          
          <div>
            <h1 className="font-bold text-xl text-gray-800">
              UserHub
            </h1>
          </div>
        </div>

     
        <nav>
          <ul className="flex items-center gap-8 text-gray-700 font-medium">
            <li  >
              <Link
                to="/user-list"
                className="hover:text-blue-600 transition-colors"
              >
                Users
              </Link>
            </li>

            <li>
              <Link
                to="/user-add"
                className="hover:text-blue-600 transition-colors"
              >
                Add User
              </Link>
            </li>

            <li>
              <Link
                to="/user-update"
                className="hover:text-blue-600 transition-colors"
              >
                Update
              </Link>
            </li>

            <li>
              <Link
                to="/user-delete"
                className="hover:text-blue-600 transition-colors"
              >
                Delete
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <Link
            to="/signin"
            className="text-gray-700 hover:text-blue-600 font-medium"
          >
            Sign In
          </Link>

          <Link
            to="/signup"
            className="bg-blue-600 text-white px-5 py-2.5 rounded-xl hover:bg-blue-700 transition-all shadow-md"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;