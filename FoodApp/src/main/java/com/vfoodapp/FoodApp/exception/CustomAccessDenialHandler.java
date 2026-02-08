package com.vfoodapp.FoodApp.exception;


import com.vfoodapp.FoodApp.response.Response;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.web.access.AccessDeniedHandler;
import org.springframework.stereotype.Component;
import tools.jackson.databind.ObjectMapper;

import java.io.IOException;

@Component
@RequiredArgsConstructor
public class CustomAccessDenialHandler implements AccessDeniedHandler {


    private final ObjectMapper objectMapper;

    @Override
    public void handle(HttpServletRequest request,
                       HttpServletResponse response,
                       AccessDeniedException accessDeniedException)
            throws IOException, ServletException {

        Response<?> errorResponse = Response.builder()
                .statusCode(HttpStatus.FORBIDDEN.value()) //403 error
                .message(accessDeniedException.getMessage())
                .build();

        response.setContentType("application/json");
        response.setStatus(HttpStatus.FORBIDDEN.value());
        response.getWriter().write(objectMapper.writeValueAsString(errorResponse));

    }
}
/*
What is this class? (One-line)

This class handles “403 Forbidden” errors when a user is authenticated but not allowed to access a resource.

Example:

User is logged in ✅

But role is not allowed ❌
➡ 403 Forbidden

🔹 FULL CODE (for reference)
public class CustomAccessDenialHandler implements AccessDeniedHandler {

    private final ObjectMapper objectMapper;

    @Override
    public void handle(HttpServletRequest request,
                       HttpServletResponse response,
                       AccessDeniedException accessDeniedException)
            throws IOException, ServletException {

        Response<?> errorResponse = Response.builder()
                .statusCode(HttpStatus.FORBIDDEN.value()) //403 error
                .message(accessDeniedException.getMessage())
                .build();

        response.setContentType("application/json");
        response.setStatus(HttpStatus.FORBIDDEN.value());
        response.getWriter().write(objectMapper.writeValueAsString(errorResponse));

    }
}

🔹 CLASS-LEVEL EXPLANATION
✅ public class CustomAccessDenialHandler

📌 Meaning:

Normal Java class

Name clearly says:

“Handles access denied situations”

✅ implements AccessDeniedHandler
implements AccessDeniedHandler


📌 Meaning:

This class tells Spring Security:

“I will decide what response to send when access is denied.”

This handler is used when:

User is authenticated ✅

But does not have permission ❌

🔹 FIELD EXPLANATION
✅ private final ObjectMapper objectMapper;

📌 Meaning:

ObjectMapper converts Java object → JSON

Used to send JSON response to frontend

Example:

Response object → JSON response

🔹 METHOD EXPLANATION (MOST IMPORTANT)
handle() method
@Override
public void handle(
        HttpServletRequest request,
        HttpServletResponse response,
        AccessDeniedException accessDeniedException)


📌 Meaning:

This method is called automatically by Spring Security

Called when authorization fails

🔹 Parameters Explained
Parameter	Meaning
request	Incoming HTTP request
response	HTTP response sent back
accessDeniedException	Reason for denial

Example reasons:

Role mismatch

Insufficient privileges

Accessing admin API as user

🔹 Creating Error Response
Response<?> errorResponse = Response.builder()
        .statusCode(HttpStatus.FORBIDDEN.value())
        .message(accessDeniedException.getMessage())
        .build();


📌 Meaning:

Build custom response

Status code → 403 Forbidden

Message → Why access is denied

🔹 Setting Response Content Type
response.setContentType("application/json");


📌 Meaning:

Tell client:

“I am returning JSON, not HTML”

🔹 Setting HTTP Status Code
response.setStatus(HttpStatus.FORBIDDEN.value());


📌 Meaning:

Set HTTP response status to 403

🔹 Writing JSON Response
response.getWriter()
        .write(objectMapper.writeValueAsString(errorResponse));


📌 Meaning:

Convert Java object to JSON

Write JSON into HTTP response body

🔹 What Client Receives (Example)
{
  "statusCode": 403,
  "message": "Access is denied"
}

🔹 Difference Between 401 and 403 (VERY IMPORTANT)
Code	Meaning
401	Not logged in / Invalid token
403	Logged in, but no permission

✔ Your previous class → 401
✔ This class → 403

🔹 When This Handler Is Used?

✔ User logged in
✔ Token valid
✔ Role is not allowed
➡ 403 Forbidden

🔹 Why This Is Important?
Benefit	Reason
Clean API	JSON response
Clear error	Frontend can understand
Secure	Correct HTTP status
Professional	Industry standard
🔹 One-Line Summary

This class handles authorization failures and returns a clean 403 Forbidden JSON response.

If you want next, I can explain:

How to connect this in SecurityConfig

Full Spring Security flow (401 → 403)

JWT + role-based access flow

Difference between AccessDeniedHandler & AuthenticationEntryPoint

Just tell me 👍
 */