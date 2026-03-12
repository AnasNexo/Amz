import { useState, useEffect } from 'react'
import { customerAPI } from '../services/api'
import KPIcard from '../components/KPIcard'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  CartesianGrid,
} from 'recharts'

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899']

function Customers() {
  const [loading, setLoading] = useState(true)
  const [customerAnalytics, setCustomerAnalytics] = useState([])
  const [segments, setSegments] = useState([])
  const [selectedSegment, setSelectedSegment] = useState('all')
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchCustomerData = async () => {
      try {
        setLoading(true)
        console.log('Fetching customer analytics data...')
        
        const [analyticsResponse, segmentsResponse] = await Promise.all([
          customerAPI.getAnalytics(),
          customerAPI.getSegments()
        ])
        
        console.log('Customer analytics data:', analyticsResponse)
        console.log('Customer segments data:', segmentsResponse)
        
        setCustomerAnalytics(analyticsResponse || [])
        setSegments(segmentsResponse || [])
        setError(null)
      } catch (err) {
        console.error('Failed to fetch customer data:', err)
        setError('Failed to load customer data')
        
        // Fallback to mock data
        console.log('Using mock data for customers')
        setCustomerAnalytics([
          { month: 'Jan', newCustomers: 1200, activeCustomers: 15000, churnRate: 2.1 },
          { month: 'Feb', newCustomers: 1100, activeCustomers: 15200, churnRate: 1.9 },
          { month: 'Mar', newCustomers: 1400, activeCustomers: 15800, churnRate: 1.7 },
          { month: 'Apr', newCustomers: 1300, activeCustomers: 16100, churnRate: 1.8 },
          { month: 'May', newCustomers: 1600, activeCustomers: 16800, churnRate: 1.5 },
          { month: 'Jun', newCustomers: 1500, activeCustomers: 17420, churnRate: 1.3 },
        ])
        
        setSegments([
          { segment: 'Premium', count: 3200, percentage: 18.4, avgCLV: 2500 },
          { segment: 'Regular', count: 8900, percentage: 51.1, avgCLV: 800 },
          { segment: 'Occasional', count: 4200, percentage: 24.1, avgCLV: 300 },
          { segment: 'At Risk', count: 1120, percentage: 6.4, avgCLV: 150 },
        ])
      } finally {
        setLoading(false)
      }
    }

    fetchCustomerData()
  }, [selectedSegment])

  const totalCustomers = segments.reduce((sum, seg) => sum + seg.count, 0)
  const avgCLV = segments.reduce((sum, seg) => sum + (seg.avgCLV * seg.count), 0) / totalCustomers
  const avgChurnRate = customerAnalytics.reduce((sum, item) => sum + item.churnRate, 0) / customerAnalytics.length

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Customer Intelligence</h1>
          <p className="text-gray-500 mt-1">Loading customer data...</p>
        </div>
        <div className="animate-pulse">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-sm p-6 h-32"></div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl shadow-sm p-5 h-96"></div>
            <div className="bg-white rounded-2xl shadow-sm p-5 h-96"></div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Customer Intelligence</h1>
          <p className="text-red-500 mt-1">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Customer Intelligence</h1>
          <p className="text-gray-500 mt-1">
            Customer segmentation, behavior analysis, and lifetime value insights
          </p>
        </div>
        
        <div className="flex space-x-2">
          {['all', 'premium', 'regular', 'occasional', 'at-risk'].map((segment) => (
            <button
              key={segment}
              onClick={() => setSelectedSegment(segment)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedSegment === segment
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {segment.charAt(0).toUpperCase() + segment.slice(1).replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <KPIcard 
          title="Total Customers" 
          value={totalCustomers.toLocaleString()} 
          subtitle="Active customer base" 
        />
        <KPIcard 
          title="Avg CLV" 
          value={`$${avgCLV.toFixed(0)}`} 
          subtitle="Customer lifetime value" 
        />
        <KPIcard 
          title="Churn Rate" 
          value={`${avgChurnRate.toFixed(1)}%`} 
          subtitle="Monthly average" 
        />
        <KPIcard 
          title="New This Month" 
          value="1,500" 
          subtitle="+8.3% growth" 
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Customer Growth Trend */}
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Customer Growth Trend</h2>
          <div className="h-80 min-h-[320px] w-full">
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={customerAnalytics}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="newCustomers" 
                  strokeWidth={3}
                  stroke="#3b82f6"
                  name="New Customers"
                />
                <Line 
                  type="monotone" 
                  dataKey="activeCustomers" 
                  strokeWidth={2}
                  stroke="#10b981"
                  name="Active Customers"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Customer Segments */}
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Customer Segments</h2>
          <div className="h-80 min-h-[320px] w-full">
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie
                  data={segments}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ segment, percentage }) => `${segment}: ${percentage.toFixed(1)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {segments.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Segment Details Table */}
      <div className="bg-white rounded-2xl shadow-sm p-5">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Segment Analysis</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Segment
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customers
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Percentage
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Avg CLV
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Risk Level
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {segments.map((segment, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {segment.segment}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {segment.count.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {segment.percentage.toFixed(1)}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ${segment.avgCLV}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      segment.segment === 'Premium' ? 'bg-green-100 text-green-800' :
                      segment.segment === 'Regular' ? 'bg-blue-100 text-blue-800' :
                      segment.segment === 'Occasional' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {segment.segment === 'Premium' ? 'Low' :
                       segment.segment === 'Regular' ? 'Low' :
                       segment.segment === 'Occasional' ? 'Medium' : 'High'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Customers