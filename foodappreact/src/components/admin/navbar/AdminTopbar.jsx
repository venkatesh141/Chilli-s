import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ApiService from '../../../services/ApiService';
import { useError } from '../../common/ErrorDisplay';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSignOutAlt, faBars } from '@fortawesome/free-solid-svg-icons';

const AdminTopbar = () => {

  const navigate = useNavigate();
  const [userProfile, setUserProfile] = useState(null);
  const { ErrorDisplay, showError } = useError();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await ApiService.myProfile();
        if (response.statusCode === 200) {
          setUserProfile(response.data);
        }
      } catch (error) {
        showError(error.response?.data?.message || error.message);
      }
    };

    fetchProfile();
  }, []);

  const handleLogout = () => {
    ApiService.logout();
    navigate('/login');
  };

  const toggleSidebar = () => {
    document.querySelector('.admin-sidebar')?.classList.toggle('active');
  };

  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '14px 20px',
        borderRadius: '20px',
        background: 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(12px)',
        boxShadow: '0 15px 40px rgba(0,0,0,0.18)',
      }}
    >
      {/* Left */}
      <div>
        <button
          onClick={toggleSidebar}
          style={{
            border: 'none',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            color: '#fff',
            padding: '10px 14px',
            borderRadius: '12px',
            cursor: 'pointer',
            boxShadow: '0 10px 25px rgba(0,0,0,0.25)',
          }}
        >
          <FontAwesomeIcon icon={faBars} />
        </button>
      </div>

      <ErrorDisplay />

      {/* Right */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          padding: '6px 14px',
          borderRadius: '18px',
          background: 'linear-gradient(135deg, #fdfbfb, #ebedee)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
        }}
      >
        <img
          src={userProfile?.profileUrl || 'https://via.placeholder.com/40'}
          alt="Profile"
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            objectFit: 'cover',
            border: '2px solid #8b5cf6',
          }}
        />

        <div style={{ lineHeight: 1.1 }}>
          <div style={{ fontWeight: 700 }}>
            {userProfile?.name || 'Admin'}
          </div>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>
            Administrator
          </div>
        </div>

        <button
          onClick={handleLogout}
          style={{
            border: 'none',
            background: 'linear-gradient(135deg, #f43f5e, #fb7185)',
            color: '#fff',
            padding: '8px 10px',
            borderRadius: '10px',
            cursor: 'pointer',
            boxShadow: '0 8px 20px rgba(0,0,0,0.25)',
          }}
        >
          <FontAwesomeIcon icon={faSignOutAlt} />
        </button>
      </div>
    </header>
  );
};

export default AdminTopbar;
