package com.example.airecipegenerator.dto;

import com.example.airecipegenerator.entity.Recipe.Difficulty;
import lombok.Data;
import java.util.List;

@Data
public class GenerateRecipeRequest {
    private List<String> ingredients;
    private Integer maxCookingTime;
    private Difficulty difficulty;
    private Integer maxCalories;
}
