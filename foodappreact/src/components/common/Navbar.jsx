import { useNavigate, Link } from "react-router-dom";
import ApiService from "../../services/ApiService";

const Navbar = () => {

    const isAuthenticated = ApiService.isAthenticated();
    const isAdmin = ApiService.isAdmin();
    const isCustomer = ApiService.isCustomer();
    const isDeliveryPerson = ApiService.isDeliveryPerson();
    const navigate = useNavigate();

    const handleLogout = () => {
        const isLogout = window.confirm("Are you sure you want to logout?");
        if (isLogout) {
            ApiService.logout();
            navigate("/login");
        }
    };

    return (
        <nav
            style={{
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                padding: '14px 24px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}
        >
            {/* LOGO */}
            <div>
                <Link
                    to="/"
                    style={{
                        color: '#ffffff',
                        textDecoration: 'none',
                        fontSize: '20px',
                        fontWeight: '700'
                    }}
                >
                    Chili's
                </Link>
            </div>

            {/* NAV LINKS */}
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '18px',
                    flexWrap: 'wrap'
                }}
            >
                <Link to="/home" style={linkStyle}>Home</Link>
                <Link to="/menu" style={linkStyle}>Menu</Link>
                <Link to="/categories" style={linkStyle}>Categories</Link>

                {isAuthenticated ? (
                    <>
                        {isCustomer && (
                            <>
                                <Link to="/orders" style={linkStyle}>Orders</Link>
                                <Link to="/cart" style={linkStyle}>Cart</Link>
                            </>
                        )}

                        {isDeliveryPerson && (
                            <Link to="/deliveries" style={linkStyle}>Deliveries</Link>
                        )}

                        {isAdmin && (
                            <Link to="/admin" style={linkStyle}>Admin</Link>
                        )}

                        <Link to="/profile" style={linkStyle}>Profile</Link>

                        <button
                            onClick={handleLogout}
                            style={{
                                background: '#ffffff',
                                color: '#764ba2',
                                border: 'none',
                                padding: '6px 14px',
                                borderRadius: '20px',
                                fontWeight: 600,
                                cursor: 'pointer'
                            }}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" style={linkStyle}>Login</Link>
                        <Link to="/register" style={linkStyle}>Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

const linkStyle = {
    color: '#ffffff',
    textDecoration: 'none',
    fontWeight: 500
};

export default Navbar;
