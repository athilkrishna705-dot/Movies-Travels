import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import travelBg from "../Img-icons/Travel export.png";

const travelData = [
    { operator: "Indigo", time: "10:30 AM", duration: "3h 30m", price: "4500" },
    { operator: "Indigo", time: "11:30 AM", duration: "2h 30m", price: "3800" },
    { operator: "Air India", time: "02:15 PM", duration: "4h 10m", price: "5500" },
    { operator: "SpiceJet", time: "06:00 PM", duration: "3h 00m", price: "4200" },
];

export default function Travels() {
    const navigate = useNavigate();

    const handleSelect = (flightData: { operator: string; time: string; duration: string; price: string; }) => {
        sessionStorage.setItem("selectedTrip", JSON.stringify(flightData));
        navigate("/travel-booking");
    };

    return (
        <div className="min-h-screen bg-black text-white overflow-x-hidden">
            <Navbar />

            {/* HERO SECTION */}
            <section className="relative pt-24 pb-32 px-4 sm:px-6">
                <div className="absolute inset-0 z-0">
                    <img
                        src={travelBg}
                        alt="Mountains"
                        className="w-full h-full object-cover opacity-70"
                    />
                    <div className="absolute inset-0 bg-linear-to-b from-black/40 via-black/20 to-black"></div>
                </div>

                <div className="relative z-10 text-center max-w-5xl mx-auto mt-10 sm:mt-20">
                    <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-wide uppercase mb-10">
                        Explore Beautiful Places
                    </h1>

                    {/* SEARCH BAR */}
                    <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl flex flex-col md:flex-row gap-4 items-stretch md:items-center text-black">

                        {/* FROM */}
                        <div className="w-full md:w-1/4">
                            <label className="text-xs font-bold text-gray-500">
                                From
                            </label>
                            <select className="w-full p-3 mt-1 bg-gray-100 rounded-xl">
                                <option>Select City</option>
                                <option>Mumbai</option>
                                <option>Delhi</option>
                                <option>Kerala</option>
                            </select>
                        </div>

                        {/* TO */}
                        <div className="w-full md:w-1/4">
                            <label className="text-xs font-bold text-gray-500">
                                To
                            </label>
                            <select className="w-full p-3 mt-1 bg-gray-100 rounded-xl">
                                <option>Select City</option>
                                <option>Bangalore</option>
                                <option>Goa</option>
                                <option>Dubai</option>
                            </select>
                        </div>

                        {/* DATE */}
                        <div className="w-full md:w-1/4">
                            <label className="text-xs font-bold text-gray-500">
                                Date
                            </label>
                            <input
                                type="date"
                                className="w-full p-3 mt-1 bg-gray-100 rounded-xl"
                            />
                        </div>

                        {/* BUTTON */}
                        <button
                            className="w-full md:w-1/4 py-3 bg-black text-white rounded-xl font-bold hover:bg-transparent hover:text-black border-2 border-black transition"
                        >
                            Search →
                        </button>
                    </div>
                </div>
            </section>

            {/* RESULTS SECTION */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">

                <h2 className="text-xl sm:text-2xl font-bold mb-6 text-emerald-400 flex items-center gap-2">
                    ✈ Search Results
                    <span className="ml-auto text-xs sm:text-sm text-gray-500">
                        {travelData.length} flights found
                    </span>
                </h2>

                <div className="bg-white text-black rounded-2xl overflow-hidden shadow-xl">

                    {/* DESKTOP HEADER */}
                    <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_1.5fr] bg-gray-100 p-4 font-bold border-b">
                        <div>Operator</div>
                        <div>Time</div>
                        <div>Duration</div>
                        <div>Price / Action</div>
                    </div>

                    {/* FLIGHT LIST */}
                    <div className="divide-y">
                        {travelData.map((trip, index) => (
                            <div
                                key={index}
                                onClick={() => handleSelect(trip)}
                                className="p-4 hover:bg-emerald-50 cursor-pointer transition"
                            >

                                {/* MOBILE VIEW */}
                                <div className="flex flex-col gap-3 md:hidden">

                                    <div className="flex justify-between">
                                        <span className="font-bold text-lg">
                                            {trip.operator}
                                        </span>
                                        <span className="text-gray-500">
                                            {trip.time}
                                        </span>
                                    </div>

                                    <div className="flex justify-between text-sm text-gray-500">
                                        <span>{trip.duration}</span>
                                        <span className="font-bold text-black">
                                            ₹{parseInt(trip.price).toLocaleString("en-IN")}
                                        </span>
                                    </div>

                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleSelect(trip);
                                        }}
                                        className="w-full py-2 bg-emerald-500 text-white rounded-lg"
                                    >
                                        Select
                                    </button>
                                </div>

                                {/* DESKTOP VIEW */}
                                <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_1.5fr] items-center">

                                    <div className="font-bold">
                                        {trip.operator}
                                    </div>

                                    <div>{trip.time}</div>

                                    <div className="text-sm text-gray-500">
                                        {trip.duration}
                                    </div>

                                    <div className="flex justify-between items-center">
                                        <span className="font-bold">
                                            ₹{parseInt(trip.price).toLocaleString("en-IN")}
                                        </span>

                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleSelect(trip);
                                            }}
                                            className="px-4 py-2 bg-emerald-500 text-white rounded-lg"
                                        >
                                            Select
                                        </button>
                                    </div>
                                </div>

                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}