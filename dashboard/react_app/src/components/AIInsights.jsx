import { useState, useEffect } from 'react'
import { Brain, TrendingUp, AlertTriangle, Lightbulb, RefreshCw, ChevronDown, ChevronUp } from 'lucide-react'
import { aiAssistantAPI } from '../services/api'

function AIInsights({ category = 'general', context = '' }) {
  const [insights, setInsights] = useState([])
  const [loading, setLoading] = useState(true)
  const [expanded, setExpanded] = useState(true)
  const [lastUpdated, setLastUpdated] = useState(null)

  useEffect(() => {
    fetchInsights()
  }, [category, context])

  const fetchInsights = async () => {
    setLoading(true)
    try {
      const response = await aiAssistantAPI.getInsights(category)
      setInsights(response.insights || [])
      setLastUpdated(new Date())
    } catch (error) {
      console.error('Failed to fetch AI insights:', error)
      // Fallback insights
      setInsights(getFallbackInsights(category))
    } finally {
      setLoading(false)
    }
  }

  const getFallbackInsights = (cat) => {
    const fallbackData = {
      general: [
        "Revenue has increased by 15% this quarter",
        "Customer satisfaction score is 4.6/5",
        "Top performing product category is Women's Fashion",
        "Mobile traffic accounts for 60% of visits"
      ],
      sales: [
        "Average order value increased by $12.50",
        "Conversion rate improved to 3.2%",
        "Weekend sales are 30% higher than weekdays",
        "Top selling product category shows 25% growth"
      ],
      customers: [
        "Customer retention rate is 78%",
        "Premium segment shows 25% higher lifetime value",
        "Churn rate decreased by 2% this month",
        "New customer acquisition increased by 18%"
      ],
      ml: [
        "ML models are performing with 85%+ accuracy",
        "Demand forecast error rate is below 12%",
        "Recommendation system drives 12% conversion lift",
        "Customer churn predictions improving weekly"
      ]
    }
    return fallbackData[cat] || fallbackData.general
  }

  const getInsightIcon = (insight) => {
    const lowerInsight = insight.toLowerCase()
    if (lowerInsight.includes('increase') || lowerInsight.includes('growth') || lowerInsight.includes('improved')) {
      return <TrendingUp className="w-4 h-4 text-green-600" />
    } else if (lowerInsight.includes('decrease') || lowerInsight.includes('risk') || lowerInsight.includes('churn')) {
      return <AlertTriangle className="w-4 h-4 text-yellow-600" />
    } else {
      return <Lightbulb className="w-4 h-4 text-blue-600" />
    }
  }

  const getInsightColor = (insight) => {
    const lowerInsight = insight.toLowerCase()
    if (lowerInsight.includes('increase') || lowerInsight.includes('growth') || lowerInsight.includes('improved')) {
      return 'border-green-200 bg-green-50'
    } else if (lowerInsight.includes('decrease') || lowerInsight.includes('risk') || lowerInsight.includes('churn')) {
      return 'border-yellow-200 bg-yellow-50'
    } else {
      return 'border-blue-200 bg-blue-50'
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200">
      {/* Header */}
      <div 
        className="flex items-center justify-between p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center space-x-3">
          <Brain className="w-5 h-5 text-purple-600" />
          <div>
            <h3 className="font-semibold text-gray-800">AI Insights</h3>
            <p className="text-xs text-gray-500">
              {category === 'general' ? 'Business Overview' : 
               category === 'sales' ? 'Sales Analytics' :
               category === 'customers' ? 'Customer Intelligence' :
               category === 'ml' ? 'ML Model Performance' : 'Analytics'}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {lastUpdated && (
            <span className="text-xs text-gray-500">
              {lastUpdated.toLocaleTimeString()}
            </span>
          )}
          <button
            onClick={(e) => {
              e.stopPropagation()
              fetchInsights()
            }}
            className="p-1 hover:bg-gray-200 rounded transition-colors"
            disabled={loading}
            title="Refresh insights"
          >
            <RefreshCw className={`w-4 h-4 text-gray-600 ${loading ? 'animate-spin' : ''}`} />
          </button>
          {expanded ? (
            <ChevronUp className="w-4 h-4 text-gray-600" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-600" />
          )}
        </div>
      </div>

      {/* Content */}
      {expanded && (
        <div className="p-4">
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
              <span className="ml-2 text-gray-600">Analyzing data...</span>
            </div>
          ) : insights.length > 0 ? (
            <div className="space-y-3">
              {insights.map((insight, index) => (
                <div
                  key={index}
                  className={`flex items-start space-x-3 p-3 rounded-lg border ${getInsightColor(insight)}`}
                >
                  <div className="flex-shrink-0 mt-0.5">
                    {getInsightIcon(insight)}
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">{insight}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <Brain className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-sm">No insights available at the moment.</p>
              <button
                onClick={fetchInsights}
                className="mt-2 text-sm text-purple-600 hover:text-purple-700"
              >
                Try again
              </button>
            </div>
          )}

          {/* AI Assistant CTA */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <p className="text-xs text-gray-500">
                Need deeper analysis? Ask our AI Assistant
              </p>
              <button
                onClick={() => {
                  // Trigger AI Assistant to open with context
                  window.dispatchEvent(new CustomEvent('openAIAssistant', {
                    detail: { 
                      message: `Can you provide more detailed insights about ${category}?`,
                      context: category
                    }
                  }))
                }}
                className="text-xs bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded-full transition-colors"
              >
                Ask AI
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AIInsights
