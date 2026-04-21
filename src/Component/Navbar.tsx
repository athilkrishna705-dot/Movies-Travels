import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "../Img-icons/CineTrip-removebg-preview-Picsart-AiImageEnhancer 2.png";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const navItem =
        "block px-4 py-2 rounded-md transition hover:text-emerald-400";

    const activeItem =
        "bg-emerald-500 px-4 py-2 rounded-md text-black font-semibold";

    return (
        <nav className="w-full fixed top-0 z-50 bg-black/70 backdrop-blur-md border-b border-emerald-500/30 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">

                {/* Logo */}
                <div className="flex items-center gap-2 sm:gap-3">
                    <img src={logo} alt="Cinetrip" className="w-8 h-8 sm:w-10 sm:h-10" />
                    <span className="text-lg sm:text-xl font-bold text-emerald-400 tracking-wide">
                        CINETRIP
                    </span>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-4 lg:gap-8 text-sm font-medium">
                    {[
                        { to: "/home", label: "Home" },
                        { to: "/about", label: "About Us" },
                        { to: "/movies", label: "Movies" },
                        { to: "/travels", label: "Travels" },
                        { to: "/account", label: "Account" },
                    ].map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            className={({ isActive }) =>
                                isActive ? activeItem : navItem
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}

                    <NavLink
                        to="/"
                        className="px-4 py-2 border border-white/40 rounded-md hover:bg-white/10 transition"
                    >
                        Sign In
                    </NavLink>
                </div>

                {/* Mobile Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden p-2 rounded-md hover:bg-white/10 transition"
                >
                    {isOpen ? <X size={26} /> : <Menu size={26} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <div
                className={`md:hidden bg-black border-t border-emerald-500/20 px-6 overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-96 py-4" : "max-h-0"
                }`}
            >
                <div className="flex flex-col gap-3 text-sm">
                    {[
                        { to: "/home", label: "Home" },
                        { to: "/about", label: "About Us" },
                        { to: "/movies", label: "Movies" },
                        { to: "/travels", label: "Travels" },
                        { to: "/account", label: "Account" },
                    ].map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            onClick={() => setIsOpen(false)}
                            className={({ isActive }) =>
                                isActive ? activeItem : navItem
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}

                    <NavLink
                        to="/"
                        onClick={() => setIsOpen(false)}
                        className="px-4 py-2 border border-white/40 rounded-md hover:bg-white/10 transition text-center"
                    >
                        Sign In
                    </NavLink>
                </div>
            </div>
        </nav>
    );
}