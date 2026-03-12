package com.sheinpulse.repository;

import com.sheinpulse.entity.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    
    List<Transaction> findByCustomerCustomerId(String customerId);
    
    List<Transaction> findByArticleArticleId(String articleId);
    
    List<Transaction> findByTransactionDateBetween(LocalDateTime startDate, LocalDateTime endDate);
    
    @Query("SELECT COUNT(t) FROM Transaction t")
    Long countTotalTransactions();
    
    @Query("SELECT SUM(t.price) FROM Transaction t")
    BigDecimal sumTotalRevenue();
    
    @Query("SELECT AVG(t.price) FROM Transaction t")
    BigDecimal findAverageOrderValue();
    
    @Query("SELECT DATE(t.transactionDate), SUM(t.price) FROM Transaction t " +
           "GROUP BY DATE(t.transactionDate) ORDER BY DATE(t.transactionDate)")
    List<Object[]> findDailyRevenue();
    
    @Query("SELECT DATE(t.transactionDate), COUNT(t) FROM Transaction t " +
           "GROUP BY DATE(t.transactionDate) ORDER BY DATE(t.transactionDate)")
    List<Object[]> findDailyTransactionCount();
    
    @Query("SELECT a.section, SUM(t.price) FROM Transaction t " +
           "JOIN t.article a GROUP BY a.section")
    List<Object[]> findRevenueBySection();
    
    @Query("SELECT a.productGroup, SUM(t.price) FROM Transaction t " +
           "JOIN t.article a GROUP BY a.productGroup")
    List<Object[]> findRevenueByProductGroup();
    
    @Query("SELECT a.productName, SUM(t.price), COUNT(t) FROM Transaction t " +
           "JOIN t.article a GROUP BY a.productName ORDER BY SUM(t.price) DESC")
    List<Object[]> findTopSellingArticles();
    
    @Query("SELECT COUNT(DISTINCT t.customer.customerId) FROM Transaction t " +
           "WHERE t.transactionDate >= :startDate")
    Long countActiveCustomersSince(@Param("startDate") LocalDateTime startDate);
}
