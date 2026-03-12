-- Machine Learning Model Schema for SheinPulse Analytics

-- Model Registry Table
CREATE TABLE IF NOT EXISTS ml_models (
    model_id SERIAL PRIMARY KEY,
    model_name VARCHAR(100) NOT NULL,
    model_version VARCHAR(50) NOT NULL,
    model_type VARCHAR(50) NOT NULL, -- 'regression', 'classification', 'clustering', 'forecasting'
    algorithm VARCHAR(100), -- 'linear_regression', 'random_forest', 'lstm', etc.
    model_parameters JSONB, -- Store hyperparameters
    training_metrics JSONB, -- Store accuracy, mae, rmse, etc.
    accuracy_score FLOAT,
    is_active BOOLEAN DEFAULT TRUE,
    training_date TIMESTAMP DEFAULT NOW(),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Model Predictions Log
CREATE TABLE IF NOT EXISTS model_predictions (
    prediction_id SERIAL PRIMARY KEY,
    model_id INTEGER REFERENCES ml_models(model_id),
    input_data JSONB, -- Input features for prediction
    output_data JSONB, -- Prediction results
    confidence_score FLOAT,
    prediction_type VARCHAR(50), -- 'demand_forecast', 'recommendation', 'churn_prediction'
    entity_id VARCHAR(100), -- product_id, customer_id, etc.
    prediction_timestamp TIMESTAMP DEFAULT NOW()
);

-- Training History
CREATE TABLE IF NOT EXISTS training_history (
    training_id SERIAL PRIMARY KEY,
    model_id INTEGER REFERENCES ml_models(model_id),
    training_parameters JSONB,
    training_metrics JSONB,
    training_duration INTEGER, -- seconds
    training_data_size INTEGER,
    training_start TIMESTAMP,
    training_end TIMESTAMP,
    status VARCHAR(20) DEFAULT 'completed' -- 'running', 'completed', 'failed'
);

-- Demand Forecast Results
CREATE TABLE IF NOT EXISTS demand_forecasts (
    forecast_id SERIAL PRIMARY KEY,
    product_id VARCHAR(50),
    product_name VARCHAR(200),
    forecast_date DATE,
    predicted_demand INTEGER,
    confidence_interval_lower INTEGER,
    confidence_interval_upper INTEGER,
    model_id INTEGER REFERENCES ml_models(model_id),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Customer Churn Predictions
CREATE TABLE IF NOT EXISTS churn_predictions (
    prediction_id SERIAL PRIMARY KEY,
    customer_id INTEGER,
    churn_probability FLOAT,
    risk_level VARCHAR(20), -- 'low', 'medium', 'high'
    key_factors JSONB, -- Factors influencing churn
    model_id INTEGER REFERENCES ml_models(model_id),
    prediction_date TIMESTAMP DEFAULT NOW()
);

-- Product Recommendations
CREATE TABLE IF NOT EXISTS product_recommendations (
    recommendation_id SERIAL PRIMARY KEY,
    customer_id INTEGER,
    product_id VARCHAR(50),
    product_name VARCHAR(200),
    recommendation_score FLOAT,
    recommendation_reason VARCHAR(200),
    model_id INTEGER REFERENCES ml_models(model_id),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Model Performance Monitoring
CREATE TABLE IF NOT EXISTS model_performance (
    performance_id SERIAL PRIMARY KEY,
    model_id INTEGER REFERENCES ml_models(model_id),
    metric_name VARCHAR(50), -- 'accuracy', 'precision', 'recall', 'mae', 'rmse'
    metric_value FLOAT,
    evaluation_date DATE,
    test_data_size INTEGER
);

-- Insert sample trained models
INSERT INTO ml_models (model_name, model_version, model_type, algorithm, model_parameters, training_metrics, accuracy_score) VALUES
('demand_forecast_lstm', 'v1.0', 'forecasting', 'lstm', 
 '{"layers": 3, "units": 50, "dropout": 0.2, "learning_rate": 0.001}',
 '{"mae": 45.2, "rmse": 67.8, "mape": 0.12}', 0.88),
('customer_churn_classifier', 'v1.0', 'classification', 'random_forest',
 '{"n_estimators": 100, "max_depth": 10, "min_samples_split": 5}',
 '{"accuracy": 0.85, "precision": 0.82, "recall": 0.79, "f1": 0.80}', 0.85),
('product_recommender', 'v1.0', 'recommendation', 'collaborative_filtering',
 '{"factors": 50, "regularization": 0.01, "iterations": 20}',
 '{"precision_at_k": 0.75, "recall_at_k": 0.68, "ndcg": 0.72}', 0.75);

-- Insert sample demand forecasts
INSERT INTO demand_forecasts (product_id, product_name, forecast_date, predicted_demand, confidence_interval_lower, confidence_interval_upper, model_id) VALUES
('SHOES_001', 'Sports Shoes', CURRENT_DATE + INTERVAL '7 days', 450, 380, 520, 1),
('JEANS_001', 'Denim Jeans', CURRENT_DATE + INTERVAL '7 days', 200, 170, 230, 1),
('DRESS_001', 'Summer Dress', CURRENT_DATE + INTERVAL '7 days', 320, 280, 360, 1),
('SHIRT_001', 'Casual T-Shirt', CURRENT_DATE + INTERVAL '7 days', 500, 450, 550, 1),
('BAG_001', 'Handbag', CURRENT_DATE + INTERVAL '7 days', 180, 150, 210, 1);

-- Insert sample churn predictions
INSERT INTO churn_predictions (customer_id, churn_probability, risk_level, key_factors, model_id) VALUES
(1, 0.15, 'low', '{"order_frequency": "high", "avg_order_value": 150, "last_purchase_days": 5}', 2),
(2, 0.65, 'medium', '{"order_frequency": "medium", "avg_order_value": 80, "last_purchase_days": 45}', 2),
(3, 0.85, 'high', '{"order_frequency": "low", "avg_order_value": 45, "last_purchase_days": 90}', 2);

-- Insert sample product recommendations
INSERT INTO product_recommendations (customer_id, product_id, product_name, recommendation_score, recommendation_reason, model_id) VALUES
(1, 'SHOES_001', 'Sports Shoes', 0.92, 'Frequently bought with similar items', 3),
(1, 'JEANS_001', 'Denim Jeans', 0.85, 'Popular in your category', 3),
(2, 'DRESS_001', 'Summer Dress', 0.78, 'Trending in your area', 3),
(3, 'SHIRT_001', 'Casual T-Shirt', 0.88, 'Based on your purchase history', 3);
