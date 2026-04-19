import { FcGoogle } from 'react-icons/fc';
import { Link } from "react-router-dom";
import logo from '../Img-icons/CineTrip-removebg-preview-Picsart-AiImageEnhancer 2.png'
export default function GoogleSignIn() {
    return (
        <div className="min-h-screen bg-black text-white flex flex-col">
            {/* Top Bar */}
            <div className="border-b border-gray-800 px-6 py-4 flex items-center gap-3">
                <div className=""><FcGoogle size={22} /></div>
                <span className="text-lg font-medium">Sign in with Google</span>
            </div>

            {/* Content */}
            <div className="flex flex-1">
                {/* Left Section */}
                <div className="w-1/2 flex flex-col justify-center px-20">
                    <div className="mb-6">
                        <img src={logo} alt="CineTrip Logo" className="w-40 h-40 mb-4" />
                        <h1 className="text-4xl font-light mb-4">
                            Choose an account
                        </h1>
                        <p className="text-gray-400">
                            to continue to <span className="text-blue-400">Cinetrip</span>
                        </p>
                    </div>
                </div>

                {/* Right Section */}
                <div className="w-1/2 flex flex-col justify-center px-20 space-y-6">
                    {/* Account */}
                    <div className="border-b border-gray-800 pb-6 cursor-pointer hover:bg-gray-900 p-4 rounded-lg transition">
                        <Link
                            to="/google-signin1"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-teal-600 flex items-center justify-center text-lg font-semibold">
                                    A
                                </div>
                                <div>
                                    <p className="font-medium">Athil Krishna</p>
                                    <p className="text-gray-400 text-sm">athilkrishna705@gmail.com</p>
                                </div>
                            </div>
                        </Link>
                    </div>

                    {/* Use another account */}
                    <div className="cursor-pointer hover:bg-gray-900 p-4 rounded-lg transition">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center">
                                👤
                            </div>
                            <p className="font-medium">Use another account</p>
                        </div>
                    </div>

                    {/* Footer Text */}
                    <p className="text-sm text-gray-500 mt-8">
                        Before using this app, you can review Cinetrip’s{" "}
                        <span className="text-blue-400 cursor-pointer">privacy policy</span>{" "}
                        and{" "}
                        <span className="text-blue-400 cursor-pointer">
                            Terms of Service
                        </span>
                    </p>
                </div>
            </div>
        </div>
    );
}