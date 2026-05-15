import { useState } from 'react';

const App = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* NAVBAR */}
      <nav className="bg-black/90 backdrop-blur-md text-white px-6 md:px-12 py-4 flex justify-between items-center fixed w-full top-0 z-50 shadow-lg">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight bg-gradient-to-r from-white to-yellow-400 bg-clip-text text-transparent">
            Royal Paradise
          </h1>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-8 items-center">
          <a href="#" className="hover:text-yellow-400 transition-colors">Home</a>
          <a href="#" className="hover:text-yellow-400 transition-colors">Rooms</a>
          <a href="#" className="hover:text-yellow-400 transition-colors">Dining</a>
          <a href="#" className="hover:text-yellow-400 transition-colors">Spa</a>
          <button className="bg-yellow-500 text-black px-6 py-2 rounded-full font-semibold hover:bg-yellow-400 hover:scale-105 transition-all duration-300 shadow-lg">
            Book Now →
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed top-16 left-0 right-0 bg-black/95 backdrop-blur-md z-40 md:hidden animate-slideDown">
          <div className="flex flex-col items-center space-y-4 py-6">
            <a href="#" className="text-white hover:text-yellow-400 transition-colors">Home</a>
            <a href="#" className="text-white hover:text-yellow-400 transition-colors">Rooms</a>
            <a href="#" className="text-white hover:text-yellow-400 transition-colors">Dining</a>
            <a href="#" className="text-white hover:text-yellow-400 transition-colors">Spa</a>
            <button className="bg-yellow-500 text-black px-8 py-3 rounded-full font-semibold w-40">
              Book Now
            </button>
          </div>
        </div>
      )}

      {/* HERO */}
      <section className="relative flex flex-col items-center justify-center text-center min-h-screen px-6 pt-20 overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        {/* Animated Content */}
        <div className="relative z-10 animate-fadeInUp">
          <div className="inline-block mb-4 px-4 py-1 bg-yellow-500/20 backdrop-blur-sm rounded-full">
            <span className="text-yellow-400 text-sm font-semibold">★★★★★ 5-Star Luxury</span>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold mb-6 text-white drop-shadow-2xl">
            Welcome To <span className="text-yellow-400">Luxury</span>
          </h2>

          <p className="text-gray-200 text-xl max-w-2xl mb-8 drop-shadow-lg">
            Experience world class hospitality, premium suites,
            rooftop pools, and unforgettable vacations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-yellow-500 text-black px-8 py-4 rounded-xl font-semibold hover:bg-yellow-400 hover:scale-105 transition-all duration-300 shadow-xl group">
              Explore Rooms
              <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </button>
            <button className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300 border border-white/30">
              View Offers
            </button>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white rounded-full mt-2 animate-scroll"></div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 px-6 md:px-12 bg-white">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Premium <span className="text-yellow-500">Amenities</span></h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Discover the exceptional experiences awaiting you at Royal Paradise</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="group bg-white shadow-xl rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer">
            <div className="w-16 h-16 bg-yellow-500/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-yellow-500 transition-colors duration-300">
              <span className="text-3xl group-hover:text-white transition-colors duration-300">🌊</span>
            </div>
            <h3 className="text-2xl font-bold mb-4 group-hover:text-yellow-500 transition-colors">
              Ocean View
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Wake up with breathtaking sea views every morning from your private balcony.
            </p>
            <button className="mt-4 text-yellow-500 font-semibold opacity-0 group-hover:opacity-100 transition-all">
              Learn More →
            </button>
          </div>

          <div className="group bg-white shadow-xl rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer">
            <div className="w-16 h-16 bg-yellow-500/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-yellow-500 transition-colors duration-300">
              <span className="text-3xl group-hover:text-white transition-colors duration-300">💆</span>
            </div>
            <h3 className="text-2xl font-bold mb-4 group-hover:text-yellow-500 transition-colors">
              Spa & Wellness
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Relax with premium spa treatments and wellness therapy by expert therapists.
            </p>
            <button className="mt-4 text-yellow-500 font-semibold opacity-0 group-hover:opacity-100 transition-all">
              Learn More →
            </button>
          </div>

          <div className="group bg-white shadow-xl rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer">
            <div className="w-16 h-16 bg-yellow-500/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-yellow-500 transition-colors duration-300">
              <span className="text-3xl group-hover:text-white transition-colors duration-300">🍽️</span>
            </div>
            <h3 className="text-2xl font-bold mb-4 group-hover:text-yellow-500 transition-colors">
              Fine Dining
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Taste gourmet dishes from award-winning chefs using fresh local ingredients.
            </p>
            <button className="mt-4 text-yellow-500 font-semibold opacity-0 group-hover:opacity-100 transition-all">
              Learn More →
            </button>
          </div>
        </div>
      </section>

      {/* NEW: STATS SECTION */}
      <section className="bg-black text-white py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="animate-fadeInUp">
            <div className="text-4xl md:text-5xl font-bold text-yellow-500">500+</div>
            <div className="text-gray-400 mt-2">Luxury Rooms</div>
          </div>
          <div className="animate-fadeInUp animation-delay-200">
            <div className="text-4xl md:text-5xl font-bold text-yellow-500">50+</div>
            <div className="text-gray-400 mt-2">Countries Served</div>
          </div>
          <div className="animate-fadeInUp animation-delay-400">
            <div className="text-4xl md:text-5xl font-bold text-yellow-500">10K+</div>
            <div className="text-gray-400 mt-2">Happy Guests</div>
          </div>
          <div className="animate-fadeInUp animation-delay-600">
            <div className="text-4xl md:text-5xl font-bold text-yellow-500">24/7</div>
            <div className="text-gray-400 mt-2">Concierge Service</div>
          </div>
        </div>
      </section>

      {/* NEW: NEWSLETTER SECTION */}
      <section className="py-20 px-6 bg-gradient-to-r from-yellow-400 to-yellow-500">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Exclusive Offers Await You</h2>
          <p className="text-black/80 mb-8">Subscribe to get 20% off your first stay and receive special deals</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="px-6 py-3 rounded-full flex-1 max-w-md focus:outline-none focus:ring-2 focus:ring-black"
            />
            <button className="bg-black text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-800 transition-all hover:scale-105">
              Subscribe Now
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Royal Paradise</h3>
              <p className="text-gray-400 text-sm">Experience luxury redefined.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-yellow-400 transition">About Us</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition">Contact</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-yellow-400 transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition">Terms of Service</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-yellow-400 transition text-2xl">📘</a>
                <a href="#" className="text-gray-400 hover:text-yellow-400 transition text-2xl">📷</a>
                <a href="#" className="text-gray-400 hover:text-yellow-400 transition text-2xl">🐦</a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            © 2026 Royal Paradise Hotel. All rights reserved. | Crafted with ❤️ for luxury travelers
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes scroll {
          0% {
            opacity: 1;
            transform: translateY(0);
          }
          100% {
            opacity: 0;
            transform: translateY(10px);
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        
        .animate-slideDown {
          animation: slideDown 0.3s ease-out forwards;
        }
        
        .animate-scroll {
          animation: scroll 1.5s ease-in-out infinite;
        }
        
        .animation-delay-200 {
          animation-delay: 0.2s;
        }
        
        .animation-delay-400 {
          animation-delay: 0.4s;
        }
        
        .animation-delay-600 {
          animation-delay: 0.6s;
        }
      `}</style>
    </div>
  );
};

export default App;