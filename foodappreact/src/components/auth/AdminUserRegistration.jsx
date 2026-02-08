import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ApiService from '../../services/ApiService';
import { useError } from '../common/ErrorDisplay';

const AdminUserRegistration = () => {

    const { ErrorDisplay, showError } = useError();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phoneNumber: '',
        address: '',
        roles: []
    });

    const availableRoles = [
        { value: 'ADMIN', label: 'Administrator' },
        { value: 'CUSTOMER', label: 'Customer' },
        { value: 'DELIVERY', label: 'Delivery Personnel' }
    ];

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRoleChange = (roleValue) => {
        setFormData(prev => {
            if (prev.roles.includes(roleValue)) {
                return { ...prev, roles: prev.roles.filter(r => r !== roleValue) };
            } else {
                return { ...prev, roles: [...prev.roles, roleValue] };
            }
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name || !formData.email || !formData.password ||
            !formData.phoneNumber || !formData.address) {
            showError('All fields except roles are required');
            return;
        }

        if (formData.roles.length === 0) {
            showError('Please select at least one role');
            return;
        }

        try {
            const response = await ApiService.registerUser(formData);
            if (response.statusCode === 200) {
                setFormData({
                    name: '',
                    email: '',
                    password: '',
                    phoneNumber: '',
                    address: '',
                    roles: []
                });
                navigate('/admin');
            } else {
                showError(response.message);
            }
        } catch (error) {
            showError(error.response?.data?.message || error.message || 'Registration failed');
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
                    maxWidth: '760px',
                    margin: '0 auto',
                    padding: '32px',
                    borderRadius: '26px',
                    background: 'linear-gradient(135deg, #c3ecff, #e7d9ff)',
                    boxShadow: '0 20px 45px rgba(0,0,0,0.15)'
                }}
            >
                <div style={{ textAlign: 'center', marginBottom: '28px' }}>
                    <h2 style={{ fontWeight: 700 }}>Register New User</h2>
                    <p style={{ opacity: 0.8 }}>
                        Create a new user account with specific roles
                    </p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                            gap: '16px',
                            marginBottom: '22px'
                        }}
                    >
                        {[
                            { name: 'name', label: 'Full Name', type: 'text' },
                            { name: 'email', label: 'Email', type: 'email' },
                            { name: 'password', label: 'Password', type: 'password' },
                            { name: 'phoneNumber', label: 'Phone Number', type: 'text' },
                            { name: 'address', label: 'Address', type: 'text' }
                        ].map((field) => (
                            <div key={field.name}>
                                <label style={{ fontWeight: 600 }}>{field.label}</label>
                                <input
                                    name={field.name}
                                    type={field.type}
                                    value={formData[field.name]}
                                    onChange={handleChange}
                                    required
                                    placeholder={field.label}
                                    style={{
                                        width: '100%',
                                        padding: '10px',
                                        borderRadius: '14px',
                                        border: 'none',
                                        marginTop: '6px'
                                    }}
                                />
                            </div>
                        ))}
                    </div>

                    {/* Roles */}
                    <div style={{ marginBottom: '24px' }}>
                        <label style={{ fontWeight: 600 }}>Roles</label>

                        <div
                            style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: '12px',
                                marginTop: '10px'
                            }}
                        >
                            {availableRoles.map(role => {
                                const selected = formData.roles.includes(role.value);

                                return (
                                    <div
                                        key={role.value}
                                        onClick={() => handleRoleChange(role.value)}
                                        style={{
                                            padding: '8px 16px',
                                            borderRadius: '20px',
                                            cursor: 'pointer',
                                            fontWeight: 600,
                                            color: selected ? '#fff' : '#333',
                                            background: selected
                                                ? 'linear-gradient(135deg, #667eea, #764ba2)'
                                                : 'linear-gradient(135deg, #ffffff, #f3f7ff)',
                                            boxShadow: '0 6px 15px rgba(0,0,0,0.1)'
                                        }}
                                    >
                                        {role.label}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <ErrorDisplay />

                    <button
                        type="submit"
                        style={{
                            width: '100%',
                            padding: '14px',
                            borderRadius: '28px',
                            border: 'none',
                            fontWeight: 700,
                            color: '#fff',
                            background: 'linear-gradient(135deg, #43e97b, #38f9d7)',
                            cursor: 'pointer'
                        }}
                    >
                        Register User
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AdminUserRegistration;
