package com.vfoodapp.FoodApp.category.repository;

import com.vfoodapp.FoodApp.category.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepository extends JpaRepository<Category, Long> {

}
