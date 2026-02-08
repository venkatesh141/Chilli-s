package com.vfoodapp.FoodApp.auth_users.services;


import com.vfoodapp.FoodApp.auth_users.dto.UserDTO;
import com.vfoodapp.FoodApp.auth_users.entity.User;
import com.vfoodapp.FoodApp.response.Response;

import java.util.List;

public interface UserService {


    User getCurrentLoggedInUser();

    Response<List<UserDTO>> getAllUsers();

    Response<UserDTO> getOwnAccountDetails();

    Response<?> updateOwnAccount(UserDTO userDTO);

    Response<?> deactivateOwnAccount();

}

