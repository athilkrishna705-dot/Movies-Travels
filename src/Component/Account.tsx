import { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Account() {
    const [isEditMode, setIsEditMode] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    
    // Profile Data
    const [profile, setProfile] = useState({
        fullName: "Athil Krishna.p",
        email: "Athilkrishna705@gmail.com",
        phone: "+91 9876543210",
        password: ""
    });
    
    // Notification Preferences
    const [notifications, setNotifications] = useState({
        email: true,
        travelUpdates: true
    });
    
    // Sample Booking Data
    const bookings = [
        {
            id: 1,
            bookingInfo: "Spider-man",
            date: "25 Nov 2026",
            status: "Confirmed"
        },
        {
            id: 2,
            bookingInfo: "Delhi to Mumbai",
            date: "25 Nov 2026",
            status: "Confirmed"
        },
        {
            id: 3,
            bookingInfo: "Goa Beach Trip",
            date: "15 Dec 2026",
            status: "Pending"
        }
    ];

    return (
        <div className="min-h-screen bg-linear-to-b from-[#062b12] via-black to-[#051510] text-white">
            <Navbar />

            {/* === MAIN CONTENT === */}
            <main className="max-w-6xl mx-auto px-6 py-10">
                
                <h1 className="text-4xl font-bold mb-8">
                    {isEditMode ? 'Edit Profile' : 'User Account'}
                </h1>

                <div className="bg-[#0d1a14]/80 backdrop-blur-sm rounded-[30px] border border-gray-800/50 p-8 md:p-12 shadow-2xl">
                    
                    {!isEditMode ? (
                        /* ================= VIEW MODE ================= */
                        <div className="space-y-8">
                            
                            {/* Profile Section */}
                            <div className="flex flex-col md:flex-row gap-8 pb-8 border-b border-gray-800">
                                
                                {/* Avatar */}
                                <div className="flex flex-col items-center gap-4">
                                    <div className="w-40 h-40 rounded-3xl overflow-hidden bg-linear-to-br from-blue-400 to-blue-600 p-1 shadow-xl shadow-blue-900/30">
                                        <img 
                                            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Athil" 
                                            alt="Profile" 
                                            className="w-full h-full bg-blue-200 rounded-[22px]"
                                        />
                                    </div>
                                </div>

                                {/* Info & Actions */}
                                <div className="flex-1 space-y-4">
                                    <div className="flex justify-between items-start">
                                        <h2 className="text-3xl font-bold">Profile</h2>
                                        <div className="flex gap-3">
                                            <button 
                                                onClick={() => setIsEditMode(true)}
                                                className="px-6 py-2 bg-emerald-500 hover:bg-emerald-600 text-black font-bold rounded-lg transition transform hover:scale-105 active:scale-95"
                                            >
                                                Edit
                                            </button>
                                            <button 
                                                onClick={() => {
                                                    alert('Logged out!');
                                                    window.location.href = '/';
                                                }}
                                                className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition"
                                            >
                                                Logout
                                            </button>
                                        </div>
                                    </div>
                                    
                                    <hr className="border-gray-700 my-4" />
                                    
                                    <div className="space-y-2 text-lg">
                                        <p><span className="text-gray-400">Name:</span> <span className="font-medium ml-2">{profile.fullName}</span></p>
                                        <p><span className="text-gray-400">Email:</span> <span className="font-medium ml-2">{profile.email}</span></p>
                                        <p><span className="text-gray-400">Phone:</span> <span className="font-medium ml-2">{profile.phone}</span></p>
                                    </div>
                                </div>
                            </div>

                            {/* Booking History Section */}
                            <div className="mt-8">
                                <h3 className="text-2xl font-bold mb-6 text-emerald-400">Booking History</h3>
                                
                                <div className="bg-[#151f19] rounded-2xl overflow-hidden border border-gray-800">
                                    
                                    {/* Table Header */}
                                    <div className="grid grid-cols-4 bg-[#1a2620] px-6 py-4 font-bold text-sm uppercase tracking-wider border-b border-gray-700">
                                        <div>Booking Info</div>
                                        <div>Date</div>
                                        <div>Status</div>
                                        <div className="text-right pr-2">Action</div>
                                    </div>

                                    {/* Table Rows */}
                                    <div className="divide-y divide-gray-800/50">
                                        {bookings.map((booking) => (
                                            <div key={booking.id} className="grid grid-cols-4 px-6 py-5 items-center hover:bg-white/2 transition group">
                                                
                                                <div className="font-semibold text-white">{booking.bookingInfo}</div>
                                                <div className="text-gray-300">{booking.date}</div>
                                                <div>
                                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                                        booking.status === 'Confirmed' 
                                                            ? 'bg-emerald-900/40 text-emerald-400 border border-emerald-700' 
                                                            : 'bg-yellow-900/40 text-yellow-400 border border-yellow-700'
                                                    }`}>
                                                        {booking.status}
                                                    </span>
                                                </div>
                                                
                                                <div className="text-right pr-2">
                                                    <button className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold rounded-lg transition opacity-90 hover:opacity-100">
                                                        Cancel
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                        
                                        {bookings.length === 0 && (
                                            <div className="px-6 py-12 text-center text-gray-500">
                                                No bookings found yet
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                        </div>
                    ) : (
                        /* ================= EDIT MODE ================= */
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                            
                            {/* Left Column - Photo */}
                            <div className="lg:col-span-1 flex flex-col items-center gap-6">
                                <div className="w-48 h-48 rounded-3xl overflow-hidden bg-linear-to-br from-blue-400 to-blue-600 p-1 shadow-xl">
                                    <img 
                                        src="https://api.dicebear.com/7.x/avataaars/svg?seed=Athil" 
                                        alt="Profile" 
                                        className="w-full h-full bg-blue-200 rounded-[22px]"
                                    />
                                </div>
                                
                                <label htmlFor="photo-upload" className="cursor-pointer w-full py-3 px-6 bg-transparent border-2 border-gray-600 hover:border-emerald-500 rounded-xl font-semibold transition text-center block">
                                    Change Photo
                                </label>
                                <input id="photo-upload" type="file" accept="image/*" className="hidden" onChange={(e) => console.log(e.target.files)} />
                            </div>

                            {/* Right Column - Form Fields */}
                            <div className="lg:col-span-2 space-y-6">
                                
                                {/* Full Name & Email Row */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium mb-2 text-gray-300">Full Name</label>
                                        <input 
                                            type="text" 
                                            value={profile.fullName}
                                            onChange={(e) => setProfile({...profile, fullName: e.target.value})}
                                            className="w-full bg-[#252f29] border border-gray-700 rounded-xl px-4 py-3.5 focus:border-emerald-500 outline-none transition placeholder:text-gray-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2 text-gray-300">Email Address</label>
                                        <input 
                                            type="email" 
                                            value={profile.email}
                                            onChange={(e) => setProfile({...profile, email: e.target.value})}
                                            className="w-full bg-[#252f29] border border-gray-700 rounded-xl px-4 py-3.5 focus:border-emerald-500 outline-none transition placeholder:text-gray-500"
                                        />
                                    </div>
                                </div>

                                {/* Phone Number */}
                                <div className="max-w-md">
                                    <label className="block text-sm font-medium mb-2 text-gray-300">Phone Number</label>
                                    <input 
                                        type="tel" 
                                        value={profile.phone}
                                        onChange={(e) => setProfile({...profile, phone: e.target.value})}
                                        className="w-full bg-[#252f29] border border-gray-700 rounded-xl px-4 py-3.5 focus:border-emerald-500 outline-none transition placeholder:text-gray-500"
                                    />
                                </div>

                                {/* Password */}
                                <div className="max-w-md relative">
                                    <label className="block text-sm font-medium mb-2 text-gray-300">Password</label>
                                    <div className="relative">
                                        <input 
                                            type={showPassword ? "text" : "password"}
                                            value={profile.password}
                                            onChange={(e) => setProfile({...profile, password: e.target.value})}
                                            placeholder="Enter new password"
                                            className="w-full bg-[#252f29] border border-gray-700 rounded-xl px-4 py-3.5 pr-12 focus:border-emerald-500 outline-none transition placeholder:text-gray-500"
                                        />
                                        <button 
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition"
                                        >
                                            👁
                                        </button>
                                    </div>
                                    <p className="mt-2 text-xs text-gray-500">Leave blank to keep current password</p>
                                </div>

                                <hr className="border-gray-800 my-6" />

                                {/* Notification Preferences */}
                                <div>
                                    <h3 className="text-xl font-bold mb-4">Notification Preferences</h3>
                                    <div className="space-y-4">
                                        
                                        <label className="flex items-center gap-4 cursor-pointer group">
                                            <div className={`w-7 h-7 rounded-md border-2 flex items-center justify-center transition ${notifications.email ? 'bg-emerald-500 border-emerald-400' : 'border-gray-600 bg-transparent'}`}>
                                                {notifications.email && <span className="text-white text-sm font-bold">✓</span>}
                                            </div>
                                            <span className="text-base text-gray-200 group-hover:text-white transition">Email Notifications</span>
                                            <input 
                                                type="checkbox" 
                                                checked={notifications.email}
                                                onChange={(e) => setNotifications({...notifications, email: e.target.checked})}
                                                className="hidden" 
                                            />
                                        </label>

                                        <label className="flex items-center gap-4 cursor-pointer group">
                                            <div className={`w-7 h-7 rounded-md border-2 flex items-center justify-center transition ${notifications.travelUpdates ? 'bg-emerald-500 border-emerald-400' : 'border-gray-600 bg-transparent'}`}>
                                                {notifications.travelUpdates && <span className="text-white text-sm font-bold">✓</span>}
                                            </div>
                                            <span className="text-base text-gray-200 group-hover:text-white transition">Travel & Movie Updates</span>
                                            <input 
                                                type="checkbox" 
                                                checked={notifications.travelUpdates}
                                                onChange={(e) => setNotifications({...notifications, travelUpdates: e.target.checked})}
                                                className="hidden" 
                                            />
                                        </label>

                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex justify-end gap-4 pt-4">
                                    <button 
                                        onClick={() => setIsEditMode(false)}
                                        className="px-8 py-3 bg-transparent border-2 border-gray-600 hover:border-gray-400 rounded-xl font-semibold transition hover:bg-gray-900"
                                    >
                                        Cancel
                                    </button>
                                    <button 
                                        onClick={() => {
                                            alert('Changes saved successfully! ✓');
                                            setIsEditMode(false);
                                        }}
                                        className="px-8 py-3 bg-emerald-500 hover:bg-emerald-600 text-black font-bold rounded-xl transition transform hover:scale-105 active:scale-95 shadow-lg shadow-emerald-900/30"
                                    >
                                        Save changes
                                    </button>
                                </div>

                            </div>
                        </div>
                    )}

                </div>
            </main>

            <Footer />
        </div>
    );
}