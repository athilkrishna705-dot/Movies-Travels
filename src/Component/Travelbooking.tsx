import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ Import navigate
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function TravelBooking() {
    // States
    const [currentStep, setCurrentStep] = useState(1);
    const [showSuccess, setShowSuccess] = useState(false);
    const [contactInfo, setContactInfo] = useState({ email: "", phone: "" });
    const [selectedSeats, setSelectedSeats] = useState(["31B", "34F"]);
    const [paymentMethod, setPaymentMethod] = useState("card");
    const [selectedFlight, setSelectedFlight] = useState<any>(null);
    const [cardDetails, setCardDetails] = useState({ number: "", expiry: "", cvv: "", name: "" });

    // ✅ Navigate hook (CRITICAL!)
    const navigate = useNavigate();

    // Get flight data
    useEffect(() => {
        const saved = sessionStorage.getItem("selectedTrip");
        if (saved) setSelectedFlight(JSON.parse(saved));
    }, []);

    // Seat Map Data
    const seatRows = [
        { row: 28, seats: [{s:"28A",status:"unavailable"},{s:"28B",status:"unavailable"},{s:"28C",status:"available"},{s:"28D",status:"unavailable"},{s:"28E",status:"available"},{s:"28F",status:"available"}] },
        { row: 29, seats: [{s:"29A",status:"available"},{s:"29B",status:"selected"},{s:"29C",status:"unavailable"},{s:"29D",status:"unavailable"},{s:"29E",status:"unavailable"},{s:"29F",status:"selected"}] },
        { row: 30, seats: [{s:"30A",status:"selected"},{s:"30B",status:"available"},{s:"30C",status:"available"},{s:"30D",status:"selected"},{s:"30E",status:"available"},{s:"30F",status:"available"}] },
        { row: 31, seats: [{s:"31A",status:"available"},{s:"31B",status:"selected"},{s:"31C",status:"available"},{s:"31D",status:"available"},{s:"31E",status:"available"},{s:"31F",status:"available"}] },
        { row: 32, seats: [{s:"32A",status:"available"},{s:"32B",status:"available"},{s:"32C",status:"selected"},{s:"32D",status:"available"},{s:"32E",status:"selected"},{s:"32F",status:"available"}] },
        { row: 33, seats: [{s:"33A",status:"available"},{s:"33B",status:"available"},{s:"33C",status:"available"},{s:"33D",status:"selected"},{s:"33E",status:"available"},{s:"33F",status:"available"}] },
        { row: 34, seats: [{s:"34A",status:"available"},{s:"34B",status:"selected"},{s:"34C",status:"available"},{s:"34D",status:"available"},{s:"34E",status:"available"},{s:"34F",status:"selected"}] },
    ];

    const toggleSeat = (seat: string) => {
        if (selectedSeats.includes(seat)) {
            setSelectedSeats(selectedSeats.filter(s => s !== seat));
        } else {
            setSelectedSeats([...selectedSeats, seat]);
        }
    };

    const handlePay = () => setShowSuccess(true);

    return (
        <div className="min-h-screen bg-linear-to-b from-[#0a2010] via-black to-[#051510] text-white">
            <Navbar />

            {/* PROGRESS BAR + BACK BUTTON */}
            <div className="max-w-7xl mx-auto px-6 pt-8">
                
                {/* ✅ FIXED BACK BUTTON - Uses proper React Router */}
                <div className="flex items-center justify-between mb-6">
                    <button
                        onClick={() => navigate('/travels')} // ✅ Proper route!
                        className="text-emerald-400 hover:text-white transition flex items-center gap-2 text-sm font-medium group"
                    >
                        <span className="group-hover:-translate-x-1 transition-transform text-lg">←</span>
                        Back to Search Results
                    </button>
                    
                    <div className="hidden md:block text-xs text-gray-500">
                        Booking Reference #TRV{Math.floor(Math.random()*90000)+10000}
                    </div>
                </div>

                {/* Progress Steps */}
                <div className="bg-[#0d2b1e] rounded-2xl p-6 flex items-center justify-between border border-emerald-900/30">
                    {[
                        { num: 1, label: "Review\nSelection" },
                        { num: 2, label: "Passenger\nDetails" },
                        { num: 3, label: "Seat Selection" },
                        { num: 4, label: "Payment" }
                    ].map((step, idx) => (
                        <div key={step.num} className="flex items-center flex-1">
                            <div className={`flex flex-col items-center ${idx > currentStep ? 'opacity-40' : ''}`}>
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all 
                                    ${currentStep > step.num ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-900/50' :
                                      currentStep === step.num ? 'bg-emerald-500 text-white ring-4 ring-emerald-500/30' : 'bg-gray-700 text-gray-300'}`}>
                                    {currentStep > step.num ? '✓' : step.num}
                                </div>
                                <span className={`text-xs mt-2 whitespace-pre-line text-center ${currentStep >= step.num ? 'text-emerald-400 font-semibold' : 'text-gray-400'}`}>
                                    Step {step.num}<br/>{step.label}
                                </span>
                            </div>
                            {idx < 3 && (
                                <div className={`flex-1 h-0.75 mx-4 -mt-5 ${currentStep > step.num ? 'bg-emerald-500' : 'bg-gray-700'}`}></div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* MAIN CONTENT */}
            <div className="max-w-7xl mx-auto px-6 py-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* LEFT COLUMN */}
                    <div className="lg:col-span-2 space-y-6">

                        {/* STEP 1: REVIEW */}
                        {currentStep === 1 && (
                            <div className="space-y-6 animate-fadeIn">
                                <div><h2 className="text-4xl font-bold mb-2">Review Your Selection</h2><p className="text-gray-400">Confirm your flight details before proceeding</p></div>

                                <div className="bg-[#0d1f17] rounded-2xl p-8 border border-emerald-900/20 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-600/10 rounded-full blur-3xl"></div>

                                    <div className="relative z-10">
                                        <div className="flex justify-between items-start mb-6">
                                            <div className="flex items-center gap-4">
                                                <div className="bg-linear-to-br from-blue-500 to-blue-700 w-16 h-16 rounded-xl flex items-center justify-center text-3xl shadow-lg shadow-blue-900/50">✈</div>
                                                <div>
                                                    <h3 className="font-bold text-2xl">{selectedFlight?.operator || "Indigo Airlines"}</h3>
                                                    <p className="text-emerald-400 font-medium">Flight {selectedFlight?.flightNumber || "IG-452"}</p>
                                                </div>
                                            </div>
                                            <div className="bg-emerald-900/40 text-emerald-400 px-4 py-2 rounded-lg text-sm font-bold border border-emerald-800 backdrop-blur-sm">Economy Class</div>
                                        </div>

                                        <div className="grid grid-cols-3 gap-6 bg-black/40 rounded-xl p-6 border border-gray-800/50">
                                            <div>
                                                <div className="text-gray-500 text-xs uppercase tracking-widest mb-1">Departure</div>
                                                <div className="text-4xl font-bold mt-1">{selectedFlight?.time || "10:30 AM"}</div>
                                                <div className="text-gray-300 text-lg mt-1">Delhi (DEL)</div>
                                            </div>
                                            <div className="flex flex-col justify-center items-center">
                                                <div className="text-sm text-gray-400 font-semibold mb-2">{selectedFlight?.duration || "3h 30m"}</div>
                                                <div className="my-3 relative"><div className="h-0.5 w-full bg-gray-700 rounded-full"></div><div className="absolute top-1/2 left-0 w-full h-0.5 bg-emerald-500 rounded-full" style={{width:'60%'}}></div><div className="absolute top-1/2 left-[60%] -translate-x-1/2 -translate-y-1/2 bg-emerald-500 rounded-full p-1.5"><svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"/></svg></div></div>
                                                <div className="text-xs text-emerald-400 font-bold tracking-wider">DIRECT FLIGHT</div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-gray-500 text-xs uppercase tracking-widest mb-1">Arrival</div>
                                                <div className="text-4xl font-bold mt-1">02:00 PM</div>
                                                <div className="text-gray-300 text-lg mt-1">Mumbai (BOM)</div>
                                            </div>
                                        </div>

                                        <div className="mt-8 pt-6 border-t border-gray-800 flex justify-between items-end">
                                            <div>
                                                <span className="text-gray-400 text-sm block mb-1">Total Amount (per passenger)</span>
                                                <div className="text-4xl font-bold text-white">₹{parseInt(selectedFlight?.price||"4500").toLocaleString("en-IN")}</div>
                                                <div className="text-xs text-green-400 mt-1">✓ Includes taxes & fees</div>
                                            </div>
                                            
                                            <button onClick={() => setCurrentStep(2)} className="px-10 py-4 bg-emerald-600 hover:bg-emerald-500 rounded-xl font-bold text-black shadow-lg shadow-emerald-900/50 transition transform hover:scale-105 active:scale-95">Continue to Details →</button>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-[#0d1f17]/50 rounded-xl p-4 border border-gray-800/50 flex items-start gap-3"><span className="text-xl">🧳</span><div><h4 className="font-semibold text-sm">Baggage Allowance</h4><p className="text-xs text-gray-400">15kg Check-in + 7kg Cabin</p></div></div>
                                    <div className="bg-[#0d1f17]/50 rounded-xl p-4 border border-gray-800/50 flex items-start gap-3"><span className="text-xl">🍽️</span><div><h4 className="font-semibold text-sm">Meal Options</h4><p className="text-xs text-gray-400">Complimentary snacks served</p></div></div>
                                </div>
                            </div>
                        )}

                        {/* STEP 2: PASSENGER DETAILS */}
                        {currentStep === 2 && (
                            <div className="space-y-6 animate-fadeIn">
                                <div><h2 className="text-4xl font-bold mb-2">Passenger Details</h2><p className="text-gray-400">Enter traveler information as per ID</p></div>

                                <div className="bg-[#0d1f17] rounded-2xl p-8 border border-emerald-900/20">
                                    <h3 className="text-lg font-semibold mb-6 flex items-center gap-2"><span className="text-emerald-500">✉</span> Contact Information</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div><label className="block text-sm text-gray-400 mb-2">Email Address</label><input type="email" value={contactInfo.email} onChange={(e)=>setContactInfo({...contactInfo,email:e.target.value})} placeholder="john.doe@example.com" className="w-full bg-transparent border border-gray-700 rounded-xl px-4 py-3.5 focus:border-emerald-500 outline-none transition"/></div>
                                        <div><label className="block text-sm text-gray-400 mb-2">Phone Number</label><input type="tel" value={contactInfo.phone} onChange={(e)=>setContactInfo({...contactInfo,phone:e.target.value})} placeholder="+91 98765 43210" className="w-full bg-transparent border border-gray-700 rounded-xl px-4 py-3.5 focus:border-emerald-500 outline-none transition"/></div>
                                    </div>
                                </div>

                                <div className="bg-[#0d1f17] rounded-2xl p-8 border border-emerald-900/20">
                                    <h3 className="text-lg font-semibold mb-6 flex items-center gap-2"><span className="text-emerald-500">👤</span> Passenger 1 (Adult)</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div><label className="block text-sm text-gray-400 mb-2">First Name</label><input type="text" placeholder="John" className="w-full bg-transparent border border-gray-700 rounded-xl px-4 py-3.5 focus:border-emerald-500 outline-none"/></div>
                                        <div><label className="block text-sm text-gray-400 mb-2">Last Name</label><input type="text" placeholder="Doe" className="w-full bg-transparent border border-gray-700 rounded-xl px-4 py-3.5 focus:border-emerald-500 outline-none"/></div>
                                        <div><label className="block text-sm text-gray-400 mb-2">Date of Birth</label><input type="date" className="w-full bg-transparent border border-gray-700 rounded-xl px-4 py-3.5 focus:border-emerald-500 outline-none scheme-normal"/></div>
                                        <div><label className="block text-sm text-gray-400 mb-2">Gender</label><select className="w-full bg-[#151f19] border border-gray-700 rounded-xl px-4 py-3.5 focus:border-emerald-500 outline-none appearance-none"><option>Select</option><option>Male</option><option>Female</option></select></div>
                                        <div><label className="block text-sm text-gray-400 mb-2">Nationality</label><select className="w-full bg-[#151f19] border border-gray-700 rounded-xl px-4 py-3.5 focus:border-emerald-500 outline-none appearance-none"><option>Select</option><option>Indian</option><option>Other</option></select></div>
                                        <div><label className="block text-sm text-gray-400 mb-2">Passport / ID Number</label><input type="text" placeholder="A12345678" className="w-full bg-transparent border border-gray-700 rounded-xl px-4 py-3.5 focus:border-emerald-500 outline-none"/></div>
                                    </div>
                                    <div className="mt-6 flex items-center gap-3 cursor-pointer hover:text-emerald-400 transition"><div className="w-5 h-5 border-2 border-gray-600 rounded"></div><span className="text-sm text-gray-300">Add Frequent Flyer Number (Optional)</span></div>
                                </div>
                                
                                <button className="w-full border-2 border-dashed border-gray-700 rounded-2xl py-4 text-gray-400 hover:text-emerald-400 hover:border-emerald-500 transition flex items-center justify-center gap-2 group"><span className="text-xl group-hover:scale-110 transition-transform">⊕</span>Add Another Passenger</button>
                            </div>
                        )}

                        {/* STEP 3: SEAT SELECTION */}
                        {currentStep === 3 && (
                            <div className="space-y-6 animate-fadeIn">
                                <div><h2 className="text-4xl font-bold mb-2">Seat Selection</h2><p className="text-gray-400">Select your preferred seats (₹400 extra per seat)</p></div>

                                <div className="bg-[#0d1f17] rounded-2xl p-6 border border-emerald-900/20 flex justify-between items-center">
                                    <div className="flex items-center gap-4"><div className="bg-blue-600 w-12 h-12 rounded-xl flex items-center justify-center text-xl">✈</div><div><h3 className="font-bold">{selectedFlight?.operator || "SkyWings Airlines"}</h3><p className="text-gray-400 text-xs">{selectedFlight?.time} → 02:00 PM</p></div></div>
                                    <div className="text-right hidden md:block"><div className="text-xl font-bold">{selectedFlight?.duration || "3h 30m"}</div><div className="text-xs text-gray-400">DEL → BOM</div></div>
                                </div>

                                <div className="bg-[#0d1f17] rounded-2xl p-5 border border-emerald-900/20 flex gap-8 text-sm">
                                    <div className="flex items-center gap-2"><div className="w-6 h-6 bg-emerald-600 rounded border-2 border-emerald-400"></div><span>Selected</span></div>
                                    <div className="flex items-center gap-2"><div className="w-6 h-6 bg-gray-700 rounded"></div><span>Available</span></div>
                                    <div className="flex items-center gap-2"><div className="w-6 h-6 bg-gray-900 rounded line-through opacity-50"></div><span>Taken</span></div>
                                </div>

                                <div className="bg-[#0d1f17] rounded-2xl p-8 border border-emerald-900/20 overflow-x-auto">
                                    <div className="flex justify-end mb-4 text-gray-400 text-xs"><span className="border border-gray-700 px-2 py-1 rounded">✈ Cockpit Front</span></div>
                                    
                                    <div className="grid grid-cols-7 gap-2 mb-2 pl-2 pr-2"><div></div>{['A','B','C',' ','D','E','F'].map(c=><div key={c} className="text-center text-xs text-gray-500 font-bold">{c}</div>)}</div>
                                    
                                    <div className="space-y-2">
                                        {seatRows.map(row=>(
                                            <div key={row.row} className="grid grid-cols-7 gap-2 items-center">
                                                <div className="text-xs text-gray-500 pl-1">{row.row}</div>
                                                {row.seats.map((seat,i)=>{
                                                    const isSelected = selectedSeats.includes(seat.s);
                                                    return (<button key={seat.s} onClick={()=>toggleSeat(seat.s)} disabled={seat.status==='unavailable'} className={`w-10 h-10 rounded-lg text-xs font-bold transition-all ${isSelected?'bg-emerald-600 text-white border-2 border-emerald-400 scale-105 shadow-lg shadow-emerald-900/30':seat.status==='unavailable'?'bg-gray-900/80 text-gray-600 cursor-not-allowed line-through':'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white'} ${i===2?'mr-4':''}`}>{seat.status==='unavailable'?'×':seat.s.slice(-1)}</button>);
                                                })}
                                                <div className="text-xs text-gray-500 pr-1">{row.row}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-[#0d1f17] rounded-2xl p-6 border border-emerald-900/20 flex justify-between items-center">
                                    <div><span className="text-gray-400 text-xs block">Selected Seats ({selectedSeats.length})</span><div className="text-emerald-400 font-mono font-bold text-lg">{selectedSeats.join(", ")||"None"}</div></div>
                                    <div className="text-right"><span className="text-gray-400 text-xs block">Seat Fees</span><span className="text-2xl font-bold">+₹{(selectedSeats.length*400).toLocaleString()}</span></div>
                                </div>
                            </div>
                        )}

                        {/* STEP 4: PAYMENT */}
                        {currentStep===4&&(
                            <div className="space-y-6 animate-fadeIn">
                                <div><h2 className="text-4xl font-bold mb-2">Payment</h2><p className="text-gray-400">Securely complete your booking</p></div>

                                <div className="bg-[#0d1f17] rounded-2xl p-8 border border-emerald-900/20 space-y-6">
                                    <div><h4 className="mb-4 font-semibold">Payment Method</h4><div className="grid grid-cols-3 gap-4">{[{id:'card',icon:'💳',label:'Card'},{id:'paypal',icon:'🅿️',label:'PayPal'},{id:'apple',icon:'🍎',label:'Apple Pay'}].map(m=><button key={m.id} onClick={()=>setPaymentMethod(m.id)} className={`py-4 rounded-xl border-2 transition flex items-center justify-center gap-2 font-medium ${paymentMethod===m.id?'border-emerald-500 bg-emerald-950 text-white':'border-gray-700 bg-transparent text-gray-300 hover:border-gray-600'}`}>{<span>{m.icon}</span>}{m.label}</button>)}</div></div>

                                    {paymentMethod==='card'&&(<>
                                        <div><label className="block text-sm text-gray-400 mb-2">Country</label><select className="w-full bg-transparent border border-gray-700 rounded-xl px-4 py-3 focus:border-emerald-500 outline-none appearance-none"><option className="bg-gray-900">India</option><option className="bg-gray-900">United States</option></select></div>
                                        
                                        <h4 className="font-semibold mt-6 mb-4">Card Details</h4>
                                        <div className="space-y-4">
                                            <input type="text" value={cardDetails.number} onChange={(e)=>setCardDetails({...cardDetails,number:e.target.value})} placeholder="1234 5678 9012 3456" maxLength={16} className="w-full bg-transparent border border-gray-700 rounded-xl px-4 py-3.5 focus:border-emerald-500 outline-none"/>
                                            <div className="grid grid-cols-2 gap-4">
                                                <input type="text" value={cardDetails.expiry} onChange={(e)=>setCardDetails({...cardDetails,expiry:e.target.value})} placeholder="MM/YY" maxLength={5} className="w-full bg-transparent border border-gray-700 rounded-xl px-4 py-3.5 focus:border-emerald-500 outline-none"/>
                                                <input type="text" value={cardDetails.cvv} onChange={(e)=>setCardDetails({...cardDetails,cvv:e.target.value})} placeholder="CVV" maxLength={4} className="w-full bg-transparent border border-gray-700 rounded-xl px-4 py-3.5 focus:border-emerald-500 outline-none"/>
                                            </div>
                                            <input type="text" value={cardDetails.name} onChange={(e)=>setCardDetails({...cardDetails,name:e.target.value})} placeholder="Cardholder Name" className="w-full bg-transparent border border-gray-700 rounded-xl px-4 py-3.5 focus:border-emerald-500 outline-none"/>
                                        </div>
                                        <div className="flex items-center gap-3"><input type="checkbox" id="save" className="w-4 h-4 accent-emerald-500"/><label htmlFor="save" className="text-sm text-gray-300">Save card for future bookings</label></div>
                                        
                                        <h4 className="font-semibold mt-8 mb-4">Billing Address</h4>
                                        <input type="text" placeholder="Street Address" className="w-full bg-transparent border border-gray-700 rounded-xl px-4 py-3.5 focus:border-emerald-500 outline-none mb-4"/>
                                        <div className="grid grid-cols-2 gap-4">
                                            <input type="text" placeholder="City" className="w-full bg-transparent border border-gray-700 rounded-xl px-4 py-3.5 focus:border-emerald-500 outline-none"/>
                                            <input type="text" placeholder="PIN Code" className="w-full bg-transparent border border-gray-700 rounded-xl px-4 py-3.5 focus:border-emerald-500 outline-none"/>
                                        </div>
                                    </>)}

                                    <div className="border border-emerald-900/50 rounded-xl p-4 flex gap-3 items-start mt-6 bg-emerald-950/20">
                                        <span className="text-emerald-500 text-xl">🔒</span>
                                        <div><h5 className="font-semibold text-sm text-white">Your payment information is secure</h5><p className="text-xs text-gray-400 mt-1">We use industry-standard encryption to protect your data</p></div>
                                    </div>
                                </div>
                            </div>
                        )}

                    </div>

                    {/* RIGHT COLUMN - BOOKING SUMMARY */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24 bg-[#0d1f17]/90 backdrop-blur-md rounded-2xl p-6 border border-emerald-900/30 shadow-2xl">
                            
                            <h3 className="text-xl font-bold mb-6 border-b border-gray-800 pb-4">Booking Summary</h3>

                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 bg-white/90 rounded-xl flex items-center justify-center text-3xl text-green-600 shadow-inner">✈</div>
                                <div><h4 className="font-bold text-lg leading-tight">{selectedFlight?.operator || "SkyWings Airlines"}</h4><p className="text-gray-400 text-sm">Flight {selectedFlight?.flightNumber || "SW-1234"}</p></div>
                            </div>

                            <div className="flex justify-between items-center mb-6 pb-6 border-b border-gray-800">
                                <div><div className="text-3xl font-bold">DEL</div><div className="text-xs text-gray-400">New Delhi</div></div>
                                <div className="flex-1 px-4 text-center"><div className="border-t-2 border-dashed border-gray-700 my-2"></div><div className="text-xs text-emerald-400 font-bold">✈ {selectedFlight?.duration||"2h 30m"}</div></div>
                                <div className="text-right"><div className="text-3xl font-bold">BOM</div><div className="text-xs text-gray-400">Mumbai</div></div>
                            </div>

                            <div className="space-y-3 text-sm mb-6">
                                <div className="flex justify-between"><span className="text-gray-400">Date</span><span>Dec 25, 2024</span></div>
                                <div className="flex justify-between"><span className="text-gray-400">Departure</span><span>{selectedFlight?.time||"10:30 AM"}</span></div>
                                <div className="flex justify-between"><span className="text-gray-400">Arrival</span><span>02:00 PM</span></div>
                                <div className="flex justify-between"><span className="text-gray-400">Passengers</span><span>1 Adult</span></div>
                            </div>

                            <div className="border-t border-gray-800 my-6 space-y-3 pt-4">
                                <div className="flex justify-between text-sm"><span className="text-gray-400">Base Fare</span><span>₹{parseInt(selectedFlight?.price||"4500").toLocaleString()}</span></div>
                                <div className="flex justify-between text-sm"><span className="text-gray-400">Taxes & Fees</span><span>₹850</span></div>
                                {currentStep>=3&&<div className="flex justify-between text-sm"><span className="text-gray-400">Seat Fee ({selectedSeats.length} seats)</span><span>₹{(selectedSeats.length*400).toLocaleString()}</span></div>}
                            </div>

                            <div className="pt-4 border-t border-gray-800 flex justify-between items-baseline">
                                <span className="text-gray-300 font-semibold">Total Amount</span>
                                <span className="text-3xl font-bold text-emerald-400">₹{(parseInt(selectedFlight?.price||"4500")+850+(currentStep>=3?selectedSeats.length*400:0)).toLocaleString()}</span>
                            </div>

                            <div className="mt-6 bg-emerald-950/30 rounded-lg p-3 flex items-center gap-2 text-emerald-400 text-xs border border-emerald-900/50">
                                <span>🛡️</span><span>Secure booking guaranteed • Refundable as per airline policy</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* BOTTOM BUTTONS */}
            <div className="max-w-7xl mx-auto px-6 py-8">
                <div className="flex justify-between items-center">
                    <button onClick={()=>setCurrentStep(Math.max(1,currentStep-1))} className="px-10 py-4 border-2 border-gray-700 rounded-xl font-semibold hover:bg-gray-900 transition flex items-center gap-2 text-gray-300">← Back</button>
                    
                    {currentStep<4?(
                        <button onClick={()=>setCurrentStep(currentStep+1)} className="px-10 py-4 bg-emerald-600 hover:bg-emerald-500 rounded-xl font-bold text-black shadow-lg shadow-emerald-900/50 transition flex items-center gap-2 group">Continue to {currentStep===1?'Passengers':currentStep===2?'Seats':'Payment'}<span className="group-hover:translate-x-1 transition-transform">→</span></button>
                    ):(
                        <button onClick={handlePay} className="px-12 py-4 bg-emerald-600 hover:bg-emerald-500 rounded-xl font-bold text-black shadow-lg shadow-emerald-900/50 transition flex items-center gap-2">Pay Now 💳</button>
                    )}
                </div>
            </div>

            {/* SUCCESS MODAL */}
            {showSuccess&&(
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md">
                    <div className="relative bg-[#0d1f17] border border-gray-700 rounded-[40px] w-[90%] max-w-md p-12 text-center shadow-2xl animate-modalPopup">
                        
                        <button onClick={()=>setShowSuccess(false)} className="absolute top-6 right-6 text-3xl text-white hover:text-red-400 transition">✕</button>
                        
                        <div className="flex justify-center mb-8"><div className="w-28 h-28 bg-emerald-500 rounded-full flex items-center justify-center text-5xl text-white shadow-[0_0_60px_rgba(16,185,129,0.6)]">✓</div></div>
                        
                        <h2 className="text-4xl font-bold mb-4 tracking-wide">Payment Successful!</h2>
                        <p className="text-gray-400 mb-8">Your booking is confirmed.</p>
                        
                        <button onClick={()=>navigate('/home')} className="px-10 py-3 bg-emerald-600 hover:bg-emerald-500 rounded-xl font-bold text-black transition mr-3">Home 🏠</button>
                        <button onClick={()=>setShowSuccess(false)} className="px-10 py-3 border border-gray-600 hover:border-white rounded-xl font-bold transition text-white">View Ticket 🎫</button>
                    </div>
                </div>
            )}

            <Footer />

            <style>{`
                @keyframes fadeIn{from{opacity:0;transform:translateY(15px)}to{opacity:1;transform:translateY(0)}}
                @keyframes modalPopup{from{opacity:0;scale:0.92}to{opacity:1;scale:1}}
                .animate-fadeIn{animation:fadeIn .4s ease-out}
                .animate-modalPopup{animation:modalPopup .3s cubic-bezier(.16,1,.3,1)}
            `}</style>
        </div>
    );
}