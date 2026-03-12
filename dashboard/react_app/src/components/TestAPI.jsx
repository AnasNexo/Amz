import { useState, useEffect } from 'react'
import { mlAPI, dashboardAPI, salesAPI, customerAPI } from '../services/api'

function TestAPI() {
  const [results, setResults] = useState({})
  const [loading, setLoading] = useState(true)
  const [initResult, setInitResult] = useState(null)

  useEffect(() => {
    testAPIs()
  }, [])

  const testAPIs = async () => {
    const testResults = {}
    
    // Test basic dashboard APIs
    try {
      const dashboardData = await dashboardAPI.getOverview()
      testResults.dashboardOverview = '✅ Connected'
    } catch (err) {
      testResults.dashboardOverview = `❌ Error: ${err.message}`
    }
    
    try {
      const categories = await dashboardAPI.getCategories()
      testResults.categories = '✅ Connected'
    } catch (err) {
      testResults.categories = `❌ Error: ${err.message}`
    }
    
    try {
      const topProducts = await dashboardAPI.getTopProducts()
      testResults.topProducts = '✅ Connected'
    } catch (err) {
      testResults.topProducts = `❌ Error: ${err.message}`
    }
    
    // Test sales APIs
    try {
      const salesTrends = await salesAPI.getTrends('monthly')
      testResults.salesTrends = '✅ Connected'
    } catch (err) {
      testResults.salesTrends = `❌ Error: ${err.message}`
    }
    
    // Test customer APIs
    try {
      const customerAnalytics = await customerAPI.getAnalytics()
      testResults.customerAnalytics = '✅ Connected'
    } catch (err) {
      testResults.customerAnalytics = `❌ Error: ${err.message}`
    }
    
    try {
      const customerSegments = await customerAPI.getSegments()
      testResults.customerSegments = '✅ Connected'
    } catch (err) {
      testResults.customerSegments = `❌ Error: ${err.message}`
    }
    
    // Test ML APIs
    try {
      const mlDashboard = await mlAPI.getDashboard()
      testResults.mlDashboard = '✅ Connected'
    } catch (err) {
      testResults.mlDashboard = `❌ Error: ${err.message}`
    }
    
    try {
      const models = await mlAPI.getModels()
      testResults.models = '✅ Connected'
    } catch (err) {
      testResults.models = `❌ Error: ${err.message}`
    }
    
    try {
      const forecasts = await mlAPI.getDemandForecasts()
      testResults.forecasts = '✅ Connected'
    } catch (err) {
      testResults.forecasts = `❌ Error: ${err.message}`
    }
    
    try {
      const churn = await mlAPI.getChurnPredictions()
      testResults.churn = '✅ Connected'
    } catch (err) {
      testResults.churn = `❌ Error: ${err.message}`
    }
    
    try {
      const recommendations = await mlAPI.getProductRecommendations(1)
      testResults.recommendations = '✅ Connected'
    } catch (err) {
      testResults.recommendations = `❌ Error: ${err.message}`
    }
    
    setResults(testResults)
    setLoading(false)
  }

  const initializeML = async () => {
    try {
      setInitResult('Initializing ML system...')
      
      const response = await fetch('http://localhost:8080/api/ml/initialize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      })
      
      const data = await response.json()
      setInitResult(JSON.stringify(data, null, 2))
      
      // Test APIs again after initialization
      setTimeout(testAPIs, 1000)
    } catch (error) {
      setInitResult('Error: ' + error.message)
    }
  }

  if (loading) {
    return <div className="p-6">Testing API connections...</div>
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">API Connection Test</h2>
      
      <div className="mb-6 p-4 bg-yellow-100 rounded">
        <h3 className="text-lg font-semibold mb-2">ML System Initialization</h3>
        <button 
          onClick={initializeML}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Initialize ML System
        </button>
        {initResult && (
          <div className="mt-4">
            <h4 className="font-semibold">Result:</h4>
            <pre className="bg-gray-100 p-2 rounded text-sm overflow-auto">
              {initResult}
            </pre>
          </div>
        )}
      </div>
      
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Dashboard APIs</h3>
        <div className="space-y-2">
          {['dashboardOverview', 'categories', 'topProducts'].map((api) => (
            <div key={api} className="p-3 border rounded">
              <strong>{api}:</strong> {results[api]}
            </div>
          ))}
        </div>
      </div>
      
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Sales APIs</h3>
        <div className="space-y-2">
          {['salesTrends'].map((api) => (
            <div key={api} className="p-3 border rounded">
              <strong>{api}:</strong> {results[api]}
            </div>
          ))}
        </div>
      </div>
      
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Customer APIs</h3>
        <div className="space-y-2">
          {['customerAnalytics', 'customerSegments'].map((api) => (
            <div key={api} className="p-3 border rounded">
              <strong>{api}:</strong> {results[api]}
            </div>
          ))}
        </div>
      </div>
      
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">ML APIs</h3>
        <div className="space-y-2">
          {['mlDashboard', 'models', 'forecasts', 'churn', 'recommendations'].map((api) => (
            <div key={api} className="p-3 border rounded">
              <strong>{api}:</strong> {results[api]}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TestAPI
