import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ApiService from '../../services/ApiService';
import { useError } from '../common/ErrorDisplay';

const AdminMenuFormPage = () => {

    const { id } = useParams();
    const { ErrorDisplay, showError } = useError();
    const navigate = useNavigate();

    const [menu, setMenu] = useState({
        name: '',
        description: '',
        price: '',
        categoryId: '',
        imageFile: null
    });

    const [categories, setCategories] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        fetchCategories();
        if (id) fetchMenu();
    }, [id]);

    const fetchCategories = async () => {
        try {
            const response = await ApiService.getAllCategories();
            if (response.statusCode === 200) {
                setCategories(response.data);
            }
        } catch (error) {
            showError(error.response?.data?.message || error.message);
        }
    };

    const fetchMenu = async () => {
        try {
            const response = await ApiService.getMenuById(id);
            if (response.statusCode === 200) {
                setMenu({
                    ...response.data,
                    price: response.data.price.toString(),
                    categoryId: response.data.categoryId.toString()
                });
            }
        } catch (error) {
            showError(error.response?.data?.message || error.message);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setMenu(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        setMenu(prev => ({ ...prev, imageFile: e.target.files[0] }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const formData = new FormData();
            if (menu.name) formData.append('name', menu.name);
            if (menu.description) formData.append('description', menu.description);
            if (menu.price) formData.append('price', menu.price);
            if (menu.categoryId) formData.append('categoryId', menu.categoryId);
            if (menu.imageFile) formData.append('imageFile', menu.imageFile);

            let response;
            if (id) {
                formData.append('id', id);
                response = await ApiService.updateMenu(formData);
            } else {
                response = await ApiService.addMenu(formData);
            }

            if (response.statusCode === 200) {
                navigate('/admin/menu-items');
            }
        } catch (error) {
            showError(error.response?.data?.message || error.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div
            style={{
                padding: '30px',
                borderRadius: '24px',
                background: 'linear-gradient(135deg, #e0e7ff, #fdf2f8)',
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
                    {id ? 'Edit Menu Item' : 'Add New Menu Item'}
                </h2>

                <button
                    onClick={() => navigate('/admin/menu-items')}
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
                    Back to Menu Items
                </button>
            </div>

            {/* Form Card */}
            <div
                style={{
                    maxWidth: '900px',
                    padding: '30px',
                    borderRadius: '24px',
                    background: 'rgba(255,255,255,0.92)',
                    backdropFilter: 'blur(12px)',
                    boxShadow: '0 25px 60px rgba(0,0,0,0.25)',
                }}
            >
                <form onSubmit={handleSubmit}>

                    {/* Name */}
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ fontWeight: 600 }}>Name *</label>
                        <input
                            type="text"
                            name="name"
                            value={menu.name}
                            onChange={handleInputChange}
                            required
                            style={{
                                width: '100%',
                                marginTop: '8px',
                                padding: '12px 14px',
                                borderRadius: '12px',
                                border: '1px solid #c7d2fe',
                                outline: 'none',
                            }}
                        />
                    </div>

                    {/* Description */}
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ fontWeight: 600 }}>Description</label>
                        <textarea
                            name="description"
                            rows="4"
                            value={menu.description}
                            onChange={handleInputChange}
                            style={{
                                width: '100%',
                                marginTop: '8px',
                                padding: '12px 14px',
                                borderRadius: '12px',
                                border: '1px solid #c7d2fe',
                                resize: 'none',
                                outline: 'none',
                            }}
                        />
                    </div>

                    {/* Price + Category */}
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: '20px',
                            marginBottom: '20px',
                        }}
                    >
                        <div>
                            <label style={{ fontWeight: 600 }}>Price *</label>
                            <input
                                type="number"
                                name="price"
                                value={menu.price}
                                onChange={handleInputChange}
                                required
                                min="0"
                                step="0.01"
                                style={{
                                    width: '100%',
                                    marginTop: '8px',
                                    padding: '12px 14px',
                                    borderRadius: '12px',
                                    border: '1px solid #c7d2fe',
                                    outline: 'none',
                                }}
                            />
                        </div>

                        <div>
                            <label style={{ fontWeight: 600 }}>Category *</label>
                            <select
                                name="categoryId"
                                value={menu.categoryId}
                                onChange={handleInputChange}
                                required
                                style={{
                                    width: '100%',
                                    marginTop: '8px',
                                    padding: '12px 14px',
                                    borderRadius: '12px',
                                    border: '1px solid #c7d2fe',
                                    outline: 'none',
                                }}
                            >
                                <option value="">Select a category</option>
                                {categories.map(category => (
                                    <option key={category.id} value={category.id}>
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Image */}
                    <div style={{ marginBottom: '26px' }}>
                        <label style={{ fontWeight: 600 }}>
                            {id ? 'Change Image (optional)' : 'Image *'}
                        </label>
                        <input
                            type="file"
                            onChange={handleFileChange}
                            accept="image/*"
                            required={!id}
                            style={{ marginTop: '8px' }}
                        />

                        {id && menu.imageUrl && (
                            <div style={{ marginTop: '14px' }}>
                                <p style={{ fontWeight: 600 }}>Current Image:</p>
                                <img
                                    src={menu.imageUrl}
                                    alt="Menu"
                                    style={{
                                        width: '160px',
                                        borderRadius: '16px',
                                        boxShadow: '0 10px 25px rgba(0,0,0,0.25)',
                                    }}
                                />
                            </div>
                        )}
                    </div>

                    {/* Submit */}
                    <div style={{ textAlign: 'right' }}>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            style={{
                                border: 'none',
                                padding: '12px 26px',
                                borderRadius: '14px',
                                fontWeight: 700,
                                color: '#fff',
                                background: isSubmitting
                                    ? 'linear-gradient(135deg,#94a3b8,#64748b)'
                                    : 'linear-gradient(135deg,#6366f1,#ec4899)',
                                boxShadow: '0 12px 30px rgba(0,0,0,0.3)',
                                cursor: isSubmitting ? 'not-allowed' : 'pointer',
                            }}
                        >
                            {isSubmitting ? 'Saving...' : 'Save Menu Item'}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default AdminMenuFormPage;
