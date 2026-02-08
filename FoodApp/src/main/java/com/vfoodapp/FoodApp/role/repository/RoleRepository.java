package com.vfoodapp.FoodApp.role.repository;

import com.vfoodapp.FoodApp.role.entity.Role;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RoleRepository extends JpaRepository<Role, Long> {
    Optional<Role> findByName(String name);
}
