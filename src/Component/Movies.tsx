import { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Poster from "../Img-icons/SPIDER-MAN_ NO WAY HOME.jpg";
import spidermanBg from "../Img-icons/Spider bg.png";
import { useNavigate } from "react-router-dom";

// ✅ FIXED: Proper image imports (instead of C:/ path)
import tomHolland from "../Img-icons/Tom holland.jpg";
import zendaya from "../Img-icons/Zendaya.jpg";
import andrew from "../Img-icons/Andrew Garfield.jpg";
import tobey from "../Img-icons/Tobey Maguire.jpg";
import jacob from "../Img-icons/Jacob Batalon.jpg";
import willem from "../Img-icons/Willem Dafoe.jpg";

// ✅ FIXED: Cast Data
const castData = [
    { name: "Tom Holland", role: "Peter Parker", img: tomHolland },
    { name: "Zendaya", role: "Michelle Jones", img: zendaya },
    { name: "Andrew Garfield", role: "Peter Parker", img: andrew },
    { name: "Tobey Maguire", role: "Peter Parker", img: tobey },
    { name: "Jacob Batalon", role: "Ned Leeds", img: jacob },
    { name: "Willem Dafoe", role: "Green Goblin", img: willem },
];

export default function MovieDetails() {
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [showSeats, setShowSeats] = useState(false);
    const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

    const navigate = useNavigate();

    const [selectedTheater, setSelectedTheater] = useState("Lulu mall");
    const [selectedDate, setSelectedDate] = useState("22 Oct Mon");

    const seatPrice = 200;
    const rows = ["A", "B", "C", "D", "E", "F", "G"];
    const columns = 10;
    const [paymentSuccess, setPaymentSuccess] = useState(false);

    const toggleSeat = (seat: string) => {
        setSelectedSeats((prev) =>
            prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat]
        );
    };

    return (
        <div className="min-h-screen bg-black text-white">
            <Navbar />

            {/* === HERO SECTION === */}
            <section className="relative h-150 overflow-hidden">
                <img
                    src={spidermanBg}
                    alt="Background"
                    className="absolute inset-0 w-full h-full object-cover opacity-60"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-black/50"></div>

                <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex items-center gap-12">
                    <img
                        src={Poster}
                        alt="Poster"
                        className="hidden md:block w-72 rounded-lg shadow-2xl border-2 border-emerald-500/50 transform hover:scale-105 transition duration-500"
                    />

                    <div className="flex-1 pt-10">
                        <h1 className="text-5xl font-bold mb-4 leading-tight drop-shadow-lg">
                            Spider-man No Way Home
                        </h1>

                        <div className="flex items-center gap-4 mb-6">
                            <span className="px-3 py-1 border border-emerald-500 rounded-full text-sm text-emerald-400">
                                Marvel
                            </span>
                        </div>

                        <p className="text-gray-200 mb-6 leading-relaxed max-w-xl">
                            When Spider‑Man’s identity is revealed, Peter seeks help
                            from Doctor Strange, but things go wrong and villains
                            enter his world.
                        </p>

                        <div className="space-y-3 text-sm font-medium">
                            <p className="flex justify-between max-w-xs">
                                <span className="text-gray-400">Duration:</span>
                                <span>9:00pm</span>
                            </p>
                            <p className="flex justify-between max-w-xs">
                                <span className="text-gray-400">Language:</span>
                                <span>English</span>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* === CAST SECTION (FIXED IMAGES) === */}
            <section className="max-w-7xl mx-auto px-6 py-12 bg-linear-to-b from-black to-green-900/10">
                <h2 className="text-3xl font-bold mb-8">Cast</h2>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                    {castData.map((actor, index) => (
                        <div key={index} className="text-center group cursor-pointer">
                            <div className="relative w-32 h-32 mx-auto mb-4 rounded-lg overflow-hidden border border-white/10 group-hover:border-emerald-500 transition">
                                <img
                                    src={actor.img}
                                    alt={actor.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <p className="font-semibold text-sm text-white">{actor.name}</p>
                            <p className="text-xs text-gray-400">{actor.role}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* === THEATER === */}
            <section className="max-w-7xl mx-auto px-6 py-8">
                <h2 className="text-2xl font-semibold mb-6">Theater</h2>
                <div className="flex gap-4 flex-wrap">
                    {["Thrissur", "Lulu mall", "Trivandrum"].map((city) => (
                        <button
                            key={city}
                            onClick={() => setSelectedTheater(city)}
                            className={`px-6 py-2 rounded-full border transition flex items-center gap-2 ${selectedTheater === city
                                ? "bg-emerald-500 text-black border-emerald-500"
                                : "border-white/40 hover:bg-white/10"
                                }`}
                        >
                            📍 {city}
                        </button>
                    ))}
                </div>
            </section>

            {/* === DATE SECTION (FIXED BUTTONS) === */}
            <section className="max-w-7xl mx-auto px-6 py-8">
                <h2 className="text-2xl font-semibold mb-6">Date</h2>

                <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                    {[
                        "22 Oct Mon",
                        "23 Oct Tue",
                        "24 Oct Wed",
                        "25 Oct Thu",
                        "26 Oct Fri",
                        "27 Oct Sat",
                    ].map((date) => (
                        <button
                            key={date}
                            onClick={() => setSelectedDate(date)}
                            className={`py-4 rounded-lg border transition text-center ${selectedDate === date
                                ? "bg-emerald-500 text-black border-emerald-500"
                                : "border-white/40 hover:bg-white/10"
                                }`}
                        >
                            <div className="text-sm font-bold">
                                {date.split(" ").slice(0, 2).join(" ")}
                            </div>
                            <div className="text-xs text-gray-400">
                                {date.split(" ")[2]}
                            </div>
                        </button>
                    ))}
                </div>
            </section>

            {/* === TIME SECTION === */}
            <section className="max-w-7xl mx-auto px-6 pb-12">
                <h2 className="text-2xl font-semibold mb-6">Time</h2>

                <div className="flex gap-4 flex-wrap mb-8">
                    {["15:00 pm", "17:30 pm", "20:00 pm", "1:00 am"].map((time) => (
                        <button
                            key={time}
                            onClick={() => setSelectedTime(time)}
                            className={`px-6 py-2 rounded-md border transition ${selectedTime === time
                                ? "bg-emerald-500 text-black border-emerald-500"
                                : "border-white/40 hover:bg-white/10"
                                }`}
                        >
                            {time}
                        </button>
                    ))}
                </div>

                {selectedTime && !showSeats && (
                    <button
                        onClick={() => setShowSeats(true)}
                        className="px-10 py-3 bg-emerald-600 hover:bg-emerald-700 rounded-xl font-semibold shadow-lg shadow-emerald-500/30 transition animate-pulse"
                    >
                        Next
                    </button>
                )}
            </section>

            {/* === 6. SEAT SELECTION (Same as Before) === */}
            {showSeats && (
                <section className="max-w-7xl mx-auto px-6 pb-16">
                    <h2 className="text-3xl font-semibold mb-8">Seat Selection</h2>

                    <div className="bg-white/10 backdrop-blur-md p-10 rounded-2xl border border-white/10">

                        <div className="text-center mb-10">
                            <div className="w-3/4 mx-auto h-3 bg-emerald-500 rounded-full blur-[2px]"></div>
                            <p className="text-sm text-gray-400 mt-2 uppercase tracking-widest">Screen This Way ➔</p>
                        </div>

                        <div className="space-y-3">
                            {rows.map((row) => (
                                <div key={row} className="flex justify-center gap-3">
                                    {Array.from({ length: columns }).map((_, i) => {
                                        const seat = `${row}${i + 1}`;
                                        return (
                                            <button
                                                key={seat}
                                                onClick={() => toggleSeat(seat)}
                                                className={`w-10 h-10 rounded-lg text-sm font-bold transition-all ${selectedSeats.includes(seat)
                                                    ? "bg-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.6)] scale-110"
                                                    : "bg-white/20 text-white hover:bg-white/40"
                                                    }`}
                                            >
                                                {seat}
                                            </button>
                                        );
                                    })}
                                </div>
                            ))}
                        </div>

                        {/* Legend */}
                        <div className="flex justify-center gap-8 mt-10 text-sm text-gray-400">
                            <div className="flex items-center gap-2"><div className="w-4 h-4 bg-white/20 rounded"></div> Available</div>
                            <div className="flex items-center gap-2"><div className="w-4 h-4 bg-emerald-500 rounded"></div> Selected</div>
                        </div>

                        <div className="mt-12 border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                            <div className="text-center md:text-left">
                                <p className="text-xs text-gray-400 uppercase">TOTAL</p>
                                <p className="text-2xl font-bold">₹ {(selectedSeats.length * seatPrice).toLocaleString("en-IN")}</p>
                            </div>

                            <div className="text-center md:text-right min-w-37.5">
                                <p className="text-xs text-gray-400 uppercase">SEATS</p>
                                <p className="text-emerald-400 font-mono font-bold">{selectedSeats.join(", ") || "--"}</p>
                            </div>

                            <button
                                onClick={() => setPaymentSuccess(true)}
                                className="px-12 py-4 bg-emerald-600 hover:bg-emerald-700 rounded-xl font-bold text-lg shadow-lg shadow-emerald-500/30 transition"
                            >
                                Proceed Payment
                            </button>
                        </div>
                    </div>
                </section>
            )}
            {/* ✅ PAYMENT SUCCESS MODAL */}
            {paymentSuccess && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">

                    <div className="bg-black border border-white/20 rounded-3xl w-[90%] md:w-125 p-10 text-center relative shadow-2xl">

                        {/* Close Button */}
                        <button
                            onClick={() => setPaymentSuccess(false)}
                            className="absolute top-5 right-5 text-white text-xl"
                        >
                            ✕
                        </button>

                        {/* Green Tick */}
                        <div className="flex justify-center mb-6">
                            <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center text-4xl text-white shadow-lg">
                                ✓
                            </div>
                        </div>

                        <h2 className="text-3xl font-bold mb-4">
                            Payment Successfully
                        </h2>

                        <p className="text-gray-400 mb-6">
                            Your movie tickets have been booked successfully.
                        </p>

                        <button
                            onClick={() => navigate("/home")} // ✅ Change this from setPaymentSuccess(false) to navigate("/home")
                            className="px-8 py-3 bg-emerald-600 hover:bg-emerald-700 rounded-lg font-semibold"
                        >
                            Done
                        </button>
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
}