import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router-dom";
import logo from "../Img-icons/CineTrip-removebg-preview-Picsart-AiImageEnhancer 2.png";

export default function GoogleSignin1() {
  return (
    <div className="min-h-screen bg-black text-white">
      
      {/* ✅ Top Bar */}
      <div className="border-b border-neutral-800 px-4 sm:px-8 py-4 flex items-center gap-3">
        <FcGoogle size={22} />
        <span className="text-base sm:text-lg">Sign in with Google</span>
      </div>

      {/* ✅ Main Content - Stacks on Mobile, Side-by-Side on Desktop */}
      <div className="flex flex-col lg:flex-row min-h-[calc(100vh-65px)]">
        
        {/* ================= LEFT SIDE ================= */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center 
                       px-6 sm:px-12 lg:px-20 py-10 lg:py-0
                       items-center lg:items-start text-center lg:text-left">
          
          <div className="mb-6 flex flex-col items-center lg:items-start">
            
            {/* Logo */}
            <img
              src={logo}
              alt="CineTrip Logo"
              className="w-28 h-28 sm:w-36 sm:h-36 lg:w-40 lg:h-40 mb-4"
            />

            {/* Brand Name */}
            <p className="text-xs sm:text-sm tracking-widest text-neutral-400 mb-4">
              CINETRIP
            </p>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light mb-6">
              Sign in to Cinetrip
            </h1>

            {/* Email Pill */}
            <div className="border border-neutral-600 rounded-full px-3 sm:px-4 py-2 
                          flex items-center gap-2 sm:gap-3 w-fit">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-teal-600 
                            flex items-center justify-center font-semibold text-sm sm:text-base">
                A
              </div>
              <span className="text-xs sm:text-sm truncate max-w-45 sm:max-w-none">
                Athilkrishna705@gmail.com
              </span>
              <span className="text-neutral-400 text-xs sm:text-sm">▼</span>
            </div>
          </div>
        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center 
                       px-6 sm:px-12 lg:px-20 py-10 lg:py-0 space-y-6">
          
          {/* Info Heading */}
          <h2 className="text-base sm:text-lg text-neutral-300 leading-relaxed">
            Google will allow Cinetrip to access this info about you
          </h2>

          {/* Info Cards */}
          <div className="space-y-4 sm:space-y-6 mt-4 sm:mt-6">
            
            {/* Name Card */}
            <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 
                          rounded-xl border border-transparent 
                          hover:border-neutral-800 hover:bg-neutral-900/50 transition">
              <div className="w-8 h-8 sm:w-10 sm:h-10 border border-neutral-600 rounded-full 
                            flex items-center justify-center text-sm sm:text-base shrink-0">
                👤
              </div>
              <div className="min-w-0">
                <p className="font-medium text-sm sm:text-base">Athil Krishna</p>
                <p className="text-xs sm:text-sm text-neutral-400">
                  Name and profile picture
                </p>
              </div>
            </div>

            {/* Email Card */}
            <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 
                          rounded-xl border border-transparent 
                          hover:border-neutral-800 hover:bg-neutral-900/50 transition">
              <div className="w-8 h-8 sm:w-10 sm:h-10 border border-neutral-600 rounded-full 
                            flex items-center justify-center text-sm sm:text-base shrink-0">
                ✉
              </div>
              <div className="min-w-0">
                <p className="font-medium text-sm sm:text-base truncate">
                  AthilKrishna705@gmail.com
                </p>
                <p className="text-xs sm:text-sm text-neutral-400">
                  Email address
                </p>
              </div>
            </div>
          </div>

          {/* Privacy & Terms */}
          <div className="text-xs sm:text-sm text-neutral-400 space-y-2 sm:space-y-3 mt-4 sm:mt-6">
            <p>
              Review Cinetrip's{" "}
              <span className="text-blue-400 cursor-pointer hover:underline">
                privacy policy
              </span>{" "}
              and{" "}
              <span className="text-blue-400 cursor-pointer hover:underline">
                Terms of Service
              </span>
              .
            </p>
            <p>
              Learn more about{" "}
              <span className="text-blue-400 cursor-pointer hover:underline">
                Sign in with Google
              </span>
              .
            </p>
          </div>

          {/* ✅ Buttons - Stack on Mobile, Row on Tablet+ */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 pt-6 sm:pt-8">
            <Link to="/GoogleSignin" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-8 sm:px-12 py-3 
                               border border-neutral-600 rounded-full 
                               hover:bg-neutral-900 transition text-sm sm:text-base
                               active:scale-95">
                Cancel
              </button>
            </Link>

            <Link to="/home" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-8 sm:px-12 py-3 
                               bg-blue-600 hover:bg-blue-500 border border-blue-600
                               rounded-full transition text-sm sm:text-base font-medium
                               active:scale-95 shadow-lg shadow-blue-900/30">
                Continue
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}