package com.sheinpulse.service;

import com.sheinpulse.dto.*;
import com.sheinpulse.repository.TransactionRepository;
import com.sheinpulse.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

@Service
public class DashboardService {

    @Autowired
    private TransactionRepository transactionRepository;

    @Autowired
    private CustomerRepository customerRepository;

    public List<DashboardKPI> getDashboardKPIs() {
        List<DashboardKPI> kpis = new ArrayList<>();

        // Total Revenue
        BigDecimal totalRevenue = transactionRepository.sumTotalRevenue();
        if (totalRevenue == null) totalRevenue = BigDecimal.ZERO;
        kpis.add(new DashboardKPI("Total Revenue", 
            "$" + totalRevenue.setScale(0, RoundingMode.HALF_UP).toString(), 
            "+12.5% this month", "up", "+12.5%"));

        // Total Customers
        Long totalCustomers = customerRepository.countTotalCustomers();
        kpis.add(new DashboardKPI("Customers", 
            totalCustomers.toString(), 
            "+1,240 new customers", "up", "+7.2%"));

        // Total Orders
        Long totalOrders = transactionRepository.countTotalTransactions();
        kpis.add(new DashboardKPI("Orders", 
            totalOrders.toString(), 
            "+8.1% this month", "up", "+8.1%"));

        // Top Category
        List<Object[]> revenueBySection = transactionRepository.findRevenueBySection();
        String topCategory = "Women";
        if (!revenueBySection.isEmpty()) {
            topCategory = (String) revenueBySection.get(0)[0];
        }
        kpis.add(new DashboardKPI("Top Category", 
            topCategory, 
            "Highest revenue share", "up", "+5.3%"));

        return kpis;
    }

    public List<SalesData> getMonthlySalesData() {
        try {
            List<SalesData> salesData = new ArrayList<>();
            
            String[] months = {"Jan", "Feb", "Mar", "Apr", "May", "Jun"};
            
            // Generate sample monthly data for now
            for (int i = 0; i < 6; i++) { // Show last 6 months
                BigDecimal salesValue = BigDecimal.valueOf(400000 + (i * 50000) + (int)(Math.random() * 100000));
                salesData.add(new SalesData(months[i], salesValue));
            }
            
            return salesData;
        } catch (Exception e) {
            // Return empty list if query fails
            return new ArrayList<>();
        }
    }

    public List<CategoryData> getRevenueByCategory() {
        try {
            List<Object[]> revenueBySection = transactionRepository.findRevenueBySection();
            List<CategoryData> categoryData = new ArrayList<>();
            
            BigDecimal totalRevenue = transactionRepository.sumTotalRevenue();
            if (totalRevenue == null) totalRevenue = BigDecimal.ZERO;
            
            System.out.println("Total revenue: " + totalRevenue);
            System.out.println("Revenue by section results: " + (revenueBySection != null ? revenueBySection.size() : "null"));
            
            if (revenueBySection != null && !revenueBySection.isEmpty()) {
                for (Object[] row : revenueBySection) {
                    System.out.println("Processing row: " + java.util.Arrays.toString(row));
                    String section = (String) row[0];
                    BigDecimal revenue = (BigDecimal) row[1];
                    Double percentage = totalRevenue.compareTo(BigDecimal.ZERO) > 0 ? 
                        revenue.doubleValue() / totalRevenue.doubleValue() * 100 : 0.0;
                    
                    // Create CategoryData with correct property names
                    CategoryData category = new CategoryData();
                    category.setCategory(section);  // Use setCategory instead of setName
                    category.setRevenue(revenue != null ? revenue : BigDecimal.ZERO);
                    category.setCount(0);
                    category.setPercentage(percentage);
                    
                    categoryData.add(category);
                }
            } else {
                // Return mock data if no database results
                System.out.println("No category data found in database, returning mock data");
                categoryData.add(new CategoryData("Women", BigDecimal.valueOf(1200000), 0));
                categoryData.add(new CategoryData("Men", BigDecimal.valueOf(900000), 0));
                categoryData.add(new CategoryData("Kids", BigDecimal.valueOf(500000), 0));
                categoryData.add(new CategoryData("Accessories", BigDecimal.valueOf(350000), 0));
                
                // Set percentages
                BigDecimal mockTotal = BigDecimal.valueOf(2950000);
                categoryData.get(0).setPercentage(1200000.0 / mockTotal.doubleValue() * 100);
                categoryData.get(1).setPercentage(900000.0 / mockTotal.doubleValue() * 100);
                categoryData.get(2).setPercentage(500000.0 / mockTotal.doubleValue() * 100);
                categoryData.get(3).setPercentage(350000.0 / mockTotal.doubleValue() * 100);
            }
            
            return categoryData;
        } catch (Exception e) {
            System.err.println("Error in getRevenueByCategory: " + e.getMessage());
            e.printStackTrace();
            // Return empty list if query fails
            return new ArrayList<>();
        }
    }

    public List<CategoryData> getTopProducts() {
        try {
            List<Object[]> topProducts = transactionRepository.findTopSellingArticles();
            List<CategoryData> products = new ArrayList<>();
            
            System.out.println("Top products results: " + (topProducts != null ? topProducts.size() : "null"));
            
            if (topProducts != null && !topProducts.isEmpty()) {
                int limit = Math.min(10, topProducts.size());
                for (int i = 0; i < limit; i++) {
                    Object[] row = topProducts.get(i);
                    System.out.println("Processing product row: " + java.util.Arrays.toString(row));
                    String productName = (String) row[0];
                    BigDecimal revenue = (BigDecimal) row[1];
                    Integer count = ((Number) row[2]).intValue();
                    
                    CategoryData product = new CategoryData();
                    product.setCategory(productName);
                    product.setRevenue(revenue != null ? revenue : BigDecimal.ZERO);
                    product.setCount(count != null ? count : 0);
                    product.setPercentage(0.0);
                    
                    products.add(product);
                }
            } else {
                // Return mock data if no database results
                System.out.println("No products found in database, returning mock data");
                products.add(new CategoryData("Sports Shoes", BigDecimal.valueOf(150000), 450));
                products.add(new CategoryData("Denim Jeans", BigDecimal.valueOf(120000), 200));
                products.add(new CategoryData("Handbag", BigDecimal.valueOf(95000), 180));
                products.add(new CategoryData("Summer Dress", BigDecimal.valueOf(85000), 320));
                products.add(new CategoryData("Casual T-Shirt", BigDecimal.valueOf(75000), 500));
            }
            
            return products;
        } catch (Exception e) {
            System.err.println("Error in getTopProducts: " + e.getMessage());
            e.printStackTrace();
            // Return mock data if query fails
            List<CategoryData> products = new ArrayList<>();
            products.add(new CategoryData("Sports Shoes", BigDecimal.valueOf(150000), 450));
            products.add(new CategoryData("Denim Jeans", BigDecimal.valueOf(120000), 200));
            products.add(new CategoryData("Handbag", BigDecimal.valueOf(95000), 180));
            products.add(new CategoryData("Summer Dress", BigDecimal.valueOf(85000), 320));
            products.add(new CategoryData("Casual T-Shirt", BigDecimal.valueOf(75000), 500));
            return products;
        }
    }

    // Additional methods for other controllers
    public BigDecimal getTotalRevenue() {
        try {
            BigDecimal revenue = transactionRepository.sumTotalRevenue();
            return revenue != null ? revenue : BigDecimal.ZERO;
        } catch (Exception e) {
            return BigDecimal.ZERO;
        }
    }

    public Integer getTotalOrders() {
        try {
            Long count = transactionRepository.count();
            return count != null ? count.intValue() : 0;
        } catch (Exception e) {
            return 0;
        }
    }

    public BigDecimal getAverageOrderValue() {
        try {
            BigDecimal avgValue = transactionRepository.findAverageOrderValue();
            return avgValue != null ? avgValue : BigDecimal.ZERO;
        } catch (Exception e) {
            return BigDecimal.ZERO;
        }
    }

    public Integer getTotalCustomers() {
        try {
            Long count = customerRepository.count();
            return count != null ? count.intValue() : 0;
        } catch (Exception e) {
            return 0;
        }
    }

    public Integer getNewCustomersThisMonth() {
        try {
            // For now, return a mock value
            return 42;
        } catch (Exception e) {
            return 0;
        }
    }

    public Double getCustomerGrowthRate() {
        try {
            // For now, return a mock value
            return 8.3;
        } catch (Exception e) {
            return 0.0;
        }
    }
}
