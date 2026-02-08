package com.vfoodapp.FoodApp.cart.services;

import com.vfoodapp.FoodApp.cart.dto.CartDTO;
import com.vfoodapp.FoodApp.response.Response;

public interface CartService {

    Response<?> addItemToCart(CartDTO cartDTO);
    Response<?> incrementItem(Long menuId);
    Response<?> decrementItem(Long menuId);
    Response<?> removeItem(Long cartItemId);
    Response<CartDTO> getShoppingCart();
    Response<?> clearShoppingCart();
}