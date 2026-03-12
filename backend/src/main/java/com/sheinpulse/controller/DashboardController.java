package com.sheinpulse.controller;

import com.sheinpulse.dto.*;
import com.sheinpulse.service.DashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "http://localhost:5173")
public class DashboardController {

    @Autowired
    private DashboardService dashboardService;

    @GetMapping("/kpi")
    public ResponseEntity<List<DashboardKPI>> getDashboardKPIs() {
        List<DashboardKPI> kpis = dashboardService.getDashboardKPIs();
        return ResponseEntity.ok(kpis);
    }

    @GetMapping("/sales")
    public ResponseEntity<List<SalesData>> getSalesData() {
        List<SalesData> salesData = dashboardService.getMonthlySalesData();
        return ResponseEntity.ok(salesData);
    }

    @GetMapping("/categories")
    public ResponseEntity<List<CategoryData>> getRevenueByCategory() {
        List<CategoryData> categoryData = dashboardService.getRevenueByCategory();
        return ResponseEntity.ok(categoryData);
    }

    @GetMapping("/top-products")
    public ResponseEntity<List<CategoryData>> getTopProducts() {
        List<CategoryData> topProducts = dashboardService.getTopProducts();
        return ResponseEntity.ok(topProducts);
    }

    @GetMapping("/overview")
    public ResponseEntity<DashboardOverview> getDashboardOverview() {
        try {
            DashboardOverview overview = new DashboardOverview();
            overview.setKpis(dashboardService.getDashboardKPIs());
            overview.setSalesData(dashboardService.getMonthlySalesData());
            overview.setCategoryData(dashboardService.getRevenueByCategory());
            overview.setTopProducts(dashboardService.getTopProducts());
            
            return ResponseEntity.ok(overview);
        } catch (Exception e) {
            System.err.println("Error in overview endpoint: " + e.getMessage());
            e.printStackTrace();
            
            // Return empty overview instead of 500 error
            DashboardOverview overview = new DashboardOverview();
            overview.setKpis(dashboardService.getDashboardKPIs()); // This works
            overview.setSalesData(new ArrayList<>());
            overview.setCategoryData(new ArrayList<>());
            overview.setTopProducts(new ArrayList<>());
            
            return ResponseEntity.ok(overview);
        }
    }

    public static class DashboardOverview {
        private List<DashboardKPI> kpis;
        private List<SalesData> salesData;
        private List<CategoryData> categoryData;
        private List<CategoryData> topProducts;

        // Getters and Setters
        public List<DashboardKPI> getKpis() { return kpis; }
        public void setKpis(List<DashboardKPI> kpis) { this.kpis = kpis; }

        public List<SalesData> getSalesData() { return salesData; }
        public void setSalesData(List<SalesData> salesData) { this.salesData = salesData; }

        public List<CategoryData> getCategoryData() { return categoryData; }
        public void setCategoryData(List<CategoryData> categoryData) { this.categoryData = categoryData; }

        public List<CategoryData> getTopProducts() { return topProducts; }
        public void setTopProducts(List<CategoryData> topProducts) { this.topProducts = topProducts; }
    }
}
