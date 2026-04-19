
import { Routes, Route } from "react-router-dom";
import Login from "./Component/Login";
import GoogleSignin from "./Component/GoogleSignin";
import GoogleSignin1 from "./Component/GoogleSignin1";
import Home from "./Component/Home";
import About from "./Component/About us";
import MovieDetails from "./Component/Movies";
import Travels from "./Component/Travels";
import TravelBooking from "./Component/Travelbooking";
import Account from "./Component/Account";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/GoogleSignin" element={<GoogleSignin />} />
      <Route path="/google-signin1" element={<GoogleSignin1 />} />
      <Route path="/email-signin" element={<div className="min-h-screen flex items-center justify-center bg-black text-white"><h1>Email Sign-in Page (Coming Soon)</h1></div>} />
      <Route path="/apple-signin" element={<div className="min-h-screen flex items-center justify-center bg-black text-white"><h1>Apple Sign-in Page (Coming Soon)</h1></div>} />
      <Route path="/home" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/movies" element={<MovieDetails />} />
      <Route path="/travels" element={<Travels />} />
      <Route path="/travel-booking" element={<TravelBooking />} />
      <Route path="/account" element={<Account />} />
    </Routes>
  );
}