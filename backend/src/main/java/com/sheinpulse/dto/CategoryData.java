package com.sheinpulse.dto;

import java.math.BigDecimal;

public class CategoryData {
    private String category;
    private BigDecimal revenue;
    private Integer count;
    private Double percentage;

    public CategoryData() {}

    public CategoryData(String category, BigDecimal revenue) {
        this.category = category;
        this.revenue = revenue;
        this.count = 0;
        this.percentage = 0.0;
    }

    public CategoryData(String category, BigDecimal revenue, Integer count) {
        this.category = category;
        this.revenue = revenue;
        this.count = count;
        this.percentage = 0.0;
    }

    // Getters and Setters
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public BigDecimal getRevenue() { return revenue; }
    public void setRevenue(BigDecimal revenue) { this.revenue = revenue; }

    public Integer getCount() { return count; }
    public void setCount(Integer count) { this.count = count; }

    public Double getPercentage() { return percentage; }
    public void setPercentage(Double percentage) { this.percentage = percentage; }
}
