function App() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 bg-white shadow-md">
        <h1 className="text-2xl font-bold text-blue-900">MyWebsite</h1>

        <div className="space-x-6">
          <a href="#" className="text-gray-700 hover:text-blue-900">Home</a>
          <a href="#" className="text-gray-700 hover:text-blue-900">About</a>
          <a href="#" className="text-gray-700 hover:text-blue-900">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center text-center mt-32 px-6">

        <h2 className="text-5xl font-bold text-gray-800">
          Learn React + Tailwind 🚀
        </h2>

        <p className="mt-6 text-gray-600 text-lg max-w-xl">
          Build modern websites faster using React and Tailwind CSS.
          Clean UI, fast development, and beautiful design.
        </p>

        <button className="mt-8 bg-blue-900 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
          Get Started
        </button>

      </div>

    </div>
  )
}

export default App