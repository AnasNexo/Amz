package com.sheinpulse.repository;

import com.sheinpulse.entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CustomerRepository extends JpaRepository<Customer, Long> {
    
    Optional<Customer> findByCustomerId(String customerId);
    
    List<Customer> findByAgeBetween(Integer minAge, Integer maxAge);
    
    List<Customer> findByClubMemberStatus(String clubMemberStatus);
    
    List<Customer> findByFashionNewsFrequency(String fashionNewsFrequency);
    
    @Query("SELECT COUNT(c) FROM Customer c")
    Long countTotalCustomers();
    
    @Query("SELECT c.clubMemberStatus, COUNT(c) FROM Customer c GROUP BY c.clubMemberStatus")
    List<Object[]> countByMemberStatus();
    
    @Query("SELECT c.fashionNewsFrequency, COUNT(c) FROM Customer c GROUP BY c.fashionNewsFrequency")
    List<Object[]> countByNewsFrequency();
    
    @Query("SELECT AVG(c.age) FROM Customer c WHERE c.age IS NOT NULL")
    Double findAverageAge();
}
