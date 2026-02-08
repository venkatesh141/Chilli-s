import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ApiService from '../../services/ApiService';
import { useError } from '../common/ErrorDisplay';

const AdminCategoryFormPage = () => {

    const { id } = useParams();
    const { ErrorDisplay, showError } = useError();
    const navigate = useNavigate();

    const [category, setCategory] = useState({
        name: '',
        description: ''
    });

    useEffect(() => {
        if (id) {
            fetchCategory();
        }
    }, [id]);

    const fetchCategory = async () => {
        try {
            const response = await ApiService.getCategoryById(id);
            if (response.statusCode === 200) {
                setCategory(response.data);
            }
        } catch (error) {
            showError(error.response?.data?.message || error.message);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCategory(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            let response;
            if (id) {
                response = await ApiService.updateCategory({ id, ...category });
            } else {
                response = await ApiService.createCategory(category);
            }
            if (response.statusCode === 200) {
                navigate('/admin/categories');
            }
        } catch (error) {
            showError(error.response?.data?.message || error.message);
        }
    };

    return (
        <div
            style={{
                padding: '30px',
                borderRadius: '24px',
                background: 'linear-gradient(135deg, #e0e7ff, #fdf2f8)',
                minHeight: '100%',
            }}
        >
            <ErrorDisplay />

            {/* Header */}
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '28px',
                }}
            >
                <h2 style={{ fontWeight: 800 }}>
                    {id ? 'Edit Category' : 'Add New Category'}
                </h2>

                <button
                    onClick={() => navigate('/admin/categories')}
                    style={{
                        border: 'none',
                        padding: '10px 18px',
                        borderRadius: '14px',
                        fontWeight: 600,
                        color: '#fff',
                        background: 'linear-gradient(135deg, #64748b, #475569)',
                        boxShadow: '0 8px 20px rgba(0,0,0,0.25)',
                    }}
                >
                    Back to Categories
                </button>
            </div>

            {/* Form Card */}
            <div
                style={{
                    maxWidth: '700px',
                    borderRadius: '24px',
                    padding: '28px',
                    background: 'rgba(255,255,255,0.9)',
                    backdropFilter: 'blur(12px)',
                    boxShadow: '0 25px 60px rgba(0,0,0,0.25)',
                }}
            >
                <form onSubmit={handleSubmit}>
                    {/* Name */}
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ fontWeight: 600 }}>
                            Category Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={category.name}
                            onChange={handleInputChange}
                            required
                            style={{
                                width: '100%',
                                padding: '12px 14px',
                                borderRadius: '12px',
                                border: '1px solid #c7d2fe',
                                marginTop: '8px',
                                outline: 'none',
                            }}
                        />
                    </div>

                    {/* Description */}
                    <div style={{ marginBottom: '26px' }}>
                        <label style={{ fontWeight: 600 }}>
                            Description
                        </label>
                        <textarea
                            name="description"
                            rows="4"
                            value={category.description}
                            onChange={handleInputChange}
                            style={{
                                width: '100%',
                                padding: '12px 14px',
                                borderRadius: '12px',
                                border: '1px solid #c7d2fe',
                                marginTop: '8px',
                                resize: 'none',
                                outline: 'none',
                            }}
                        />
                    </div>

                    {/* Actions */}
                    <div style={{ textAlign: 'right' }}>
                        <button
                            type="submit"
                            style={{
                                border: 'none',
                                padding: '12px 22px',
                                borderRadius: '14px',
                                fontWeight: 700,
                                color: '#fff',
                                background: 'linear-gradient(135deg, #667eea, #f472b6)',
                                boxShadow: '0 12px 30px rgba(0,0,0,0.3)',
                            }}
                        >
                            {id ? 'Update Category' : 'Save Category'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdminCategoryFormPage;
