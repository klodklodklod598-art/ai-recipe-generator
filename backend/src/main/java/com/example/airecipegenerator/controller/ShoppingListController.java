package com.example.airecipegenerator.controller;

import com.example.airecipegenerator.dto.ShoppingListRequest;
import com.example.airecipegenerator.entity.ShoppingListItem;
import com.example.airecipegenerator.service.ShoppingListService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/shopping-list")
@RequiredArgsConstructor
public class ShoppingListController {

    private final ShoppingListService shoppingListService;

    @GetMapping
    public ResponseEntity<List<ShoppingListItem>> getItems(@RequestParam(defaultValue = "default") String userId) {
        return ResponseEntity.ok(shoppingListService.getItems(userId));
    }

    @PostMapping
    public ResponseEntity<List<ShoppingListItem>> addItems(@RequestBody ShoppingListRequest request) {
        return ResponseEntity.ok(shoppingListService.addItems(request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteItem(@PathVariable Long id) {
        shoppingListService.deleteItem(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/toggle")
    public ResponseEntity<ShoppingListItem> togglePurchased(@PathVariable Long id) {
        return ResponseEntity.ok(shoppingListService.togglePurchased(id));
    }
}
