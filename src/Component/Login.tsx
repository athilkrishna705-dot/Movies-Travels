import { Link } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-green-700 via-emerald-600 to-black px-4">
      <div className="w-full max-w-md text-white space-y-6">
        <h1 className="text-3xl font-semibold text-center">Get Started</h1>

        <div className="space-y-4">
          
          <Link
            to="/GoogleSignin"
            className="w-full flex items-center justify-center gap-3 border border-white/40 py-3 rounded-lg hover:bg-white/10 transition"
          >
            <FcGoogle size={22} />
            Continue with Google
          </Link>

          <Link
            to="/email-signin"
            className="w-full flex items-center justify-center gap-3 border border-white/40 py-3 rounded-lg hover:bg-white/10 transition"
          >
            <HiOutlineMail size={22} />
            Continue with Email
          </Link>

          <Link
            to="/apple-signin"
            className="w-full flex items-center justify-center gap-3 border border-white/40 py-3 rounded-lg hover:bg-white/10 transition"
          >
            <FaApple size={22} />
            Continue with Apple
          </Link>

        </div>
      </div>
    </div>
  );
}