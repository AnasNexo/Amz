package com.sheinpulse.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "articles")
public class Article {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String articleId;

    @Column(nullable = false)
    private String productName;

    @Column(name = "product_type")
    private String productType;

    @Column(name = "product_group")
    private String productGroup;

    @Column(name = "graphical_appearance")
    private String graphicalAppearance;

    @Column(name = "colour_group")
    private String colourGroup;

    @Column(name = "perceived_colour_value")
    private String perceivedColourValue;

    @Column(name = "perceived_colour_master")
    private String perceivedColourMaster;

    @Column(name = "department")
    private String department;

    @Column(name = "index_code")
    private String indexCode;

    @Column(name = "index_group")
    private String indexGroup;

    @Column(name = "section")
    private String section;

    @Column(name = "garment_group")
    private String garmentGroup;

    @Column(precision = 10, scale = 2)
    private BigDecimal price;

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
    public Article() {}

    public Article(String articleId, String productName) {
        this.articleId = articleId;
        this.productName = productName;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getArticleId() { return articleId; }
    public void setArticleId(String articleId) { this.articleId = articleId; }

    public String getProductName() { return productName; }
    public void setProductName(String productName) { this.productName = productName; }

    public String getProductType() { return productType; }
    public void setProductType(String productType) { this.productType = productType; }

    public String getProductGroup() { return productGroup; }
    public void setProductGroup(String productGroup) { this.productGroup = productGroup; }

    public String getGraphicalAppearance() { return graphicalAppearance; }
    public void setGraphicalAppearance(String graphicalAppearance) { this.graphicalAppearance = graphicalAppearance; }

    public String getColourGroup() { return colourGroup; }
    public void setColourGroup(String colourGroup) { this.colourGroup = colourGroup; }

    public String getPerceivedColourValue() { return perceivedColourValue; }
    public void setPerceivedColourValue(String perceivedColourValue) { this.perceivedColourValue = perceivedColourValue; }

    public String getPerceivedColourMaster() { return perceivedColourMaster; }
    public void setPerceivedColourMaster(String perceivedColourMaster) { this.perceivedColourMaster = perceivedColourMaster; }

    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }

    public String getIndexCode() { return indexCode; }
    public void setIndexCode(String indexCode) { this.indexCode = indexCode; }

    public String getIndexGroup() { return indexGroup; }
    public void setIndexGroup(String indexGroup) { this.indexGroup = indexGroup; }

    public String getSection() { return section; }
    public void setSection(String section) { this.section = section; }

    public String getGarmentGroup() { return garmentGroup; }
    public void setGarmentGroup(String garmentGroup) { this.garmentGroup = garmentGroup; }

    public BigDecimal getPrice() { return price; }
    public void setPrice(BigDecimal price) { this.price = price; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
