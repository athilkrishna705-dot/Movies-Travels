import logo from "../Img-icons/CineTrip-removebg-preview-Picsart-AiImageEnhancer 2.png";

export default function Footer() {
  return (
    <footer className="bg-black/60 text-white border-t border-emerald-500/20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div>
            <img src={logo} alt="CineTrip" className="w-12 h-12 mb-3" />
            <h3 className="text-xl font-bold text-emerald-400 tracking-wide">CINETRIP</h3>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gray-100">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>• Home</li>
              <li>• About Us</li>
              <li>• Movies 📽️</li>
              <li>• Travel 🧳</li>
              <li>• My Account 👤</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gray-100">Support</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>• Help Center</li>
              <li>• FAQs</li>
              <li>• Contact Us</li>
              <li>• Cancellation & Refund Policy</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gray-100">Contact Info</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>• Email: info@cinetrip.com</li>
              <li>• Phone: +91 9000000000</li>
              <li>• Location: Kerala, India</li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gray-100">Follow us</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>• Facebook</li>
              <li>• Instagram</li>
              <li>• Twitter</li>
              <li>• YouTube</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-xs text-gray-400">
          © 2026 YourWebsite. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}