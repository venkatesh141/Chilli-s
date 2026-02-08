package com.vfoodapp.FoodApp.cart.repository;

import com.vfoodapp.FoodApp.cart.entity.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {
}
