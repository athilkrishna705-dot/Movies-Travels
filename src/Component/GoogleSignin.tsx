import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router-dom";
import logo from "../Img-icons/CineTrip-removebg-preview-Picsart-AiImageEnhancer 2.png";

export default function GoogleSignIn() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      
      {/* ✅ Top Bar */}
      <div className="border-b border-gray-800 px-4 sm:px-6 py-4 flex items-center gap-3">
        <FcGoogle size={22} />
        <span className="text-base sm:text-lg font-medium">
          Sign in with Google
        </span>
      </div>

      {/* ✅ Main Content */}
      <div className="flex flex-1 flex-col lg:flex-row">
        
        {/* ================= LEFT SECTION ================= */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-10 lg:py-0 text-center lg:text-left">
          
          <div className="mb-6 flex flex-col items-center lg:items-start">
            <img
              src={logo}
              alt="CineTrip Logo"
              className="w-28 h-28 sm:w-36 sm:h-36 mb-6"
            />

            <h1 className="text-2xl sm:text-4xl font-light mb-4">
              Choose an account
            </h1>

            <p className="text-gray-400 text-sm sm:text-base">
              to continue to{" "}
              <span className="text-blue-400">Cinetrip</span>
            </p>
          </div>
        </div>

        {/* ================= RIGHT SECTION ================= */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-10 lg:py-0 space-y-6">
          
          {/* Account Card */}
          <Link to="/google-signin1">
            <div className="border border-gray-800 hover:border-gray-700 cursor-pointer hover:bg-gray-900 p-4 rounded-xl transition">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-teal-600 flex items-center justify-center text-lg font-semibold">
                  A
                </div>
                <div>
                  <p className="font-medium text-sm sm:text-base">
                    Athil Krishna
                  </p>
                  <p className="text-gray-400 text-xs sm:text-sm">
                    athilkrishna705@gmail.com
                  </p>
                </div>
              </div>
            </div>
          </Link>

          {/* Use another account */}
          <div className="cursor-pointer hover:bg-gray-900 p-4 rounded-xl transition border border-gray-800 hover:border-gray-700">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center">
                👤
              </div>
              <p className="font-medium text-sm sm:text-base">
                Use another account
              </p>
            </div>
          </div>

          {/* Footer Text */}
          <p className="text-xs sm:text-sm text-gray-500 mt-8 leading-relaxed">
            Before using this app, you can review Cinetrip’s{" "}
            <span className="text-blue-400 cursor-pointer hover:underline">
              privacy policy
            </span>{" "}
            and{" "}
            <span className="text-blue-400 cursor-pointer hover:underline">
              Terms of Service
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}