package com.vfoodapp.FoodApp.email_notification.services;


import com.vfoodapp.FoodApp.email_notification.dto.NotificationDTO;

public interface NotificationService {
    void sendEmail(NotificationDTO notificationDTO);
}

