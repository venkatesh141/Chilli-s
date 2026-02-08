import { useState, useEffect } from 'react';
import ApiService from '../../services/ApiService';
import { useNavigate } from 'react-router-dom';
import { useError } from '../common/ErrorDisplay';

const MenuPage = () => {

    const [menus, setMenus] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const location = window.location;
    const navigate = useNavigate();
    const { ErrorDisplay, showError } = useError();

    useEffect(() => {
        const fetchMenus = async () => {
            try {
                let response;
                const urlParams = new URLSearchParams(location.search);
                const categoryId = urlParams.get('category');

                if (categoryId) {
                    response = await ApiService.getAllMenuByCategoryId(categoryId);
                } else {
                    response = await ApiService.getAllMenus();
                }

                if (response.statusCode === 200) {
                    setMenus(response.data);
                } else {
                    showError(response.message);
                }
            } catch (error) {
                showError(error.response?.data?.message || error.message);
            }
        };
        fetchMenus();
    }, [location.search]);

    const handleSearch = async () => {
        try {
            const response = await ApiService.searchMenu(searchTerm);
            if (response.statusCode === 200) {
                setMenus(response.data);
            } else {
                showError(response.message);
            }
        } catch (error) {
            showError(error.response?.data?.message || error.message);
        }
    };

    const filteredMenus = menus.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const navigateToMenuDetails = (id) => {
        navigate(`/menu/${id}`);
    };

    const gradients = [
        'linear-gradient(135deg, #c3ecff, #e7d9ff)',
        'linear-gradient(135deg, #fbc2eb, #a6c1ee)',
        'linear-gradient(135deg, #d4fc79, #96e6a1)',
        'linear-gradient(135deg, #a1c4fd, #c2e9fb)',
        'linear-gradient(135deg, #fccb90, #d57eeb)'
    ];

    return (
        <div className="container my-5">

            <ErrorDisplay />

            <h1
                style={{
                    textAlign: 'center',
                    fontWeight: 800,
                    marginBottom: '30px',
                    background: 'linear-gradient(135deg, #667eea, #f472b6)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}
            >
                Explore Our Menu
            </h1>

            {/* SEARCH */}
            <div className="row justify-content-center mb-5">
                <div className="col-12 col-md-8">
                    <div
                        style={{
                            display: 'flex',
                            background: '#fff',
                            borderRadius: '30px',
                            padding: '6px',
                            boxShadow: '0 15px 35px rgba(0,0,0,0.2)'
                        }}
                    >
                        <input
                            type="text"
                            placeholder="Search your favourite food..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{
                                flex: 1,
                                border: 'none',
                                outline: 'none',
                                padding: '12px 18px',
                                borderRadius: '30px',
                                fontSize: '15px'
                            }}
                        />
                        <button
                            onClick={handleSearch}
                            style={{
                                border: 'none',
                                padding: '10px 22px',
                                borderRadius: '30px',
                                fontWeight: 600,
                                color: '#fff',
                                cursor: 'pointer',
                                background: 'linear-gradient(135deg, #667eea, #f472b6)',
                                boxShadow: '0 10px 25px rgba(0,0,0,0.3)'
                            }}
                        >
                            Search
                        </button>
                    </div>
                </div>
            </div>

            {/* MENU GRID */}
            <div className="row g-4">
                {filteredMenus.map((item, index) => (
                    <div className="col-12 col-sm-6 col-lg-4" key={item.id}>
                        <div
                            role="button"
                            onClick={() => navigateToMenuDetails(item.id)}
                            style={{
                                height: '100%',
                                borderRadius: '22px',
                                overflow: 'hidden',
                                background: gradients[index % gradients.length],
                                boxShadow: '0 25px 60px rgba(0,0,0,0.25)',
                                transition: 'all 0.35s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                            }}
                        >
                            <img
                                src={item.imageUrl}
                                alt={item.name}
                                style={{
                                    width: '100%',
                                    height: '220px',
                                    objectFit: 'cover'
                                }}
                            />

                            <div
                                style={{
                                    padding: '16px',
                                    textAlign: 'center',
                                    background: 'rgba(255,255,255,0.6)',
                                    backdropFilter: 'blur(10px)'
                                }}
                            >
                                <h5 style={{ fontWeight: 800, marginBottom: '6px' }}>
                                    {item.name}
                                </h5>

                                <p style={{ fontSize: '14px', opacity: 0.85 }}>
                                    {item.description}
                                </p>

                                <div
                                    style={{
                                        display: 'inline-block',
                                        marginTop: '8px',
                                        padding: '6px 14px',
                                        borderRadius: '20px',
                                        fontWeight: 700,
                                        background: 'linear-gradient(135deg, #111827, #374151)',
                                        color: '#fff'
                                    }}
                                >
                                    ${item.price.toFixed(2)}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
};

export default MenuPage;
