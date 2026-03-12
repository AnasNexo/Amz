package com.sheinpulse.repository;

import com.sheinpulse.entity.Article;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ArticleRepository extends JpaRepository<Article, Long> {
    
    Optional<Article> findByArticleId(String articleId);
    
    List<Article> findByProductGroup(String productGroup);
    
    List<Article> findByIndexGroup(String indexGroup);
    
    List<Article> findBySection(String section);
    
    @Query("SELECT DISTINCT a.productGroup FROM Article a")
    List<String> findAllProductGroups();
    
    @Query("SELECT DISTINCT a.indexGroup FROM Article a")
    List<String> findAllIndexGroups();
    
    @Query("SELECT DISTINCT a.section FROM Article a")
    List<String> findAllSections();
    
    @Query("SELECT a.productGroup, COUNT(a) FROM Article a GROUP BY a.productGroup")
    List<Object[]> countByProductGroup();
    
    @Query("SELECT a.section, COUNT(a) FROM Article a GROUP BY a.section")
    List<Object[]> countBySection();
}
