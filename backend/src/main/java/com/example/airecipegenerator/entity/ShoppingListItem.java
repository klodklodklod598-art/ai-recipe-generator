package com.example.airecipegenerator.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "shopping_list_items")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ShoppingListItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String userId;

    @Column(nullable = false)
    private String itemName;

    private String quantity;

    private boolean purchased;
}
