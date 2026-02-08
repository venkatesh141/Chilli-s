import { useState, useEffect } from 'react';
import ApiService from '../../services/ApiService';
import { useNavigate } from 'react-router-dom';
import { useError } from '../common/ErrorDisplay';

const ProfilePage = () => {

    const [user, setUser] = useState(null);
    const navigate = useNavigate();
    const { ErrorDisplay, showError } = useError();

    useEffect(() => {
        const fetchUserProfile = async () => {
            try {
                const response = await ApiService.myProfile();
                if (response.statusCode === 200) {
                    setUser(response.data);
                }
            } catch (error) {
                showError(error.response?.data?.message || error.message);
            }
        };
        fetchUserProfile();
    }, []);

    const navigateToEditPage = () => {
        navigate('/update');
    };

    const navigateToOrderHistory = () => {
        navigate('/my-order-history');
    };

    if (user) {
        return (
            <div
                style={{
                    minHeight: '100vh',
                    padding: '24px',
                    background: 'linear-gradient(135deg, #fdfbfb, #ebedee)'
                }}
            >
                <ErrorDisplay />

                <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>
                    User Profile
                </h1>

                <div
                    style={{
                        maxWidth: '520px',
                        margin: '0 auto',
                        padding: '28px',
                        borderRadius: '26px',
                        background: 'linear-gradient(135deg, #c3ecff, #e7d9ff)',
                        boxShadow: '0 20px 45px rgba(0,0,0,0.15)'
                    }}
                >
                    {/* Header */}
                    <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                        <div
                            style={{
                                width: '120px',
                                height: '120px',
                                borderRadius: '50%',
                                margin: '0 auto 12px',
                                padding: '4px',
                                background: 'linear-gradient(135deg, #667eea, #764ba2)'
                            }}
                        >
                            {user.profileUrl ? (
                                <img
                                    src={user.profileUrl}
                                    alt={user.name}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        borderRadius: '50%',
                                        objectFit: 'cover',
                                        background: '#fff'
                                    }}
                                />
                            ) : (
                                <div
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        borderRadius: '50%',
                                        background: '#fff',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '32px',
                                        fontWeight: 700
                                    }}
                                >
                                    {user.name.substring(0, 2).toUpperCase()}
                                </div>
                            )}
                        </div>

                        <h2 style={{ fontWeight: 700 }}>{user.name}</h2>
                    </div>

                    {/* Info */}
                    <div style={{ marginBottom: '24px' }}>
                        <p><strong>Email:</strong> {user.email}</p>
                        <p><strong>Phone:</strong> {user.phoneNumber}</p>
                        <p><strong>Address:</strong> {user.address}</p>
                        <p>
                            <strong>Status:</strong>{' '}
                            <span
                                style={{
                                    padding: '4px 12px',
                                    borderRadius: '20px',
                                    color: '#fff',
                                    fontWeight: 600,
                                    background: user.active
                                        ? 'linear-gradient(135deg, #43e97b, #38f9d7)'
                                        : 'linear-gradient(135deg, #ff758c, #ff7eb3)'
                                }}
                            >
                                {user.active ? 'Active' : 'Inactive'}
                            </span>
                        </p>
                    </div>

                    {/* Actions */}
                    <div style={{ display: 'flex', gap: '12px' }}>
                        <button
                            onClick={navigateToEditPage}
                            style={{
                                flex: 1,
                                padding: '12px',
                                borderRadius: '24px',
                                border: 'none',
                                color: '#fff',
                                fontWeight: 700,
                                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                                cursor: 'pointer'
                            }}
                        >
                            Edit Profile
                        </button>

                        <button
                            onClick={navigateToOrderHistory}
                            style={{
                                flex: 1,
                                padding: '12px',
                                borderRadius: '24px',
                                border: 'none',
                                color: '#fff',
                                fontWeight: 700,
                                background: 'linear-gradient(135deg, #ff758c, #ff7eb3)',
                                cursor: 'pointer'
                            }}
                        >
                            View Orders
                        </button>
                    </div>
                </div>
            </div>
        );
    }
};

export default ProfilePage;
