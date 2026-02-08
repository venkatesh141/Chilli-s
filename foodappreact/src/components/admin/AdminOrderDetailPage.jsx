import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ApiService from '../../services/ApiService';
import { useError } from '../common/ErrorDisplay';

const AdminOrderDetailPage = () => {

    const { id } = useParams();
    const [order, setOrder] = useState(null);

    const { ErrorDisplay, showError } = useError();
    const navigate = useNavigate();

    useEffect(() => {
        fetchOrder();
    }, [id]);

    const fetchOrder = async () => {
        try {
            const response = await ApiService.getOrderById(id);
            if (response.statusCode === 200) {
                setOrder(response.data);
            }
        } catch (error) {
            showError(error.response?.data?.message || error.message);
        }
    };

    const handleUpdateStatus = async (newStatus) => {
        try {
            const response = await ApiService.updateOrderStatus({
                id: id,
                orderStatus: newStatus
            });
            if (response.statusCode === 200) {
                fetchOrder();
            }
        } catch (error) {
            showError(error.response?.data?.message || error.message);
        }
    };

    if (!order) return null;

    return (
        <div
            style={{
                padding: '30px',
                borderRadius: '28px',
                background: 'linear-gradient(135deg, #e0f2fe, #ede9fe, #fdf2f8)',
            }}
        >
            <ErrorDisplay />

            {/* Header */}
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '24px',
                    flexWrap: 'wrap',
                    gap: '12px',
                }}
            >
                <h2 style={{ fontWeight: 800 }}>
                    Order Details #{order.id}
                </h2>

                <button
                    onClick={() => navigate('/admin/orders')}
                    style={{
                        padding: '10px 18px',
                        borderRadius: '14px',
                        border: 'none',
                        fontWeight: 600,
                        background: 'linear-gradient(135deg,#64748b,#475569)',
                        color: '#fff',
                        cursor: 'pointer',
                    }}
                >
                    ← Back to Orders
                </button>
            </div>

            {/* Summary Cards */}
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '24px',
                    marginBottom: '30px',
                }}
            >
                {/* Order Info */}
                <div
                    style={{
                        padding: '22px',
                        borderRadius: '22px',
                        background: 'rgba(255,255,255,0.92)',
                        boxShadow: '0 20px 50px rgba(0,0,0,0.25)',
                    }}
                >
                    <h3 style={{ marginBottom: '14px' }}>Order Summary</h3>

                    <p><strong>Date:</strong> {new Date(order.orderDate).toLocaleString()}</p>
                    <p>
                        <strong>Status:</strong>{' '}
                        <span
                            style={{
                                padding: '4px 10px',
                                borderRadius: '10px',
                                fontWeight: 600,
                                background:
                                    order.orderStatus === 'DELIVERED'
                                        ? '#22c55e'
                                        : order.orderStatus === 'CANCELLED'
                                        ? '#ef4444'
                                        : '#6366f1',
                                color: '#fff',
                            }}
                        >
                            {order.orderStatus}
                        </span>
                    </p>
                    <p><strong>Payment:</strong> {order.paymentStatus || 'INITIALIZED'}</p>
                    <p><strong>Total:</strong> ${order.totalAmount.toFixed(2)}</p>
                </div>

                {/* Customer Info */}
                <div
                    style={{
                        padding: '22px',
                        borderRadius: '22px',
                        background: 'rgba(255,255,255,0.92)',
                        boxShadow: '0 20px 50px rgba(0,0,0,0.25)',
                    }}
                >
                    <h3 style={{ marginBottom: '14px' }}>Customer</h3>
                    <p><strong>Name:</strong> {order.user.name}</p>
                    <p><strong>Email:</strong> {order.user.email}</p>
                    <p><strong>Phone:</strong> {order.user.phoneNumber}</p>
                    <p><strong>Address:</strong> {order.user.address}</p>
                </div>
            </div>

            {/* Order Items */}
            <div
                style={{
                    background: 'rgba(255,255,255,0.95)',
                    borderRadius: '24px',
                    padding: '20px',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.25)',
                    marginBottom: '28px',
                    overflowX: 'auto',
                }}
            >
                <h3 style={{ marginBottom: '14px' }}>Order Items</h3>

                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left' }}>
                            <th>Item</th>
                            <th>Price</th>
                            <th>Qty</th>
                            <th>Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        {order.orderItems.map(item => (
                            <tr key={item.id} style={{ borderTop: '1px solid #e5e7eb' }}>
                                <td style={{ padding: '12px 0' }}>
                                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                        <img
                                            src={item.menu.imageUrl}
                                            alt={item.menu.name}
                                            style={{
                                                width: '60px',
                                                height: '60px',
                                                borderRadius: '12px',
                                                objectFit: 'cover',
                                            }}
                                        />
                                        <div>
                                            <strong>{item.menu.name}</strong>
                                            <div style={{ fontSize: '13px', color: '#64748b' }}>
                                                {item.menu.description}
                                            </div>
                                        </div>
                                    </div>
                                </td>
                                <td>${item.pricePerUnit.toFixed(2)}</td>
                                <td>{item.quantity}</td>
                                <td>${item.subtotal.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Status Update */}
            <div
                style={{
                    padding: '22px',
                    borderRadius: '22px',
                    background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
                    color: '#fff',
                    maxWidth: '420px',
                }}
            >
                <h3 style={{ marginBottom: '10px' }}>Update Order Status</h3>

                <select
                    value={order.orderStatus}
                    onChange={(e) => handleUpdateStatus(e.target.value)}
                    style={{
                        width: '100%',
                        padding: '12px',
                        borderRadius: '14px',
                        border: 'none',
                        fontWeight: 600,
                        outline: 'none',
                    }}
                >
                    <option value="INITIALIZED">Initialized</option>
                    <option value="CONFIRMED">Confirmed</option>
                    <option value="ON_THE_WAY">On the way</option>
                    <option value="DELIVERED">Delivered</option>
                    <option value="CANCELLED">Cancelled</option>
                    <option value="FAILED">Failed</option>
                </select>
            </div>
        </div>
    );
};

export default AdminOrderDetailPage;
