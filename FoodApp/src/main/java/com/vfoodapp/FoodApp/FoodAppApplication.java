package com.vfoodapp.FoodApp;

import com.vfoodapp.FoodApp.email_notification.dto.NotificationDTO;
import com.vfoodapp.FoodApp.email_notification.services.NotificationService;
import com.vfoodapp.FoodApp.enums.NotificationType;
import lombok.RequiredArgsConstructor;
import org.springframework.aop.TargetSource;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync
@RequiredArgsConstructor
//admin password is abcd like for letstalkvenky@gmail.com
public class FoodAppApplication {

	private final NotificationService notificationService;

	public static void main(String[] args) {
		SpringApplication.run(FoodAppApplication.class, args);
	}


//	@Bean
//	CommandLineRunner runner(){
//		return args -> {
//			NotificationDTO notificationDTO = NotificationDTO.builder()
//					.recipient("letstalkvenky@gmail.com")
//					.subject("Test Email")
//					.body("Hey venky")
//					.type(NotificationType.EMAIL)
//					.build();
//
//			notificationService.sendEmail(notificationDTO);
//		};
//	}
}
