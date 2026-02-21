package com.example.airecipegenerator.repository;

import com.example.airecipegenerator.entity.ShoppingListItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ShoppingListItemRepository extends JpaRepository<ShoppingListItem, Long> {
    List<ShoppingListItem> findByUserId(String userId);
    void deleteByUserIdAndId(String userId, Long id);
}
