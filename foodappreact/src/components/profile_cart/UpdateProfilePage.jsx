import { useState, useEffect, useRef } from 'react';
import ApiService from '../../services/ApiService';
import { useNavigate } from 'react-router-dom';
import { useError } from '../common/ErrorDisplay';

const UpdateProfilePage = () => {

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [address, setAddress] = useState('');
    const [profileImage, setProfileImage] = useState(null);
    const [previewImage, setPreviewImage] = useState('');

    const fileInputRef = useRef(null);
    const navigate = useNavigate();
    const { ErrorDisplay, showError } = useError();

    useEffect(() => {
        const fetchUserProfile = async () => {
            try {
                const response = await ApiService.myProfile();
                if (response.statusCode === 200) {
                    const userData = response.data;
                    setName(userData.name);
                    setEmail(userData.email);
                    setPhoneNumber(userData.phoneNumber);
                    setAddress(userData.address);
                    setPreviewImage(userData.profileUrl);
                }
            } catch (error) {
                showError(error.response?.data?.message || error.message);
            }
        };
        fetchUserProfile();
    }, []);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setProfileImage(file);
            setPreviewImage(URL.createObjectURL(file));
        }
    };

    const triggerFileInput = () => {
        fileInputRef.current.click();
    };

    const handleUpdateProfile = async (e) => {
        e.preventDefault();

        if (!window.confirm('Are you sure you want to update your profile?')) {
            return;
        }

        try {
            const formData = new FormData();
            formData.append('name', name);
            formData.append('email', email);
            formData.append('phoneNumber', phoneNumber);
            formData.append('address', address);

            if (profileImage) {
                formData.append('imageFile', profileImage);
            }

            const response = await ApiService.updateProfile(formData);
            if (response.statusCode === 200) {
                navigate("/profile");
            }
        } catch (error) {
            showError(error.response?.data?.message || error.message);
        }
    };

    const handleDeactivateProfile = async () => {
        if (!window.confirm('Are you sure you want to Close your account? This action cannot be undone.')) {
            return;
        }

        try {
            const response = await ApiService.deactivateProfile();
            if (response.statusCode === 200) {
                ApiService.logout();
                navigate('/home');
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
            <ErrorDisplay />

            <div
                style={{
                    maxWidth: '720px',
                    margin: '0 auto',
                    padding: '30px',
                    borderRadius: '26px',
                    background: 'linear-gradient(135deg, #c3ecff, #e7d9ff)',
                    boxShadow: '0 20px 45px rgba(0,0,0,0.15)'
                }}
            >
                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                    <h1>Update Profile</h1>

                    <div
                        style={{
                            width: '130px',
                            height: '130px',
                            margin: '16px auto',
                            padding: '4px',
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, #667eea, #764ba2)'
                        }}
                    >
                        <img
                            src={previewImage}
                            alt="Profile"
                            onClick={triggerFileInput}
                            style={{
                                width: '100%',
                                height: '100%',
                                borderRadius: '50%',
                                objectFit: 'cover',
                                background: '#fff',
                                cursor: 'pointer'
                            }}
                        />
                    </div>

                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleImageChange}
                        accept="image/*"
                        style={{ display: 'none' }}
                    />

                    <button
                        onClick={triggerFileInput}
                        style={{
                            padding: '8px 18px',
                            borderRadius: '20px',
                            border: 'none',
                            fontWeight: 600,
                            color: '#fff',
                            background: 'linear-gradient(135deg, #667eea, #764ba2)',
                            cursor: 'pointer'
                        }}
                    >
                        Change Photo
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleUpdateProfile}>
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                            gap: '16px',
                            marginBottom: '24px'
                        }}
                    >
                        {[
                            { label: 'Name', value: name, setter: setName, type: 'text' },
                            { label: 'Email', value: email, setter: setEmail, type: 'email' },
                            { label: 'Phone', value: phoneNumber, setter: setPhoneNumber, type: 'tel' },
                            { label: 'Address', value: address, setter: setAddress, type: 'text' }
                        ].map((field, i) => (
                            <div key={i}>
                                <label style={{ fontWeight: 600 }}>{field.label}</label>
                                <input
                                    type={field.type}
                                    value={field.value}
                                    onChange={(e) => field.setter(e.target.value)}
                                    required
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

                    {/* Actions */}
                    <div style={{ display: 'flex', gap: '14px' }}>
                        <button
                            type="submit"
                            style={{
                                flex: 1,
                                padding: '12px',
                                borderRadius: '24px',
                                border: 'none',
                                color: '#fff',
                                fontWeight: 700,
                                background: 'linear-gradient(135deg, #43e97b, #38f9d7)',
                                cursor: 'pointer'
                            }}
                        >
                            Update Profile
                        </button>

                        <button
                            type="button"
                            onClick={handleDeactivateProfile}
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
                            Deactivate Account
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdateProfilePage;
