package com.vfoodapp.FoodApp.payment.services;

import com.vfoodapp.FoodApp.payment.dto.PaymentDTO;
import com.vfoodapp.FoodApp.response.Response;

import java.util.List;

public interface PaymentService {

    Response<?> initializePayment(PaymentDTO paymentDTO);
    void updatePaymentForOrder(PaymentDTO paymentDTO);
    Response<List<PaymentDTO>> getAllPayments();
    Response<PaymentDTO> getPaymentById(Long paymentId);

}