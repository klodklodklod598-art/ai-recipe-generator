package com.example.airecipegenerator.repository;

import com.example.airecipegenerator.entity.FavoriteRecipe;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface FavoriteRecipeRepository extends JpaRepository<FavoriteRecipe, Long> {
    List<FavoriteRecipe> findByUserId(String userId);
    Optional<FavoriteRecipe> findByUserIdAndRecipeId(String userId, Long recipeId);
    boolean existsByUserIdAndRecipeId(String userId, Long recipeId);
}
