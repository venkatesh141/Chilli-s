import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ApiService from '../../services/ApiService';
import { useError } from '../common/ErrorDisplay';

const AdminOrdersPage = () => {

    const [orders, setOrders] = useState([]);
    const [filter, setFilter] = useState('all');

    const { ErrorDisplay, showError } = useError();
    const navigate = useNavigate();

    useEffect(() => {
        fetchOrders();
    }, [filter]);

    const fetchOrders = async () => {
        try {
            const response = await ApiService.getAllOrders(
                filter === 'all' ? null : filter
            );
            if (response.statusCode === 200) {
                setOrders(response.data.content);
            }
        } catch (error) {
            showError(error.response?.data?.message || error.message);
        }
    };

    const handleViewOrder = (id) => {
        navigate(`/admin/orders/${id}`);
    };

    return (
        <div style={page}>
            <ErrorDisplay />

            {/* Header */}
            <div style={header}>
                <h2 style={{ margin: 0 }}>Orders</h2>

                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    style={select}
                >
                    <option value="all">All Orders</option>
                    <option value="INITIALIZED">Initialized</option>
                    <option value="CONFIRMED">Confirmed</option>
                    <option value="ON_THE_WAY">On the way</option>
                    <option value="DELIVERED">Delivered</option>
                    <option value="CANCELLED">Cancelled</option>
                    <option value="FAILED">Failed</option>
                </select>
            </div>

            {/* Table Card */}
            <div style={card}>
                <table style={table}>
                    <thead>
                        <tr style={thead}>
                            <th style={th}>Order</th>
                            <th style={th}>Date</th>
                            <th style={th}>Items</th>
                            <th style={th}>Total</th>
                            <th style={th}>Status</th>
                            <th style={th}>Payment</th>
                            <th style={th}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.length === 0 ? (
                            <tr>
                                <td colSpan="7" style={empty}>
                                    No orders found
                                </td>
                            </tr>
                        ) : (
                            orders.map(order => (
                                <tr key={order.id} style={row}>
                                    <td style={td}>#{order.id}</td>
                                    <td style={td}>
                                        {new Date(order.orderDate).toLocaleDateString()}
                                    </td>
                                    <td style={td}>
                                        {order.orderItems.reduce((s, i) => s + i.quantity, 0)}
                                    </td>
                                    <td style={td}>
                                        ${order.totalAmount.toFixed(2)}
                                    </td>
                                    <td style={td}>
                                        <span style={{
                                            ...badge,
                                            background: statusColor(order.orderStatus)
                                        }}>
                                            {order.orderStatus}
                                        </span>
                                    </td>
                                    <td style={td}>
                                        <span style={{
                                            ...badge,
                                            background: paymentColor(order.paymentStatus)
                                        }}>
                                            {order.paymentStatus || 'PENDING'}
                                        </span>
                                    </td>
                                    <td style={td}>
                                        <button
                                            onClick={() => handleViewOrder(order.id)}
                                            style={viewBtn}
                                        >
                                            View
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

/* ---------- styles ---------- */

const page = {
    padding: '24px',
    background: '#f8fafc',
    minHeight: '100vh'
};

const header = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px'
};

const select = {
    padding: '8px 12px',
    borderRadius: '6px',
    border: '1px solid #cbd5f5',
    background: '#fff'
};

const card = {
    background: '#ffffff',
    borderRadius: '10px',
    boxShadow: '0 6px 14px rgba(0,0,0,0.06)',
    overflow: 'hidden'
};

const table = {
    width: '100%',
    borderCollapse: 'collapse'
};

const thead = {
    background: '#f1f5f9'
};

const th = {
    padding: '12px',
    textAlign: 'left',
    fontSize: '14px'
};

const td = {
    padding: '12px',
    fontSize: '14px'
};

const row = {
    borderBottom: '1px solid #e5e7eb'
};

const empty = {
    padding: '20px',
    textAlign: 'center',
    color: '#64748b'
};

const badge = {
    padding: '4px 10px',
    borderRadius: '999px',
    fontSize: '12px',
    color: '#fff',
    fontWeight: 600
};

const viewBtn = {
    padding: '6px 12px',
    borderRadius: '6px',
    border: '1px solid #cbd5f5',
    background: '#fff',
    cursor: 'pointer'
};

/* ---------- helpers ---------- */

const statusColor = (status) => {
    switch (status) {
        case 'DELIVERED': return '#22c55e';
        case 'CONFIRMED': return '#3b82f6';
        case 'ON_THE_WAY': return '#0ea5e9';
        case 'CANCELLED': return '#ef4444';
        case 'FAILED': return '#f97316';
        default: return '#64748b';
    }
};

const paymentColor = (status) => {
    if (status === 'COMPLETED') return '#22c55e';
    if (status === 'FAILED') return '#ef4444';
    return '#f59e0b';
};

export default AdminOrdersPage;
