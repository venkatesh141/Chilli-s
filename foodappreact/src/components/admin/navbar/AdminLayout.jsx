import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import AdminTopbar from './AdminTopbar';

const AdminLayout = () => {
    return (
        <div
            style={{
                minHeight: '100vh',
                display: 'flex',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
            }}
        >
            {/* Sidebar */}
            <div
                style={{
                    minWidth: '260px',
                    background: 'linear-gradient(180deg, #5f72ff, #9f7aea)',
                    boxShadow: '4px 0 20px rgba(0,0,0,0.25)',
                }}
            >
                <AdminSidebar />
            </div>

            {/* Main Area */}
            <div
                style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '20px',
                }}
            >
                {/* Topbar */}
                <div
                    style={{
                        marginBottom: '20px',
                        borderRadius: '20px',
                        background: 'linear-gradient(135deg, #ffffff, #f4f6ff)',
                        boxShadow: '0 15px 40px rgba(0,0,0,0.15)',
                        overflow: 'hidden'
                    }}
                >
                    <AdminTopbar />
                </div>

                {/* Content */}
                <div
                    style={{
                        flex: 1,
                        padding: '24px',
                        borderRadius: '24px',
                        background: 'linear-gradient(135deg, #ffffff, #eef2ff)',
                        boxShadow: '0 25px 60px rgba(0,0,0,0.2)',
                        overflowY: 'auto'
                    }}
                >
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default AdminLayout;
