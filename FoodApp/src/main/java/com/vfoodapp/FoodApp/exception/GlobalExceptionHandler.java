package com.vfoodapp.FoodApp.exception;

import com.vfoodapp.FoodApp.response.Response;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

@ControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(Exception.class)
    public ResponseEntity<Response<?>> handleAllUnknownExceptions(Exception ex){

        Response<?> response = Response.builder()
                .statusCode(HttpStatus.INTERNAL_SERVER_ERROR.value())
                .message(ex.getMessage())
                .build();
        return  new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
    }


    @ExceptionHandler(NotFoundException.class)
    public ResponseEntity<Response<?>> handleNotFoundException(NotFoundException ex){

        Response<?> response = Response.builder()
                .statusCode(HttpStatus.NOT_FOUND.value())
                .message(ex.getMessage())
                .build();
        return  new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(BadRequestException.class)
    public ResponseEntity<Response<?>> handleBadRequestException(BadRequestException ex){

        Response<?> response = Response.builder()
                .statusCode(HttpStatus.BAD_REQUEST.value())
                .message(ex.getMessage())
                .build();
        return  new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(PaymentProcessingException.class)
    public ResponseEntity<Response<?>> handlePaymentProcessingException(PaymentProcessingException ex){

        Response<?> response = Response.builder()
                .statusCode(HttpStatus.BAD_GATEWAY.value())
                .message(ex.getMessage())
                .build();
        return  new ResponseEntity<>(response, HttpStatus.BAD_GATEWAY);
    }

    @ExceptionHandler(UnauthorizedAccessException.class)
    public ResponseEntity<Response<?>> handleUnauthorizedAccessException(UnauthorizedAccessException ex){

        Response<?> response = Response.builder()
                .statusCode(HttpStatus.UNAUTHORIZED.value())
                .message(ex.getMessage())
                .build();
        return  new ResponseEntity<>(response, HttpStatus.UNAUTHORIZED);
    }



    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<Response<?>> handleIllegalArgumentException(IllegalArgumentException ex){

        Response<?> response = Response.builder()
                .statusCode(HttpStatus.BAD_REQUEST.value())
                .message(ex.getMessage())
                .build();
        return  new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
    }

}

/*
CLASS EXPLANATION
GlobalExceptionHandler
@ControllerAdvice
public class GlobalExceptionHandler {

✅ @ControllerAdvice

📌 Meaning (VERY SIMPLE):

“This class will handle errors for the entire application.”

Think like this 👇

Instead of writing try-catch in every controller

We write one common place to handle all errors

📍 This class becomes a global error catcher

✅ public class GlobalExceptionHandler

📌 Meaning:

A normal Java class

Name tells clearly:

“This class handles global exceptions”

✔ Used in real-time Spring Boot projects
✔ Very professional approach

🔹 2️⃣ METHOD EXPLANATION
handleNotFoundException()

Now let’s focus ONLY on this method 👇

@ExceptionHandler(NotFoundException.class)
public ResponseEntity<Response<?>> handleNotFoundException(NotFoundException ex){

🔹 Line 1: @ExceptionHandler(NotFoundException.class)

📌 Meaning:

“If NotFoundException occurs anywhere in the application, call THIS method.”

Example:

throw new NotFoundException("User not found");


➡ Spring automatically comes here
➡ No need to catch manually

🔹 Line 2: Method Signature
public ResponseEntity<Response<?>> handleNotFoundException(NotFoundException ex)

What is happening?
Part	Meaning
public	Accessible to Spring
ResponseEntity	Used to send HTTP response
Response<?>	Custom response body
NotFoundException ex	The error object

📌 ex contains:

Error message

Stack trace

Details of what went wrong

🔹 Line 3–7: Creating Response Object
Response<?> response = Response.builder()
        .statusCode(HttpStatus.NOT_FOUND.value())
        .message(ex.getMessage())
        .build();

Step-by-step 👇
🔹 Response.builder()

Using Builder Pattern

Helps create object cleanly

🔹 .statusCode(HttpStatus.NOT_FOUND.value())

📌 Meaning:

HTTP Status Code 404

NOT FOUND

💡 Example:

404 Not Found

🔹 .message(ex.getMessage())

📌 Meaning:

Take message from exception

Example:

throw new NotFoundException("Claim not found");


Client will receive:

"Claim not found"

🔹 .build()

📌 Meaning:

Finally creates the Response object

🔹 Line 8: Returning HTTP Response
return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);


📌 Meaning:

Send response back to client

With:

Body → response

Status → 404 NOT FOUND

🔹 What Client Receives (Example)
{
  "statusCode": 404,
  "message": "User not found"
}

🔹 Flow in Simple Words 🧠

Service throws exception

throw new NotFoundException("User not found");


Spring catches it automatically

handleNotFoundException() is called

Response is created

Client gets 404 response

🔹 Why This Is VERY IMPORTANT?

✔ No try-catch everywhere
✔ Clean controller code
✔ Centralized error handling
✔ Industry-level coding style

🔹 One-Line Summary

This method catches NotFoundException globally and returns a clean 404 error response to the client.

If you want next, I can explain:

@ControllerAdvice vs @RestControllerAdvice

Why Exception.class should be last

Difference between 404, 400, 401, 500

How this works with Postman

Just tell me 👍

 */