package com.example.airecipegenerator.service;

import com.example.airecipegenerator.dto.ShoppingListRequest;
import com.example.airecipegenerator.entity.ShoppingListItem;
import com.example.airecipegenerator.repository.ShoppingListItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ShoppingListService {

    private final ShoppingListItemRepository repository;

    public List<ShoppingListItem> getItems(String userId) {
        return repository.findByUserId(userId);
    }

    @Transactional
    public List<ShoppingListItem> addItems(ShoppingListRequest request) {
        List<ShoppingListItem> items = request.getItems().stream()
            .map(item -> ShoppingListItem.builder()
                .userId(request.getUserId())
                .itemName(item.getItemName())
                .quantity(item.getQuantity())
                .purchased(false)
                .build())
            .toList();
        return repository.saveAll(items);
    }

    @Transactional
    public void deleteItem(Long id) {
        repository.deleteById(id);
    }

    @Transactional
    public ShoppingListItem togglePurchased(Long id) {
        ShoppingListItem item = repository.findById(id)
            .orElseThrow(() -> new RuntimeException("Item not found"));
        item.setPurchased(!item.isPurchased());
        return repository.save(item);
    }
}
