import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useError } from '../common/ErrorDisplay';
import ApiService from '../../services/ApiService';

const CategoriesPage = () => {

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
    'linear-gradient(135deg, #a1c4fd, #c2e9fb)',
    'linear-gradient(135deg, #fccb90, #d57eeb)'
  ];

  return (
    <div className="container my-5">
      <ErrorDisplay />

      <h1 className="text-center fw-bold text-primary mb-5">
        Categories
      </h1>

      <div className="row g-4">
        {categories.map((category, index) => (
          <div key={category.id} className="col-12 col-sm-6 col-lg-4">
            <div
              className="card border-0 shadow rounded-4 h-100"
              role="button"
              style={{
                background: gradients[index % gradients.length],
                transition: 'transform 0.25s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-6px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              onClick={() => handleCategoryClick(category.id)}
            >
              <div className="card-body text-center p-4">
                <h5 className="fw-bold mb-2 text-dark">
                  {category.name}
                </h5>
                <p className="small mb-0 text-dark">
                  {category.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoriesPage;
