package com.vfoodapp.FoodApp.auth_users.services;

import com.vfoodapp.FoodApp.auth_users.dto.LoginRequest;
import com.vfoodapp.FoodApp.auth_users.dto.LoginResponse;
import com.vfoodapp.FoodApp.auth_users.dto.RegistrationRequest;
import com.vfoodapp.FoodApp.response.Response;

public interface AuthService {
    Response<?> register(RegistrationRequest registrationRequest);
    Response<LoginResponse> login(LoginRequest loginRequest);
}
