package com.sheinpulse.dto;

import java.math.BigDecimal;

public class SalesData {
    private String period;
    private BigDecimal sales;
    private Integer orders;
    private BigDecimal revenue;

    public SalesData() {}

    public SalesData(String period, BigDecimal sales) {
        this.period = period;
        this.sales = sales;
        this.orders = 0;
        this.revenue = sales;
    }

    public SalesData(String period, BigDecimal sales, Integer orders) {
        this.period = period;
        this.sales = sales;
        this.orders = orders;
        this.revenue = sales;
    }

    // Getters and Setters
    public String getPeriod() { return period; }
    public void setPeriod(String period) { this.period = period; }

    public BigDecimal getSales() { return sales; }
    public void setSales(BigDecimal sales) { this.sales = sales; }

    public Integer getOrders() { return orders; }
    public void setOrders(Integer orders) { this.orders = orders; }

    public BigDecimal getRevenue() { return revenue; }
    public void setRevenue(BigDecimal revenue) { this.revenue = revenue; }
}
