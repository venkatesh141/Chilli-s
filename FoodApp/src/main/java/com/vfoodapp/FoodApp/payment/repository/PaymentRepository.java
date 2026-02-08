package com.vfoodapp.FoodApp.payment.repository;

import com.vfoodapp.FoodApp.payment.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
}
