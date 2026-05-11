import { useState, useEffect } from 'react'
import KPIcard from '../components/KPIcard'
import AIInsights from '../components/AIInsights'
import { dashboardAPI } from '../services/api'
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
} from 'recharts'

function Dashboard() {
  const [loading, setLoading] = useState(true)
  const [kpis, setKpis] = useState([])
  const [salesData, setSalesData] = useState([])
  const [categoryData, setCategoryData] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true)
        console.log('Fetching dashboard overview data...')
        
        const overviewData = await dashboardAPI.getOverview()
        console.log('Dashboard overview data:', overviewData)
        
        setKpis(overviewData.kpis || [])
        setSalesData(overviewData.salesData || [])
        setCategoryData(overviewData.categoryData || [])
        setError(null)
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err)
        setError('Failed to load dashboard data')
        
        // Fallback to mock data if API fails
        console.log('Using mock data for dashboard')
        setKpis([
          { title: "Total Revenue", value: "$2.4M", subtitle: "+12.5% this month", trend: "up", trendValue: "+12.5%" },
          { title: "Customers", value: "18,420", subtitle: "+1,240 new customers", trend: "up", trendValue: "+7.2%" },
          { title: "Orders", value: "32,180", subtitle: "+8.1% this month", trend: "up", trendValue: "+8.1%" },
          { title: "Top Category", value: "Women", subtitle: "Highest revenue share", trend: "up", trendValue: "+5.3%" }
        ])
        
        setSalesData([
          { period: 'Jan', sales: 400000 },
          { period: 'Feb', sales: 300000 },
          { period: 'Mar', sales: 500000 },
          { period: 'Apr', sales: 450000 },
          { period: 'May', sales: 600000 },
          { period: 'Jun', sales: 700000 },
        ])
        
        setCategoryData([
          { category: 'Women', revenue: 1200000, percentage: 45.2 },
          { category: 'Men', revenue: 900000, percentage: 33.8 },
          { category: 'Kids', revenue: 500000, percentage: 18.8 },
          { category: 'Accessories', revenue: 350000, percentage: 13.2 },
        ])
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Executive Dashboard</h1>
          <p className="text-gray-500 mt-1">Loading dashboard data...</p>
        </div>
        <div className="animate-pulse">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-sm p-6 h-32"></div>
            ))}
          </div>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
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
          <h1 className="text-3xl font-bold text-gray-800">Executive Dashboard</h1>
          <p className="text-red-500 mt-1">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Executive Dashboard</h1>
        <p className="text-gray-500 mt-1">
          Overview of retail performance and AI insights
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-4">
            {kpis.map((kpi, index) => (
              <KPIcard 
                key={index}
                title={kpi.title} 
                value={kpi.value} 
                subtitle={kpi.subtitle} 
              />
            ))}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-6">
            <div className="bg-white rounded-2xl shadow-sm p-5">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Monthly Sales</h2>
              <div className="h-80 min-h-[320px] w-full">
                <ResponsiveContainer width="100%" height={320}>
                  <LineChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="period" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-5">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Revenue by Category</h2>
              <div className="h-80 min-h-[320px] w-full">
                <ResponsiveContainer width="100%" height={320}>
                  <BarChart data={categoryData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" />
                    <YAxis />
                    <Tooltip 
                      formatter={(value) => [`$${(value / 1000).toFixed(0)}K`, 'Revenue']}
                    />
                    <Bar 
                      dataKey="revenue" 
                      radius={[8, 8, 0, 0]}
                      fill="#10b981"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        <div className="xl:col-span-1">
          <AIInsights category="general" context="dashboard" />
        </div>
      </div>
    </div>
  )
}

export default Dashboard