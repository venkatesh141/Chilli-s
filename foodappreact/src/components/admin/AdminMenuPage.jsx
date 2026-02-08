import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ApiService from '../../services/ApiService';
import { useError } from '../common/ErrorDisplay';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faTrash, faPlus } from '@fortawesome/free-solid-svg-icons';

const AdminMenuPage = () => {

    const [menus, setMenus] = useState([]);
    const { ErrorDisplay, showError } = useError();
    const navigate = useNavigate();

    useEffect(() => {
        fetchMenus();
    }, []);

    const fetchMenus = async () => {
        try {
            const response = await ApiService.getAllMenus();
            if (response.statusCode === 200) {
                setMenus(response.data);
            }
        } catch (error) {
            showError(error.response?.data?.message || error.message);
        }
    };

    const handleAddMenuItem = () => {
        navigate('/admin/menu-items/new');
    };

    const handleEditMenuItem = (id) => {
        navigate(`/admin/menu-items/edit/${id}`);
    };

    const handleDeleteMenuItem = async (id) => {
        if (window.confirm('Are you sure you want to delete this menu item?')) {
            try {
                const response = await ApiService.deleteMenu(id);
                if (response.statusCode === 200) {
                    fetchMenus();
                }
            } catch (error) {
                showError(error.response?.data?.message || error.message);
            }
        }
    };

    return (
        <div
            style={{
                padding: '30px',
                borderRadius: '26px',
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
                    marginBottom: '28px',
                    flexWrap: 'wrap',
                    gap: '12px',
                }}
            >
                <h2 style={{ fontWeight: 800 }}>Menu Items Management</h2>

                <button
                    onClick={handleAddMenuItem}
                    style={{
                        border: 'none',
                        padding: '12px 20px',
                        borderRadius: '16px',
                        fontWeight: 700,
                        color: '#fff',
                        background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                        boxShadow: '0 12px 30px rgba(0,0,0,0.3)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                    }}
                >
                    <FontAwesomeIcon icon={faPlus} />
                    Add Menu Item
                </button>
            </div>

            {/* Grid */}
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                    gap: '26px',
                }}
            >
                {menus.map(item => (
                    <div
                        key={item.id}
                        style={{
                            borderRadius: '24px',
                            background: 'rgba(255,255,255,0.92)',
                            backdropFilter: 'blur(12px)',
                            boxShadow: '0 25px 60px rgba(0,0,0,0.25)',
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column',
                        }}
                    >
                        {/* Image */}
                        <div
                            style={{
                                height: '180px',
                                background: 'linear-gradient(135deg,#c7d2fe,#fbcfe8)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <img
                                src={item.imageUrl}
                                alt={item.name}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                }}
                            />
                        </div>

                        {/* Content */}
                        <div style={{ padding: '18px', flex: 1 }}>
                            <h3 style={{ fontWeight: 700, marginBottom: '6px' }}>
                                {item.name}
                            </h3>

                            <p
                                style={{
                                    fontWeight: 700,
                                    color: '#6366f1',
                                    marginBottom: '8px',
                                }}
                            >
                                ${item.price.toFixed(2)}
                            </p>

                            <p
                                style={{
                                    fontSize: '14px',
                                    color: '#475569',
                                    marginBottom: '14px',
                                }}
                            >
                                {item.description}
                            </p>

                            {/* Footer */}
                            <div
                                style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                }}
                            >
                                <span
                                    style={{
                                        fontSize: '13px',
                                        fontWeight: 600,
                                        color: '#64748b',
                                    }}
                                >
                                    {item.reviews?.length || 0} reviews
                                </span>

                                <div style={{ display: 'flex', gap: '10px' }}>
                                    <button
                                        onClick={() => handleEditMenuItem(item.id)}
                                        style={{
                                            border: 'none',
                                            padding: '10px',
                                            borderRadius: '12px',
                                            color: '#fff',
                                            background: 'linear-gradient(135deg,#60a5fa,#6366f1)',
                                            cursor: 'pointer',
                                            boxShadow: '0 6px 18px rgba(0,0,0,0.25)',
                                        }}
                                    >
                                        <FontAwesomeIcon icon={faEdit} />
                                    </button>

                                    <button
                                        onClick={() => handleDeleteMenuItem(item.id)}
                                        style={{
                                            border: 'none',
                                            padding: '10px',
                                            borderRadius: '12px',
                                            color: '#fff',
                                            background: 'linear-gradient(135deg,#f87171,#ef4444)',
                                            cursor: 'pointer',
                                            boxShadow: '0 6px 18px rgba(0,0,0,0.25)',
                                        }}
                                    >
                                        <FontAwesomeIcon icon={faTrash} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminMenuPage;
