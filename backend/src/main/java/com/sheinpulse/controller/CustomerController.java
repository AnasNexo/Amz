package com.sheinpulse.controller;

import com.sheinpulse.dto.*;
import com.sheinpulse.service.DashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/customers")
@CrossOrigin(origins = "http://localhost:5173")
public class CustomerController {

    @Autowired
    private DashboardService dashboardService;

    @GetMapping("/analytics")
    public ResponseEntity<List<CustomerAnalyticsData>> getCustomerAnalytics() {
        try {
            List<CustomerAnalyticsData> analytics = getMockCustomerAnalytics();
            return ResponseEntity.ok(analytics);
        } catch (Exception e) {
            return ResponseEntity.ok(new ArrayList<>());
        }
    }

    @GetMapping("/segments")
    public ResponseEntity<List<CustomerSegment>> getCustomerSegments() {
        try {
            List<CustomerSegment> segments = getMockCustomerSegments();
            return ResponseEntity.ok(segments);
        } catch (Exception e) {
            return ResponseEntity.ok(new ArrayList<>());
        }
    }

    // Mock data methods for now
    private List<CustomerAnalyticsData> getMockCustomerAnalytics() {
        List<CustomerAnalyticsData> analytics = new ArrayList<>();
        analytics.add(new CustomerAnalyticsData("Jan", 1200, 0.05));
        analytics.add(new CustomerAnalyticsData("Feb", 1350, 0.04));
        analytics.add(new CustomerAnalyticsData("Mar", 1500, 0.06));
        analytics.add(new CustomerAnalyticsData("Apr", 1420, 0.03));
        analytics.add(new CustomerAnalyticsData("May", 1680, 0.04));
        analytics.add(new CustomerAnalyticsData("Jun", 1850, 0.05));
        return analytics;
    }

    private List<CustomerSegment> getMockCustomerSegments() {
        List<CustomerSegment> segments = new ArrayList<>();
        segments.add(new CustomerSegment("Premium", 35.2, 450, 1200.0));
        segments.add(new CustomerSegment("Regular", 45.8, 580, 450.0));
        segments.add(new CustomerSegment("Occasional", 19.0, 240, 180.0));
        return segments;
    }

    // DTO classes
    public static class CustomerAnalytics {
        private Integer totalCustomers;
        private Integer newCustomersThisMonth;
        private Double customerGrowthRate;
        private List<CustomerAnalyticsData> customerAnalytics;
        private List<CustomerSegment> segments;

        // Getters and Setters
        public Integer getTotalCustomers() { return totalCustomers; }
        public void setTotalCustomers(Integer totalCustomers) { this.totalCustomers = totalCustomers; }
        public Integer getNewCustomersThisMonth() { return newCustomersThisMonth; }
        public void setNewCustomersThisMonth(Integer newCustomersThisMonth) { this.newCustomersThisMonth = newCustomersThisMonth; }
        public Double getCustomerGrowthRate() { return customerGrowthRate; }
        public void setCustomerGrowthRate(Double customerGrowthRate) { this.customerGrowthRate = customerGrowthRate; }
        public List<CustomerAnalyticsData> getCustomerAnalytics() { return customerAnalytics; }
        public void setCustomerAnalytics(List<CustomerAnalyticsData> customerAnalytics) { this.customerAnalytics = customerAnalytics; }
        public List<CustomerSegment> getSegments() { return segments; }
        public void setSegments(List<CustomerSegment> segments) { this.segments = segments; }
    }

    public static class CustomerAnalyticsData {
        private String month;
        private Integer newCustomers;
        private Double churnRate;

        public CustomerAnalyticsData(String month, Integer newCustomers, Double churnRate) {
            this.month = month;
            this.newCustomers = newCustomers;
            this.churnRate = churnRate;
        }

        // Getters and Setters
        public String getMonth() { return month; }
        public void setMonth(String month) { this.month = month; }
        public Integer getNewCustomers() { return newCustomers; }
        public void setNewCustomers(Integer newCustomers) { this.newCustomers = newCustomers; }
        public Double getChurnRate() { return churnRate; }
        public void setChurnRate(Double churnRate) { this.churnRate = churnRate; }
    }

    public static class CustomerSegment {
        private String segment;
        private Double percentage;
        private Integer count;
        private Double avgCLV;

        public CustomerSegment(String segment, Double percentage, Integer count, Double avgCLV) {
            this.segment = segment;
            this.percentage = percentage;
            this.count = count;
            this.avgCLV = avgCLV;
        }

        // Getters and Setters
        public String getSegment() { return segment; }
        public void setSegment(String segment) { this.segment = segment; }
        public Double getPercentage() { return percentage; }
        public void setPercentage(Double percentage) { this.percentage = percentage; }
        public Integer getCount() { return count; }
        public void setCount(Integer count) { this.count = count; }
        public Double getAvgCLV() { return avgCLV; }
        public void setAvgCLV(Double avgCLV) { this.avgCLV = avgCLV; }
    }
}
