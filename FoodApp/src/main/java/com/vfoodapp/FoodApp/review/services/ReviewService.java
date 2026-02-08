package com.vfoodapp.FoodApp.review.services;


import com.vfoodapp.FoodApp.response.Response;
import com.vfoodapp.FoodApp.review.dto.ReviewDTO;

import java.util.List;

public interface ReviewService {
    Response<ReviewDTO> createReview(ReviewDTO reviewDTO);
    Response<List<ReviewDTO>> getReviewsForMenu(Long menuId);
    Response<Double> getAverageRating(Long menuId);
}
