import { useState, useEffect } from 'react'
import { mlAPI } from '../services/api'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts'
import KPIcard from '../components/KPIcard'
import { Brain, TrendingUp, AlertTriangle, CheckCircle, Activity, Zap } from 'lucide-react'

function MLDashboard() {
  const [loading, setLoading] = useState(true)
  const [dashboardData, setDashboardData] = useState(null)
  const [models, setModels] = useState([])
  const [forecasts, setForecasts] = useState([])
  const [churnPredictions, setChurnPredictions] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchMLData = async () => {
      try {
        setLoading(true)
        console.log('Fetching ML data...')
        
        // Test API connection first
        try {
          const dashboard = await mlAPI.getDashboard()
          console.log('ML Dashboard data:', dashboard)
          
          const modelsData = await mlAPI.getModels()
          console.log('ML Models data:', modelsData)
          
          const forecastsData = await mlAPI.getDemandForecasts()
          console.log('ML Forecasts data:', forecastsData)
          
          const churnData = await mlAPI.getChurnPredictions()
          console.log('ML Churn data:', churnData)
          
          setDashboardData(dashboard)
          setModels(modelsData)
          setForecasts(forecastsData)
          setChurnPredictions(churnData)
          setError(null)
        } catch (apiErr) {
          console.error('API Error details:', apiErr)
          throw apiErr
        }
      } catch (err) {
        console.error('Failed to fetch ML data:', err)
        setError('Failed to load ML dashboard data')
        
        // Always use mock data as fallback
        console.log('Using mock data as fallback')
        setDashboardData(getMockDashboard())
        setModels(getMockModels())
        setForecasts(getMockForecasts())
        setChurnPredictions(getMockChurnPredictions())
      } finally {
        setLoading(false)
      }
    }

    fetchMLData()
  }, [])

  const getMockDashboard = () => ({
    total_models: 3,
    active_models: 3,
    total_forecasts: 5,
    high_risk_customers: 1
  })

  const getMockModels = () => [
    {
      model_id: 1,
      model_name: 'demand_forecast_lstm',
      model_version: 'v1.0',
      model_type: 'forecasting',
      algorithm: 'lstm',
      accuracy_score: 0.88,
      is_active: true,
      training_date: '2024-01-15T10:30:00Z'
    },
    {
      model_id: 2,
      model_name: 'customer_churn_classifier',
      model_version: 'v1.0',
      model_type: 'classification',
      algorithm: 'random_forest',
      accuracy_score: 0.85,
      is_active: true,
      training_date: '2024-01-10T14:20:00Z'
    },
    {
      model_id: 3,
      model_name: 'product_recommender',
      model_version: 'v1.0',
      model_type: 'recommendation',
      algorithm: 'collaborative_filtering',
      accuracy_score: 0.75,
      is_active: true,
      training_date: '2024-01-05T09:15:00Z'
    }
  ]

  const getMockForecasts = () => [
    {
      product_id: 'A00004',
      product_name: 'Sports Shoes',
      predicted_demand: 450,
      confidence_interval_lower: 380,
      confidence_interval_upper: 520,
      forecast_date: '2024-01-22'
    },
    {
      product_id: 'A00003',
      product_name: 'Denim Jeans',
      predicted_demand: 200,
      confidence_interval_lower: 170,
      confidence_interval_upper: 230,
      forecast_date: '2024-01-22'
    }
  ]

  const getMockChurnPredictions = () => [
    {
      customer_id: 1,
      churn_probability: 0.15,
      risk_level: 'low',
      key_factors: { order_frequency: 'high', avg_order_value: 150 }
    },
    {
      customer_id: 2,
      churn_probability: 0.65,
      risk_level: 'medium',
      key_factors: { order_frequency: 'medium', avg_order_value: 80 }
    },
    {
      customer_id: 3,
      churn_probability: 0.85,
      risk_level: 'high',
      key_factors: { order_frequency: 'low', avg_order_value: 45 }
    }
  ]

  const modelPerformanceData = models.map(model => ({
    name: model.model_name.replace('_', ' ').toUpperCase(),
    accuracy: Math.round(model.accuracy_score * 100),
    type: model.model_type
  }))

  const riskDistribution = [
    { name: 'Low Risk', value: churnPredictions.filter(c => c.risk_level === 'low').length, color: '#10b981' },
    { name: 'Medium Risk', value: churnPredictions.filter(c => c.risk_level === 'medium').length, color: '#f59e0b' },
    { name: 'High Risk', value: churnPredictions.filter(c => c.risk_level === 'high').length, color: '#ef4444' }
  ]

  const forecastChartData = forecasts.map(forecast => ({
    product: forecast.product_name,
    predicted: forecast.predicted_demand,
    lower: forecast.confidence_interval_lower,
    upper: forecast.confidence_interval_upper
  }))

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-gray-600">Loading ML dashboard...</span>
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">ML Dashboard</h1>
          <p className="text-gray-600 mt-1">Real-time machine learning models and predictions</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-600">ML Systems Active</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <KPIcard
          title="Total Models"
          value={dashboardData?.total_models || 0}
          icon={<Brain className="w-6 h-6 text-purple-500" />}
          change="+2"
          changeType="positive"
        />
        <KPIcard
          title="Active Models"
          value={dashboardData?.active_models || 0}
          icon={<CheckCircle className="w-6 h-6 text-green-500" />}
          change="100%"
          changeType="positive"
        />
        <KPIcard
          title="Total Forecasts"
          value={dashboardData?.total_forecasts || 0}
          icon={<TrendingUp className="w-6 h-6 text-blue-500" />}
          change="+12"
          changeType="positive"
        />
        <KPIcard
          title="High Risk Customers"
          value={dashboardData?.high_risk_customers || 0}
          icon={<AlertTriangle className="w-6 h-6 text-red-500" />}
          change="-3"
          changeType="positive"
        />
      </div>

      {/* Model Performance */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Model Performance</h2>
        <div className="h-80 min-h-[320px] w-full">
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={modelPerformanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="accuracy" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Demand Forecasts */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Demand Forecasts</h2>
          <div className="h-64 min-h-[256px] w-full">
            <ResponsiveContainer width="100%" height={256}>
              <BarChart data={forecastChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="product" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="predicted" fill="#10b981" />
                <Bar dataKey="lower" fill="#e5e7eb" />
                <Bar dataKey="upper" fill="#e5e7eb" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Churn Risk Distribution */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Churn Risk Distribution</h2>
          <div className="h-64 min-h-[256px] w-full">
            <ResponsiveContainer width="100%" height={256}>
              <PieChart>
                <Pie
                  data={riskDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {riskDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center space-x-4 mt-4">
            {riskDistribution.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: item.color }}></div>
                <span className="text-sm text-gray-600">{item.name}: {item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trained Models Table */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Trained Models</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Model Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Algorithm
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Accuracy
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Trained
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {models.map((model) => (
                <tr key={model.model_id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {model.model_name.replace('_', ' ').toUpperCase()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                      {model.model_type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {model.algorithm.toUpperCase()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {Math.round(model.accuracy_score * 100)}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      Active
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(model.training_date).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Predictions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Latest Forecasts */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Latest Demand Forecasts</h2>
          <div className="space-y-3">
            {forecasts.slice(0, 5).map((forecast, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{forecast.product_name}</p>
                  <p className="text-sm text-gray-500">Forecast: {forecast.predicted_demand} units</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-green-600">
                    {forecast.confidence_interval_lower} - {forecast.confidence_interval_upper}
                  </p>
                  <p className="text-xs text-gray-500">{forecast.forecast_date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* High Risk Customers */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">High Risk Customers</h2>
          <div className="space-y-3">
            {churnPredictions
              .filter(c => c.risk_level === 'high' || c.risk_level === 'medium')
              .slice(0, 5)
              .map((prediction, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Customer {prediction.customer_id}</p>
                    <p className="text-sm text-gray-500">
                      Churn Probability: {Math.round(prediction.churn_probability * 100)}%
                    </p>
                  </div>
                  <div className="text-right">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      prediction.risk_level === 'high' 
                        ? 'bg-red-100 text-red-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {prediction.risk_level.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MLDashboard
