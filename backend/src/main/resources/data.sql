-- Insert Sample Customers
INSERT INTO customers (customer_id, age, club_member_status, fashion_news_frequency, postal_code, status, created_at, updated_at) VALUES
('C00001', 25, 'ACTIVE', 'Regular', '12345', 'Active', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('C00002', 32, 'ACTIVE', 'Monthly', '67890', 'Active', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('C00003', 28, 'ACTIVE', 'Regular', '54321', 'Active', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('C00004', 45, 'ACTIVE', 'Weekly', '98765', 'Active', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('C00005', 22, 'ACTIVE', 'Regular', '11111', 'Active', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Insert Sample Articles
INSERT INTO articles (article_id, product_name, product_type, product_group, section, colour_group, perceived_colour_master, price, created_at, updated_at) VALUES
('A00001', 'Summer Dress', 'Dress', 'Garment Upper Body', 'Women', 'Light', 'Light', 29.99, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('A00002', 'Casual T-Shirt', 'T-shirt', 'Garment Upper Body', 'Women', 'Dark', 'Dark', 19.99, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('A00003', 'Denim Jeans', 'Trousers', 'Garment Lower Body', 'Women', 'Blue', 'Blue', 49.99, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('A00004', 'Sports Shoes', 'Shoes', 'Shoes', 'Women', 'Black', 'Black', 79.99, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('A00005', 'Handbag', 'Bag', 'Accessories', 'Women', 'Brown', 'Brown', 39.99, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Insert Sample Transactions
INSERT INTO transactions (transaction_id, customer_id, article_id, t_dat, price, sales_channel_id, created_at, updated_at) VALUES
('T00001', 'C00001', 'A00001', '2024-01-15 10:30:00', 29.99, 2, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('T00002', 'C00002', 'A00002', '2024-01-16 14:20:00', 19.99, 2, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('T00003', 'C00003', 'A00003', '2024-02-10 11:45:00', 49.99, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('T00004', 'C00004', 'A00004', '2024-02-15 16:30:00', 79.99, 2, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('T00005', 'C00005', 'A00005', '2024-03-05 09:15:00', 39.99, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('T00006', 'C00001', 'A00002', '2024-03-10 13:20:00', 19.99, 2, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('T00007', 'C00002', 'A00003', '2024-04-08 15:45:00', 49.99, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('T00008', 'C00003', 'A00004', '2024-04-12 10:10:00', 79.99, 2, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('T00009', 'C00004', 'A00005', '2024-05-20 14:30:00', 39.99, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('T00010', 'C00005', 'A00001', '2024-05-25 11:00:00', 29.99, 2, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('T00011', 'C00001', 'A00003', '2024-06-05 16:20:00', 49.99, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('T00012', 'C00002', 'A00004', '2024-06-10 12:45:00', 79.99, 2, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('T00013', 'C00003', 'A00005', '2024-06-15 09:30:00', 39.99, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('T00014', 'C00004', 'A00001', '2024-06-20 13:15:00', 29.99, 2, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('T00015', 'C00005', 'A00002', '2024-06-25 10:50:00', 19.99, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- ========================================
-- MACHINE LEARNING MODEL SCHEMA
-- ========================================

-- Model Registry Table
CREATE TABLE IF NOT EXISTS ml_models (
    model_id SERIAL PRIMARY KEY,
    model_name VARCHAR(100) NOT NULL,
    model_version VARCHAR(50) NOT NULL,
    model_type VARCHAR(50) NOT NULL,
    algorithm VARCHAR(100),
    model_parameters JSONB,
    training_metrics JSONB,
    accuracy_score FLOAT,
    is_active BOOLEAN DEFAULT TRUE,
    training_date TIMESTAMP DEFAULT NOW(),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Model Predictions Log
CREATE TABLE IF NOT EXISTS model_predictions (
    prediction_id SERIAL PRIMARY KEY,
    model_id INTEGER REFERENCES ml_models(model_id),
    input_data JSONB,
    output_data JSONB,
    confidence_score FLOAT,
    prediction_type VARCHAR(50),
    entity_id VARCHAR(100),
    prediction_timestamp TIMESTAMP DEFAULT NOW()
);

-- Training History
CREATE TABLE IF NOT EXISTS training_history (
    training_id SERIAL PRIMARY KEY,
    model_id INTEGER REFERENCES ml_models(model_id),
    training_parameters JSONB,
    training_metrics JSONB,
    training_duration INTEGER,
    training_data_size INTEGER,
    training_start TIMESTAMP,
    training_end TIMESTAMP,
    status VARCHAR(20) DEFAULT 'completed'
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
    risk_level VARCHAR(20),
    key_factors JSONB,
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
    metric_name VARCHAR(50),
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
('A00004', 'Sports Shoes', CURRENT_DATE + INTERVAL '7 days', 450, 380, 520, 1),
('A00003', 'Denim Jeans', CURRENT_DATE + INTERVAL '7 days', 200, 170, 230, 1),
('A00001', 'Summer Dress', CURRENT_DATE + INTERVAL '7 days', 320, 280, 360, 1),
('A00002', 'Casual T-Shirt', CURRENT_DATE + INTERVAL '7 days', 500, 450, 550, 1),
('A00005', 'Handbag', CURRENT_DATE + INTERVAL '7 days', 180, 150, 210, 1);

-- Insert sample churn predictions
INSERT INTO churn_predictions (customer_id, churn_probability, risk_level, key_factors, model_id) VALUES
(1, 0.15, 'low', '{"order_frequency": "high", "avg_order_value": 150, "last_purchase_days": 5}', 2),
(2, 0.65, 'medium', '{"order_frequency": "medium", "avg_order_value": 80, "last_purchase_days": 45}', 2),
(3, 0.85, 'high', '{"order_frequency": "low", "avg_order_value": 45, "last_purchase_days": 90}', 2);

-- Insert sample product recommendations
INSERT INTO product_recommendations (customer_id, product_id, product_name, recommendation_score, recommendation_reason, model_id) VALUES
(1, 'A00004', 'Sports Shoes', 0.92, 'Frequently bought with similar items', 3),
(1, 'A00003', 'Denim Jeans', 0.85, 'Popular in your category', 3),
(2, 'A00001', 'Summer Dress', 0.78, 'Trending in your area', 3),
(3, 'A00002', 'Casual T-Shirt', 0.88, 'Based on your purchase history', 3);
