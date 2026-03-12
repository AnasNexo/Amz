package com.sheinpulse.dto;

import java.math.BigDecimal;

public class DashboardKPI {
    private String title;
    private String value;
    private String subtitle;
    private String trend;
    private String trendValue;

    public DashboardKPI() {}

    public DashboardKPI(String title, String value, String subtitle) {
        this.title = title;
        this.value = value;
        this.subtitle = subtitle;
    }

    public DashboardKPI(String title, String value, String subtitle, String trend, String trendValue) {
        this.title = title;
        this.value = value;
        this.subtitle = subtitle;
        this.trend = trend;
        this.trendValue = trendValue;
    }

    // Getters and Setters
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getValue() { return value; }
    public void setValue(String value) { this.value = value; }

    public String getSubtitle() { return subtitle; }
    public void setSubtitle(String subtitle) { this.subtitle = subtitle; }

    public String getTrend() { return trend; }
    public void setTrend(String trend) { this.trend = trend; }

    public String getTrendValue() { return trendValue; }
    public void setTrendValue(String trendValue) { this.trendValue = trendValue; }
}
