import { FcGoogle } from "react-icons/fc";
import { Link} from "react-router-dom";
import logo from "../Img-icons/CineTrip-removebg-preview-Picsart-AiImageEnhancer 2.png";

export default function GoogleSignin1() {

    return (
        <div className="min-h-screen bg-black text-white">
            {/* Top Bar */}
            <div className="border-b border-neutral-800 px-8 py-4 flex items-center gap-3">
                <FcGoogle size={22} />
                <span className="text-lg">Sign in with Google</span>
            </div>

            <div className="flex min-h-[calc(100vh-65px)]">
                {/* LEFT SIDE */}
                <div className="w-1/2 flex flex-col justify-center px-20">
                    <div className="mb-6">
                        <img src={logo} alt="CineTrip Logo" className="w-40 h-40 mb-4" />
                        <p className="text-sm tracking-widest text-neutral-400 mb-4">CINETRIP</p>
                        <h1 className="text-5xl font-light mb-6">Sign in to Cinetrip</h1>

                        <div className="border border-neutral-600 rounded-full px-4 py-2 flex items-center gap-3 w-fit">
                            <div className="w-8 h-8 rounded-full bg-teal-600 flex items-center justify-center font-semibold">
                                A
                            </div>
                            <span className="text-sm">Athilkrishna705@gmail.com</span>
                            <span className="text-neutral-400 text-sm">▼</span>
                        </div>
                    </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="w-1/2 flex flex-col justify-center px-20 space-y-6">
                    <h2 className="text-lg text-neutral-300">
                        Google will allow Cinetrip to access this info about you
                    </h2>

                    <div className="space-y-6 mt-6">
                        <div className="flex items-start gap-4">
                            <div className="w-8 h-8 border border-neutral-600 rounded-full flex items-center justify-center">👤</div>
                            <div>
                                <p className="font-medium">Athil Krishna</p>
                                <p className="text-sm text-neutral-400">Name and profile picture</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-8 h-8 border border-neutral-600 rounded-full flex items-center justify-center">✉</div>
                            <div>
                                <p className="font-medium">AthilKrishna705@gmail.com</p>
                                <p className="text-sm text-neutral-400">Email address</p>
                            </div>
                        </div>
                    </div>

                    <div className="text-sm text-neutral-400 space-y-3 mt-6">
                        <p>
                            Review Cinetrip’s <span className="text-blue-400 cursor-pointer">privacy policy</span> and{" "}
                            <span className="text-blue-400 cursor-pointer">Terms of Service</span>.
                        </p>
                        <p>
                            Learn more about <span className="text-blue-400 cursor-pointer">Sign in with Google</span>.
                        </p>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-6 pt-8">
                        <Link to='/GoogleSignin'>
                        <button 
                            className="px-12 py-3 border border-neutral-600 rounded-full hover:bg-neutral-900 transition"
                        >
                            Cancel
                        </button>
                        </Link>
                        <Link to="/home">
                            <button    
                                className="px-12 py-3 border border-neutral-600 rounded-full hover:bg-neutral-900 transition"
                            >
                                Continue
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}