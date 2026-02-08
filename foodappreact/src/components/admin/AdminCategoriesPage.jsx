import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ApiService from '../../services/ApiService';
import { useError } from '../common/ErrorDisplay';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faEdit, faTrash } from '@fortawesome/free-solid-svg-icons';

const AdminCategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const { ErrorDisplay, showError } = useError();
  const navigate = useNavigate();

  useEffect(() => {
    fetchCategories();
  }, []);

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

  const handleAddCategory = () => {
    navigate('/admin/categories/new');
  };

  const handleEditCategory = (id) => {
    navigate(`/admin/categories/edit/${id}`);
  };

  const handleDeleteCategory = (id) => {
    setConfirmDelete(id);
  };

  const confirmDeleteCategory = async () => {
    try {
      const response = await ApiService.deleteCategory(confirmDelete);
      if (response.statusCode === 200) {
        fetchCategories();
      }
    } catch (error) {
      showError(error.response?.data?.message || error.message);
    } finally {
      setConfirmDelete(null);
    }
  };

  return (
    <div
      style={{
        padding: '28px',
        borderRadius: '28px',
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
          marginBottom: '24px',
        }}
      >
        <h2 style={{ fontWeight: 800, margin: 0 }}>Categories</h2>

        <button
          onClick={handleAddCategory}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            border: 'none',
            padding: '12px 20px',
            borderRadius: '18px',
            color: '#fff',
            fontWeight: 700,
            background: 'linear-gradient(135deg, #667eea, #f472b6)',
            boxShadow: '0 12px 28px rgba(0,0,0,0.25)',
            cursor: 'pointer',
          }}
        >
          <FontAwesomeIcon icon={faPlus} />
          Add Category
        </button>
      </div>

      {/* Table */}
      <div
        style={{
          borderRadius: '24px',
          background: '#fff',
          boxShadow: '0 25px 60px rgba(0,0,0,0.2)',
          overflow: 'hidden',
        }}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead
            style={{
              background: 'linear-gradient(135deg, #c7d2fe, #fbcfe8)',
            }}
          >
            <tr>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Description</th>
              <th style={{ ...thStyle, textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {categories.length === 0 ? (
              <tr>
                <td colSpan="4" style={emptyStyle}>
                  No categories found
                </td>
              </tr>
            ) : (
              categories.map((category) => (
                <tr key={category.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={tdStyle}>{category.id}</td>

                  <td style={{ ...tdStyle, fontWeight: 700 }}>
                    {category.name}
                  </td>

                  <td style={{ ...tdStyle, color: '#555', lineHeight: 1.5 }}>
                    {category.description}
                  </td>

                  <td style={{ ...tdStyle, textAlign: 'right' }}>
                    <div
                      style={{
                        display: 'inline-flex',
                        gap: '10px',
                      }}
                    >
                      <button
                        title="Edit"
                        onClick={() => handleEditCategory(category.id)}
                        style={iconBtn(
                          'linear-gradient(135deg, #38bdf8, #6366f1)'
                        )}
                      >
                        <FontAwesomeIcon icon={faEdit} />
                      </button>

                      <button
                        title="Delete"
                        onClick={() => handleDeleteCategory(category.id)}
                        style={iconBtn(
                          'linear-gradient(135deg, #fb7185, #f43f5e)'
                        )}
                      >
                        <FontAwesomeIcon icon={faTrash} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Confirm Modal */}
      {confirmDelete && (
        <div style={overlayStyle}>
          <div style={modalStyle}>
            <h3 style={{ marginBottom: '10px', fontWeight: 800 }}>
              Delete Category
            </h3>

            <p style={{ color: '#555', marginBottom: '22px' }}>
              Are you sure you want to delete this category?
              <br />
              <strong>This action cannot be undone.</strong>
            </p>

            <div style={{ display: 'flex', gap: '14px' }}>
              <button
                onClick={() => setConfirmDelete(null)}
                style={secondaryBtn}
              >
                Cancel
              </button>

              <button
                onClick={confirmDeleteCategory}
                style={dangerBtn}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------- styles ---------- */

const thStyle = {
  padding: '16px',
  textAlign: 'left',
  fontWeight: 700,
};

const tdStyle = {
  padding: '16px',
  verticalAlign: 'top',
};

const emptyStyle = {
  padding: '30px',
  textAlign: 'center',
  color: '#777',
};

const iconBtn = (bg) => ({
  width: '42px',
  height: '42px',
  borderRadius: '14px',
  border: 'none',
  color: '#fff',
  background: bg,
  cursor: 'pointer',
  boxShadow: '0 8px 18px rgba(0,0,0,0.25)',
});

const overlayStyle = {
  position: 'fixed',
  inset: 0,
  background: 'rgba(0,0,0,0.45)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 9999,
};

const modalStyle = {
  width: '420px',
  padding: '28px',
  borderRadius: '22px',
  background: '#fff',
  boxShadow: '0 30px 80px rgba(0,0,0,0.35)',
  textAlign: 'center',
};

const secondaryBtn = {
  flex: 1,
  padding: '12px',
  borderRadius: '16px',
  border: 'none',
  background: '#e5e7eb',
  fontWeight: 600,
  cursor: 'pointer',
};

const dangerBtn = {
  flex: 1,
  padding: '12px',
  borderRadius: '16px',
  border: 'none',
  color: '#fff',
  fontWeight: 700,
  background: 'linear-gradient(135deg, #fb7185, #f43f5e)',
  boxShadow: '0 10px 25px rgba(244,63,94,0.4)',
  cursor: 'pointer',
};

export default AdminCategoriesPage;
