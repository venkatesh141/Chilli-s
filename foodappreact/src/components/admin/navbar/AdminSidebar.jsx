import { NavLink, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faChartLine, 
  faList, 
  faUtensils, 
  faShoppingBag, 
  faCreditCard 
} from '@fortawesome/free-solid-svg-icons';

const AdminSidebar = () => {
  const location = useLocation();

  const menuItemStyle = (active) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    padding: '14px 18px',
    marginBottom: '10px',
    borderRadius: '14px',
    color: active ? '#fff' : '#e0e7ff',
    background: active
      ? 'linear-gradient(135deg, #667eea, #f093fb)'
      : 'transparent',
    textDecoration: 'none',
    fontWeight: 600,
    boxShadow: active
      ? '0 12px 30px rgba(0,0,0,0.35)'
      : 'none',
    transition: 'all 0.25s ease',
  });

  return (
    <div
      style={{
        height: '100vh',
        padding: '24px 16px',
        background: 'linear-gradient(180deg, #4f46e5, #9333ea)',
        color: '#fff',
      }}
    >
      {/* Header */}
      <div
        style={{
          marginBottom: '32px',
          textAlign: 'center',
        }}
      >
        <h2 style={{ fontWeight: 800, letterSpacing: '1px' }}>
          ADMIN PANEL
        </h2>
      </div>

      {/* Navigation */}
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        <li>
          <NavLink
            to="/admin"
            end
            style={() => menuItemStyle(location.pathname === '/admin')}
          >
            <FontAwesomeIcon icon={faChartLine} />
            Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/admin/categories"
            style={() =>
              menuItemStyle(location.pathname.includes('/admin/categories'))
            }
          >
            <FontAwesomeIcon icon={faList} />
            Categories
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/admin/menu-items"
            style={() =>
              menuItemStyle(location.pathname.includes('/admin/menu-items'))
            }
          >
            <FontAwesomeIcon icon={faUtensils} />
            Menu Items
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/admin/orders"
            style={() =>
              menuItemStyle(location.pathname.includes('/admin/orders'))
            }
          >
            <FontAwesomeIcon icon={faShoppingBag} />
            Orders
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/admin/payments"
            style={() =>
              menuItemStyle(location.pathname.includes('/admin/payments'))
            }
          >
            <FontAwesomeIcon icon={faCreditCard} />
            Payments
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default AdminSidebar;
