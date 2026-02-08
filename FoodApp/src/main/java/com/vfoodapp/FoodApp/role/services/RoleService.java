package com.vfoodapp.FoodApp.role.services;

import com.vfoodapp.FoodApp.response.Response;
import com.vfoodapp.FoodApp.role.dto.RoleDTO;

import java.util.List;

public interface RoleService {


    Response<RoleDTO> createRole(RoleDTO roleDTO);

    Response<RoleDTO> updateRole(RoleDTO roleDTO);

    Response<List<RoleDTO>> getAllRoles();

    Response<?> deleteRole(Long id);
}
