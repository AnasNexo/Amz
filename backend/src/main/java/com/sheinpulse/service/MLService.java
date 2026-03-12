package com.sheinpulse.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.*;

@Service
public class MLService {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Autowired
    private ObjectMapper objectMapper;

    // Create ML tables if they don't exist
    public void createMLTables() {
        try {
            // Create ml_models table
            String createModelsTable = """
                CREATE TABLE IF NOT EXISTS ml_models (
                    model_id SERIAL PRIMARY KEY,
                    model_name VARCHAR(100) NOT NULL,
                    model_version VARCHAR(50) NOT NULL,
                    model_type VARCHAR(50) NOT NULL,
                    algorithm VARCHAR(100),
                    model_parameters TEXT,
                    training_metrics TEXT,
                    accuracy_score FLOAT,
                    is_active BOOLEAN DEFAULT TRUE,
                    training_date TIMESTAMP DEFAULT NOW(),
                    created_at TIMESTAMP DEFAULT NOW()
                )
                """;
            jdbcTemplate.execute(createModelsTable);

            // Create demand_forecasts table
            String createForecastsTable = """
                CREATE TABLE IF NOT EXISTS demand_forecasts (
                    forecast_id SERIAL PRIMARY KEY,
                    product_id VARCHAR(50),
                    product_name VARCHAR(200),
                    forecast_date DATE,
                    predicted_demand INTEGER,
                    confidence_interval_lower INTEGER,
                    confidence_interval_upper INTEGER,
                    model_id INTEGER,
                    created_at TIMESTAMP DEFAULT NOW()
                )
                """;
            jdbcTemplate.execute(createForecastsTable);

            // Create churn_predictions table
            String createChurnTable = """
                CREATE TABLE IF NOT EXISTS churn_predictions (
                    prediction_id SERIAL PRIMARY KEY,
                    customer_id INTEGER,
                    churn_probability FLOAT,
                    risk_level VARCHAR(20),
                    key_factors TEXT,
                    model_id INTEGER,
                    prediction_date TIMESTAMP DEFAULT NOW()
                )
                """;
            jdbcTemplate.execute(createChurnTable);

            // Create product_recommendations table
            String createRecommendationsTable = """
                CREATE TABLE IF NOT EXISTS product_recommendations (
                    recommendation_id SERIAL PRIMARY KEY,
                    customer_id INTEGER,
                    product_id VARCHAR(50),
                    product_name VARCHAR(200),
                    recommendation_score FLOAT,
                    recommendation_reason VARCHAR(200),
                    model_id INTEGER,
                    created_at TIMESTAMP DEFAULT NOW()
                )
                """;
            jdbcTemplate.execute(createRecommendationsTable);

            // Create model_predictions table
            String createPredictionsTable = """
                CREATE TABLE IF NOT EXISTS model_predictions (
                    prediction_id SERIAL PRIMARY KEY,
                    model_id INTEGER,
                    input_data TEXT,
                    output_data TEXT,
                    confidence_score FLOAT,
                    prediction_type VARCHAR(50),
                    entity_id VARCHAR(100),
                    prediction_timestamp TIMESTAMP DEFAULT NOW()
                )
                """;
            jdbcTemplate.execute(createPredictionsTable);

            System.out.println("ML tables created successfully");
        } catch (Exception e) {
            System.err.println("Error creating ML tables: " + e.getMessage());
        }
    }

    // Get all trained models
    public List<Map<String, Object>> getTrainedModels() {
        String sql = "SELECT * FROM ml_models WHERE is_active = true ORDER BY training_date DESC";
        return jdbcTemplate.queryForList(sql);
    }

    // Get demand forecasts
    public List<Map<String, Object>> getDemandForecasts(String productId) {
        String sql = "SELECT * FROM demand_forecasts WHERE forecast_date >= CURRENT_DATE ORDER BY forecast_date";
        if (productId != null && !productId.isEmpty()) {
            sql = "SELECT * FROM demand_forecasts WHERE product_id = ? AND forecast_date >= CURRENT_DATE ORDER BY forecast_date";
            return jdbcTemplate.queryForList(sql, productId);
        }
        return jdbcTemplate.queryForList(sql);
    }

    // Get churn predictions
    public List<Map<String, Object>> getChurnPredictions() {
        String sql = """
            SELECT cp.*, c.name as customer_name 
            FROM churn_predictions cp 
            LEFT JOIN customers c ON cp.customer_id = c.id 
            ORDER BY cp.churn_probability DESC
        """;
        return jdbcTemplate.queryForList(sql);
    }

    // Get product recommendations
    public List<Map<String, Object>> getProductRecommendations(Integer customerId) {
        String sql = """
            SELECT pr.*, a.product_name, a.price 
            FROM product_recommendations pr 
            LEFT JOIN articles a ON pr.product_id = a.article_id 
            WHERE pr.customer_id = ? 
            ORDER BY pr.recommendation_score DESC 
            LIMIT 10
        """;
        return jdbcTemplate.queryForList(sql, customerId);
    }

    // Generate new demand forecast (simulate ML prediction)
    public Map<String, Object> generateDemandForecast(String productId, String productName) {
        try {
            // Simulate ML model prediction with realistic values
            Random random = new Random();
            int baseDemand = 100 + random.nextInt(400);
            double confidence = 0.8 + random.nextDouble() * 0.15;
            
            int predictedDemand = baseDemand + (int)(random.nextGaussian() * 50);
            int lowerBound = Math.max(50, (int)(predictedDemand * (1 - confidence)));
            int upperBound = (int)(predictedDemand * (1 + confidence));
            
            // Store prediction in database
            String insertSql = """
                INSERT INTO demand_forecasts 
                (product_id, product_name, forecast_date, predicted_demand, confidence_interval_lower, confidence_interval_upper, model_id) 
                VALUES (?, ?, ?, ?, ?, ?, 1)
            """;
            
            jdbcTemplate.update(insertSql, productId, productName, LocalDate.now().plusDays(7), 
                predictedDemand, lowerBound, upperBound);

            // Log the prediction
            logPrediction(1, Map.of("product_id", productId, "days_ahead", 7), 
                Map.of("predicted_demand", predictedDemand, "confidence", confidence), 
                confidence, "demand_forecast", productId);

            return Map.of(
                "product_id", productId,
                "predicted_demand", predictedDemand,
                "confidence_interval_lower", lowerBound,
                "confidence_interval_upper", upperBound,
                "confidence_score", confidence,
                "forecast_date", LocalDate.now().plusDays(7).toString()
            );
        } catch (Exception e) {
            System.err.println("Error generating demand forecast: " + e.getMessage());
            return Map.of("error", "Failed to generate forecast");
        }
    }

    // Generate churn prediction for a customer
    public Map<String, Object> generateChurnPrediction(Integer customerId) {
        try {
            Random random = new Random();
            double churnProbability = random.nextDouble();
            
            String riskLevel;
            if (churnProbability < 0.3) {
                riskLevel = "low";
            } else if (churnProbability < 0.7) {
                riskLevel = "medium";
            } else {
                riskLevel = "high";
            }

            // Simulate key factors
            Map<String, Object> keyFactors = Map.of(
                "order_frequency", random.nextBoolean() ? "high" : "low",
                "avg_order_value", 50 + random.nextInt(150),
                "last_purchase_days", random.nextInt(120)
            );

            // Store prediction
            String insertSql = """
                INSERT INTO churn_predictions 
                (customer_id, churn_probability, risk_level, key_factors, model_id) 
                VALUES (?, ?, ?, ?, 2)
            """;
            
            jdbcTemplate.update(insertSql, customerId, churnProbability, riskLevel, 
                objectMapper.writeValueAsString(keyFactors));

            return Map.of(
                "customer_id", customerId,
                "churn_probability", churnProbability,
                "risk_level", riskLevel,
                "key_factors", keyFactors
            );
        } catch (Exception e) {
            System.err.println("Error generating churn prediction: " + e.getMessage());
            return Map.of("error", "Failed to generate churn prediction");
        }
    }

    // Generate product recommendations for a customer
    public List<Map<String, Object>> generateRecommendations(Integer customerId) {
        try {
            List<Map<String, Object>> recommendations = new ArrayList<>();
            
            // Sample products for recommendation
            String[][] products = {
                {"SHOES_001", "Sports Shoes", "120"},
                {"JEANS_001", "Denim Jeans", "80"},
                {"DRESS_001", "Summer Dress", "60"},
                {"SHIRT_001", "Casual T-Shirt", "40"},
                {"BAG_001", "Handbag", "50"}
            };
            
            String[] reasons = {
                "Frequently bought with similar items",
                "Popular in your category", 
                "Trending in your area",
                "Based on your purchase history",
                "Customers like you also bought"
            };

            Random random = new Random();
            
            for (int i = 0; i < products.length; i++) {
                double score = 0.7 + random.nextDouble() * 0.25;
                String reason = reasons[random.nextInt(reasons.length)];
                
                // Store recommendation
                String insertSql = """
                    INSERT INTO product_recommendations 
                    (customer_id, product_id, product_name, recommendation_score, recommendation_reason, model_id) 
                    VALUES (?, ?, ?, ?, ?, 3)
                """;
                
                jdbcTemplate.update(insertSql, customerId, products[i][0], products[i][1], 
                    score, reason);

                recommendations.add(Map.of(
                    "product_id", products[i][0],
                    "product_name", products[i][1],
                    "price", Integer.parseInt(products[i][2]),
                    "recommendation_score", score,
                    "recommendation_reason", reason
                ));
            }

            return recommendations;
        } catch (Exception e) {
            System.err.println("Error generating recommendations: " + e.getMessage());
            return List.of(Map.of("error", "Failed to generate recommendations"));
        }
    }

    // Log model predictions
    private void logPrediction(Integer modelId, Map<String, Object> inputData, 
                              Map<String, Object> outputData, Double confidence, 
                              String predictionType, String entityId) {
        try {
            String sql = """
                INSERT INTO model_predictions 
                (model_id, input_data, output_data, confidence_score, prediction_type, entity_id) 
                VALUES (?, ?, ?, ?, ?, ?)
                """;
            
            jdbcTemplate.update(sql, modelId, 
                objectMapper.writeValueAsString(inputData),
                objectMapper.writeValueAsString(outputData),
                confidence, predictionType, entityId);
        } catch (Exception e) {
            System.err.println("Error logging prediction: " + e.getMessage());
        }
    }

    // Get model performance metrics
    public List<Map<String, Object>> getModelPerformance(Integer modelId) {
        String sql = "SELECT * FROM model_performance WHERE model_id = ? ORDER BY evaluation_date DESC";
        return jdbcTemplate.queryForList(sql, modelId);
    }

    // Train a new model (simulation)
    public Map<String, Object> trainModel(String modelName, String algorithm, Map<String, Object> parameters) {
        try {
            Random random = new Random();
            
            // Simulate training metrics
            Map<String, Object> metrics = switch (algorithm) {
                case "random_forest" -> Map.of(
                    "accuracy", 0.8 + random.nextDouble() * 0.15,
                    "precision", 0.75 + random.nextDouble() * 0.2,
                    "recall", 0.7 + random.nextDouble() * 0.25,
                    "f1", 0.72 + random.nextDouble() * 0.23
                );
                case "lstm" -> Map.of(
                    "mae", 30 + random.nextDouble() * 40,
                    "rmse", 50 + random.nextDouble() * 50,
                    "mape", 0.08 + random.nextDouble() * 0.12
                );
                default -> Map.of("accuracy", 0.75 + random.nextDouble() * 0.2);
            };

            double accuracy = metrics.containsKey("accuracy") ? 
                (Double) metrics.get("accuracy") : 0.8 + random.nextDouble() * 0.15;

            // Insert new model
            String insertSql = """
                INSERT INTO ml_models 
                (model_name, model_version, model_type, algorithm, model_parameters, training_metrics, accuracy_score) 
                VALUES (?, ?, ?, ?, ?, ?, ?)
                """;
            
            String version = "v" + (1 + random.nextInt(5)) + ".0";
            String type = switch (algorithm) {
                case "random_forest" -> "classification";
                case "lstm" -> "forecasting";
                case "collaborative_filtering" -> "recommendation";
                default -> "regression";
            };

            jdbcTemplate.update(insertSql, modelName, version, type, algorithm,
                objectMapper.writeValueAsString(parameters),
                objectMapper.writeValueAsString(metrics),
                accuracy);

            return Map.of(
                "model_name", modelName,
                "algorithm", algorithm,
                "accuracy", accuracy,
                "metrics", metrics,
                "status", "training_completed"
            );
        } catch (Exception e) {
            System.err.println("Error training model: " + e.getMessage());
            return Map.of("error", "Failed to train model");
        }
    }
}
