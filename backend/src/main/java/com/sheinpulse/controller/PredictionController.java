package com.sheinpulse.controller;

import com.sheinpulse.service.MLService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/predictions")
@CrossOrigin(origins = "http://localhost:5173")
public class PredictionController {

    @Autowired
    private MLService mlService;

    @GetMapping("/forecast")
    public ResponseEntity<List<ForecastData>> getForecast(@RequestParam(defaultValue = "30days") String period) {
        try {
            // Get real ML forecasts from database
            List<Map<String, Object>> mlForecasts = mlService.getDemandForecasts(null);
            List<ForecastData> forecast = new ArrayList<>();
            
            if (!mlForecasts.isEmpty()) {
                for (Map<String, Object> mlForecast : mlForecasts.subList(0, Math.min(30, mlForecasts.size()))) {
                    String date = mlForecast.get("forecast_date").toString();
                    Double lowerBound = ((Number) mlForecast.get("confidence_interval_lower")).doubleValue();
                    Double predictedDemand = ((Number) mlForecast.get("predicted_demand")).doubleValue();
                    Double upperBound = ((Number) mlForecast.get("confidence_interval_upper")).doubleValue();
                    
                    forecast.add(new ForecastData(date, lowerBound, predictedDemand, upperBound));
                }
            } else {
                // Fallback to mock data if no ML forecasts
                forecast = getMockForecastData();
            }
            
            return ResponseEntity.ok(forecast);
        } catch (Exception e) {
            return ResponseEntity.ok(getMockForecastData());
        }
    }

    @GetMapping("/demand/{productId}")
    public ResponseEntity<DemandPrediction> getDemandPredictions(@PathVariable String productId) {
        try {
            // Get real ML demand prediction
            List<Map<String, Object>> mlForecasts = mlService.getDemandForecasts(productId);
            
            if (!mlForecasts.isEmpty()) {
                Map<String, Object> latestForecast = mlForecasts.get(0);
                Integer predictedDemand = (Integer) latestForecast.get("predicted_demand");
                Double confidence = (Double) latestForecast.get("confidence_score");
                
                DemandPrediction prediction = new DemandPrediction(
                    productId, 
                    predictedDemand, 
                    (int) (predictedDemand * 0.1), // 10% confidence interval
                    confidence != null ? confidence : 0.85
                );
                
                return ResponseEntity.ok(prediction);
            } else {
                // Generate new ML prediction
                Map<String, Object> newForecast = mlService.generateDemandForecast(productId, "Product " + productId);
                if (!newForecast.containsKey("error")) {
                    Integer predictedDemand = (Integer) newForecast.get("predicted_demand");
                    Double confidence = (Double) newForecast.get("confidence_score");
                    
                    DemandPrediction prediction = new DemandPrediction(
                        productId, 
                        predictedDemand, 
                        (int) (predictedDemand * 0.1),
                        confidence
                    );
                    
                    return ResponseEntity.ok(prediction);
                }
            }
            
            // Fallback to mock data
            return ResponseEntity.ok(getMockDemandPrediction(productId));
        } catch (Exception e) {
            return ResponseEntity.ok(getMockDemandPrediction(productId));
        }
    }

    // Mock data methods (fallbacks)
    private List<ForecastData> getMockForecastData() {
        List<ForecastData> forecast = new ArrayList<>();
        
        for (int i = 0; i < 30; i++) {
            String date = "2024-01-" + String.format("%02d", (i % 28) + 1);
            double baseDemand = 1000 + (Math.random() * 500);
            double upperBound = baseDemand * 1.2;
            double lowerBound = baseDemand * 0.8;
            
            forecast.add(new ForecastData(date, lowerBound, baseDemand, upperBound));
        }
        
        return forecast;
    }

    private DemandPrediction getMockDemandPrediction(String productId) {
        return new DemandPrediction(
            productId,
            (int)(Math.random() * 1000) + 500,
            (int)(Math.random() * 50) + 20,
            Math.random() * 0.3 + 0.1
        );
    }

    // DTO classes
    public static class ForecastData {
        private String date;
        private Double lowerBound;
        private Double predictedDemand;
        private Double upperBound;

        public ForecastData(String date, Double lowerBound, Double predictedDemand, Double upperBound) {
            this.date = date;
            this.lowerBound = lowerBound;
            this.predictedDemand = predictedDemand;
            this.upperBound = upperBound;
        }

        // Getters and Setters
        public String getDate() { return date; }
        public void setDate(String date) { this.date = date; }
        public Double getLowerBound() { return lowerBound; }
        public void setLowerBound(Double lowerBound) { this.lowerBound = lowerBound; }
        public Double getPredictedDemand() { return predictedDemand; }
        public void setPredictedDemand(Double predictedDemand) { this.predictedDemand = predictedDemand; }
        public Double getUpperBound() { return upperBound; }
        public void setUpperBound(Double upperBound) { this.upperBound = upperBound; }
    }

    public static class DemandPrediction {
        private String productId;
        private Integer predictedDemand;
        private Integer confidenceInterval;
        private Double accuracy;

        public DemandPrediction(String productId, Integer predictedDemand, Integer confidenceInterval, Double accuracy) {
            this.productId = productId;
            this.predictedDemand = predictedDemand;
            this.confidenceInterval = confidenceInterval;
            this.accuracy = accuracy;
        }

        // Getters and Setters
        public String getProductId() { return productId; }
        public void setProductId(String productId) { this.productId = productId; }
        public Integer getPredictedDemand() { return predictedDemand; }
        public void setPredictedDemand(Integer predictedDemand) { this.predictedDemand = predictedDemand; }
        public Integer getConfidenceInterval() { return confidenceInterval; }
        public void setConfidenceInterval(Integer confidenceInterval) { this.confidenceInterval = confidenceInterval; }
        public Double getAccuracy() { return accuracy; }
        public void setAccuracy(Double accuracy) { this.accuracy = accuracy; }
    }
}
