import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ApiService from '../../services/ApiService';
import { useError } from '../common/ErrorDisplay';

const AdminPaymentDetailPage = () => {

    const { id } = useParams();
    const [payment, setPayment] = useState(null);

    const { ErrorDisplay, showError } = useError();
    const navigate = useNavigate();

    useEffect(() => {
        fetchPayment();
    }, [id]);

    const fetchPayment = async () => {
        try {
            const response = await ApiService.getAPaymentById(id);
            if (response.statusCode === 200) {
                setPayment(response.data);
            }
        } catch (error) {
            showError(error.response?.data?.message || error.message);
        }
    };

    if (!payment) return null;

    return (
        <div style={page}>
            <ErrorDisplay />

            {/* Header */}
            <div style={header}>
                <h2>Payment #{payment.id}</h2>
                <button onClick={() => navigate('/admin/payments')} style={backBtn}>
                    ← Back
                </button>
            </div>

            {/* Top Cards */}
            <div style={grid2}>
                <div style={card}>
                    <h4 style={cardTitle}>Payment Info</h4>

                    <Info label="Date" value={new Date(payment.paymentDate).toLocaleString()} />
                    <Info
                        label="Status"
                        value={
                            <span style={{
                                ...badge,
                                background: paymentStatusColor(payment.paymentStatus)
                            }}>
                                {payment.paymentStatus}
                            </span>
                        }
                    />
                    <Info label="Amount" value={`$${payment.amount.toFixed(2)}`} />
                    <Info label="Gateway" value={payment.paymentGateway} />
                    <Info label="Transaction ID" value={payment.transactionId} />
                    <Info label="Successful" value={payment.success ? 'Yes' : 'No'} />
                </div>

                <div style={card}>
                    <h4 style={cardTitle}>Order Info</h4>

                    <Info label="Order ID" value={`#${payment.order.id}`} />
                    <Info label="Order Date" value={new Date(payment.order.orderDate).toLocaleString()} />
                    <Info label="Total" value={`$${payment.order.totalAmount.toFixed(2)}`} />
                    <Info
                        label="Order Status"
                        value={
                            <span style={{
                                ...badge,
                                background: orderStatusColor(payment.order.orderStatus)
                            }}>
                                {payment.order.orderStatus.replace('_', ' ')}
                            </span>
                        }
                    />
                </div>
            </div>

            {/* Customer */}
            <div style={card}>
                <h4 style={cardTitle}>Customer</h4>

                <div style={customer}>
                    <img
                        src={payment.user.profileUrl}
                        alt={payment.user.name}
                        style={avatar}
                    />

                    <div style={{ flex: 1 }}>
                        <Info label="Name" value={payment.user.name} />
                        <Info label="Email" value={payment.user.email} />
                        <Info label="Phone" value={payment.user.phoneNumber} />
                        <Info label="Address" value={payment.user.address} />
                    </div>
                </div>
            </div>

            {/* Items */}
            <div style={card}>
                <h4 style={cardTitle}>Order Items</h4>

                <table style={table}>
                    <thead>
                        <tr style={thead}>
                            <th style={th}>Item</th>
                            <th style={th}>Price</th>
                            <th style={th}>Qty</th>
                            <th style={th}>Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        {payment.order.orderItems.map(item => (
                            <tr key={item.id} style={row}>
                                <td style={td}>
                                    <div style={itemCell}>
                                        <img
                                            src={item.menu.imageUrl}
                                            alt={item.menu.name}
                                            style={itemImg}
                                        />
                                        <div>
                                            <strong>{item.menu.name}</strong>
                                            <div style={muted}>{item.menu.description}</div>
                                        </div>
                                    </div>
                                </td>
                                <td style={td}>${item.pricePerUnit.toFixed(2)}</td>
                                <td style={td}>{item.quantity}</td>
                                <td style={td}>${item.subtotal.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

/* ---------------- small reusable ---------------- */

const Info = ({ label, value }) => (
    <div style={infoRow}>
        <span style={labelStyle}>{label}</span>
        <span>{value}</span>
    </div>
);

/* ---------------- styles ---------------- */

const page = {
    padding: '24px',
    background: '#f8fafc',
    minHeight: '100vh'
};

const header = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px'
};

const backBtn = {
    padding: '6px 12px',
    borderRadius: '6px',
    border: '1px solid #cbd5f5',
    background: '#fff',
    cursor: 'pointer'
};

const grid2 = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '16px',
    marginBottom: '16px'
};

const card = {
    background: '#ffffff',
    borderRadius: '10px',
    padding: '16px',
    boxShadow: '0 6px 14px rgba(0,0,0,0.06)'
};

const cardTitle = {
    marginBottom: '12px'
};

const infoRow = {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '6px 0',
    borderBottom: '1px solid #f1f5f9'
};

const labelStyle = {
    color: '#64748b'
};

const badge = {
    padding: '4px 10px',
    borderRadius: '999px',
    color: '#fff',
    fontSize: '12px',
    fontWeight: 600
};

const customer = {
    display: 'flex',
    gap: '16px',
    alignItems: 'center'
};

const avatar = {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    objectFit: 'cover'
};

const table = {
    width: '100%',
    borderCollapse: 'collapse'
};

const thead = {
    background: '#f1f5f9'
};

const th = {
    padding: '10px',
    textAlign: 'left'
};

const td = {
    padding: '10px',
    borderBottom: '1px solid #e5e7eb'
};

const row = {};

const itemCell = {
    display: 'flex',
    gap: '12px',
    alignItems: 'center'
};

const itemImg = {
    width: '50px',
    height: '50px',
    borderRadius: '8px',
    objectFit: 'cover'
};

const muted = {
    fontSize: '12px',
    color: '#64748b'
};

/* ---------------- helpers ---------------- */

const paymentStatusColor = (status) => {
    if (status === 'COMPLETED') return '#22c55e';
    if (status === 'FAILED') return '#ef4444';
    return '#f59e0b';
};

const orderStatusColor = (status) => {
    switch (status) {
        case 'DELIVERED': return '#22c55e';
        case 'CONFIRMED': return '#3b82f6';
        case 'ON_THE_WAY': return '#0ea5e9';
        case 'CANCELLED': return '#ef4444';
        default: return '#64748b';
    }
};

export default AdminPaymentDetailPage;
