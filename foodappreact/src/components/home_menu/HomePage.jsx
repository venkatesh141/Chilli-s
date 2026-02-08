import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useError } from '../common/ErrorDisplay';
import ApiService from '../../services/ApiService';

const HomePage = () => {

    const [categories, setCategories] = useState([]);
    const navigate = useNavigate();
    const { ErrorDisplay, showError } = useError();

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await ApiService.getAllCategories();
                if (response.statusCode === 200) {
                    setCategories(response.data);
                } else {
                    showError(response.message);
                }
            } catch (error) {
                showError(error.response?.data?.message || error.message);
            }
        };

        fetchCategories();
    }, []);

    const handleCategoryClick = (categoryId) => {
        navigate(`/menu?category=${categoryId}`);
    };

    const gradients = [
        'linear-gradient(135deg, #c3ecff, #e7d9ff)',
        'linear-gradient(135deg, #fbc2eb, #a6c1ee)',
        'linear-gradient(135deg, #d4fc79, #96e6a1)',
        'linear-gradient(135deg, #a1c4fd, #c2e9fb)'
    ];

    return (
        <div className="container-fluid p-0">

            <ErrorDisplay />

            {/* HERO SECTION */}
            <header
                className="py-5 text-center"
                style={{
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    color: '#fff'
                }}
            >
                <div className="container">
                    <h1 className="fw-bold mb-3">
                        Discover Delicious Meals
                    </h1>

                    <p className="fs-5 mb-4">
                        Order your favorite food online quickly and easily
                    </p>

                    <button
                        className="btn btn-light fw-semibold px-4 py-2 rounded-pill"
                        onClick={() => navigate('/menu')}
                    >
                        Explore Menu
                    </button>
                </div>
            </header>

            {/* FEATURED CATEGORIES */}
            <section className="container my-5">
                <h2 className="text-center fw-bold text-primary mb-4">
                    Featured Categories
                </h2>

                <div className="row g-4">
                    {categories.map((category, index) => (
                        <div key={category.id} className="col-12 col-sm-6 col-lg-3">
                            <div
                                className="p-4 text-center rounded-4 shadow"
                                role="button"
                                style={{
                                    background: gradients[index % gradients.length],
                                    transition: 'transform 0.25s ease'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-6px)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                                onClick={() => handleCategoryClick(category.id)}
                            >
                                <h5 className="fw-bold mb-2 text-dark">
                                    {category.name}
                                </h5>
                                <p className="small text-dark mb-0">
                                    {category.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CALL TO ACTION */}
            <section
                className="py-5 text-center"
                style={{
                    background: 'linear-gradient(135deg, #89f7fe, #66a6ff)'
                }}
            >
                <div className="container">
                    <h2 className="fw-bold mb-3 text-dark">
                        Ready to Order?
                    </h2>

                    <p className="fs-5 mb-4 text-dark">
                        Browse our menu and place your order now!
                    </p>

                    <button
                        className="btn btn-primary fw-semibold px-4 py-2 rounded-pill"
                        onClick={() => navigate('/menu')}
                    >
                        Order Now
                    </button>
                </div>
            </section>

        </div>
    );
};

export default HomePage;
