package com.sheinpulse.controller;

import com.sheinpulse.service.AIAssistantService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/ai-assistant")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174"})
public class AIAssistantController {

    @Autowired
    private AIAssistantService aiAssistantService;

    @PostMapping("/chat")
    public ResponseEntity<Map<String, Object>> chat(@RequestBody Map<String, Object> request) {
        try {
            String message = (String) request.get("message");
            String sessionId = (String) request.getOrDefault("sessionId", "default");
            
            Map<String, Object> response = aiAssistantService.processMessage(message, sessionId);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.ok(Map.of(
                "response", "I'm sorry, I encountered an error. Please try again.",
                "error", true
            ));
        }
    }

    @GetMapping("/insights")
    public ResponseEntity<Map<String, Object>> getInsights(@RequestParam(required = false) String category) {
        try {
            Map<String, Object> insights = aiAssistantService.getInsights(category);
            return ResponseEntity.ok(insights);
        } catch (Exception e) {
            return ResponseEntity.ok(Map.of(
                "insights", List.of("Unable to fetch insights at the moment."),
                "error", true
            ));
        }
    }

    @PostMapping("/analyze")
    public ResponseEntity<Map<String, Object>> analyzeData(@RequestBody Map<String, Object> request) {
        try {
            String analysisType = (String) request.get("type");
            Map<String, Object> data = (Map<String, Object>) request.get("data");
            
            Map<String, Object> analysis = aiAssistantService.analyzeData(analysisType, data);
            return ResponseEntity.ok(analysis);
        } catch (Exception e) {
            return ResponseEntity.ok(Map.of(
                "analysis", "Analysis failed. Please check your data and try again.",
                "error", true
            ));
        }
    }

    @GetMapping("/suggestions")
    public ResponseEntity<Map<String, Object>> getSuggestions(@RequestParam(required = false) String context) {
        try {
            List<Map<String, Object>> suggestions = aiAssistantService.getSuggestions(context);
            return ResponseEntity.ok(Map.of("suggestions", suggestions));
        } catch (Exception e) {
            return ResponseEntity.ok(Map.of(
                "suggestions", List.of("Unable to generate suggestions right now."),
                "error", true
            ));
        }
    }

    @DeleteMapping("/session/{sessionId}")
    public ResponseEntity<Map<String, Object>> clearSession(@PathVariable String sessionId) {
        try {
            aiAssistantService.clearSession(sessionId);
            return ResponseEntity.ok(Map.of("message", "Session cleared successfully"));
        } catch (Exception e) {
            return ResponseEntity.ok(Map.of(
                "message", "Failed to clear session",
                "error", true
            ));
        }
    }

    @GetMapping("/capabilities")
    public ResponseEntity<Map<String, Object>> getCapabilities() {
        try {
            Map<String, Object> capabilities = aiAssistantService.getCapabilities();
            return ResponseEntity.ok(capabilities);
        } catch (Exception e) {
            return ResponseEntity.ok(Map.of(
                "capabilities", List.of("Basic chat functionality"),
                "error", true
            ));
        }
    }
}
