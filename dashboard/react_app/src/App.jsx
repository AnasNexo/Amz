import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import Sales from './pages/Sales'
import Customers from './pages/Customers'
import Predictions from './pages/Predictions'
import Recommendations from './pages/Recommendations'
import MLDashboard from './pages/MLDashboard'
import TestAPI from './components/TestAPI'
import AIAssistant from './components/AIAssistant'

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex">
      <Sidebar />

      <div className="flex-1 ml-64">
        <Header />

        <main className="p-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/sales" element={<Sales />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/predictions" element={<Predictions />} />
            <Route path="/recommendations" element={<Recommendations />} />
            <Route path="/ml-dashboard" element={<MLDashboard />} />
            <Route path="/test-api" element={<TestAPI />} />
          </Routes>
        </main>
      </div>

      <AIAssistant />
    </div>
  )
}

export default App