

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* NAVBAR */}
      <nav className="bg-black text-white px-8 py-5 flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          Royal Paradise
        </h1>

        <button className="bg-yellow-500 text-black px-5 py-2 rounded-lg font-semibold">
          Book Now
        </button>
      </nav>

      {/* HERO */}
      <section className="flex flex-col items-center justify-center text-center h-[80vh] px-6">

        <h2 className="text-6xl font-bold mb-6">
          Welcome To Luxury
        </h2>

        <p className="text-gray-600 text-xl max-w-2xl mb-8">
          Experience world class hospitality, premium suites,
          rooftop pools, and unforgettable vacations.
        </p>

        <button className="bg-black text-white px-8 py-4 rounded-xl hover:scale-105 transition">
          Explore Rooms
        </button>

      </section>

      {/* FEATURES */}
      <section className="grid md:grid-cols-3 gap-8 px-8 pb-20">

        <div className="bg-white shadow-xl rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-4">
            Ocean View
          </h3>

          <p className="text-gray-600">
            Wake up with breathtaking sea views every morning.
          </p>
        </div>

        <div className="bg-white shadow-xl rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-4">
            Spa & Wellness
          </h3>

          <p className="text-gray-600">
            Relax with premium spa treatments and wellness therapy.
          </p>
        </div>

        <div className="bg-white shadow-xl rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-4">
            Fine Dining
          </h3>

          <p className="text-gray-600">
            Taste gourmet dishes from award-winning chefs.
          </p>
        </div>

      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white text-center py-6">
        © 2026 Royal Paradise Hotel
      </footer>

    </div>
  )
}

export default App