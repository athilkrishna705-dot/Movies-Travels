import { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ Import if using buttons
import { Link } from "react-router-dom";

const travelRoutes = [
  {
    id: 1,
    from: "Kerala",
    to: "Mumbai",
    price: 4500,
    logo: "✈️",
    duration: "2h 30m",
    operator: "Indigo"
  },
  {
    id: 2,
    from: "Delhi",
    to: "Goa",
    price: 3800,
    logo: "✈️",
    duration: "2h 15m",
    operator: "SpiceJet"
  },
  {
    id: 3,
    from: "Chennai",
    to: "Bangalore",
    price: 3200,
    logo: "✈️",
    duration: "1h 45m",
    operator: "Air India"
  },
  {
    id: 4,
    from: "Hyderabad",
    to: "Dubai",
    price: 12500,
    logo: "✈️",
    duration: "4h 20m",
    operator: "Emirates"
  },
  {
    id: 5,
    from: "Kolkata",
    to: "Delhi",
    price: 4200,
    logo: "✈️",
    duration: "2h 45m",
    operator: "Vistara"
  },
  {
    id: 6,
    from: "Pune",
    to: "Jaipur",
    price: 2800,
    logo: "✈️",
    duration: "2h 10m",
    operator: "Indigo"
  }
];

export default function PopularTravel() {
  const [expanded, setExpanded] = useState(false);
  const navigate = useNavigate(); // ✅ Initialize navigate
  
  const visibleRoutes = expanded ? travelRoutes : travelRoutes.slice(0, 3);

  const handleBookNow = (routeData: typeof travelRoutes[0]) => {
    // Save route data and navigate to travels page
    sessionStorage.setItem("selectedRoute", JSON.stringify(routeData));
    navigate("/travels"); 
  };

  return (
    <section className="px-6 py-12 bg-linear-to-b from-black via-[#051510] to-transparent relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-100 bg-emerald-500/10 blur-[120px] rounded-full"></div>

      {/* Section Header */}
      <div className="max-w-7xl mx-auto mb-8 flex items-end justify-between">
        <div>
          <span className="text-emerald-500 text-sm font-semibold tracking-widest uppercase">Popular Routes</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-1">
            Explore Travel Destinations
          </h2>
        </div>
        
        {/* View More/Less Toggle */}
        <button 
          onClick={() => setExpanded(!expanded)}
          className="text-sm text-gray-400 hover:text-emerald-400 transition border-b border-dashed border-gray-700 pb-1"
        >
          {expanded ? 'Show Less ↑' : 'View All ↓'}
        </button>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        
        {visibleRoutes.map((route, index) => (
          <div 
            key={route.id}
            className="group bg-linear-to-br from-[#0d1f17]/80 to-[#0a1510]/80 backdrop-blur-md rounded-2xl p-6 
                       border border-emerald-900/30 hover:border-emerald-500/50 transition-all duration-300
                       hover:scale-[1.02] hover:shadow-xl hover:shadow-emerald-900/20"
          >
            
            {/* Top Badge */}
            {index === 0 && (
              <div className="inline-block px-3 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-bold rounded-full mb-3 border border-emerald-700">
                🔥 POPULAR
              </div>
            )}

            {/* Route Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{route.logo}</span>
                <div>
                  <p className="font-bold text-lg text-white">{route.operator}</p>
                  <p className="text-xs text-gray-500">{route.duration}</p>
                </div>
              </div>
              
              {/* Favorite Icon */}
              <button className="text-gray-600 hover:text-red-500 transition">
                ♡
              </button>
            </div>

            {/* City Route */}
            <div className="bg-black/30 rounded-xl p-4 mb-4">
              <div className="flex items-center justify-between">
                <div className="text-center">
                  <p className="text-xl font-bold text-white">{route.from}</p>
                </div>
                
                <div className="flex-1 px-4 flex justify-center">
                  <div className="w-full h-0.5 bg-linear-to-r from-emerald-500/50 via-emerald-500/50 to-emerald-500/50 rounded-full relative">
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-emerald-500 w-6 h-6 rounded-full flex items-center justify-center text-xs text-black shadow-lg shadow-emerald-900/50">
                      ✈
                    </div>
                  </div>
                  <p className="text-xs text-emerald-400 mt-1 font-medium">{route.duration}</p>
                </div>
                
                <div className="text-center">
                  <p className="text-xl font-bold text-white">{route.to}</p>
                </div>
              </div>
            </div>

            {/* Price & Action */}
            <div className="flex items-end justify-between pt-4 border-t border-white/10 gap-3">
              
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">Starting From</p>
                {/* ✅ Fixed: Indian Rupees */}
                <p className="text-2xl font-bold text-emerald-400">₹{route.price.toLocaleString("en-IN")}</p>
              </div>

              {/* Book Now Button */}
              <button 
                onClick={() => handleBookNow(route)}
                className="px-6 py-2.5 bg-white text-black rounded-xl font-bold text-sm
                         hover:bg-emerald-500 hover:text-white transition-all duration-300 
                         transform group-hover:-translate-y-0.5 active:scale-95
                         shadow-md shadow-white/10"
              >
                Book Now →
              </button>
            </div>

            {/* Hover Arrow Effect */}
            <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity flex justify-end">
              <span className="text-emerald-400 text-sm">Click to explore →</span>
            </div>

          </div>
        ))}

      </div>

      {/* Bottom CTA */}
      {!expanded && travelRoutes.length > 3 && (
        <div className="text-center mt-12">
          <Link 
            to="/travels"
            className="px-8 py-3 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded-full 
                     font-semibold hover:bg-emerald-500/30 transition inline-block"
          >
            View All Routes ({travelRoutes.length} Available)
          </Link>
        </div>
      )}

    </section>
  );
}