import { useNavigate, Link, useLocation } from "react-router-dom";
import { useError } from "../common/ErrorDisplay";
import { useState } from "react";
import ApiService from "../../services/ApiService";

const LoginPage = () => {

    const { ErrorDisplay, showError } = useError();
    const navigate = useNavigate();
    const { state } = useLocation();
    const redirectPath = state?.from?.pathname || "/home";

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.email || !formData.password) {
            showError('Email and password are required.');
            return;
        }

        try {
            const response = await ApiService.loginUser(formData);
            if (response.statusCode === 200) {
                ApiService.saveToken(response.data.token);
                ApiService.saveRole(response.data.roles);
                navigate(redirectPath, { replace: true });
            } else {
                showError(response.message);
            }
        } catch (error) {
            showError(error.response?.data?.message || error.message);
        }
    };

    return (
        <div
            style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '20px',
                background: 'linear-gradient(135deg, #667eea, #764ba2)'
            }}
        >
            <ErrorDisplay />

            <div
                style={{
                    width: '100%',
                    maxWidth: '420px',
                    padding: '32px',
                    borderRadius: '26px',
                    background: 'linear-gradient(135deg, #ffffff, #f3f7ff)',
                    boxShadow: '0 25px 60px rgba(0,0,0,0.25)'
                }}
            >
                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                    <h2 style={{ fontWeight: 700 }}>Login</h2>
                    <p style={{ opacity: 0.8 }}>
                        Login to your account to order delicious food!
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '16px' }}>
                        <label style={{ fontWeight: 600 }}>Email</label>
                        <input
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="Your Email Address"
                            style={{
                                width: '100%',
                                padding: '12px',
                                borderRadius: '14px',
                                border: 'none',
                                marginTop: '6px'
                            }}
                        />
                    </div>

                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ fontWeight: 600 }}>Password</label>
                        <input
                            name="password"
                            type="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            placeholder="Password"
                            style={{
                                width: '100%',
                                padding: '12px',
                                borderRadius: '14px',
                                border: 'none',
                                marginTop: '6px'
                            }}
                        />
                    </div>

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
                        Login
                    </button>
                </form>

                {/* Register */}
                <div style={{ textAlign: 'center', marginTop: '18px' }}>
                    <Link
                        to="/register"
                        style={{
                            textDecoration: 'none',
                            fontWeight: 600,
                            color: '#667eea'
                        }}
                    >
                        Don&apos;t have an account? Register
                    </Link>
                </div>

                {/* Social */}
                <div style={{ marginTop: '26px' }}>
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            marginBottom: '14px'
                        }}
                    >
                        <div style={{ flex: 1, height: '1px', background: '#ccc' }} />
                        <span style={{ fontSize: '14px' }}>Or continue with</span>
                        <div style={{ flex: 1, height: '1px', background: '#ccc' }} />
                    </div>

                    <div style={{ display: 'flex', gap: '10px' }}>
                        {['Google', 'Facebook', 'Github'].map((provider) => (
                            <button
                                key={provider}
                                type="button"
                                style={{
                                    flex: 1,
                                    padding: '10px',
                                    borderRadius: '18px',
                                    border: 'none',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    background: 'linear-gradient(135deg, #c3ecff, #e7d9ff)'
                                }}
                            >
                                {provider}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
