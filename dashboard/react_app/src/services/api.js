import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for error handling
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method.toUpperCase()} request to ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Dashboard API calls
export const dashboardAPI = {
  // Get dashboard KPIs
  getKPIs: async () => {
    const response = await api.get('/dashboard/kpi');
    return response.data;
  },

  // Get sales data
  getSalesData: async () => {
    const response = await api.get('/dashboard/sales');
    return response.data;
  },

  // Get revenue by category
  getCategories: async () => {
    const response = await api.get('/dashboard/categories');
    return response.data;
  },

  // Get top products
  getTopProducts: async () => {
    const response = await api.get('/dashboard/top-products');
    return response.data;
  },

  // Get complete dashboard overview
  getOverview: async () => {
    const response = await api.get('/dashboard/overview');
    return response.data;
  },
};

// Sales API calls
export const salesAPI = {
  // Get sales analytics
  getAnalytics: async () => {
    const response = await api.get('/sales/analytics');
    return response.data;
  },

  // Get sales trends
  getTrends: async (period = 'monthly') => {
    const response = await api.get(`/sales/trends?period=${period}`);
    return response.data;
  },
};

// Customer API calls
export const customerAPI = {
  // Get customer analytics
  getAnalytics: async () => {
    const response = await api.get('/customers/analytics');
    return response.data;
  },

  // Get customer segments
  getSegments: async () => {
    const response = await api.get('/customers/segments');
    return response.data;
  },
};

// Prediction API calls
export const predictionAPI = {
  // Get demand predictions
  getDemandPredictions: async (productId) => {
    const response = await api.get(`/predictions/demand/${productId}`);
    return response.data;
  },

  // Get forecast data
  getForecast: async (period = '30days') => {
    const response = await api.get(`/predictions/forecast?period=${period}`);
    return response.data;
  },
};

// ML API calls
export const mlAPI = {
  // Get all trained models
  getModels: async () => {
    const response = await api.get('/ml/models');
    return response.data;
  },

  // Get ML dashboard overview
  getDashboard: async () => {
    const response = await api.get('/ml/dashboard');
    return response.data;
  },

  // Get demand forecasts from ML
  getDemandForecasts: async (productId) => {
    const response = await api.get(`/ml/forecasts/demand${productId ? `?productId=${productId}` : ''}`);
    return response.data;
  },

  // Generate new demand forecast
  generateDemandForecast: async (productId, productName) => {
    const response = await api.post('/ml/forecasts/demand', null, {
      params: { productId, productName }
    });
    return response.data;
  },

  // Get churn predictions
  getChurnPredictions: async () => {
    const response = await api.get('/ml/predictions/churn');
    return response.data;
  },

  // Generate churn prediction
  generateChurnPrediction: async (customerId) => {
    const response = await api.post('/ml/predictions/churn', null, {
      params: { customerId }
    });
    return response.data;
  },

  // Get product recommendations
  getProductRecommendations: async (customerId) => {
    const response = await api.get(`/ml/recommendations/products?customerId=${customerId}`);
    return response.data;
  },

  // Generate product recommendations
  generateRecommendations: async (customerId) => {
    const response = await api.post('/ml/recommendations/products', null, {
      params: { customerId }
    });
    return response.data;
  },

  // Train new model
  trainModel: async (modelName, algorithm, parameters) => {
    const response = await api.post('/ml/models/train', parameters, {
      params: { modelName, algorithm }
    });
    return response.data;
  },

  // Get model performance
  getModelPerformance: async (modelId) => {
    const response = await api.get(`/ml/models/${modelId}/performance`);
    return response.data;
  }
};

// Recommendation API calls
export const recommendationAPI = {
  // Get product recommendations
  getProductRecommendations: async (customerId) => {
    const response = await api.get(`/recommendations/products/${customerId}`);
    return response.data;
  },

  // Get personalized recommendations
  getPersonalized: async (customerId) => {
    const response = await api.get(`/recommendations/personalized/${customerId}`);
    return response.data;
  },
};

// AI Assistant API calls
export const aiAssistantAPI = {
  // Send chat message
  sendMessage: async (message, sessionId) => {
    const response = await api.post('/ai-assistant/chat', {
      message,
      sessionId
    });
    return response.data;
  },

  // Get AI insights
  getInsights: async (category) => {
    const response = await api.get(`/ai-assistant/insights${category ? `?category=${category}` : ''}`);
    return response.data;
  },

  // Analyze data
  analyzeData: async (analysisType, data) => {
    const response = await api.post('/ai-assistant/analyze', {
      type: analysisType,
      data
    });
    return response.data;
  },

  // Get suggestions
  getSuggestions: async (context) => {
    const response = await api.get(`/ai-assistant/suggestions${context ? `?context=${context}` : ''}`);
    return response.data;
  },

  // Clear session
  clearSession: async (sessionId) => {
    const response = await api.delete(`/ai-assistant/session/${sessionId}`);
    return response.data;
  },

  // Get AI capabilities
  getCapabilities: async () => {
    const response = await api.get('/ai-assistant/capabilities');
    return response.data;
  }
};

export default api;