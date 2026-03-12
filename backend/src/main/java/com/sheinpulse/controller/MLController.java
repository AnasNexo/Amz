package com.sheinpulse.controller;

import com.sheinpulse.service.MLService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/ml")
@CrossOrigin(origins = "http://localhost:5173")
public class MLController {

    @Autowired
    private MLService mlService;

    // Get all trained models
    @GetMapping("/models")
    public ResponseEntity<List<Map<String, Object>>> getTrainedModels() {
        try {
            List<Map<String, Object>> models = mlService.getTrainedModels();
            return ResponseEntity.ok(models);
        } catch (Exception e) {
            return ResponseEntity.ok(List.of());
        }
    }

    // Get demand forecasts
    @GetMapping("/forecasts/demand")
    public ResponseEntity<List<Map<String, Object>>> getDemandForecasts(
            @RequestParam(required = false) String productId) {
        try {
            List<Map<String, Object>> forecasts = mlService.getDemandForecasts(productId);
            return ResponseEntity.ok(forecasts);
        } catch (Exception e) {
            return ResponseEntity.ok(List.of());
        }
    }

    // Generate new demand forecast
    @PostMapping("/forecasts/demand")
    public ResponseEntity<Map<String, Object>> generateDemandForecast(
            @RequestParam String productId,
            @RequestParam String productName) {
        try {
            Map<String, Object> forecast = mlService.generateDemandForecast(productId, productName);
            return ResponseEntity.ok(forecast);
        } catch (Exception e) {
            return ResponseEntity.ok(Map.of("error", "Failed to generate forecast"));
        }
    }

    // Get churn predictions
    @GetMapping("/predictions/churn")
    public ResponseEntity<List<Map<String, Object>>> getChurnPredictions() {
        try {
            List<Map<String, Object>> predictions = mlService.getChurnPredictions();
            return ResponseEntity.ok(predictions);
        } catch (Exception e) {
            return ResponseEntity.ok(List.of());
        }
    }

    // Generate churn prediction for customer
    @PostMapping("/predictions/churn")
    public ResponseEntity<Map<String, Object>> generateChurnPrediction(
            @RequestParam Integer customerId) {
        try {
            Map<String, Object> prediction = mlService.generateChurnPrediction(customerId);
            return ResponseEntity.ok(prediction);
        } catch (Exception e) {
            return ResponseEntity.ok(Map.of("error", "Failed to generate churn prediction"));
        }
    }

    // Get product recommendations
    @GetMapping("/recommendations/products")
    public ResponseEntity<List<Map<String, Object>>> getProductRecommendations(
            @RequestParam Integer customerId) {
        try {
            List<Map<String, Object>> recommendations = mlService.getProductRecommendations(customerId);
            return ResponseEntity.ok(recommendations);
        } catch (Exception e) {
            return ResponseEntity.ok(List.of());
        }
    }

    // Generate product recommendations
    @PostMapping("/recommendations/products")
    public ResponseEntity<List<Map<String, Object>>> generateRecommendations(
            @RequestParam Integer customerId) {
        try {
            List<Map<String, Object>> recommendations = mlService.generateRecommendations(customerId);
            return ResponseEntity.ok(recommendations);
        } catch (Exception e) {
            return ResponseEntity.ok(List.of());
        }
    }

    // Get model performance metrics
    @GetMapping("/models/{modelId}/performance")
    public ResponseEntity<List<Map<String, Object>>> getModelPerformance(
            @PathVariable Integer modelId) {
        try {
            List<Map<String, Object>> performance = mlService.getModelPerformance(modelId);
            return ResponseEntity.ok(performance);
        } catch (Exception e) {
            return ResponseEntity.ok(List.of());
        }
    }

    // Train a new model
    @PostMapping("/models/train")
    public ResponseEntity<Map<String, Object>> trainModel(
            @RequestParam String modelName,
            @RequestParam String algorithm,
            @RequestBody Map<String, Object> parameters) {
        try {
            Map<String, Object> result = mlService.trainModel(modelName, algorithm, parameters);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.ok(Map.of("error", "Failed to train model"));
        }
    }

    // Initialize ML system with sample data
    @PostMapping("/initialize")
    public ResponseEntity<Map<String, Object>> initializeMLSystem() {
        try {
            // Create ML tables first
            mlService.createMLTables();
            
            // Train some sample models
            mlService.trainModel("demand_forecast_lstm", "lstm", Map.of("days_ahead", 30, "features", 10));
            mlService.trainModel("customer_churn_classifier", "random_forest", Map.of("trees", 100, "depth", 10));
            mlService.trainModel("product_recommender", "collaborative_filtering", Map.of("factors", 50, "iterations", 100));
            
            // Generate sample forecasts
            mlService.generateDemandForecast("SHOES_001", "Sports Shoes");
            mlService.generateDemandForecast("JEANS_001", "Denim Jeans");
            mlService.generateDemandForecast("DRESS_001", "Summer Dress");
            
            // Generate sample churn predictions
            for (int i = 1; i <= 5; i++) {
                mlService.generateChurnPrediction(i);
            }
            
            // Generate sample recommendations
            for (int i = 1; i <= 3; i++) {
                mlService.generateRecommendations(i);
            }
            
            return ResponseEntity.ok(Map.of("status", "ML system initialized successfully"));
        } catch (Exception e) {
            return ResponseEntity.ok(Map.of("error", "Failed to initialize ML system: " + e.getMessage()));
        }
    }

    // Get ML dashboard overview
    @GetMapping("/dashboard")
    public ResponseEntity<Map<String, Object>> getMLDashboard() {
        try {
            List<Map<String, Object>> models = mlService.getTrainedModels();
            List<Map<String, Object>> forecasts = mlService.getDemandForecasts(null);
            List<Map<String, Object>> churnPredictions = mlService.getChurnPredictions();

            Map<String, Object> dashboard = Map.of(
                "total_models", models.size(),
                "active_models", models.stream().mapToInt(m -> 
                    (Boolean) m.get("is_active") ? 1 : 0).sum(),
                "total_forecasts", forecasts.size(),
                "high_risk_customers", churnPredictions.stream().mapToInt(p -> 
                    "high".equals(p.get("risk_level")) ? 1 : 0).sum(),
                "models", models,
                "recent_forecasts", forecasts.subList(0, Math.min(5, forecasts.size())),
                "high_churn_risk", churnPredictions.stream()
                    .filter(p -> "high".equals(p.get("risk_level")))
                    .limit(5)
                    .toList()
            );

            return ResponseEntity.ok(dashboard);
        } catch (Exception e) {
            return ResponseEntity.ok(Map.of("error", "Failed to load ML dashboard"));
        }
    }
}
