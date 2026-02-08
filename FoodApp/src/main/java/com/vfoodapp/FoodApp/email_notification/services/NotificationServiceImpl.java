package com.vfoodapp.FoodApp.email_notification.services;


import com.vfoodapp.FoodApp.email_notification.dto.NotificationDTO;
import com.vfoodapp.FoodApp.email_notification.entity.Notification;
import com.vfoodapp.FoodApp.email_notification.repository.NotificationRepository;
import com.vfoodapp.FoodApp.enums.NotificationType;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;

@Service
@RequiredArgsConstructor
@Slf4j
public class NotificationServiceImpl implements NotificationService {

    private final JavaMailSender javaMailSender;
    private final NotificationRepository notificationRepository;


    @Override
    @Async
    public void sendEmail(NotificationDTO notificationDTO) {
        log.info("Inside sendEmail()");

        try {
            MimeMessage mimeMessage = javaMailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(mimeMessage,
                    MimeMessageHelper.MULTIPART_MODE_MIXED_RELATED,
                    StandardCharsets.UTF_8.name()); // Use UTF-8

            helper.setTo(notificationDTO.getRecipient());
            helper.setSubject(notificationDTO.getSubject());
            helper.setText(notificationDTO.getBody(), notificationDTO.isHtml()); // Set the isHtml flag here.

            javaMailSender.send(mimeMessage);

            //SAVE TO DATABASE
            Notification notificationToSave = Notification.builder()
                    .recipient(notificationDTO.getRecipient())
                    .subject(notificationDTO.getSubject())
                    .body(notificationDTO.getBody())
                    .type(NotificationType.EMAIL)
                    .isHtml(notificationDTO.isHtml())
                    .build();


            notificationRepository.save(notificationToSave);
            log.info("Saved to notification table");

        } catch (Exception e) {
            throw new RuntimeException(e.getMessage());
        }
    }
}
/*
WHAT THIS CLASS IS DOING (BIG PICTURE)
In one sentence:

This class sends an email and then saves the email details into the database.

Real-life example:

Your Food App 🍔
When user:

registers

requests OTP

forgets password

👉 This class:

Sends an email

Stores email info (to, subject, body) in DB

So later you can:

Track sent emails

Debug issues

Maintain email history

🏗️ CLASS LEVEL EXPLANATION
@Service
@RequiredArgsConstructor
@Slf4j
public class NotificationServiceImpl implements NotificationService {

1️⃣ @Service

👉 Tells Spring:

“This is a business logic class”

✔ Spring will create object automatically
✔ You can inject it using @Autowired

2️⃣ @RequiredArgsConstructor

👉 From Lombok

✔ Creates constructor for:

private final JavaMailSender javaMailSender;
private final NotificationRepository notificationRepository;


So Spring can inject them automatically.

3️⃣ @Slf4j

👉 Creates logger automatically

Instead of writing:

Logger log = LoggerFactory.getLogger(...)


You can use:

log.info("message");

4️⃣ implements NotificationService

👉 This class is implementation of interface

✔ Interface defines what to do
✔ This class defines how to do

🔧 DEPENDENCY VARIABLES
private final JavaMailSender javaMailSender;


👉 Spring’s mail sending engine

✔ Actually sends the email
✔ Uses your Gmail configuration

private final NotificationRepository notificationRepository;


👉 Used to save notification details in database

✔ JPA Repository
✔ Saves Email history

📤 METHOD EXPLANATION (MAIN LOGIC)
@Override
@Async
public void sendEmail(NotificationDTO notificationDTO) {

5️⃣ @Override

👉 This method comes from NotificationService interface

6️⃣ @Async

👉 Runs method in background thread

✔ User doesn’t wait
✔ Email sending is slow → so async

📌 Example:
User clicks “Send OTP”
App responds immediately
Email is sent in background

7️⃣ Method parameter
NotificationDTO notificationDTO


👉 This object contains:

recipient email

subject

body

HTML or text flag

🪵 LOGGING
log.info("Inside sendEmail()");


👉 Writes log in console/file

✔ Helpful for debugging
✔ Confirms method is called

📨 EMAIL SENDING PART
MimeMessage mimeMessage = javaMailSender.createMimeMessage();


👉 Creates empty email

Like taking a blank envelope 📩

MimeMessageHelper helper = new MimeMessageHelper(
    mimeMessage,
    MimeMessageHelper.MULTIPART_MODE_MIXED_RELATED,
    StandardCharsets.UTF_8.name()
);


👉 Helper makes email easy to build

Supports:

HTML

UTF-8 (Tamil, emojis, etc.)

Attachments (future)

Why UTF-8?

✔ Supports all languages
✔ Avoids weird symbols

helper.setTo(notificationDTO.getRecipient());


👉 Sets TO email address

Example:

user@gmail.com

helper.setSubject(notificationDTO.getSubject());


👉 Sets email subject

Example:

OTP for Food App

helper.setText(notificationDTO.getBody(), notificationDTO.isHtml());


👉 Sets email body

body → actual message

isHtml → true = HTML, false = plain text

Example:
isHtml = false → "Your OTP is 123456"
isHtml = true  → "<h1>Your OTP</h1>"

javaMailSender.send(mimeMessage);


👉 Finally SEND the email

✔ Gmail SMTP sends it
✔ User receives mail

💾 SAVE TO DATABASE
Notification notificationToSave = Notification.builder()


👉 Create Notification entity using Builder pattern

.recipient(notificationDTO.getRecipient())


👉 Save TO email

.subject(notificationDTO.getSubject())


👉 Save subject

.body(notificationDTO.getBody())


👉 Save email content

.type(NotificationType.EMAIL)


👉 Type of notification
✔ Email
✔ Future: SMS / Push

.isHtml(notificationDTO.isHtml())


👉 Save format info

.build();


👉 Final object created

notificationRepository.save(notificationToSave);


👉 Save into database table

✔ Email history stored

log.info("Saved to notification table");


👉 Confirmation log

⚠️ ERROR HANDLING
} catch (Exception e) {
    throw new RuntimeException(e.getMessage());
}


👉 If anything fails:

Email issue

DB issue

✔ Throws runtime exception
❌ You can improve with custom exception

🔁 COMPLETE FLOW (SUPER IMPORTANT)

1️⃣ Controller calls sendEmail()
2️⃣ Method runs async
3️⃣ Email is created
4️⃣ Email is sent
5️⃣ Email details saved to DB
6️⃣ Log written

🧠 ONE-LINE SUMMARY

This class sends an email in background and stores the email details in the database for tracking.

 */

