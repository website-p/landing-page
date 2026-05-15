
const App = () => {
  return (
    <div className="min-h-screen bg-white text-gray-800">

      {/* HERO SECTION */}
      <section className="bg-[url('https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070')] bg-cover bg-center h-screen relative">
        
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 flex flex-col justify-center items-center h-full text-center px-6">
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Royal Paradise Hotel
          </h1>

          <p className="text-gray-200 text-lg md:text-2xl max-w-2xl mb-8">
            Luxury rooms, ocean views, fine dining, and unforgettable experiences.
          </p>

          <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-4 rounded-xl transition">
            Book Now
          </button>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 px-6 max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-14">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="shadow-xl rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-semibold mb-4">
              Luxury Rooms
            </h3>

            <p className="text-gray-600">
              Experience premium comfort with modern interiors and stunning views.
            </p>
          </div>

          <div className="shadow-xl rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-semibold mb-4">
              Infinity Pool
            </h3>

            <p className="text-gray-600">
              Relax in our rooftop infinity pool with breathtaking sunsets.
            </p>
          </div>

          <div className="shadow-xl rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-semibold mb-4">
              Fine Dining
            </h3>

            <p className="text-gray-600">
              Enjoy world-class cuisine prepared by top international chefs.
            </p>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white py-8 text-center">
        <p>© 2026 Royal Paradise Hotel. All rights reserved.</p>
      </footer>

    </div>
  )
}

export default App