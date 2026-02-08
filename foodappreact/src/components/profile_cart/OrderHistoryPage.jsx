import { useState, useEffect } from 'react';
import ApiService from '../../services/ApiService';
import { useNavigate } from 'react-router-dom';
import { useError } from '../common/ErrorDisplay';

const OrderHistoryPage = () => {

    const [orders, setOrders] = useState(null);
    const navigate = useNavigate();
    const { ErrorDisplay, showError } = useError();

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await ApiService.getMyOrders();

                if (response.statusCode === 200) {
                    const enhancedOrders = [];

                    for (const order of response.data) {
                        const enhancedItems = [];

                        for (const item of order.orderItems) {
                            const itemResponse = await ApiService.getOrderItemById(item.id);

                            if (itemResponse.statusCode === 200) {
                                enhancedItems.push({
                                    ...item,
                                    hasReview: itemResponse.data.menu.reviews.some(
                                        review => review.orderId === order.id
                                    )
                                });
                            } else {
                                enhancedItems.push(item);
                            }
                        }

                        enhancedOrders.push({ ...order, orderItems: enhancedItems });
                    }

                    setOrders(enhancedOrders);
                }
            } catch (error) {
                showError(error.response?.data?.message || error.message);
            }
        };

        fetchOrders();
    }, []);

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const handleLeaveReview = (orderId, menuId) => {
        navigate(`/leave-review?orderId=${orderId}&menuId=${menuId}`);
    };

    if (!orders || orders.length === 0) {
        return (
            <div
                style={{
                    minHeight: '80vh',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'linear-gradient(135deg, #fdfbfb, #ebedee)'
                }}
            >
                <div
                    style={{
                        padding: '28px',
                        borderRadius: '24px',
                        background: 'linear-gradient(135deg, #ffffff, #f3f7ff)',
                        boxShadow: '0 15px 40px rgba(0,0,0,0.15)'
                    }}
                >
                    <p>You have no previous orders.</p>
                </div>
            </div>
        );
    }

    return (
        <div
            style={{
                minHeight: '100vh',
                padding: '24px',
                background: 'linear-gradient(135deg, #fdfbfb, #ebedee)'
            }}
        >
            <ErrorDisplay />

            <h1 style={{ textAlign: 'center', marginBottom: '32px' }}>
                Your Order History
            </h1>

            {orders.map(order => (
                <div
                    key={order.id}
                    style={{
                        marginBottom: '32px',
                        padding: '24px',
                        borderRadius: '24px',
                        background: 'linear-gradient(135deg, #c3ecff, #e7d9ff)',
                        boxShadow: '0 20px 45px rgba(0,0,0,0.15)'
                    }}
                >
                    {/* Order Header */}
                    <div
                        style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '14px',
                            justifyContent: 'space-between',
                            marginBottom: '20px',
                            fontWeight: 600
                        }}
                    >
                        <span>Order ID: {order.id}</span>
                        <span>{formatDate(order.orderDate)}</span>
                        <span
                            style={{
                                padding: '4px 12px',
                                borderRadius: '20px',
                                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                                color: '#fff'
                            }}
                        >
                            {order.orderStatus}
                        </span>
                        <span>Total: ${order.totalAmount.toFixed(2)}</span>
                    </div>

                    {/* Items */}
                    {order.orderItems.map(item => (
                        <div
                            key={item.id}
                            style={{
                                display: 'flex',
                                gap: '18px',
                                padding: '16px',
                                borderRadius: '18px',
                                background: 'linear-gradient(135deg, #ffffff, #f3f7ff)',
                                marginBottom: '14px',
                                boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                            }}
                        >
                            <img
                                src={item.menu.imageUrl}
                                alt={item.menu.name}
                                style={{
                                    width: '90px',
                                    height: '90px',
                                    borderRadius: '14px',
                                    objectFit: 'cover'
                                }}
                            />

                            <div style={{ flex: 1 }}>
                                <div style={{ fontWeight: 700 }}>{item.menu.name}</div>
                                <div>Quantity: {item.quantity}</div>
                                <div>Price: ${item.pricePerUnit.toFixed(2)}</div>
                                <div>Subtotal: ${item.subtotal.toFixed(2)}</div>

                                {order.orderStatus.toLowerCase() === 'delivered' && !item.hasReview && (
                                    <button
                                        onClick={() => handleLeaveReview(order.id, item.menu.id)}
                                        style={{
                                            marginTop: '10px',
                                            padding: '6px 14px',
                                            borderRadius: '20px',
                                            border: 'none',
                                            color: '#fff',
                                            fontWeight: 600,
                                            background: 'linear-gradient(135deg, #ff758c, #ff7eb3)',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        Leave Review
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
};

export default OrderHistoryPage;
