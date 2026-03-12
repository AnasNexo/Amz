function Header() {
  return (
    <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">
          Retail Intelligence Dashboard
        </h2>
        <p className="text-sm text-gray-500">
          AI-powered analytics for H&M sales and customer behavior
        </p>
      </div>

      <div className="bg-gray-100 px-4 py-2 rounded-xl text-sm font-medium text-gray-700">
        Admin
      </div>
    </header>
  )
}

export default Header