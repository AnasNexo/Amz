import { useState, useEffect } from 'react'
import { salesAPI, dashboardAPI } from '../services/api'
import KPIcard from '../components/KPIcard'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts'

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899']

function Sales() {
  const [loading, setLoading] = useState(true)
  const [salesData, setSalesData] = useState([])
  const [categoryData, setCategoryData] = useState([])
  const [topProducts, setTopProducts] = useState([])
  const [selectedPeriod, setSelectedPeriod] = useState('monthly')
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchSalesData = async () => {
      try {
        setLoading(true)
        console.log('Fetching sales data for period:', selectedPeriod)
        
        // Fetch sales data from API
        const [salesResponse, categoriesResponse, productsResponse] = await Promise.all([
          salesAPI.getTrends(selectedPeriod),
          dashboardAPI.getCategories(),
          dashboardAPI.getTopProducts()
        ])
        
        console.log('Sales trends data:', salesResponse)
        console.log('Categories data:', categoriesResponse)
        console.log('Top products data:', productsResponse)
        
        setSalesData(salesResponse || [])
        setCategoryData(categoriesResponse || [])
        setTopProducts(productsResponse || [])
        setError(null)
      } catch (err) {
        console.error('Failed to fetch sales data:', err)
        setError('Failed to load sales data')
        
        // Fallback to mock data
        console.log('Using mock data for sales')
        setSalesData([
          { period: 'Jan', sales: 400000, orders: 1200 },
          { period: 'Feb', sales: 300000, orders: 900 },
          { period: 'Mar', sales: 500000, orders: 1500 },
          { period: 'Apr', sales: 450000, orders: 1350 },
          { period: 'May', sales: 600000, orders: 1800 },
          { period: 'Jun', sales: 700000, orders: 2100 },
        ])
        
        setCategoryData([
          { category: 'Women', revenue: 1200000, percentage: 45.2 },
          { category: 'Men', revenue: 900000, percentage: 33.8 },
          { category: 'Kids', revenue: 500000, percentage: 18.8 },
          { category: 'Accessories', revenue: 350000, percentage: 13.2 },
        ])
        
        setTopProducts([
          { category: 'Summer Dress', revenue: 150000, count: 450 },
          { category: 'Casual T-Shirt', revenue: 120000, count: 800 },
          { category: 'Denim Jeans', revenue: 100000, count: 200 },
          { category: 'Sports Shoes', revenue: 95000, count: 150 },
          { category: 'Handbag', revenue: 85000, count: 100 },
        ])
      } finally {
        setLoading(false)
      }
    }

    fetchSalesData()
  }, [selectedPeriod])

  const totalRevenue = salesData.reduce((sum, item) => sum + (item.sales || 0), 0)
  const totalOrders = salesData.reduce((sum, item) => sum + (item.orders || 0), 0)
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Sales Analytics</h1>
            <p className="text-gray-500 mt-1">Loading sales data...</p>
          </div>
        </div>
        <div className="animate-pulse">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {[...Array(3)].map((_, i) => (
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
          <h1 className="text-3xl font-bold text-gray-800">Sales Analytics</h1>
          <p className="text-red-500 mt-1">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Sales Analytics</h1>
          <p className="text-gray-500 mt-1">
            Detailed sales performance and product insights
          </p>
        </div>
        
        <div className="flex space-x-2">
          {['daily', 'weekly', 'monthly'].map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedPeriod === period
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {period.charAt(0).toUpperCase() + period.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KPIcard 
          title="Total Revenue" 
          value={`$${(totalRevenue / 1000000).toFixed(2)}M`} 
          subtitle={`${selectedPeriod} sales performance`} 
        />
        <KPIcard 
          title="Total Orders" 
          value={totalOrders.toLocaleString()} 
          subtitle={`${selectedPeriod} order volume`} 
        />
        <KPIcard 
          title="Avg Order Value" 
          value={`$${avgOrderValue.toFixed(0)}`} 
          subtitle="Revenue per order" 
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Trend */}
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Sales Trend</h2>
          <div className="h-80 min-h-[320px] w-full">
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="period" />
                <YAxis />
                <Tooltip 
                  formatter={(value, name) => [
                    name === 'sales' ? `$${(value / 1000).toFixed(0)}K` : value,
                    name === 'sales' ? 'Sales' : 'Orders'
                  ]}
                />
                <Line 
                  type="monotone" 
                  dataKey="sales" 
                  strokeWidth={3}
                  stroke="#3b82f6"
                  name="sales"
                />
                <Line 
                  type="monotone" 
                  dataKey="orders" 
                  strokeWidth={2}
                  stroke="#10b981"
                  name="orders"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue by Category */}
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Revenue by Category</h2>
          <div className="h-80 min-h-[320px] w-full">
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ category, percentage }) => `${category}: ${percentage.toFixed(1)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="revenue"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`$${(value / 1000).toFixed(0)}K`, 'Revenue']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Top Products Table */}
      <div className="bg-white rounded-2xl shadow-sm p-5">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Top Performing Products</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Product Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Revenue
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Units Sold
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Avg Price
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {topProducts.map((product, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {product.category}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ${(product.revenue / 1000).toFixed(0)}K
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {product.count}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ${product.count > 0 ? (product.revenue / product.count).toFixed(0) : 0}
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

export default Sales