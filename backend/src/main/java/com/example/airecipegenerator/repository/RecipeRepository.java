package com.example.airecipegenerator.repository;

import com.example.airecipegenerator.entity.Recipe;
import com.example.airecipegenerator.entity.Recipe.Difficulty;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface RecipeRepository extends JpaRepository<Recipe, Long> {
    List<Recipe> findByDifficulty(Difficulty difficulty);

    @Query("SELECT r FROM Recipe r WHERE r.cookingTime <= :maxTime")
    List<Recipe> findByCookingTimeLessThanEqual(Integer maxTime);

    @Query("SELECT r FROM Recipe r WHERE r.calories <= :maxCalories")
    List<Recipe> findByCaloriesLessThanEqual(Integer maxCalories);

    List<Recipe> findAllByOrderByCreatedAtDesc();
}
