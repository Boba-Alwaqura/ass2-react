import { NavLink } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
    const [open, setOpen] = useState(false);

    const linkClass = ({ isActive }) =>
        `text-white text-[20px] font-medium px-3 py-1 rounded-md transition
     ${isActive ? "bg-[#1ABC9C]" : "hover:bg-[#1ABC9C]/80"}`;

    return (
        <nav className="fixed top-0 w-full bg-[#2C3E50] py-4 z-50">
            <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">

                <NavLink
                    to="/"
                    className="text-white font-bold text-[28px] tracking-wide"
                >
                    Start Framework
                </NavLink>


                <button
                    onClick={() => setOpen(!open)}
                    className="lg:hidden text-white border border-white px-3 py-2 rounded"
                >
                    ☰
                </button>

                <ul
                    className={`
            lg:flex lg:items-center lg:gap-6
            absolute lg:static top-full left-0 w-full lg:w-auto
            bg-[#2C3E50] lg:bg-transparent
            transition-all duration-300
             px-7 lg:px-0
            ${open ? "block" : "hidden"} lg:block
          `}
                >
                    <li className="py-2 lg:py-0 text-start lg:text-center">
                        <NavLink to="/" className={linkClass}>
                            Home
                        </NavLink>
                    </li>

                    <li className="py-2 lg:py-0 text-start lg:text-center">
                        <NavLink to="/about" className={linkClass}>
                            About
                        </NavLink>
                    </li>

                    <li className="py-2 lg:py-0 text-start lg:text-center">
                        <NavLink to="/portfolio" className={linkClass}>
                            Portfolio
                        </NavLink>
                    </li>

                    <li className="py-2 lg:py-0 text-start lg:text-center">
                        <NavLink to="/contact" className={linkClass}>
                            Contact
                        </NavLink>
                    </li>
                </ul>

            </div>
        </nav>
    );
}
