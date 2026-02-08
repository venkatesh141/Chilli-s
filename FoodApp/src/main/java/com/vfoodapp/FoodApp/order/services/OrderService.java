package com.vfoodapp.FoodApp.order.services;


import com.vfoodapp.FoodApp.enums.OrderStatus;
import com.vfoodapp.FoodApp.order.dto.OrderDTO;
import com.vfoodapp.FoodApp.order.dto.OrderItemDTO;
import com.vfoodapp.FoodApp.response.Response;
import org.springframework.data.domain.Page;

import java.util.List;

public interface OrderService {

    Response<?> placeOrderFromCart();
    Response<OrderDTO> getOrderById(Long id);
    Response<Page<OrderDTO>> getAllOrders(OrderStatus orderStatus, int page, int size);
    Response<List<OrderDTO>> getOrdersOfUser();
    Response<OrderItemDTO> getOrderItemById(Long orderItemId);
    Response<OrderDTO> updateOrderStatus(OrderDTO orderDTO);
    Response<Long> countUniqueCustomers();
}
