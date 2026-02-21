package com.example.airecipegenerator.service;

import com.example.airecipegenerator.config.AIConfig;
import com.example.airecipegenerator.dto.GenerateRecipeRequest;
import com.example.airecipegenerator.entity.Recipe;
import com.example.airecipegenerator.entity.Recipe.Difficulty;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.*;

@Service
@RequiredArgsConstructor
@Slf4j
public class AIService {

    private final WebClient aiWebClient;
    private final AIConfig aiConfig;
    private final ObjectMapper objectMapper;

    public Recipe generateRecipe(GenerateRecipeRequest request) {
        String prompt = buildPrompt(request);

        try {
            Map<String, Object> body = new HashMap<>();
            body.put("model", aiConfig.getModel());
            body.put("messages", List.of(
                Map.of("role", "system", "content", "You are a professional chef. Generate recipes in JSON format only. " +
                    "Return ONLY valid JSON with fields: title, description, ingredients (array of strings), " +
                    "instructions (string with numbered steps), cookingTime (integer minutes), " +
                    "difficulty (EASY/MEDIUM/HARD), calories (integer), imageUrl (empty string)."),
                Map.of("role", "user", "content", prompt)
            ));
            body.put("temperature", 0.8);
            body.put("max_tokens", 2000);

            String response = aiWebClient.post()
                .bodyValue(body)
                .retrieve()
                .bodyToMono(String.class)
                .block();

            return parseRecipeFromResponse(response);
        } catch (Exception e) {
            log.error("AI API call failed, generating fallback recipe", e);
            return generateFallbackRecipe(request);
        }
    }

    private String buildPrompt(GenerateRecipeRequest request) {
        StringBuilder sb = new StringBuilder();
        sb.append("Create a recipe using these ingredients: ").append(String.join(", ", request.getIngredients())).append(".");
        if (request.getMaxCookingTime() != null) {
            sb.append(" Maximum cooking time: ").append(request.getMaxCookingTime()).append(" minutes.");
        }
        if (request.getDifficulty() != null) {
            sb.append(" Difficulty level: ").append(request.getDifficulty()).append(".");
        }
        if (request.getMaxCalories() != null) {
            sb.append(" Maximum calories: ").append(request.getMaxCalories()).append(".");
        }
        return sb.toString();
    }

    private Recipe parseRecipeFromResponse(String response) {
        try {
            JsonNode root = objectMapper.readTree(response);
            String content = root.path("choices").get(0).path("message").path("content").asText();

            // Extract JSON from potential markdown code blocks
            content = content.replaceAll("```json\\s*", "").replaceAll("```\\s*", "").trim();

            JsonNode recipeJson = objectMapper.readTree(content);

            List<String> ingredients = new ArrayList<>();
            recipeJson.path("ingredients").forEach(node -> ingredients.add(node.asText()));

            return Recipe.builder()
                .title(recipeJson.path("title").asText())
                .description(recipeJson.path("description").asText())
                .ingredients(ingredients)
                .instructions(recipeJson.path("instructions").asText())
                .cookingTime(recipeJson.path("cookingTime").asInt(30))
                .difficulty(Difficulty.valueOf(recipeJson.path("difficulty").asText("MEDIUM")))
                .calories(recipeJson.path("calories").asInt(400))
                .imageUrl(recipeJson.path("imageUrl").asText(""))
                .build();
        } catch (Exception e) {
            log.error("Failed to parse AI response", e);
            throw new RuntimeException("Failed to parse recipe from AI response");
        }
    }

    private Recipe generateFallbackRecipe(GenerateRecipeRequest request) {
        List<String> ingredients = request.getIngredients();
        return Recipe.builder()
            .title("Quick " + ingredients.get(0) + " dish")
            .description("A simple dish made with " + String.join(", ", ingredients))
            .ingredients(ingredients)
            .instructions("1. Prepare all ingredients.\n2. Cook " + ingredients.get(0) +
                " with the other ingredients.\n3. Season to taste.\n4. Serve hot.")
            .cookingTime(request.getMaxCookingTime() != null ? request.getMaxCookingTime() : 30)
            .difficulty(request.getDifficulty() != null ? request.getDifficulty() : Difficulty.EASY)
            .calories(request.getMaxCalories() != null ? request.getMaxCalories() : 350)
            .imageUrl("")
            .build();
    }
}
