package com.example.airecipegenerator.controller;

import com.example.airecipegenerator.dto.GenerateRecipeRequest;
import com.example.airecipegenerator.entity.FavoriteRecipe;
import com.example.airecipegenerator.entity.Recipe;
import com.example.airecipegenerator.entity.Recipe.Difficulty;
import com.example.airecipegenerator.service.RecipeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recipes")
@RequiredArgsConstructor
public class RecipeController {

    private final RecipeService recipeService;

    @PostMapping("/generate")
    public ResponseEntity<Recipe> generateRecipe(@RequestBody GenerateRecipeRequest request) {
        return ResponseEntity.ok(recipeService.generateRecipe(request));
    }

    @GetMapping
    public ResponseEntity<List<Recipe>> getAllRecipes() {
        return ResponseEntity.ok(recipeService.getAllRecipes());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Recipe> getRecipeById(@PathVariable Long id) {
        return ResponseEntity.ok(recipeService.getRecipeById(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRecipe(@PathVariable Long id) {
        recipeService.deleteRecipe(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/filter/difficulty/{difficulty}")
    public ResponseEntity<List<Recipe>> filterByDifficulty(@PathVariable Difficulty difficulty) {
        return ResponseEntity.ok(recipeService.filterByDifficulty(difficulty));
    }

    @GetMapping("/filter/time/{maxTime}")
    public ResponseEntity<List<Recipe>> filterByCookingTime(@PathVariable Integer maxTime) {
        return ResponseEntity.ok(recipeService.filterByCookingTime(maxTime));
    }

    @GetMapping("/filter/calories/{maxCalories}")
    public ResponseEntity<List<Recipe>> filterByCalories(@PathVariable Integer maxCalories) {
        return ResponseEntity.ok(recipeService.filterByCalories(maxCalories));
    }

    // Favorites endpoints
    @GetMapping("/favorites")
    public ResponseEntity<List<FavoriteRecipe>> getFavorites(@RequestParam(defaultValue = "default") String userId) {
        return ResponseEntity.ok(recipeService.getFavorites(userId));
    }

    @PostMapping("/favorites/{recipeId}")
    public ResponseEntity<FavoriteRecipe> addToFavorites(
            @PathVariable Long recipeId,
            @RequestParam(defaultValue = "default") String userId) {
        return ResponseEntity.ok(recipeService.addToFavorites(userId, recipeId));
    }

    @DeleteMapping("/favorites/{recipeId}")
    public ResponseEntity<Void> removeFromFavorites(
            @PathVariable Long recipeId,
            @RequestParam(defaultValue = "default") String userId) {
        recipeService.removeFromFavorites(userId, recipeId);
        return ResponseEntity.noContent().build();
    }
}
