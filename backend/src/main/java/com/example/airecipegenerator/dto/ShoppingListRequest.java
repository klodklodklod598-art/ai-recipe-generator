package com.example.airecipegenerator.dto;

import lombok.Data;
import java.util.List;

@Data
public class ShoppingListRequest {
    private String userId;
    private List<ShoppingItem> items;

    @Data
    public static class ShoppingItem {
        private String itemName;
        private String quantity;
    }
}
