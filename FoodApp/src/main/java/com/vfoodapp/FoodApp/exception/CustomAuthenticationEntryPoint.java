package com.vfoodapp.FoodApp.exception;

import com.vfoodapp.FoodApp.response.Response;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.stereotype.Component;
import tools.jackson.databind.ObjectMapper;

import java.io.IOException;

@Component
@RequiredArgsConstructor
public class CustomAuthenticationEntryPoint implements AuthenticationEntryPoint {


    private final ObjectMapper objectMapper;


    @Override
    public void commence(HttpServletRequest request,
                         HttpServletResponse response,
                         AuthenticationException authException)
            throws IOException, ServletException {

        Response<?> errorResponse = Response.builder()
                .statusCode(HttpStatus.UNAUTHORIZED.value()) //401 error
                .message(authException.getMessage())
                .build();

        response.setContentType("application/json");
        response.setStatus(HttpStatus.UNAUTHORIZED.value());
        response.getWriter().write(objectMapper.writeValueAsString(errorResponse));

    }
}
/*
What is this class for? (One-line)

This class handles “Unauthorized (401)” errors when authentication fails in Spring Security.

Example:

Token missing ❌

Token invalid ❌

User not logged in ❌

➡ This class sends a proper JSON error response instead of default error page.

🔹 FULL CODE (for reference)
@Component
@RequiredArgsConstructor
public class CustomAuthenticationEntryPoint implements AuthenticationEntryPoint {

    private final ObjectMapper objectMapper;

    @Override
    public void commence(HttpServletRequest request,
                         HttpServletResponse response,
                         AuthenticationException authException)
            throws IOException, ServletException {

        Response<?> errorResponse = Response.builder()
                .statusCode(HttpStatus.UNAUTHORIZED.value()) //401 error
                .message(authException.getMessage())
                .build();

        response.setContentType("application/json");
        response.setStatus(HttpStatus.UNAUTHORIZED.value());
        response.getWriter().write(objectMapper.writeValueAsString(errorResponse));

    }
}

🔹 CLASS-LEVEL EXPLANATION
✅ @Component
@Component


📌 Meaning:

Tells Spring:

“Create and manage this class as a bean.”

✔ Spring will automatically detect it
✔ You don’t need to create object manually

✅ @RequiredArgsConstructor
@RequiredArgsConstructor


📌 Meaning (VERY SIMPLE):

Lombok creates a constructor automatically

It includes all final fields

Equivalent code generated automatically 👇

public CustomAuthenticationEntryPoint(ObjectMapper objectMapper) {
    this.objectMapper = objectMapper;
}


✔ Less boilerplate
✔ Clean code

✅ implements AuthenticationEntryPoint
implements AuthenticationEntryPoint


📌 Meaning:

This class is responsible for:

What should happen when authentication fails

Spring Security calls this class automatically when:

User is not authenticated

Token is invalid or missing

🔹 FIELD EXPLANATION
✅ private final ObjectMapper objectMapper;

📌 Meaning:

ObjectMapper converts Java object → JSON

Used to send JSON response to client

Example:

Java Object → {"statusCode":401,"message":"Unauthorized"}

🔹 METHOD EXPLANATION (MOST IMPORTANT)
commence() method
@Override
public void commence(
        HttpServletRequest request,
        HttpServletResponse response,
        AuthenticationException authException)


📌 Meaning:

This method is called automatically by Spring Security

Called when authentication fails

🔹 Parameters Explained
Parameter	Meaning
request	Incoming HTTP request
response	HTTP response we send back
authException	Why authentication failed

Example reason:

Invalid token

Expired token

Missing Authorization header

🔹 Creating Error Response
Response<?> errorResponse = Response.builder()
        .statusCode(HttpStatus.UNAUTHORIZED.value())
        .message(authException.getMessage())
        .build();


📌 Meaning:

Create custom error response

Status code → 401

Message → Reason of failure

🔹 Setting Response Type
response.setContentType("application/json");


📌 Meaning:

Tell browser / client:

“I am sending JSON data”

🔹 Setting HTTP Status
response.setStatus(HttpStatus.UNAUTHORIZED.value());


📌 Meaning:

Set HTTP status code to 401 Unauthorized

🔹 Writing JSON to Response
response.getWriter()
        .write(objectMapper.writeValueAsString(errorResponse));


📌 Meaning:

Convert Java object → JSON

Write JSON into HTTP response

🔹 What Client Receives (Example)
{
  "statusCode": 401,
  "message": "Full authentication is required to access this resource"
}

🔹 WHEN is this class used?

✔ API called without token
✔ Token expired
✔ Invalid JWT
✔ Unauthorized user access

➡ Instead of default HTML error, client gets clean JSON

🔹 Why This is IMPORTANT in Real Projects?
Benefit	Reason
Clean API	No ugly HTML errors
Frontend friendly	Easy to handle
Secure	Proper 401 handling
Professional	Industry standard
🔹 One-Line Summary

This class handles authentication failures and returns a clean JSON 401 Unauthorized response.

If you want next, I can explain:

Difference between 401 vs 403

How this is connected in SecurityConfig

JWT flow with this entry point

Why AuthenticationEntryPoint is needed

 */