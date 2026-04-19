import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import travelBg from "../Img-icons/Travel export.png";

// ✅ Data stays here (outside) - that's fine
const travelData = [
    { operator: "Indigo", time: "10:30 AM", duration: "3h 30m", price: "4500" },
    { operator: "Indigo", time: "11:30 AM", duration: "2h 30m", price: "3800" },
    { operator: "Air India", time: "02:15 PM", duration: "4h 10m", price: "5500" },
    { operator: "SpiceJet", time: "06:00 PM", duration: "3h 00m", price: "4200" },
];

export default function Travels() {
    
    // ✅ HOOKS MUST BE INSIDE COMPONENT
    const navigate = useNavigate();

    // ✅ FUNCTIONS MUST BE INSIDE COMPONENT  
    const handleSelect = (flightData: typeof travelData[0]) => {
        sessionStorage.setItem("selectedFlight", JSON.stringify(flightData));
        navigate("/travel-booking");
    };

    return (
        <div className="min-h-screen bg-black text-white overflow-x-hidden">
            <Navbar />

            {/* === HERO SECTION === */}
            <section className="relative pt-20 pb-40 px-6">
                <div className="absolute inset-0 z-0">
                    <img src={travelBg} alt="Mountains" className="w-full h-full object-cover opacity-70" />
                    <div className="absolute inset-0 bg-linear-to-b from-black/40 via-black/20 to-black"></div>
                </div>

                <div className="relative z-10 text-center max-w-5xl mx-auto mt-20">
                    <h1 className="text-4xl md:text-6xl font-bold tracking-widest uppercase mb-12 text-white drop-shadow-lg">
                        Explore Beautiful Places
                    </h1>

                    {/* Search Bar */}
                    <div className="bg-white rounded-3xl p-4 md:p-6 shadow-2xl flex flex-col md:flex-row gap-4 items-center text-black max-w-6xl mx-auto border border-gray-200">
                        
                        {/* From */}
                        <div className="w-full md:w-1/4 relative group">
                            <label className="block text-xs font-bold text-gray-500 mb-1 left-2">From</label>
                            <select className="w-full p-3 bg-gray-50 rounded-xl outline-none appearance-none cursor-pointer focus:bg-white transition">
                                <option value="">Select City</option>
                                <option>Mumbai</option><option>Delhi</option><option>Kerala</option>
                            </select>
                            <span className="absolute right-4 top-9 pointer-events-none text-gray-400">▼</span>
                        </div>

                        {/* To */}
                        <div className="w-full md:w-1/4 relative group">
                            <label className="block text-xs font-bold text-gray-500 mb-1 left-2">To</label>
                            <select className="w-full p-3 bg-gray-50 rounded-xl outline-none appearance-none cursor-pointer focus:bg-white transition">
                                <option value="">Select City</option>
                                <option>Bangalore</option><option>Goa</option><option>Dubai</option>
                            </select>
                            <span className="absolute right-4 top-9 pointer-events-none text-gray-400">▼</span>
                        </div>

                        {/* Date */}
                        <div className="w-full md:w-1/4 relative group">
                            <label className="block text-xs font-bold text-gray-500 mb-1 left-2">Date</label>
                            <input type="date" className="w-full p-3 bg-gray-50 rounded-xl outline-none appearance-none cursor-pointer focus:bg-white transition scheme-normal" />
                        </div>

                        {/* Search Button */}
                        <button className="w-full md:w-1/4 py-3 px-6 bg-black text-white border-2 border-black font-bold rounded-xl hover:bg-transparent hover:text-black transition duration-300 active:scale-95">
                            Search →
                        </button>
                    </div>
                </div>
            </section>

            {/* === RESULTS SECTION === */}
            <section className="relative z-10 max-w-7xl mx-auto px-6 py-16">
                
                {/* Aurora Glow Background Effect */}
                <div className="absolute top-20 left-1/2 -translate-x-1/2 w-150 h-150 bg-emerald-500/20 blur-[150px] rounded-full -z-10"></div>

                <h2 className="text-2xl font-bold mb-8 text-emerald-400 flex items-center gap-2">
                    <span className="text-xl">✈</span> Search Results
                    <span className="text-sm font-normal text-gray-500 ml-auto">{travelData.length} flights found</span>
                </h2>

                {/* Table Container */}
                <div className="bg-white text-black rounded-2xl overflow-hidden shadow-2xl border border-gray-800/50">
                    
                    {/* Header Row */}
                    <div className="grid grid-cols-[2fr_1fr_1fr_1.5fr] bg-linear-to-r from-gray-50 to-gray-100 p-5 font-bold text-gray-700 border-b-2 border-gray-200">
                        <div>Operator</div>
                        <div>Time</div>
                        <div>Duration</div>
                        <div className="flex justify-between pr-8">Price / Action</div>
                    </div>

                    {/* Flight Rows */}
                    <div className="divide-y divide-gray-100">
                        {travelData.map((trip, index) => (
                            <div key={index} 
                                 onClick={() => handleSelect(trip)}
                                 className={`grid grid-cols-[2fr_1fr_1fr_1.5fr] p-5 items-center transition-all hover:bg-emerald-50 cursor-pointer group ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
                                
                                <div className="font-bold text-lg text-gray-900 group-hover:text-emerald-600 transition-colors flex items-center gap-3">
                                    <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 text-xs font-bold">✈</span>
                                    {trip.operator}
                                    {index === 0 && <span className="ml-2 px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] rounded-md font-bold">BEST SELLER</span>}
                                </div>
                                
                                <div className="text-gray-600 font-medium">{trip.time}</div>
                                <div className="text-gray-500 text-sm">{trip.duration}</div>
                                
                                <div className="flex items-center justify-between gap-4">
                                    <div>
                                        <span className="text-xl font-bold text-gray-900">₹{parseInt(trip.price).toLocaleString("en-IN")}</span>
                                        <div className="text-[11px] text-gray-400">per person</div>
                                    </div>
                                    
                                    <button 
                                        onClick={(e) => { e.stopPropagation(); handleSelect(trip); }}
                                        className="px-5 py-2.5 bg-emerald-500 text-white rounded-lg font-semibold hover:bg-emerald-600 shadow-lg shadow-emerald-500/30 transition transform hover:-translate-y-0.5 active:scale-95"
                                    >
                                        Select
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    
                    {/* Table Footer */}
                    <div className="p-4 bg-gray-50 border-t border-gray-100 text-center text-sm text-gray-500">
                        * Prices include taxes and fees. Seats subject to availability.
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}