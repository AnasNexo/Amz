package com.sheinpulse.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "customers")
public class Customer {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String customerId;

    @Column(name = "fashion_news_frequency")
    private String fashionNewsFrequency;

    private Integer age;

    @Column(name = "postal_code")
    private String postalCode;

    @Column(name = "club_member_status")
    private String clubMemberStatus;

    private String status;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    // Constructors
    public Customer() {}

    public Customer(String customerId) {
        this.customerId = customerId;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getCustomerId() { return customerId; }
    public void setCustomerId(String customerId) { this.customerId = customerId; }

    public String getFashionNewsFrequency() { return fashionNewsFrequency; }
    public void setFashionNewsFrequency(String fashionNewsFrequency) { this.fashionNewsFrequency = fashionNewsFrequency; }

    public Integer getAge() { return age; }
    public void setAge(Integer age) { this.age = age; }

    public String getPostalCode() { return postalCode; }
    public void setPostalCode(String postalCode) { this.postalCode = postalCode; }

    public String getClubMemberStatus() { return clubMemberStatus; }
    public void setClubMemberStatus(String clubMemberStatus) { this.clubMemberStatus = clubMemberStatus; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
