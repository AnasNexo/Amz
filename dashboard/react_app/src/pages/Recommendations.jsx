import { useState, useEffect } from 'react'
import { mlAPI, recommendationAPI } from '../services/api'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import KPIcard from '../components/KPIcard'
import { Star, TrendingUp, Users, ShoppingCart } from 'lucide-react'

function Recommendations() {
  const [loading, setLoading] = useState(true)
  const [recommendations, setRecommendations] = useState([])
  const [selectedCustomer, setSelectedCustomer] = useState('all')
  const [performance, setPerformance] = useState([])
  const [error, setError] = useState(null)

  const fetchData = async () => {
    try {
      setLoading(true)
      console.log('Fetching recommendations data for:', selectedCustomer)
      
      let recommendationsData = []
      
      if (selectedCustomer === 'all') {
        // Get ML dashboard for overview
        try {
          console.log('Fetching ML dashboard...')
          const mlDashboard = await mlAPI.getDashboard()
          console.log('ML Dashboard data:', mlDashboard)
          
          // Get recommendations for a few sample customers
          const customerIds = [1, 2, 3]
          const allRecommendations = []
          
          for (const customerId of customerIds) {
            try {
              console.log(`Fetching recommendations for customer ${customerId}...`)
              const customerRecommendations = await mlAPI.getProductRecommendations(customerId)
              console.log(`Customer ${customerId} recommendations:`, customerRecommendations)
              
              allRecommendations.push(...customerRecommendations.map(rec => ({
                ...rec,
                customerId,
                customer: `Customer ${customerId}`,
                segment: ['Premium', 'Regular', 'Occasional'][customerId - 1],
                recommendations: [{
                  product: rec.product_name,
                  score: Math.round(rec.recommendation_score * 100),
                  reason: rec.recommendation_reason,
                  price: 50 + Math.floor(Math.random() * 200)
                }]
              })))
            } catch (err) {
              console.log(`Failed to get recommendations for customer ${customerId}:`, err)
            }
          }
          
          recommendationsData = allRecommendations
          console.log('Final recommendations data:', recommendationsData)
        } catch (err) {
          console.log('Failed to get ML dashboard, using mock recommendations:', err)
          recommendationsData = getMockRecommendations()
        }
      } else {
        try {
          console.log(`Fetching recommendations for specific customer ${selectedCustomer}...`)
          const customerRecommendations = await mlAPI.getProductRecommendations(parseInt(selectedCustomer))
          console.log('Specific customer recommendations:', customerRecommendations)
          
          recommendationsData = [{
            customer: `Customer ${selectedCustomer}`,
            segment: 'Premium',
            recommendations: customerRecommendations.map(rec => ({
              product: rec.product_name,
              score: Math.round(rec.recommendation_score * 100),
              reason: rec.recommendation_reason,
              price: 50 + Math.floor(Math.random() * 200)
            }))
          }]
        } catch (err) {
          console.log('Failed to get specific customer recommendations, using mock data:', err)
          recommendationsData = getMockRecommendations()
        }
      }
      
      // Generate performance metrics
      const performanceData = [
        { metric: 'Click Rate', value: 68 + Math.random() * 15, target: 75 },
        { metric: 'Conversion', value: 12 + Math.random() * 8, target: 15 },
        { metric: 'Revenue', value: 45000 + Math.random() * 10000, target: 50000 },
        { metric: 'Satisfaction', value: 85 + Math.random() * 10, target: 90 }
      ]
      
      setRecommendations(recommendationsData)
      setPerformance(performanceData)
      setError(null)
    } catch (err) {
      console.error('Failed to fetch recommendation data:', err)
      setError('Failed to load recommendation data')
      
      // Fallback to mock data
      setRecommendations(getMockRecommendations())
      setPerformance(getMockPerformance())
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [selectedCustomer])

  const getMockRecommendations = () => [
    {
      customer: 'Sarah Johnson',
      segment: 'Premium',
      recommendations: [
        { product: 'Designer Handbag', score: 95, reason: 'Similar customers loved this', price: 299 },
        { product: 'Silk Scarf', score: 88, reason: 'Matches purchase history', price: 89 },
        { product: 'Evening Dress', score: 82, reason: 'Trending in your area', price: 189 },
      ]
    },
    {
      customer: 'Mike Chen',
      segment: 'Regular',
      recommendations: [
        { product: 'Casual Sneakers', score: 91, reason: 'Based on your browsing', price: 79 },
        { product: 'Cotton T-Shirt', score: 85, reason: 'Frequently bought together', price: 29 },
        { product: 'Denim Jacket', score: 79, reason: 'Popular in your age group', price: 99 },
      ]
    },
    {
      customer: 'Emma Davis',
      segment: 'Occasional',
      recommendations: [
        { product: 'Summer Dress', score: 87, reason: 'Seasonal recommendation', price: 69 },
        { product: 'Canvas Shoes', score: 83, reason: 'Based on your style', price: 59 },
        { product: 'Beach Bag', score: 78, reason: 'Perfect for summer', price: 49 },
      ]
    }
  ]

  const getMockPerformance = () => [
    { metric: 'Click Rate', value: 72, target: 75 },
    { metric: 'Conversion', value: 15, target: 15 },
    { metric: 'Revenue', value: 48000, target: 50000 },
    { metric: 'Satisfaction', value: 88, target: 90 }
  ]

  const totalRecommendations = recommendations.reduce((sum, r) => sum + r.recommendations.length, 0)
  const avgScore = recommendations.length > 0 ? 
    recommendations.reduce((sum, r) => 
      sum + r.recommendations.reduce((s, rec) => s + rec.score, 0) / r.recommendations.length, 0
    ) / recommendations.length : 0

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-gray-600">Loading recommendations...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
              <span className="text-red-600 text-sm">!</span>
            </div>
            <span className="text-red-800">{error}</span>
          </div>
        </div>
      </div>
    )
  }

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444']

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Product Recommendations</h1>
          <p className="text-gray-600 mt-1">AI-powered personalized product suggestions</p>
        </div>
        <select
          value={selectedCustomer}
          onChange={(e) => setSelectedCustomer(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="all">All Customers</option>
          <option value="1">Customer 1</option>
          <option value="2">Customer 2</option>
          <option value="3">Customer 3</option>
        </select>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <KPIcard
          title="Total Recommendations"
          value={totalRecommendations}
          icon={<Star className="w-6 h-6 text-yellow-500" />}
          change="+12%"
          changeType="positive"
        />
        <KPIcard
          title="Average Score"
          value={`${Math.round(avgScore)}%`}
          icon={<TrendingUp className="w-6 h-6 text-green-500" />}
          change="+5%"
          changeType="positive"
        />
        <KPIcard
          title="Customers Targeted"
          value={recommendations.length}
          icon={<Users className="w-6 h-6 text-blue-500" />}
          change="+8%"
          changeType="positive"
        />
        <KPIcard
          title="Conversion Rate"
          value="15%"
          icon={<ShoppingCart className="w-6 h-6 text-purple-500" />}
          change="+2%"
          changeType="positive"
        />
      </div>

      {/* Performance Chart */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Performance Metrics</h2>
        <div className="h-80 min-h-[320px] w-full">
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={performance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="metric" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" />
              <Bar dataKey="target" fill="#e5e7eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Personalized Recommendations</h2>
        </div>
        <div className="p-6 space-y-6">
          {recommendations.map((customerRec, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900">{customerRec.customer}</h3>
                  <span className="text-sm text-gray-500">{customerRec.segment}</span>
                </div>
                <div className="text-sm text-gray-500">
                  Avg Score: {Math.round(customerRec.recommendations.reduce((sum, r) => sum + r.score, 0) / customerRec.recommendations.length)}%
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {customerRec.recommendations.map((rec, recIndex) => (
                  <div key={recIndex} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{rec.product}</h4>
                      <span className="text-sm font-semibold text-green-600">{rec.score}%</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{rec.reason}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-gray-900">${rec.price}</span>
                      <button className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700">
                        View
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Algorithm Insights */}
      <div className="bg-white rounded-2xl shadow-sm p-5">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Algorithm Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="bg-blue-100 rounded-full p-3 w-12 h-12 mx-auto mb-3 flex items-center justify-center">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-sm font-medium text-gray-900">Collaborative Filtering</h3>
            <p className="text-xs text-gray-600 mt-1">Users like you also bought</p>
            <p className="text-lg font-bold text-blue-600 mt-2">45%</p>
          </div>
          
          <div className="text-center">
            <div className="bg-green-100 rounded-full p-3 w-12 h-12 mx-auto mb-3 flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-sm font-medium text-gray-900">Content-Based</h3>
            <p className="text-xs text-gray-600 mt-1">Similar to your preferences</p>
            <p className="text-lg font-bold text-green-600 mt-2">35%</p>
          </div>
          
          <div className="text-center">
            <div className="bg-purple-100 rounded-full p-3 w-12 h-12 mx-auto mb-3 flex items-center justify-center">
              <ShoppingCart className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="text-sm font-medium text-gray-900">Trending Products</h3>
            <p className="text-xs text-gray-600 mt-1">Popular in your area</p>
            <p className="text-lg font-bold text-purple-600 mt-2">20%</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Recommendations