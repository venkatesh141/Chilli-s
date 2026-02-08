package com.vfoodapp.FoodApp.exception;

public class NotFoundException extends RuntimeException{

    public NotFoundException(String message){
        super(message);
    }
}
/*
What is this class?

This is a custom exception.

👉 In simple words:

It is an error that you created yourself to represent
“Data not found” situation.

Example:

User not found

Claim not found

Record not found in database

🔹 Line-by-line Explanation
✅ public class NotFoundException
public class NotFoundException


📌 Meaning:

You are creating your own exception class

Name: NotFoundException

public → Can be used anywhere in the project

✅ extends RuntimeException
extends RuntimeException


📌 Meaning:

This exception is an unchecked exception

What is unchecked exception?

Java does NOT force you to handle it using try-catch

It can happen during runtime

Examples of unchecked exceptions:

NullPointerException

ArrayIndexOutOfBoundsException

👉 Your NotFoundException behaves like these.

💡 Why use RuntimeException?

Cleaner code

No need to write throws NotFoundException everywhere

✅ Constructor
public NotFoundException(String message)


📌 Meaning:

This constructor accepts an error message

Example message:

"User not found"

"Claim not found with id 10"

✅ super(message);
super(message);


📌 Meaning:

Passes the message to parent class (RuntimeException)

Java will store this message internally

So when error occurs:

throw new NotFoundException("User not found");


Java prints:

NotFoundException: User not found

🔹 How You Use This Exception (Real Example)
User user = userRepository.findById(id);

if(user == null){
    throw new NotFoundException("User not found");
}


👉 Meaning:

If data is missing

Stop execution

Throw this error

🔹 Why Create Custom Exception?
Reason	Explanation
Readable	Code clearly says what went wrong
Professional	Used in real projects
Easy handling	Can be handled globally
Clean code	No unnecessary try-catch
🔹 What Happens When This Exception is Thrown?

Program stops current flow

Error is sent to:

Controller

Or Global Exception Handler (@ControllerAdvice)

Client gets proper error response

🔹 Very Simple One-Line Meaning

“NotFoundException is a custom runtime error used when something is not found.”

🔹 Summary
Line	Meaning
class NotFoundException	Custom exception
extends RuntimeException	Unchecked exception
constructor(String message)	Accept error message
super(message)	Pass message to Java

If you want, next I can explain:

checked vs unchecked exception

@ControllerAdvice with this exception

How to return 404 NOT FOUND in Spring Boot

Just tell me 😊
 */