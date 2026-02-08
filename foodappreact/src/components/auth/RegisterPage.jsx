import { useNavigate, Link } from "react-router-dom";
import { useError } from "../common/ErrorDisplay";
import { useState } from "react";
import ApiService from "../../services/ApiService";

const RegisterPage = () => {

    const { ErrorDisplay, showError } = useError();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phoneNumber: '',
        address: '',
        confirmPassword: '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
            !formData.name ||
            !formData.email ||
            !formData.password ||
            !formData.phoneNumber ||
            !formData.confirmPassword ||
            !formData.address
        ) {
            showError("All fields are required");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            showError('Passwords do not match.');
            return;
        }

        const registrationData = {
            name: formData.name,
            email: formData.email,
            password: formData.password,
            phoneNumber: formData.phoneNumber,
            address: formData.address,
        };

        try {
            const response = await ApiService.registerUser(registrationData);
            if (response.statusCode === 200) {
                setFormData({
                    name: '', email: '', password: '',
                    phoneNumber: '', address: '', confirmPassword: ''
                });
                navigate("/login");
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
                justifyContent: 'center',
                alignItems: 'center',
                padding: '20px',
                background: 'linear-gradient(135deg, #74ebd5, #ACB6E5)'
            }}
        >
            <div
                style={{
                    width: '100%',
                    maxWidth: '520px',
                    padding: '32px',
                    borderRadius: '28px',
                    background: 'linear-gradient(135deg, #ffffff, #f5f8ff)',
                    boxShadow: '0 30px 70px rgba(0,0,0,0.25)'
                }}
            >
                <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                    <h2 style={{ fontWeight: 800 }}>Register</h2>
                    <p style={{ opacity: 0.75 }}>
                        Create an account to order delicious food!
                    </p>
                </div>

                <form onSubmit={handleSubmit}>
                    {[
                        { label: 'Full Name', name: 'name', type: 'text' },
                        { label: 'Email', name: 'email', type: 'email' },
                        { label: 'Password', name: 'password', type: 'password' },
                        { label: 'Confirm Password', name: 'confirmPassword', type: 'password' },
                        { label: 'Phone Number', name: 'phoneNumber', type: 'text' },
                        { label: 'Address', name: 'address', type: 'text' }
                    ].map((field) => (
                        <div key={field.name} style={{ marginBottom: '14px' }}>
                            <label style={{ fontWeight: 600 }}>{field.label}</label>
                            <input
                                type={field.type}
                                name={field.name}
                                value={formData[field.name]}
                                onChange={handleChange}
                                required
                                placeholder={field.label}
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    marginTop: '6px',
                                    borderRadius: '14px',
                                    border: 'none'
                                }}
                            />
                        </div>
                    ))}

                    <ErrorDisplay />

                    <button
                        type="submit"
                        style={{
                            width: '100%',
                            marginTop: '18px',
                            padding: '14px',
                            borderRadius: '30px',
                            border: 'none',
                            fontWeight: 700,
                            color: '#fff',
                            cursor: 'pointer',
                            background: 'linear-gradient(135deg, #f093fb, #f5576c)'
                        }}
                    >
                        Register
                    </button>
                </form>

                <div style={{ textAlign: 'center', marginTop: '16px' }}>
                    <Link
                        to="/login"
                        style={{
                            textDecoration: 'none',
                            fontWeight: 600,
                            color: '#6a11cb'
                        }}
                    >
                        Already have an account? Login
                    </Link>
                </div>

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
                        {['Google', 'Facebook', 'Github'].map((p) => (
                            <button
                                key={p}
                                type="button"
                                style={{
                                    flex: 1,
                                    padding: '10px',
                                    borderRadius: '20px',
                                    border: 'none',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    background: 'linear-gradient(135deg, #d4fc79, #96e6a1)'
                                }}
                            >
                                {p}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
