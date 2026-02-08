package com.vfoodapp.FoodApp.payment.services;


import com.stripe.Stripe;
import com.stripe.model.PaymentIntent;
import com.stripe.param.PaymentIntentCreateParams;
import com.vfoodapp.FoodApp.email_notification.dto.NotificationDTO;
import com.vfoodapp.FoodApp.email_notification.services.NotificationService;
import com.vfoodapp.FoodApp.enums.OrderStatus;
import com.vfoodapp.FoodApp.enums.PaymentGateway;
import com.vfoodapp.FoodApp.enums.PaymentStatus;
import com.vfoodapp.FoodApp.exception.BadRequestException;
import com.vfoodapp.FoodApp.exception.NotFoundException;
import com.vfoodapp.FoodApp.order.entity.Order;
import com.vfoodapp.FoodApp.order.repository.OrderRepository;
import com.vfoodapp.FoodApp.payment.dto.PaymentDTO;
import com.vfoodapp.FoodApp.payment.entity.Payment;
import com.vfoodapp.FoodApp.payment.repository.PaymentRepository;
import com.vfoodapp.FoodApp.response.Response;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.modelmapper.ModelMapper;
import org.modelmapper.TypeToken;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.thymeleaf.TemplateEngine;

import org.thymeleaf.context.Context;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.Year;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Locale;

@Service
@RequiredArgsConstructor
@Slf4j
public class PaymentServiceImpl implements PaymentService {

    private final PaymentRepository paymentRepository;
    private final NotificationService notificationService;
    private final OrderRepository orderRepository;
    private final TemplateEngine templateEngine;
    private final ModelMapper modelMapper;


    @Value("${stripe.api.secret.key}")
    private String secreteKey;

    @Value("${frontend.base.url}")
    private String frontendBaseUrl;


    @Override
    public Response<?> initializePayment(PaymentDTO paymentRequest) {

        log.info("Inside initializePayment()");
        Stripe.apiKey = secreteKey;

        Long orderId = paymentRequest.getOrderId();

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new NotFoundException("Order Not Found"));


        if (order.getPaymentStatus() == PaymentStatus.COMPLETED) {
            throw new BadRequestException("Payment Already Made For This Order");
        }

        log.info("Payment Not Made For This order Yet ...moving");
        log.info("Payment Request Amount IS: {}", paymentRequest.getAmount());

        if (order.getTotalAmount() == null || paymentRequest.getAmount() == null) {
            log.info("Amount is likely null");
            throw new BadRequestException("Amount you are passing in is null");
        }

        log.info("Amount is not null ... moving forward ...");

        if (order.getTotalAmount().compareTo(paymentRequest.getAmount()) != 0) {
            log.info("Payment Amount Does Not Tally. Please Contact Out Customer Support Agent");
            throw new BadRequestException("Payment Amount Does Not Tally. Please Contact Out Customer Support Agent");
        }

        log.info("Payment amount tally...moving");

        //create payment intent i.e create unique transaction id for that payment
        try {
            PaymentIntentCreateParams params = PaymentIntentCreateParams.builder()
                    .setAmount(paymentRequest.getAmount().multiply(BigDecimal.valueOf(100)).longValue()) // converting to cent
                    .setCurrency("usd")
                    .putMetadata("orderId", String.valueOf(orderId))
                    .build();

            PaymentIntent intent = PaymentIntent.create(params);
            String uniqueTransactionId = intent.getClientSecret();

            return Response.builder()
                    .statusCode(HttpStatus.OK.value())
                    .message("success")
                    .data(uniqueTransactionId)
                    .build();

        } catch (Exception e) {
            log.info("ERROR in PaymentIntentCreateParams" + e.getMessage());
            throw new RuntimeException("Error Creating payment unique transaction id");
        }
    }



    @Override
    public void updatePaymentForOrder(PaymentDTO paymentDTO) {

        log.info("inside updatePaymentForOrder()");

        Long orderId = paymentDTO.getOrderId();
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new NotFoundException("Order Not Found"));

        //  Build payment entity to save
        Payment payment = new Payment();
        payment.setPaymentGateway(PaymentGateway.STRIPE);
        payment.setAmount(paymentDTO.getAmount());
        payment.setTransactionId(paymentDTO.getTransactionId());
        payment.setPaymentStatus(paymentDTO.isSuccess() ? PaymentStatus.COMPLETED : PaymentStatus.FAILED);
        payment.setPaymentDate(LocalDateTime.now());
        payment.setOrder(order);
        payment.setUser(order.getUser());

        if (!paymentDTO.isSuccess()) {
            payment.setFailureReason(paymentDTO.getFailureReason());
        }

        paymentRepository.save(payment);

        // Prepare email context. Context should be. imported from thymeleaf
        Context context = new Context(Locale.getDefault());
        context.setVariable("customerName", order.getUser().getName());
        context.setVariable("orderId", order.getId());
        context.setVariable("currentYear", Year.now().getValue());
        context.setVariable("amount", "$" + paymentDTO.getAmount());

        if (paymentDTO.isSuccess()) {
            order.setPaymentStatus(PaymentStatus.COMPLETED);
            order.setOrderStatus(OrderStatus.CONFIRMED);
            orderRepository.save(order);


            log.info("PAYMENT IS SUCCESSFUL ABOUT TO SEND EMAIL");

            // Add success-specific variables
            context.setVariable("transactionId", paymentDTO.getTransactionId());
            context.setVariable("paymentDate", LocalDateTime.now().format(DateTimeFormatter.ofPattern("MMM dd, yyyy hh:mm a")));
            context.setVariable("frontendBaseUrl", this.frontendBaseUrl);

            String emailBody = templateEngine.process("payment-success", context);

            log.info("HAVE GOTTEN TEMPLATE");

            notificationService.sendEmail(NotificationDTO.builder()
                    .recipient(order.getUser().getEmail())
                    .subject("Payment Successful - Order #" + order.getId())
                    .body(emailBody)
                    .isHtml(true)
                    .build());
        } else {
            order.setPaymentStatus(PaymentStatus.FAILED);
            order.setOrderStatus(OrderStatus.CANCELLED);
            orderRepository.save(order);


            log.info("PAYMENT IS FAILED ABOUT TO SEND EMAIL");
            // Add failure-specific variables
            context.setVariable("failureReason", paymentDTO.getFailureReason());

            String emailBody = templateEngine.process("payment-failed", context);

            notificationService.sendEmail(NotificationDTO.builder()
                    .recipient(order.getUser().getEmail())
                    .subject("Payment Failed - Order #" + order.getId())
                    .body(emailBody)
                    .isHtml(true)
                    .build());
        }
    }


    @Override
    public Response<List<PaymentDTO>> getAllPayments() {

        log.info("inside getAllPayments()");

        List<Payment> paymentList = paymentRepository.findAll(Sort.by(Sort.Direction.DESC, "id"));
        List<PaymentDTO> paymentDTOS = modelMapper.map(paymentList, new TypeToken<List<PaymentDTO>>() {}.getType());

        paymentDTOS.forEach(item -> {
            item.setOrder(null);
            item.setUser(null);
        });

        return Response.<List<PaymentDTO>>builder()
                .statusCode(HttpStatus.OK.value())
                .message("payment retreived succeessfully")
                .data(paymentDTOS)
                .build();

    }


    @Override
    public Response<PaymentDTO> getPaymentById(Long paymentId) {

        log.info("inside getPaymentById()");

        Payment payment = paymentRepository.findById(paymentId).orElseThrow(()-> new NotFoundException("Payment not found"));
        PaymentDTO paymentDTOS = modelMapper.map(payment, PaymentDTO.class);

        paymentDTOS.getUser().setRoles(null);
        paymentDTOS.getOrder().setUser(null);
        paymentDTOS.getOrder().getOrderItems().forEach(item->{
            item.getMenu().setReviews(null);
        });

        return Response.<PaymentDTO>builder()
                .statusCode(HttpStatus.OK.value())
                .message("payment retreived succeessfully by id")
                .data(paymentDTOS)
                .build();
    }
}
/*
@Service
@RequiredArgsConstructor
@Slf4j
public class PaymentServiceImpl implements PaymentService {
What this means:
@Service → Spring will manage this class

@RequiredArgsConstructor → Auto constructor for final variables

@Slf4j → Logging support

implements PaymentService → This class implements interface methods

🔌 Dependency Injection (Important)
java
Copy code
private final PaymentRepository paymentRepository;
private final NotificationService notificationService;
private final OrderRepository orderRepository;
private final TemplateEngine templateEngine;
private final ModelMapper modelMapper;
👉 Spring automatically injects these objects.

Used for:

PaymentRepository → Save & fetch payments

NotificationService → Send email

OrderRepository → Get order details

TemplateEngine → Process email HTML

ModelMapper → Convert Entity ↔ DTO

🔐 Configuration Values
java
Copy code
@Value("${stripe.api.secret.key}")
private String secreteKey;
👉 Reads Stripe secret key from application.properties.

java
Copy code
@Value("${frontend.base.url}")
private String frontendBaseUrl;
👉 Frontend URL (used in email links).

💳 Method 1: initializePayment()
java
Copy code
@Override
public Response<?> initializePayment(PaymentDTO paymentRequest) {
👉 Called when user starts payment.

Logging
java
Copy code
log.info("Inside initializePayment()");
👉 Prints log message.

Set Stripe Key
java
Copy code
Stripe.apiKey = secreteKey;
👉 Tells Stripe which account to use.

Get Order ID
java
Copy code
Long orderId = paymentRequest.getOrderId();
👉 Fetch orderId from request.

Fetch Order from DB
java
Copy code
Order order = orderRepository.findById(orderId)
        .orElseThrow(() -> new NotFoundException("Order Not Found"));
👉 If order not found → throw error.

Check Payment Status
java
Copy code
if (order.getPaymentStatus() == PaymentStatus.COMPLETED) {
    throw new BadRequestException("Payment Already Made For This Order");
}
👉 Prevent double payment.

Amount Validation
java
Copy code
if (order.getTotalAmount() == null || paymentRequest.getAmount() == null) {
    throw new BadRequestException("Amount you are passing in is null");
}
👉 Ensure amount exists.

java
Copy code
if (order.getTotalAmount().compareTo(paymentRequest.getAmount()) != 0) {
    throw new BadRequestException("Payment Amount Does Not Tally");
}
👉 Backend amount must match frontend amount (security).

Create Stripe Payment Intent
java
Copy code
PaymentIntentCreateParams params = PaymentIntentCreateParams.builder()
    .setAmount(paymentRequest.getAmount().multiply(BigDecimal.valueOf(100)).longValue())
    .setCurrency("usd")
    .putMetadata("orderId", String.valueOf(orderId))
    .build();
👉 What happens here:

Stripe accepts cents, so amount × 100

Currency = USD

Metadata = extra info (orderId)

Create Payment Intent
java
Copy code
PaymentIntent intent = PaymentIntent.create(params);
👉 Stripe creates a transaction.

java
Copy code
String uniqueTransactionId = intent.getClientSecret();
👉 This is sent to frontend for payment confirmation.

Return Response
java
Copy code
return Response.builder()
        .statusCode(HttpStatus.OK.value())
        .message("success")
        .data(uniqueTransactionId)
        .build();
👉 Send transaction id to frontend.

💳 Method 2: updatePaymentForOrder()
java
Copy code
@Override
public void updatePaymentForOrder(PaymentDTO paymentDTO) {
👉 Called after payment success or failure.

Fetch Order
java
Copy code
Order order = orderRepository.findById(orderId)
        .orElseThrow(() -> new NotFoundException("Order Not Found"));
Create Payment Entity
java
Copy code
Payment payment = new Payment();
👉 New payment record.

java
Copy code
payment.setPaymentGateway(PaymentGateway.STRIPE);
payment.setAmount(paymentDTO.getAmount());
payment.setTransactionId(paymentDTO.getTransactionId());
👉 Save gateway, amount, transaction id.

java
Copy code
payment.setPaymentStatus(paymentDTO.isSuccess() ?
    PaymentStatus.COMPLETED : PaymentStatus.FAILED);
👉 If success → COMPLETED else FAILED.

java
Copy code
payment.setPaymentDate(LocalDateTime.now());
payment.setOrder(order);
payment.setUser(order.getUser());
👉 Link payment with order & user.

java
Copy code
if (!paymentDTO.isSuccess()) {
    payment.setFailureReason(paymentDTO.getFailureReason());
}
👉 Save failure reason if any.

Save Payment
java
Copy code
paymentRepository.save(payment);
📧 Email Preparation (Thymeleaf)
java
Copy code
Context context = new Context(Locale.getDefault());
👉 Used to pass data to HTML template.

java
Copy code
context.setVariable("customerName", order.getUser().getName());
context.setVariable("orderId", order.getId());
context.setVariable("currentYear", Year.now().getValue());
context.setVariable("amount", "$" + paymentDTO.getAmount());
✅ If Payment Success
java
Copy code
order.setPaymentStatus(PaymentStatus.COMPLETED);
order.setOrderStatus(OrderStatus.CONFIRMED);
orderRepository.save(order);
👉 Update order status.

java
Copy code
context.setVariable("transactionId", paymentDTO.getTransactionId());
context.setVariable("paymentDate", LocalDateTime.now().format(...));
context.setVariable("frontendBaseUrl", this.frontendBaseUrl);
java
Copy code
String emailBody = templateEngine.process("payment-success", context);
👉 Generate HTML email.

java
Copy code
notificationService.sendEmail(...)
👉 Send success email.

❌ If Payment Failed
java
Copy code
order.setPaymentStatus(PaymentStatus.FAILED);
order.setOrderStatus(OrderStatus.CANCELLED);
👉 Cancel order.

java
Copy code
context.setVariable("failureReason", paymentDTO.getFailureReason());
java
Copy code
String emailBody = templateEngine.process("payment-failed", context);
java
Copy code
notificationService.sendEmail(...)
👉 Send failure email.

📄 Method 3: getAllPayments()
java
Copy code
List<Payment> paymentList = paymentRepository.findAll(
    Sort.by(Sort.Direction.DESC, "id"));
👉 Fetch all payments (latest first).

java
Copy code
List<PaymentDTO> paymentDTOS =
    modelMapper.map(paymentList, new TypeToken<>(){}.getType());
👉 Convert entity → DTO.

java
Copy code
paymentDTOS.forEach(item -> {
    item.setOrder(null);
    item.setUser(null);
});
👉 Remove unnecessary data (security & performance).

Return Response
java
Copy code
return Response.builder().data(paymentDTOS).build();
📄 Method 4: getPaymentById()
java
Copy code
Payment payment = paymentRepository.findById(paymentId)
    .orElseThrow(() -> new NotFoundException("Payment not found"));
java
Copy code
PaymentDTO paymentDTOS = modelMapper.map(payment, PaymentDTO.class);
Cleanup Nested Data
java
Copy code
paymentDTOS.getUser().setRoles(null);
paymentDTOS.getOrder().setUser(null);
paymentDTOS.getOrder().getOrderItems().forEach(item -> {
    item.getMenu().setReviews(null);
});
👉 Avoid sending unnecessary nested objects.

Return Response
java
Copy code
return Response.builder()
    .data(paymentDTOS)
    .build();
🧠 FINAL SUMMARY (One Line)
👉 This class handles Stripe payment creation, payment update, order status update, and email notification in a clean and secure way.

If you want next:

🔐 Security issues in this code

🔁 Payment flow diagram

🧪 Sandbox vs Production Stripe

🛠 Improvements for interview

Tell me 👍












 */
