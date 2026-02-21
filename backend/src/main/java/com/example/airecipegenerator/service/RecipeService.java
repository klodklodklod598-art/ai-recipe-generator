package com.example.airecipegenerator.service;

import com.example.airecipegenerator.dto.GenerateRecipeRequest;
import com.example.airecipegenerator.entity.FavoriteRecipe;
import com.example.airecipegenerator.entity.Recipe;
import com.example.airecipegenerator.entity.Recipe.Difficulty;
import com.example.airecipegenerator.repository.FavoriteRecipeRepository;
import com.example.airecipegenerator.repository.RecipeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RecipeService {

    private final RecipeRepository recipeRepository;
    private final FavoriteRecipeRepository favoriteRecipeRepository;
    private final AIService aiService;

    public Recipe generateRecipe(GenerateRecipeRequest request) {
        Recipe recipe = aiService.generateRecipe(request);
        return recipeRepository.save(recipe);
    }

    public List<Recipe> getAllRecipes() {
        return recipeRepository.findAllByOrderByCreatedAtDesc();
    }

    public Recipe getRecipeById(Long id) {
        return recipeRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Recipe not found with id: " + id));
    }

    public void deleteRecipe(Long id) {
        recipeRepository.deleteById(id);
    }

    public List<Recipe> filterByDifficulty(Difficulty difficulty) {
        return recipeRepository.findByDifficulty(difficulty);
    }

    public List<Recipe> filterByCookingTime(Integer maxTime) {
        return recipeRepository.findByCookingTimeLessThanEqual(maxTime);
    }

    public List<Recipe> filterByCalories(Integer maxCalories) {
        return recipeRepository.findByCaloriesLessThanEqual(maxCalories);
    }

    // Favorites
    public List<FavoriteRecipe> getFavorites(String userId) {
        return favoriteRecipeRepository.findByUserId(userId);
    }

    @Transactional
    public FavoriteRecipe addToFavorites(String userId, Long recipeId) {
        if (favoriteRecipeRepository.existsByUserIdAndRecipeId(userId, recipeId)) {
            throw new RuntimeException("Recipe already in favorites");
        }
        Recipe recipe = getRecipeById(recipeId);
        FavoriteRecipe fav = FavoriteRecipe.builder()
            .userId(userId)
            .recipe(recipe)
            .build();
        return favoriteRecipeRepository.save(fav);
    }

    @Transactional
    public void removeFromFavorites(String userId, Long recipeId) {
        FavoriteRecipe fav = favoriteRecipeRepository.findByUserIdAndRecipeId(userId, recipeId)
            .orElseThrow(() -> new RuntimeException("Favorite not found"));
        favoriteRecipeRepository.delete(fav);
    }
}
