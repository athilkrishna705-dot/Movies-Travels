import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "../Img-icons/CineTrip-removebg-preview-Picsart-AiImageEnhancer 2.png";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="w-full bg-black/70 backdrop-blur-md border-b border-emerald-500/30 text-white">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                {/* Logo */}
                <div className="flex items-center gap-3">
                    <img src={logo} alt="Cinetrip" className="w-10 h-10" />
                    <span className="text-xl font-bold text-emerald-400 tracking-wide">
                        CINETRIP
                    </span>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8 text-sm font-medium">
                    <NavLink
                        to="/home"
                        className={({ isActive }) =>
                            isActive
                                ? "bg-emerald-500 px-4 py-2 rounded-md text-black font-semibold"
                                : "hover:text-emerald-400 transition px-4 py-2"
                        }
                    >
                        Home
                    </NavLink>

                    <NavLink
                        to="/about"
                        className={({ isActive }) =>
                            isActive
                                ? "bg-emerald-500 px-4 py-2 rounded-md text-black font-semibold"
                                : "hover:text-emerald-400 transition px-4 py-2"
                        }
                    >
                        About Us
                    </NavLink>

                    <NavLink
                        to="/movies"
                        className={({ isActive }) =>
                            isActive
                                ? "bg-emerald-500 px-4 py-2 rounded-md text-black font-semibold"
                                : "hover:text-emerald-400 transition px-4 py-2"
                        }
                    >
                        Movies
                    </NavLink>

                    <NavLink
                        to="/travels"
                        className={({ isActive }) =>
                            isActive
                                ? "bg-emerald-500 px-4 py-2 rounded-md text-black font-semibold"
                                : "hover:text-emerald-400 transition px-4 py-2"
                        }
                    >
                        Travels
                    </NavLink>

                    <NavLink
                        to="/account"
                        className={({ isActive }) =>
                            isActive
                                ? "bg-emerald-500 px-4 py-2 rounded-md text-black font-semibold"
                                : "hover:text-emerald-400 transition px-4 py-2"
                        }
                    >
                        Account
                    </NavLink>

                    <NavLink
                        to="/"
                        className="px-5 py-2 border border-white/40 rounded-md hover:bg-white/10 transition"
                    >
                        Sign In
                    </NavLink>

                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-white"
                >
                    {isOpen ? <X size={26} /> : <Menu size={26} />}
                </button>
            </div>

            {/* Mobile Dropdown */}
            {isOpen && (
                <div className="md:hidden bg-black border-t border-emerald-500/20 px-6 py-4 space-y-4 text-sm">
                    <NavLink
                        to="/home"
                        className={({ isActive }) =>
                            isActive
                                ? "bg-emerald-500 px-4 py-2 rounded-md text-black font-semibold"
                                : "hover:text-emerald-400 transition px-4 py-2"
                        }
                    >
                        Home
                    </NavLink>
                    <NavLink
                        to="/about"
                        className={({ isActive }) =>
                            isActive
                                ? "bg-emerald-500 px-4 py-2 rounded-md text-black font-semibold"
                                : "hover:text-emerald-400 transition px-4 py-2"
                        }
                    >
                        About Us
                    </NavLink>
                    <NavLink
                        to="/movies"
                        className={({ isActive }) =>
                            isActive
                                ? "bg-emerald-500 px-4 py-2 rounded-md text-black font-semibold"
                                : "hover:text-emerald-400 transition px-4 py-2"
                        }
                    >
                        Movies
                    </NavLink>
                    <NavLink
                        to="/travels"
                        className={({ isActive }) =>
                            isActive
                                ? "bg-emerald-500 px-4 py-2 rounded-md text-black font-semibold"
                                : "hover:text-emerald-400 transition px-4 py-2"
                        }
                    >
                        Travels
                    </NavLink>
                    <NavLink
                        to="/account"
                        className={({ isActive }) =>
                            isActive
                                ? "bg-emerald-500 px-4 py-2 rounded-md text-black font-semibold"
                                : "hover:text-emerald-400 transition px-4 py-2"
                        }
                    >
                        Account
                    </NavLink>
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive
                                ? "bg-emerald-500 px-4 py-2 rounded-md text-black font-semibold"
                                : "hover:text-emerald-400 transition px-4 py-2"
                        }
                    >
                        Sign In
                    </NavLink>
                </div>
            )}
        </nav>
    );
}