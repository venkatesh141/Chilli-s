import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ApiService from '../../services/ApiService';
import { useError } from '../common/ErrorDisplay';

const MenuDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [menu, setMenu] = useState(null);
    const [averageRating, setAverageRating] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [cartSuccess, setCartSuccess] = useState(false);

    const isAuthenticated = ApiService.isAthenticated();
    const { ErrorDisplay, showError } = useError();

    useEffect(() => {
        const fetchMenu = async () => {
            try {
                const response = await ApiService.getMenuById(id);
                if (response.statusCode === 200) {
                    setMenu(response.data);

                    const ratingResponse = await ApiService.getMenuAverageOverallReview(id);
                    if (ratingResponse.statusCode === 200) {
                        setAverageRating(ratingResponse.data);
                    }
                } else {
                    showError(response.message);
                }
            } catch (error) {
                showError(error.response?.data?.message || error.message);
            }
        };

        fetchMenu();
    }, [id]);

    const handleBackToMenu = () => navigate(-1);

    const handleAddToCart = async () => {
        if (!isAuthenticated) {
            showError("Please login to continue, If you don't have an acount do well to register");
            setTimeout(() => navigate('/login'), 5000);
            return;
        }

        setCartSuccess(false);
        try {
            const response = await ApiService.addItemToCart({
                menuId: menu.id,
                quantity: quantity
            });

            if (response.statusCode === 200) {
                setCartSuccess(true);
                setTimeout(() => setCartSuccess(false), 4000);
            } else {
                showError(response.message);
            }
        } catch (error) {
            showError(error.response?.data?.message || error.message);
        }
    };

    const incrementQuantity = () => setQuantity(prev => prev + 1);
    const decrementQuantity = () => quantity > 1 && setQuantity(prev => prev - 1);

    if (menu) {
        return (
            <div className="container my-5">
                <ErrorDisplay />

                <button
                    onClick={handleBackToMenu}
                    className="btn btn-link mb-4 text-decoration-none"
                >
                    ← Back to Menu
                </button>

                {/* MAIN CARD */}
                <div
                    className="rounded-4 shadow p-4 mb-5"
                    style={{
                        background: 'linear-gradient(135deg, #c3ecff, #e7d9ff)'
                    }}
                >
                    <div className="row g-4 align-items-center">
                        <div className="col-12 col-md-5 text-center">
                            <img
                                src={menu.imageUrl}
                                alt={menu.name}
                                className="img-fluid rounded-4 shadow"
                            />
                        </div>

                        <div className="col-12 col-md-7">
                            <h1 className="fw-bold mb-2">{menu.name}</h1>
                            <p className="text-muted mb-3">{menu.description}</p>

                            <div className="d-flex align-items-center gap-3 mb-4">
                                <span className="badge bg-primary fs-6">
                                    ${menu.price.toFixed(2)}
                                </span>
                                <span className="fw-semibold">
                                    ⭐ {averageRating.toFixed(1)} ({menu.reviews?.length || 0})
                                </span>
                            </div>

                            {/* CART SECTION */}
                            <div className="d-flex flex-wrap align-items-center gap-3">
                                <div className="btn-group">
                                    <button
                                        className="btn btn-outline-secondary"
                                        onClick={decrementQuantity}
                                        disabled={quantity <= 1}
                                    >
                                        -
                                    </button>
                                    <button className="btn btn-light fw-semibold">
                                        {quantity}
                                    </button>
                                    <button
                                        className="btn btn-outline-secondary"
                                        onClick={incrementQuantity}
                                    >
                                        +
                                    </button>
                                </div>

                                <button
                                    onClick={handleAddToCart}
                                    className="btn btn-primary px-4 fw-semibold"
                                >
                                    Add to Cart
                                </button>
                            </div>

                            {cartSuccess && (
                                <div className="alert alert-success mt-3 mb-0">
                                    Added to cart successfully!
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* REVIEWS */}
                <div>
                    <h2 className="fw-bold mb-4">Customer Reviews</h2>

                    {menu.reviews && menu.reviews.length > 0 ? (
                        <div className="row g-4">
                            {menu.reviews.map((review) => (
                                <div key={review.id} className="col-12 col-md-6">
                                    <div
                                        className="p-3 rounded-4 shadow-sm h-100"
                                        style={{
                                            background: 'linear-gradient(135deg, #fbc2eb, #a6c1ee)'
                                        }}
                                    >
                                        <div className="d-flex justify-content-between mb-2">
                                            <strong>{review.userName}</strong>
                                            <small>
                                                {new Date(review.createdAt).toLocaleDateString()}
                                            </small>
                                        </div>

                                        <div className="mb-2">
                                            {'★'.repeat(review.rating)}{'☆'.repeat(10 - review.rating)}
                                        </div>

                                        <p className="mb-0">{review.comment}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-muted">No reviews yet. Be the first to review!</p>
                    )}
                </div>
            </div>
        );
    }
};

export default MenuDetailsPage;
