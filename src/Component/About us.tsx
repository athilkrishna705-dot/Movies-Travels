import Navbar from "./Navbar";
import Footer from "./Footer";
import bgImage from "../Img-icons/bg.jpg";
import aboutbg from "../Img-icons/Aboutbg.png";

import {
  Target,
  Eye,
  Film,
  Plane,
  Zap,
  Shield,
  Headphones,
  Star,
  Smartphone,
  Gift,
} from "lucide-react";

export default function About() {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat text-white relative"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/85"></div>

      <div className="relative z-10">
        <Navbar />

        {/* HERO SECTION */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-10 items-center bg-white/10 backdrop-blur-md rounded-3xl p-10 border border-white/10">

            <div>
              <span className="bg-emerald-500/20 text-emerald-400 px-4 py-1 rounded-full text-sm">
                About us
              </span>

              <h1 className="text-4xl font-bold mt-6 leading-tight">
                Your Journey. Your Entertainment. <br />
                <span className="text-emerald-400">Our Platform.</span>
              </h1>

              <p className="text-gray-300 mt-6 leading-relaxed">
                Welcome to Trip & Movie — your one-stop destination
                for entertainment and travel experiences. We bring together
                the excitement of movies and the joy of travel into a single,
                easy-to-use platform.
              </p>
            </div>

            <div className="flex justify-center">
              <img
                src={aboutbg}
                alt="About"
                className="w-72 rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </section>

        {/* MISSION & VISION */}
        <section className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-8">
          
          <div className="bg-linear-to-br from-white/10 to-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10 hover:border-emerald-500/40 transition">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-emerald-500/20 p-3 rounded-xl">
                <Target className="text-emerald-400" size={22} />
              </div>
              <h3 className="text-xl font-semibold">Our Mission</h3>
            </div>
            <p className="text-gray-300">
              To bridge the gap between entertainment and exploration by
              providing a unified platform that makes discovering,
              booking, and enjoying movies and travel experiences effortless.
            </p>
          </div>

          <div className="bg-linear-to-br from-white/10 to-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10 hover:border-blue-500/40 transition">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-blue-500/20 p-3 rounded-xl">
                <Eye className="text-blue-400" size={22} />
              </div>
              <h3 className="text-xl font-semibold">Our Vision</h3>
            </div>
            <p className="text-gray-300">
              To become the world’s leading platform for entertainment and
              travel bookings, inspiring millions to explore new stories
              and create unforgettable adventures.
            </p>
          </div>
        </section>

        {/* WHAT WE OFFER */}
        <section className="max-w-7xl mx-auto px-6 py-16 text-center">
          <h2 className="text-4xl font-bold mb-4">What We Offer</h2>
          <p className="text-gray-400 mb-12">
            Two powerful booking experiences designed to make your dreams come true
          </p>

          <div className="grid md:grid-cols-2 gap-10 text-left">
            
            <div className="bg-linear-to-br from-white/10 to-white/5 backdrop-blur-md p-10 rounded-2xl border border-white/10 hover:shadow-emerald-500/20 hover:shadow-lg transition">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-emerald-500/20 p-3 rounded-xl">
                  <Film className="text-emerald-400" size={24} />
                </div>
                <h3 className="text-xl font-semibold">Movie Booking</h3>
              </div>
              <ul className="space-y-4 text-gray-300">
                <li>✅ Premium Theaters</li>
                <li>✅ Seat Selection</li>
                <li>✅ Latest Releases</li>
              </ul>
            </div>

            <div className="bg-linear-to-br from-white/10 to-white/5 backdrop-blur-md p-10 rounded-2xl border border-white/10 hover:shadow-blue-500/20 hover:shadow-lg transition">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-blue-500/20 p-3 rounded-xl">
                  <Plane className="text-blue-400" size={24} />
                </div>
                <h3 className="text-xl font-semibold">Travel Booking</h3>
              </div>
              <ul className="space-y-4 text-gray-300">
                <li>✅ Global Destinations</li>
                <li>✅ Complete Tickets</li>
                <li>✅ Best Prices</li>
              </ul>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <h2 className="text-4xl font-bold mb-12 text-center">
            Why Choose Cinetrip
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <Zap size={22} />, title: "Lightning Fast" },
              { icon: <Shield size={22} />, title: "Secure & Safe" },
              { icon: <Headphones size={22} />, title: "24/7 Support" },
              { icon: <Star size={22} />, title: "Premium Quality" },
              { icon: <Smartphone size={22} />, title: "Mobile Friendly" },
              { icon: <Gift size={22} />, title: "Exclusive Deals" },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-linear-to-br from-white/10 to-white/5 backdrop-blur-md p-10 rounded-2xl border border-white/10 hover:border-emerald-500/40 hover:scale-105 transition"
              >
                {/* Icon Top Left */}
                <div className="mb-8">
                  <div className="bg-emerald-500/20 p-4 rounded-xl w-fit text-emerald-400">
                    {item.icon}
                  </div>
                </div>

                <h4 className="text-lg font-semibold mb-4 text-white">
                  {item.title}
                </h4>

                <p className="text-gray-400 text-sm leading-relaxed">
                  Experience premium performance and exceptional service.
                </p>
              </div>
            ))}
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}