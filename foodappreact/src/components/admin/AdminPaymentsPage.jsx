import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ApiService from '../../services/ApiService';
import { useError } from '../common/ErrorDisplay';

const AdminPaymentsPage = () => {

    const [payments, setPayments] = useState([]);
    const [filter, setFilter] = useState('all');

    const { ErrorDisplay, showError } = useError();
    const navigate = useNavigate();

    useEffect(() => {
        fetchPayments();
    }, [filter]);

    const fetchPayments = async () => {
        try {
            const response = await ApiService.getAllPayments();
            if (response.statusCode === 200) {
                let filteredPayments = response.data;

                if (filter !== 'all') {
                    filteredPayments = filteredPayments.filter(p =>
                        filter === 'completed' ? p.paymentStatus === 'COMPLETED' :
                        filter === 'pending' ? p.paymentStatus === 'PENDING' :
                        filter === 'failed' ? p.paymentStatus === 'FAILED' :
                        filteredPayments
                    );
                }
                setPayments(filteredPayments);
            }
        } catch (error) {
            showError(error.response?.data?.message || error.message);
        }
    };

    const handleViewPayment = (id) => {
        navigate(`/admin/payments/${id}`);
    };

    const totalRevenue = payments.reduce(
        (sum, p) => sum + (p.paymentStatus === 'COMPLETED' ? p.amount : 0),
        0
    );

    const successRate = payments.length
        ? Math.round(payments.filter(p => p.paymentStatus === 'COMPLETED').length / payments.length * 100)
        : 0;

    return (
        <div style={page}>
            <ErrorDisplay />

            {/* Header */}
            <div style={header}>
                <h2>Payments</h2>

                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    style={select}
                >
                    <option value="all">All</option>
                    <option value="completed">Completed</option>
                    <option value="pending">Pending</option>
                    <option value="failed">Failed</option>
                </select>
            </div>

            {/* Stats */}
            <div style={statsGrid}>
                <StatCard title="Total Revenue" value={`$${totalRevenue.toFixed(2)}`} />
                <StatCard title="Online Payments" value={payments.filter(p => p.paymentGateway !== 'CASH').length} />
                <StatCard title="Success Rate" value={`${successRate}%`} />
            </div>

            {/* Table */}
            <div style={card}>
                <table style={table}>
                    <thead>
                        <tr style={thead}>
                            <th style={th}>Payment ID</th>
                            <th style={th}>Order</th>
                            <th style={th}>Amount</th>
                            <th style={th}>Date</th>
                            <th style={th}>Status</th>
                            <th style={th}>Gateway</th>
                            <th style={th}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {payments.map(payment => (
                            <tr key={payment.id} style={row}>
                                <td style={td}>#{payment.id}</td>
                                <td style={td}>#{payment.orderId}</td>
                                <td style={td}>${payment.amount.toFixed(2)}</td>
                                <td style={td}>
                                    {new Date(payment.paymentDate).toLocaleDateString()}
                                </td>
                                <td style={td}>
                                    <span style={{
                                        ...badge,
                                        background: statusColor(payment.paymentStatus)
                                    }}>
                                        {payment.paymentStatus}
                                    </span>
                                </td>
                                <td style={td}>{payment.paymentGateway}</td>
                                <td style={td}>
                                    <button
                                        style={btn}
                                        onClick={() => handleViewPayment(payment.id)}
                                    >
                                        View
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {payments.length === 0 && (
                    <div style={empty}>No payments found</div>
                )}
            </div>
        </div>
    );
};

/* ---------------- small components ---------------- */

const StatCard = ({ title, value }) => (
    <div style={statCard}>
        <p style={statTitle}>{title}</p>
        <h3 style={statValue}>{value}</h3>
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

const select = {
    padding: '8px 12px',
    borderRadius: '8px',
    border: '1px solid #c7d2fe'
};

const statsGrid = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '16px',
    marginBottom: '20px'
};

const statCard = {
    background: 'linear-gradient(135deg, #e0e7ff, #f0f9ff)',
    borderRadius: '12px',
    padding: '16px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.06)'
};

const statTitle = {
    color: '#475569',
    marginBottom: '6px'
};

const statValue = {
    fontSize: '22px',
    fontWeight: '700'
};

const card = {
    background: '#ffffff',
    borderRadius: '12px',
    padding: '12px',
    boxShadow: '0 10px 24px rgba(0,0,0,0.08)'
};

const table = {
    width: '100%',
    borderCollapse: 'collapse'
};

const thead = {
    background: '#eef2ff'
};

const th = {
    padding: '10px',
    textAlign: 'left',
    fontWeight: '600'
};

const td = {
    padding: '10px',
    borderBottom: '1px solid #e5e7eb'
};

const row = {};

const badge = {
    padding: '4px 10px',
    borderRadius: '999px',
    fontSize: '12px',
    fontWeight: 600,
    color: '#fff'
};

const btn = {
    padding: '6px 12px',
    borderRadius: '6px',
    border: 'none',
    background: '#6366f1',
    color: '#fff',
    cursor: 'pointer'
};

const empty = {
    textAlign: 'center',
    padding: '20px',
    color: '#64748b'
};

/* ---------------- helpers ---------------- */

const statusColor = (status) => {
    if (status === 'COMPLETED') return '#22c55e';
    if (status === 'FAILED') return '#ef4444';
    return '#f59e0b';
};

export default AdminPaymentsPage;
