import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import ApiService from '../../services/ApiService';
import { useError } from '../common/ErrorDisplay';

const LeaveReviewPage = () => {

    const location = useLocation();
    const urlParams = new URLSearchParams(location.search);
    const menuId = urlParams.get('menuId');
    const orderId = urlParams.get('orderId');

    const navigate = useNavigate();
    const { ErrorDisplay, showError } = useError();

    const [menu, setMenu] = useState(null);
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        const fetchMenu = async () => {
            try {
                const response = await ApiService.getMenuById(menuId);
                if (response.statusCode === 200) {
                    setMenu(response.data);
                }
            } catch (error) {
                showError(error.response?.data?.message || error.message);
            }
        };

        if (menuId) {
            fetchMenu();
        } else {
            showError("No Menu Item specified");
        }
    }, [menuId]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const reviewData = {
                menuId,
                orderId,
                rating,
                comment
            };

            const response = await ApiService.createReview(reviewData);

            if (response.statusCode === 200) {
                setSuccess(true);
                setTimeout(() => {
                    navigate(-1);
                }, 3000);
            }
        } catch (error) {
            showError(error.response?.data?.message || error.message);
        }
    };

    return (
        <div
            style={{
                minHeight: '100vh',
                padding: '24px',
                background: 'linear-gradient(135deg, #fdfbfb, #ebedee)'
            }}
        >
            <div
                style={{
                    maxWidth: '700px',
                    margin: '0 auto',
                    padding: '30px',
                    borderRadius: '24px',
                    background: 'linear-gradient(135deg, #c3ecff, #e7d9ff)',
                    boxShadow: '0 20px 45px rgba(0,0,0,0.15)'
                }}
            >
                <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                    <h1 style={{ fontWeight: 700 }}>Leave a Review</h1>

                    {menu && (
                        <>
                            <img
                                src={menu.imageUrl}
                                alt={menu.name}
                                style={{
                                    width: '120px',
                                    height: '120px',
                                    objectFit: 'cover',
                                    borderRadius: '16px',
                                    marginBottom: '10px'
                                }}
                            />
                            <h2>{menu.name}</h2>
                        </>
                    )}
                </div>

                <form onSubmit={handleSubmit}>
                    {/* Rating */}
                    <div style={{ marginBottom: '20px', textAlign: 'center' }}>
                        <label style={{ fontWeight: 600 }}>Your Rating</label>

                        <div style={{ fontSize: '26px', marginTop: '10px' }}>
                            {[1,2,3,4,5,6,7,8,9,10].map(star => (
                                <span
                                    key={star}
                                    onClick={() => setRating(star)}
                                    style={{
                                        cursor: 'pointer',
                                        color: star <= rating ? '#ffb703' : '#ccc'
                                    }}
                                >
                                    ★
                                </span>
                            ))}
                        </div>

                        <div style={{ marginTop: '6px', fontWeight: 600 }}>
                            {rating} out of 10
                        </div>
                    </div>

                    {/* Comment */}
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ fontWeight: 600 }}>Your Review</label>
                        <textarea
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            required
                            placeholder="Share your experience with this dish..."
                            style={{
                                width: '100%',
                                minHeight: '120px',
                                padding: '12px',
                                borderRadius: '14px',
                                border: 'none',
                                marginTop: '8px'
                            }}
                        />
                    </div>

                    <ErrorDisplay />

                    {success && (
                        <div
                            style={{
                                background: 'linear-gradient(135deg, #d4fc79, #96e6a1)',
                                padding: '10px',
                                borderRadius: '12px',
                                marginBottom: '16px',
                                textAlign: 'center',
                                fontWeight: 600
                            }}
                        >
                            Review submitted successfully! Redirecting back…
                        </div>
                    )}

                    {/* Actions */}
                    <div style={{ display: 'flex', gap: '12px' }}>
                        <button
                            type="button"
                            onClick={() => navigate(-1)}
                            style={{
                                flex: 1,
                                padding: '12px',
                                borderRadius: '24px',
                                border: 'none',
                                background: 'linear-gradient(135deg, #adb5bd, #dee2e6)',
                                fontWeight: 600,
                                cursor: 'pointer'
                            }}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={rating === 0}
                            style={{
                                flex: 1,
                                padding: '12px',
                                borderRadius: '24px',
                                border: 'none',
                                color: '#fff',
                                fontWeight: 700,
                                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                                cursor: rating === 0 ? 'not-allowed' : 'pointer',
                                opacity: rating === 0 ? 0.6 : 1
                            }}
                        >
                            Submit Review
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default LeaveReviewPage;
